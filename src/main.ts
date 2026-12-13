import * as THREE from 'three';
import { DEG, clamp, equatorialToHorizontal, horizontalToEquatorial, localSiderealTime, toJulianDate } from './core/astro';
import { loadCatalog, type Star } from './core/catalog';
import { resolveOptics, type Eyepiece } from './core/optics';
import { moonState } from './core/moon';
import { SkyRenderer } from './sky/sky';
import { DeepSkyRenderer, MoonRenderer } from './sky/objects';
import { MeteorField } from './sky/meteors';
import { Player } from './game/player';
import { buildWorld, createFlashlight, type TelescopeRig } from './game/world';
import { buildRoom, ROOM_POINTS } from './game/room';
import {
  EYEPIECES,
  FINDER_FOV_DEG,
  TelescopeMount,
  altAzFromDirection,
  angleBetween,
  directionFromAltAz,
  directionToYawPitch,
} from './game/telescope';
import {
  TELESCOPES,
  findTelescope,
  typeLabel,
  type TelescopeSpec,
} from './game/telescopes';
import { Laptop, likesFor, tipFor } from './ui/laptop';
import { findCamera, type CameraSpec } from './game/cameras';
import { DEEP_SKY_IDS, TARGETS, findTarget, kindLabel, type SkyTarget } from './game/targets';
import { MISSIONS, Session } from './game/session';
import {
  closeDialog,
  isDialogOpen,
  openAssemblyPanel,
  openLogPanel,
  openMissionsPanel,
  openSettingsPanel,
  openStarChartPanel,
  setDialogStateListener,
  type AssemblyState,
} from './ui/panels';

/* ---------------------------------------------------------------- 基础设置 */

function must<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`缺少界面元素 #${id}`);
  return element as T;
}

const canvas = must<HTMLCanvasElement>('scene');
const startOverlay = must<HTMLDivElement>('start');
const resumeButton = must<HTMLButtonElement>('resume');
const promptEl = must<HTMLDivElement>('prompt');
const promptText = must<HTMLSpanElement>('prompt-text');
const toastEl = must<HTMLDivElement>('toast');
const missionText = must<HTMLSpanElement>('mission-text');
const walletValue = must<HTMLSpanElement>('wallet-value');
const crosshair = must<HTMLDivElement>('crosshair');
const scopeEl = must<HTMLDivElement>('scope');
const scopeModeEl = must<HTMLSpanElement>('scope-mode');
const scopeTitleEl = must<HTMLSpanElement>('scope-title');
const scopeCoordEl = must<HTMLSpanElement>('scope-distance');
const scopeMetaEl = must<HTMLSpanElement>('scope-meta');
const scopeGuideEl = must<HTMLSpanElement>('scope-guide');
const photoEl = must<HTMLDivElement>('photo');
const photoLensEl = must<HTMLSpanElement>('photo-lens');
const photoExifEl = must<HTMLSpanElement>('photo-exif');
const photoStatusEl = must<HTMLSpanElement>('photo-status');
const photoTrailsEl = must<HTMLSpanElement>('photo-trails');
const photoFillEl = must<HTMLDivElement>('photo-fill');
const cameraStatusEl = must<HTMLDivElement>('camera-status');
const cameraStatusText = must<HTMLSpanElement>('camera-status-text');
const fadeEl = must<HTMLDivElement>('fade');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x03060c);

const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 400);
camera.rotation.order = 'YXZ';

// 手电筒挂在相机上，跟着视角走
const flashlight = createFlashlight();
flashlight.group.visible = false;
flashlight.spot.visible = false;
camera.add(flashlight.group, flashlight.spot, flashlight.spot.target);
scene.add(camera);

const world = buildWorld();
scene.add(world.group);

const room = buildRoom();
scene.add(room.group);
room.group.visible = true;
world.group.visible = false;

const player = new Player();
player.position.set(ROOM_POINTS.spawn.x, 0, ROOM_POINTS.spawn.z);
player.yaw = Math.PI;
player.pitch = -0.08;
player.setRectBounds(room.bounds);

const session = new Session();

/** 场地上的一台望远镜及其运行时状态 */
interface Rig {
  id: string;
  spec: TelescopeSpec;
  view: TelescopeRig;
  mount: TelescopeMount;
  assembly: AssemblyState;
  x: number;
  z: number;
}

const rigs: Rig[] = [];
let activeRig: Rig | null = null;

/** 在下一个空机位摆一台新望远镜，并初始化它自己的赤道仪与装配进度 */
function createRig(spec: TelescopeSpec): Rig {
  const view = world.addTelescope(spec, rigs.length);
  const mount = new TelescopeMount();
  const rig: Rig = {
    id: spec.id,
    spec,
    view,
    mount,
    assembly: {
      setup: mount.setup,
      installed: false,
      telescopeLabel: `${spec.apertureMm} mm ${typeLabel(spec.type)}镜筒`,
    },
    x: view.x,
    z: view.z,
  };
  rigs.push(rig);
  return rig;
}

/**
 * 默认观测时刻：七月的夏夜。这时银河最亮的一段（人马座方向）正挂在南天，
 * 是看起来最漂亮的一晚；想回到今天可以在设置里点「回到此刻」。
 */
function defaultObservingTime(): Date {
  const now = new Date();
  const date = new Date(now.getFullYear(), 6, 20, 22, 30, 0);
  if (date.getTime() < now.getTime()) date.setFullYear(now.getFullYear() + 1);
  return date;
}

const state = {
  latitude: 26.7,
  longitude: 100.03,
  time: defaultObservingTime(),
  speed: 1,
  eyepieceMm: 25,
  telescopeId: 'newton150',
  cameraId: 'stock',
};

let mode: 'walk' | 'scope' | 'camera' = 'walk';
let sceneMode: 'room' | 'field' = 'room';
let finderMode = false;
let selectedTargetId: string | null = null;
let sky: SkyRenderer | null = null;
let moon: MoonRenderer | null = null;
let deepSky: DeepSkyRenderer | null = null;
let meteors: MeteorField | null = null;
let stars: Star[] = [];
let pendingRigRefresh: Rig | null = null;
let hasEntered = false;

/** 装备间的进度 */
const roomState = { opened: false, taken: false };

const WALK_LIMIT = 7.15;

const LENSES = [
  { mm: 8, fov: 112, label: '8 mm 全天', seconds: 30 },
  { mm: 25, fov: 51, label: '25 mm', seconds: 45 },
  { mm: 50, fov: 27, label: '50 mm', seconds: 60 },
  { mm: 85, fov: 16, label: '85 mm', seconds: 90 },
];

const PHOTO_POS = new THREE.Vector3(6.4, 1.22, -3.4);

/** 相机状态：镜头、取景方向、曝光进度。曝光可以离开相机继续跑。 */
const photo = {
  lens: 2,
  yaw: 0,
  pitch: 40,
  state: 'idle' as 'idle' | 'exposing' | 'ready',
  elapsed: 0,
};

/* ---------------------------------------------------------------- 界面反馈 */

let toastTimer = 0;

function toast(message: string, good = false): void {
  toastEl.textContent = message;
  toastEl.classList.toggle('good', good);
  toastEl.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 3400);
}

function refreshMissionBanner(): void {
  const next = MISSIONS.find((mission) => !session.isComplete(mission.id));
  missionText.textContent = next ? next.title : '今晚的清单全部完成，继续自由观测吧';
}

function refreshWallet(): void {
  walletValue.textContent = `¥ ${session.money.toLocaleString('zh-CN')}`;
}

let flashlightOn = false;

/** 只有在步行状态才拿着手电筒 */
function applyFlashlight(): void {
  const active = flashlightOn && mode === 'walk';
  flashlight.group.visible = active;
  flashlight.spot.visible = active;
  flashlight.spot.intensity = active ? 160 : 0;
}

function toggleFlashlight(): void {
  flashlightOn = !flashlightOn;
  applyFlashlight();
  toast(flashlightOn ? '打开手电筒' : '关掉手电筒');
}

function currentEyepiece(): Eyepiece {
  return EYEPIECES.find((item) => item.focalLengthMm === state.eyepieceMm) ?? EYEPIECES[0];
}

function currentTelescope(): TelescopeSpec {
  return findTelescope(state.telescopeId);
}

function currentCamera(): CameraSpec {
  return findCamera(state.cameraId);
}

/** 当前镜头在当前相机下的实际曝光时长（秒） */
function exposureSeconds(): number {
  return Math.max(8, Math.round(LENSES[photo.lens].seconds * currentCamera().exposureScale));
}

function currentOptics(): ReturnType<typeof resolveOptics> {
  return resolveOptics(currentTelescope(), currentEyepiece());
}

function currentFov(): number {
  if (finderMode) return FINDER_FOV_DEG;
  return currentOptics().trueFovDeg;
}

function syncRigStage(rig: Rig): void {
  const setup = rig.assembly.setup;
  let stage = 0;
  if (rig.assembly.installed) {
    stage = 1;
    if (setup.balance > 0.3) stage = 2;
    if (setup.finder > 0.3) stage = 3;
  }
  world.setRigStage(rig.id, stage);
}

const laptop = new Laptop(session, {
  onBuy(spec): boolean {
    if (session.isOwned(spec.id)) return false;
    if (!session.spend(spec.price)) return false;
    session.own(spec.id);
    createRig(spec);
    refreshWallet();
    toast(`买下 ${spec.name}，已经摆在观测场上了，走过去装配吧`, true);
    return true;
  },
  getCamera: () => state.cameraId,
  onBuyCamera(spec): boolean {
    if (session.isOwned(spec.id)) return false;
    if (!session.spend(spec.price)) return false;
    session.own(spec.id);
    state.cameraId = spec.id;
    refreshWallet();
    toast(`买下 ${spec.name}，已经装到三脚架上`, true);
    return true;
  },
  onUseCamera(spec): void {
    if (!session.isOwned(spec.id)) return;
    state.cameraId = spec.id;
    toast(`换上 ${spec.name}`);
  },
  onPublish(entry): { likes: number; tips: number } | null {
    if (!session.publish(entry.id)) return null;
    const tips = tipFor(entry);
    const likes = likesFor(entry);
    session.addMoney(tips);
    refreshWallet();
    toast(`《${entry.targetName}》收到 ${likes} 个赞，打赏 ${tips} 元`, true);
    return { likes, tips };
  },
  onClose(): void {
    updateStartOverlay();
  },
});
document.body.append(laptop.element);

// 开局把存档里已有的望远镜都摆回场地；老镜子默认已经装好
for (const spec of TELESCOPES) {
  if (!session.isOwned(spec.id)) continue;
  const rig = createRig(spec);
  if (session.isAssembled(spec.id)) {
    Object.assign(rig.assembly.setup, { level: 1, balance: 1, polar: 1, finder: 1 });
    rig.assembly.installed = true;
    rig.mount.refresh();
    syncRigStage(rig);
  }
}

/* ---------------------------------------------------------------- 天体工具 */

function targetDirection(target: SkyTarget): { direction: [number, number, number]; altitude: number; azimuth: number } | null {
  const jd = toJulianDate(state.time);
  const lst = localSiderealTime(jd, state.longitude);
  let ra = target.ra;
  let dec = target.dec;
  if (target.kind === 'moon') {
    const current = moonState(jd);
    ra = current.ra;
    dec = current.dec;
  }
  const horizontal = equatorialToHorizontal(ra, dec, lst, state.latitude);
  if (horizontal.altitude < -0.5) return null;
  return {
    direction: directionFromAltAz(horizontal.altitude, horizontal.azimuth),
    altitude: horizontal.altitude,
    azimuth: horizontal.azimuth,
  };
}

function formatRa(ra: number): string {
  const totalHours = ((ra % 360) + 360) % 360 / 15;
  const hours = Math.floor(totalHours);
  const minutes = Math.floor((totalHours - hours) * 60);
  return `RA ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m`;
}

function formatDec(dec: number): string {
  const sign = dec >= 0 ? '+' : '−';
  const abs = Math.abs(dec);
  const degrees = Math.floor(abs);
  const minutes = Math.round((abs - degrees) * 60);
  return `Dec ${sign}${String(degrees).padStart(2, '0')}° ${String(minutes).padStart(2, '0')}′`;
}

/* ---------------------------------------------------------------- 交互对象 */

interface Interactable {
  kind: 'telescope' | 'table' | 'camera' | 'houseDoor' | 'case' | 'door' | 'board' | 'notebook';
  x: number;
  z: number;
  label(): string;
  /** 望远镜交互时指向具体那一台 */
  rig?: Rig;
}

function rigLabel(rig: Rig): string {
  if (!rig.assembly.installed) return `装配 ${rig.spec.name}`;
  if (!rig.mount.calibrated) return `继续校准 ${rig.spec.name}`;
  return `使用 ${rig.spec.name}`;
}

/** 场地交互物：每台望远镜各一个，位置随购买增加 */
function fieldInteractables(): Interactable[] {
  const list: Interactable[] = rigs.map((rig) => ({
    kind: 'telescope' as const,
    x: rig.x,
    z: rig.z,
    rig,
    label: () => rigLabel(rig),
  }));

  list.push(
    { kind: 'table', x: 3.1, z: 2.2, label: () => '查看星图' },
    {
      kind: 'camera',
      x: 6.4,
      z: -3.4,
      label: () =>
        photo.state === 'ready'
          ? '取照片（拍摄完成）'
          : photo.state === 'exposing'
            ? '相机曝光中…（还能去看别的）'
            : '使用相机拍星野',
    },
    { kind: 'houseDoor', x: -5.9, z: 8.2, label: () => '回到装备间' },
  );
  return list;
}

const roomInteractables: Interactable[] = [
  {
    kind: 'case',
    x: ROOM_POINTS.case.x,
    z: ROOM_POINTS.case.z,
    label: () =>
      !roomState.opened
        ? '打开铝箱'
        : roomState.taken
          ? '装备已经取完'
          : '取出镜筒与目镜',
  },
  {
    kind: 'board',
    x: ROOM_POINTS.board.x,
    z: ROOM_POINTS.board.z,
    label: () => '查看社团任务',
  },
  {
    kind: 'notebook',
    x: ROOM_POINTS.notebook.x,
    z: ROOM_POINTS.notebook.z,
    label: () => '翻阅观测日志',
  },
  {
    kind: 'door',
    x: ROOM_POINTS.door.x,
    z: ROOM_POINTS.door.z,
    label: () => (roomState.taken ? '推门出去，到观测点' : '先取装备再出门'),
  },
];

let nearby: Interactable | null = null;

function activeInteractables(): Interactable[] {
  return sceneMode === 'room' ? roomInteractables : fieldInteractables();
}

function findNearby(): Interactable | null {
  const view = player.viewDirection();
  let best: Interactable | null = null;
  let bestDistance = Infinity;

  for (const item of activeInteractables()) {
    const dx = item.x - player.position.x;
    const dz = item.z - player.position.z;
    const distance = Math.hypot(dx, dz);
    if (distance > 2.4 || distance >= bestDistance) continue;
    const dot = (view.x * dx + view.z * dz) / (distance || 1);
    if (dot < 0.25) continue;
    best = item;
    bestDistance = distance;
  }
  return best;
}

function interact(): void {
  if (!nearby || !isLocked()) return;
  switch (nearby.kind) {
    case 'telescope': {
      const rig = nearby.rig;
      if (!rig) break;
      if (rig.assembly.installed && rig.mount.calibrated) enterScope(rig);
      else openAssembly(rig);
      break;
    }
    case 'table':
      openStarChart();
      break;
    case 'board':
      openMissionsPanel(session);
      break;
    case 'notebook':
      openLogPanel(session);
      break;
    case 'camera':
      enterCamera();
      break;
    case 'case':
      if (!roomState.opened) {
        roomState.opened = true;
        room.openCase();
        toast('铝箱里是 150 mm 镜筒、赤道仪和两只目镜');
      } else if (!roomState.taken) {
        roomState.taken = true;
        toast('把镜筒、脚架和目镜都装好，可以出门了', true);
      } else {
        toast('装备已经全部取出来了');
      }
      break;
    case 'door':
      if (roomState.taken) leaveRoom();
      else toast('先把铝箱里的装备取出来');
      break;
    case 'houseDoor':
      enterRoom();
      break;
  }
}

/** 从装备间走到野外观测点。 */
function leaveRoom(): void {
  fadeEl.classList.add('on');
  window.setTimeout(() => {
    sceneMode = 'field';
    room.group.visible = false;
    world.group.visible = true;
    if (sky) sky.group.visible = true;
    if (moon) moon.group.visible = true;
    if (meteors) meteors.group.visible = true;
    player.position.set(-5.3, 0, 8.2);
    player.yaw = -Math.PI / 2;
    player.pitch = 0.12;
    player.setCircleBounds(17);
    fadeEl.classList.remove('on');
    toast('把望远镜架在空地上，走近按 E 开始装配；房子随时可以回去');
  }, 420);
}

/** 从野外回到装备间。 */
function enterRoom(): void {
  fadeEl.classList.add('on');
  window.setTimeout(() => {
    sceneMode = 'room';
    room.group.visible = true;
    world.group.visible = false;
    if (sky) sky.group.visible = false;
    if (moon) moon.group.visible = false;
    if (meteors) meteors.group.visible = false;
    room.openCase();
    player.position.set(ROOM_POINTS.spawn.x, 0, ROOM_POINTS.spawn.z);
    player.yaw = Math.PI;
    player.pitch = -0.05;
    player.setRectBounds(room.bounds);
    fadeEl.classList.remove('on');
  }, 420);
}

function openAssembly(rig: Rig): void {
  pendingRigRefresh = rig;
  openAssemblyPanel(rig.assembly, {
    onChange(): void {
      syncRigStage(rig);
      pendingRigRefresh = rig;
    },
    onFinish(): void {
      syncRigStage(rig);
      rig.mount.refresh();
      pendingRigRefresh = null;
      session.markAssembled(rig.id);
      if (session.complete('setup')) {
        toast('任务完成：望远镜架好了', true);
        refreshMissionBanner();
      }
    },
  });
}

function openStarChart(): void {
  const jd = toJulianDate(state.time);
  const pointing = (activeRig ?? rigs[0]).mount.pointing();
  const altAz = altAzFromDirection(pointing[0], pointing[1], pointing[2]);
  const lunar = moonState(jd);

  openStarChartPanel({
    latitude: state.latitude,
    longitude: state.longitude,
    jd,
    stars,
    targets: TARGETS,
    moon: { ra: lunar.ra, dec: lunar.dec },
    aim: { altitude: altAz.altitude, azimuth: altAz.azimuth },
    selectedId: selectedTargetId,
    onSelect(id: string): void {
      selectedTargetId = id;
      const target = findTarget(id);
      if (target) toast(`已选中 ${target.name}，进目镜后按提示把它对准中心`);
    },
  });
}

/* ---------------------------------------------------------------- 目镜模式 */

function enterScope(rig: Rig): void {
  if (mode === 'scope') return;
  mode = 'scope';
  finderMode = false;
  activeRig = rig;
  state.telescopeId = rig.spec.id;
  rig.view.group.visible = false;
  scopeEl.hidden = false;
  crosshair.hidden = true;
  promptEl.hidden = true;
  deepSky?.setVisible(true);
  sky?.setLimitMagnitude(7.7);
  applyFlashlight();
  requestLock();
}

function exitScope(): void {
  if (mode === 'walk') return;
  mode = 'walk';
  if (activeRig) activeRig.view.group.visible = true;
  scopeEl.hidden = true;
  crosshair.hidden = false;
  deepSky?.setVisible(false);
  sky?.setLimitMagnitude(WALK_LIMIT);

  // 退出目镜时把视角转向刚才的观测方向，不至于一下子找不到北
  if (activeRig) {
    const [x, y, z] = activeRig.mount.pointing();
    const { yaw, pitch } = directionToYawPitch(x, y, z);
    player.yaw = yaw * DEG;
    player.pitch = Math.max(-0.5, Math.min(0.7, pitch * DEG));
  }
  applyFlashlight();
}

/* ---------------------------------------------------------------- 相机模式 */

function applyLens(index: number): void {
  if (index < 0 || index >= LENSES.length || index === photo.lens) return;
  if (photo.state !== 'idle') {
    toast('等这次曝光结束再换镜头');
    return;
  }
  photo.lens = index;
  photoEl.classList.toggle('fisheye', LENSES[index].mm === 8);
}

function enterCamera(): void {
  if (mode === 'camera') return;
  mode = 'camera';
  world.cameraRig.visible = false;
  photoEl.hidden = false;
  photoEl.classList.toggle('fisheye', LENSES[photo.lens].mm === 8);
  crosshair.hidden = true;
  promptEl.hidden = true;
  applyFlashlight();
  if (photo.state === 'ready') {
    collectPhoto();
    toast('上一张照片已经存进观测日志');
  }
  requestLock();
}

function exitCamera(): void {
  if (mode !== 'camera') return;
  // 曝光不会被中断：离开相机后它继续跑，拍完会在相机上方亮红点
  mode = 'walk';
  world.cameraRig.visible = true;
  photoEl.hidden = true;
  crosshair.hidden = false;
  sky?.setLimitMagnitude(WALK_LIMIT);
  sky?.setMilkyWayOpacity(0.8);
  applyFlashlight();
}

function startExposure(): void {
  if (photo.state !== 'idle') return;
  photo.state = 'exposing';
  photo.elapsed = 0;
  meteors?.clearTrails();
  meteors?.startRecording();
  world.setCameraAlert('busy');
  toast(`开始曝光 ${exposureSeconds()} 秒，可以先去干别的`);
}

function collectPhoto(): void {
  if (photo.state !== 'ready') return;
  photo.state = 'idle';
  photo.elapsed = 0;
  world.setCameraAlert('off');
  meteors?.clearTrails();
}

function completeExposure(): void {
  if (photo.state !== 'exposing') return;
  photo.state = 'ready';
  meteors?.stopRecording();
  world.setCameraAlert('ready');

  const lens = LENSES[photo.lens];
  const seconds = exposureSeconds();
  const camera = currentCamera();
  const trails = meteors?.trailCount ?? 0;

  // 只有在相机取景里才需要把画面亮度调回来
  if (mode === 'camera') {
    sky?.setLimitMagnitude(WALK_LIMIT);
    sky?.setMilkyWayOpacity(0.8);
  }

  session.addEntry({
    targetId: `photo-${lens.mm}`,
    targetName: `${lens.mm} mm 星空`,
    catalog: `ISO 1600 · ${seconds} s`,
    kind: '星空照片',
    isoTime: state.time.toISOString(),
    site: `${state.latitude.toFixed(1)}°N ${state.longitude.toFixed(1)}°E`,
    gear: `三脚架相机 · ${lens.label} · ${camera.name}`,
    magnitude: 0,
    note: `长曝光 ${seconds} 秒，记录到 ${trails} 条流星轨迹。`,
    meteors: trails,
    valueBonus: camera.tipBonus,
  });

  if (session.complete('photo')) {
    refreshMissionBanner();
    toast('相机曝光完成，第一张星空照片已存进日志', true);
  } else {
    toast(`相机曝光完成，照片已存进观测日志（${trails} 条流星）`, true);
  }
}

let photoHudTimer = 0;

function updatePhotoHud(dt: number): void {
  photoHudTimer -= dt;
  if (photoHudTimer > 0) return;
  photoHudTimer = 0.08;

  const lens = LENSES[photo.lens];
  photoLensEl.textContent = lens.label;
  photoExifEl.textContent = `f/2.8 · ISO 1600 · 视场 ${lens.fov}°`;

  if (photo.state === 'exposing') {
    const total = exposureSeconds();
    const progress = Math.min(1, photo.elapsed / total);
    photoStatusEl.textContent = `曝光中 ${photo.elapsed.toFixed(0)} / ${total} s`;
    photoFillEl.style.width = `${(progress * 100).toFixed(1)}%`;
    photoTrailsEl.textContent = `流星 ${meteors?.trailCount ?? 0} 条`;
  } else if (photo.state === 'ready') {
    photoStatusEl.textContent = '拍摄完成 · 按 E 收起相机';
    photoFillEl.style.width = '100%';
    photoTrailsEl.textContent = '照片已存入日志';
  } else {
    photoStatusEl.textContent = `按 空格 开始曝光（约 ${exposureSeconds()} s）`;
    photoFillEl.style.width = '0%';
    photoTrailsEl.textContent = '';
  }
}

let cameraStatusTimer = 0;

function updateCameraStatus(dt: number): void {
  cameraStatusTimer -= dt;
  if (cameraStatusTimer > 0) return;
  cameraStatusTimer = 0.2;

  if (photo.state === 'exposing') {
    cameraStatusEl.hidden = false;
    cameraStatusText.textContent = `相机曝光中 ${photo.elapsed.toFixed(0)} / ${exposureSeconds()} s`;
    cameraStatusEl.classList.remove('ready');
  } else if (photo.state === 'ready') {
    cameraStatusEl.hidden = false;
    cameraStatusText.textContent = '相机拍摄完成，回相机处按 E 取照片';
    cameraStatusEl.classList.add('ready');
  } else {
    cameraStatusEl.hidden = true;
  }
}

function toggleFinder(): void {
  finderMode = !finderMode;
  toast(finderMode ? '切换到寻星镜：视场 6°，用来粗对准' : `切换到主镜：视场 ${currentFov().toFixed(2)}°`);
}

function recordObservation(): void {
  if (finderMode) {
    toast('寻星镜视场太宽，切回主镜（F）再记录观测');
    return;
  }

  const fov = currentFov();
  const tolerance = Math.max(0.12, fov * 0.32);
  const pointing = (activeRig ?? rigs[0]).mount.pointing();

  let best: { target: SkyTarget; distance: number } | null = null;
  for (const target of TARGETS) {
    const info = targetDirection(target);
    if (!info) continue;
    const distance = angleBetween(pointing, info.direction);
    if (distance > tolerance) continue;
    if (selectedTargetId === target.id) {
      best = { target, distance };
      break;
    }
    if (!best || distance < best.distance) best = { target, distance };
  }

  if (!best) {
    toast('视场里没有可记录的目标，先把天体调到中心再按 R');
    return;
  }

  const optics = currentOptics();
  const telescope = currentTelescope();
  session.addEntry({
    targetId: best.target.id,
    targetName: best.target.name,
    catalog: best.target.catalog,
    kind: kindLabel(best.target.kind),
    isoTime: state.time.toISOString(),
    site: `${state.latitude.toFixed(1)}°N ${state.longitude.toFixed(1)}°E`,
    gear: `${telescope.apertureMm} mm ${typeLabel(telescope.type)} · ${state.eyepieceMm} mm 目镜 · ${optics.magnification.toFixed(0)}×`,
    magnitude: best.target.magnitude,
    note: `天体位于视场中心，与视野中心角距 ${best.distance.toFixed(2)}°。${best.target.description}`,
  });

  const messages: string[] = [];
  if (best.target.kind === 'star' && session.complete('star')) messages.push('任务完成：把一颗亮星放进主镜');
  if (best.target.kind === 'moon' && session.complete('moon')) messages.push('任务完成：记录一次月球');
  if (DEEP_SKY_IDS.has(best.target.id) && session.complete('deepsky')) {
    messages.push('任务完成：第一次深空天体');
  }

  toast(messages.length > 0 ? messages.join('；') : `已记录 ${best.target.name}`, true);
  refreshMissionBanner();
}

let scopeHudTimer = 0;

function updateScopeHud(dt: number): void {
  scopeHudTimer -= dt;
  if (scopeHudTimer > 0) return;
  scopeHudTimer = 0.1;

  const optics = currentOptics();
  scopeModeEl.textContent = finderMode ? '寻星镜' : `主镜 ${state.eyepieceMm} mm`;
  scopeMetaEl.textContent = finderMode
    ? '视场 6.00° · 粗对准用'
    : `${optics.magnification.toFixed(0)}× · 视场 ${optics.trueFovDeg.toFixed(2)}°`;

  const pointing = (activeRig ?? rigs[0]).mount.pointing();
  const altAz = altAzFromDirection(pointing[0], pointing[1], pointing[2]);
  const jd = toJulianDate(state.time);
  const lst = localSiderealTime(jd, state.longitude);
  const equatorial = horizontalToEquatorial(altAz.altitude, altAz.azimuth, lst, state.latitude);
  scopeCoordEl.textContent = `${formatRa(equatorial.ra)} · ${formatDec(equatorial.dec)}`;

  const target = selectedTargetId ? findTarget(selectedTargetId) : null;
  if (!target) {
    scopeTitleEl.textContent = '自由观测';
    scopeGuideEl.textContent = '在星图里选一个目标';
    return;
  }

  scopeTitleEl.textContent = target.name;
  const info = targetDirection(target);
  if (!info) {
    scopeGuideEl.textContent = '目标在地平线下';
    return;
  }

  const distance = angleBetween(pointing, info.direction);
  const azimuthDelta = ((info.azimuth - altAz.azimuth + 540) % 360) - 180;
  const altitudeDelta = info.altitude - altAz.altitude;

  if (distance < Math.max(0.1, currentFov() * 0.25)) {
    scopeGuideEl.textContent = '目标已在视场中心 · 按 R 记录';
    return;
  }

  const parts: string[] = [];
  if (Math.abs(azimuthDelta) > 0.03) {
    parts.push(`${azimuthDelta > 0 ? '右' : '左'} ${Math.abs(azimuthDelta).toFixed(2)}°`);
  }
  if (Math.abs(altitudeDelta) > 0.03) {
    parts.push(`${altitudeDelta > 0 ? '上' : '下'} ${Math.abs(altitudeDelta).toFixed(2)}°`);
  }
  scopeGuideEl.textContent = `角距 ${distance.toFixed(2)}° · ${parts.join(' ')}`;
}

/* ---------------------------------------------------------------- 输入 */

const keys = new Set<string>();

function isLocked(): boolean {
  return document.pointerLockElement === canvas;
}

function requestLock(): void {
  if (isLocked()) return;
  const result = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
  if (result && typeof result.catch === 'function') result.catch(() => {});
}

function updateStartOverlay(): void {
  const locked = isLocked();
  startOverlay.hidden = locked || isDialogOpen() || laptop.isOpen();
  resumeButton.textContent = hasEntered ? '继续观测' : '进入观测点';
}

function openLaptop(): void {
  if (mode !== 'walk') return;
  laptop.openWith('shop');
  if (isLocked()) document.exitPointerLock();
  promptEl.hidden = true;
  nearby = null;
}

function closeLaptop(): void {
  laptop.close();
  updateStartOverlay();
}

function toggleLaptop(): void {
  if (laptop.isOpen()) closeLaptop();
  else openLaptop();
}

document.addEventListener('pointerlockchange', () => {
  if (isLocked()) hasEntered = true;
  else keys.clear();
  updateStartOverlay();
});

window.addEventListener('mousemove', (event) => {
  if (!isLocked()) return;
  if (mode === 'walk') {
    player.look(event.movementX, event.movementY);
  } else if (mode === 'scope') {
    const fov = currentFov();
    const perPixel = (fov / Math.max(window.innerHeight, 1)) * 2;
    activeRig?.mount.slew(-event.movementX * perPixel, -event.movementY * perPixel);
  } else {
    if (photo.state === 'exposing') return;
    const fov = LENSES[photo.lens].fov;
    const perPixel = (fov / Math.max(window.innerHeight, 1)) * 2;
    photo.yaw -= event.movementX * perPixel;
    photo.pitch = clamp(photo.pitch - event.movementY * perPixel, -3, 88);
  }
});

window.addEventListener('keydown', (event) => {
  if (event.code === 'Escape') {
    if (isDialogOpen()) {
      closeDialog();
      return;
    }
    if (laptop.isOpen()) {
      closeLaptop();
      return;
    }
  }
  if (isDialogOpen() || laptop.isOpen() || event.repeat) {
    if (event.code === 'Digit1' && laptop.isOpen()) closeLaptop();
    return;
  }

  keys.add(event.code);

  if (event.code === 'KeyE') {
    if (mode === 'scope') {
      exitScope();
    } else if (mode === 'camera') {
      exitCamera();
    } else {
      interact();
    }
    event.preventDefault();
  } else if (event.code === 'KeyF' && mode === 'scope') {
    toggleFinder();
  } else if (event.code === 'KeyR' && mode === 'scope') {
    recordObservation();
  } else if (event.code === 'Space' && mode === 'camera') {
    if (photo.state === 'idle') startExposure();
    else if (photo.state === 'exposing') toast('曝光进行中，可以先离开相机去干别的');
    else toast('这张已经拍完了，按 E 收起相机');
    event.preventDefault();
  } else if (mode === 'camera' && /^Digit[1-4]$/.test(event.code)) {
    applyLens(Number(event.code.slice(5)) - 1);
  } else if (event.code === 'Digit1' && mode === 'walk') {
    toggleLaptop();
  } else if (event.code === 'Digit2' && mode === 'walk') {
    toggleFlashlight();
  }
});

window.addEventListener('keyup', (event) => {
  keys.delete(event.code);
});

window.addEventListener('blur', () => keys.clear());

canvas.addEventListener('click', () => {
  if (!isDialogOpen() && !laptop.isOpen()) requestLock();
});

resumeButton.addEventListener('click', () => {
  requestLock();
  if (!hasEntered) {
    window.setTimeout(() => toast('走到铝箱前按 E，把望远镜取出来'), 500);
  }
});

document.querySelectorAll<HTMLButtonElement>('[data-panel]').forEach((button) => {
  button.addEventListener('click', () => {
    const panel = button.dataset.panel;
    if (panel === 'settings') openSettings();
    if (panel === 'missions') openMissionsPanel(session);
    if (panel === 'log') openLogPanel(session);
  });
});

function openSettings(): void {
  const telescope = currentTelescope();
  openSettingsPanel(
    {
      latitude: state.latitude,
      longitude: state.longitude,
      time: state.time,
      speed: state.speed,
      eyepieceMm: state.eyepieceMm,
      telescopeName: telescope.name,
      apertureMm: telescope.apertureMm,
      focalLengthMm: telescope.focalLengthMm,
    },
    {
      onTimeChange(date): void {
        state.time = date;
      },
      onSpeedChange(speed): void {
        state.speed = speed;
      },
      onEyepieceChange(focalLengthMm): void {
        state.eyepieceMm = focalLengthMm;
      },
      onResetLog(): void {
        session.clearEntries();
        toast('观测日志已清空');
      },
    },
  );
}

setDialogStateListener((open) => {
  if (open) {
    if (isLocked()) document.exitPointerLock();
  } else if (pendingRigRefresh) {
    pendingRigRefresh.mount.refresh();
    pendingRigRefresh = null;
  }
  updateStartOverlay();
});

/* ---------------------------------------------------------------- 主循环 */

function resize(): void {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(height, 1);
  camera.updateProjectionMatrix();
  sky?.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}
window.addEventListener('resize', resize);

const clock = new THREE.Clock();

function animate(): void {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // 相机曝光独立于当前模式：人走开它也继续跑
  if (photo.state === 'exposing') {
    photo.elapsed += dt;
    if (mode === 'camera') {
      const progress = Math.min(1, photo.elapsed / exposureSeconds());
      sky?.setLimitMagnitude(WALK_LIMIT + progress * 0.7);
      sky?.setMilkyWayOpacity(Math.min(1, 0.8 + progress * 0.2));
    }
    if (photo.elapsed >= exposureSeconds()) completeExposure();
  }
  updateCameraStatus(dt);

  if (state.speed > 0) {
    state.time = new Date(state.time.getTime() + dt * state.speed * 1000);
  }

  const jd = toJulianDate(state.time);
  if (sceneMode === 'field') {
    sky?.update(jd, state.latitude, state.longitude);
    moon?.update(jd, state.latitude, state.longitude);
    deepSky?.update(jd, state.latitude, state.longitude);
    meteors?.update(dt);
  }
  world.update(elapsed);
  room.update(elapsed, dt);

  if (mode === 'walk') {
    const locked = isLocked();
    player.update(
      dt,
      {
        forward: locked && (keys.has('KeyW') || keys.has('ArrowUp')),
        back: locked && (keys.has('KeyS') || keys.has('ArrowDown')),
        left: locked && (keys.has('KeyA') || keys.has('ArrowLeft')),
        right: locked && (keys.has('KeyD') || keys.has('ArrowRight')),
        run: locked && (keys.has('ShiftLeft') || keys.has('ShiftRight')),
      },
      sceneMode === 'room' ? room.obstacles : world.obstacles,
      sceneMode === 'room' ? [] : world.boxes,
    );
    player.applyTo(camera);
    if (camera.fov !== 62) camera.fov = 62;
    camera.updateProjectionMatrix();

    // 红光头灯跟着人走，低头能看到脚边的装备
    if (sceneMode === 'field') {
      world.headlamp.position.set(camera.position.x, 1.72, camera.position.z);
      world.headlamp.intensity = 4.2;
    }

    const found = isLocked() ? findNearby() : null;
    if (found !== nearby) {
      nearby = found;
      if (found) {
        promptText.textContent = found.label();
        promptEl.hidden = false;
      } else {
        promptEl.hidden = true;
      }
    } else if (found) {
      promptText.textContent = found.label();
    }
  } else if (mode === 'scope') {
    activeRig?.mount.tick(dt);
    world.headlamp.intensity = 0;
    const [x, y, z] = (activeRig ?? rigs[0]).mount.pointing();
    const { yaw, pitch } = directionToYawPitch(x, y, z);
    camera.position.set(activeRig ? activeRig.x : 0, 1.4, activeRig ? activeRig.z : 0);
    camera.rotation.set(pitch * DEG, yaw * DEG, 0, 'YXZ');
    const fov = currentFov();
    if (Math.abs(camera.fov - fov) > 1e-4) camera.fov = fov;
    camera.updateProjectionMatrix();
    updateScopeHud(dt);
    nearby = null;
  } else {
    // 相机模式
    world.headlamp.intensity = 0;
    camera.position.copy(PHOTO_POS);
    camera.rotation.set(photo.pitch * DEG, photo.yaw * DEG, 0, 'YXZ');
    const fov = LENSES[photo.lens].fov;
    if (Math.abs(camera.fov - fov) > 1e-4) camera.fov = fov;
    camera.updateProjectionMatrix();

    updatePhotoHud(dt);
    nearby = null;
  }

  renderer.render(scene, camera);
}

async function init(): Promise<void> {
  resize();

  try {
    stars = await loadCatalog('./data/stars.6.json');
  } catch {
    toast('星表加载失败，只有太阳系天体可见');
    stars = [];
  }

  sky = new SkyRenderer(stars);
  sky.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  sky.setLimitMagnitude(WALK_LIMIT);
  scene.add(sky.group);

  moon = new MoonRenderer();
  scene.add(moon.group);
  camera.layers.enable(1);

  deepSky = new DeepSkyRenderer(TARGETS);
  deepSky.setVisible(false);
  scene.add(deepSky.group);

  meteors = new MeteorField();
  scene.add(meteors.group);

  // 开局在装备间里，星空先藏起来
  sky.group.visible = false;
  moon.group.visible = false;
  meteors.group.visible = false;

  refreshMissionBanner();
  refreshWallet();
  updateStartOverlay();
  animate();

  toast('开局在装备间：走到铝箱前按 E，把望远镜取出来');
}

void init();
