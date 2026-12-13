import * as THREE from 'three';
import { DEG, equatorialToHorizontal, horizontalToEquatorial, localSiderealTime, toJulianDate } from './core/astro';
import { loadCatalog, type Star } from './core/catalog';
import { resolveOptics, type Eyepiece } from './core/optics';
import { moonState } from './core/moon';
import { SkyRenderer } from './sky/sky';
import { DeepSkyRenderer, MoonRenderer } from './sky/objects';
import { MeteorField } from './sky/meteors';
import { Player } from './game/player';
import { buildWorld } from './game/world';
import {
  EYEPIECES,
  FINDER_FOV_DEG,
  MAIN_OPTICS,
  TelescopeMount,
  altAzFromDirection,
  angleBetween,
  directionFromAltAz,
  directionToYawPitch,
} from './game/telescope';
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
const crosshair = must<HTMLDivElement>('crosshair');
const scopeEl = must<HTMLDivElement>('scope');
const scopeModeEl = must<HTMLSpanElement>('scope-mode');
const scopeTitleEl = must<HTMLSpanElement>('scope-title');
const scopeCoordEl = must<HTMLSpanElement>('scope-distance');
const scopeMetaEl = must<HTMLSpanElement>('scope-meta');
const scopeGuideEl = must<HTMLSpanElement>('scope-guide');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x03060c);

const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 400);
camera.rotation.order = 'YXZ';

const world = buildWorld();
scene.add(world.group);

const player = new Player();
const mount = new TelescopeMount();
const session = new Session();

const assembly: AssemblyState = { setup: mount.setup, installed: false };

function defaultObservingTime(): Date {
  const now = new Date();
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 20, 30, 0);
  if (now.getHours() >= 21) date.setDate(date.getDate() + 1);
  return date;
}

const state = {
  latitude: 26.7,
  longitude: 100.03,
  time: defaultObservingTime(),
  speed: 1,
  eyepieceMm: 25,
};

let mode: 'walk' | 'scope' = 'walk';
let finderMode = false;
let selectedTargetId: string | null = null;
let sky: SkyRenderer | null = null;
let moon: MoonRenderer | null = null;
let deepSky: DeepSkyRenderer | null = null;
let meteors: MeteorField | null = null;
let stars: Star[] = [];
let pendingMountRefresh = false;
let hasEntered = false;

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

function currentEyepiece(): Eyepiece {
  return EYEPIECES.find((item) => item.focalLengthMm === state.eyepieceMm) ?? EYEPIECES[0];
}

function currentFov(): number {
  if (finderMode) return FINDER_FOV_DEG;
  return resolveOptics(MAIN_OPTICS, currentEyepiece()).trueFovDeg;
}

function syncTelescopeStage(): void {
  const setup = assembly.setup;
  let stage = 0;
  if (assembly.installed) {
    stage = 1;
    if (setup.balance > 0.3) stage = 2;
    if (setup.finder > 0.3) stage = 3;
  }
  world.setAssemblyStage(stage);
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
  id: 'telescope' | 'table' | 'board' | 'notebook';
  x: number;
  z: number;
  label(): string;
}

const interactables: Interactable[] = [
  {
    id: 'telescope',
    x: 0,
    z: 0,
    label: () =>
      assembly.installed
        ? mount.calibrated
          ? '使用望远镜（进入目镜）'
          : '继续校准望远镜'
        : '装配望远镜',
  },
  { id: 'table', x: 3.1, z: 2.2, label: () => '查看星图' },
  { id: 'board', x: -3.4, z: 2.0, label: () => '查看社团任务' },
  { id: 'notebook', x: -1.5, z: 3.0, label: () => '翻阅观测日志' },
];

let nearby: Interactable | null = null;

function findNearby(): Interactable | null {
  const view = player.viewDirection();
  let best: Interactable | null = null;
  let bestDistance = Infinity;

  for (const item of interactables) {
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
  switch (nearby.id) {
    case 'telescope':
      if (assembly.installed && mount.calibrated) {
        enterScope();
      } else {
        openAssembly();
      }
      break;
    case 'table':
      openStarChart();
      break;
    case 'board':
      openMissionsPanel(session);
      break;
    case 'notebook':
      openLogPanel(session);
      break;
  }
}

function openAssembly(): void {
  openAssemblyPanel(assembly, {
    onChange(): void {
      syncTelescopeStage();
      pendingMountRefresh = true;
    },
    onFinish(): void {
      syncTelescopeStage();
      mount.refresh();
      pendingMountRefresh = false;
      if (session.complete('setup')) {
        toast('任务完成：望远镜架好了', true);
        refreshMissionBanner();
      }
    },
  });
}

function openStarChart(): void {
  const jd = toJulianDate(state.time);
  const pointing = mount.pointing();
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

function enterScope(): void {
  if (mode === 'scope') return;
  mode = 'scope';
  finderMode = false;
  world.telescope.visible = false;
  scopeEl.hidden = false;
  crosshair.hidden = true;
  promptEl.hidden = true;
  deepSky?.setVisible(true);
  sky?.setLimitMagnitude(6.4);
  requestLock();
}

function exitScope(): void {
  if (mode === 'walk') return;
  mode = 'walk';
  world.telescope.visible = true;
  scopeEl.hidden = true;
  crosshair.hidden = false;
  deepSky?.setVisible(false);
  sky?.setLimitMagnitude(6.2);

  // 退出目镜时把视角转向刚才的观测方向，不至于一下子找不到北
  const [x, y, z] = mount.pointing();
  const { yaw, pitch } = directionToYawPitch(x, y, z);
  player.yaw = yaw * DEG;
  player.pitch = Math.max(-0.5, Math.min(0.7, pitch * DEG));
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
  const pointing = mount.pointing();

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

  const optics = resolveOptics(MAIN_OPTICS, currentEyepiece());
  session.addEntry({
    targetId: best.target.id,
    targetName: best.target.name,
    catalog: best.target.catalog,
    kind: kindLabel(best.target.kind),
    isoTime: state.time.toISOString(),
    site: `${state.latitude.toFixed(1)}°N ${state.longitude.toFixed(1)}°E`,
    gear: `${MAIN_OPTICS.apertureMm} mm 反射镜 · ${state.eyepieceMm} mm 目镜 · ${optics.magnification.toFixed(0)}×`,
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

  const optics = resolveOptics(MAIN_OPTICS, currentEyepiece());
  scopeModeEl.textContent = finderMode ? '寻星镜' : `主镜 ${state.eyepieceMm} mm`;
  scopeMetaEl.textContent = finderMode
    ? '视场 6.00° · 粗对准用'
    : `${optics.magnification.toFixed(0)}× · 视场 ${optics.trueFovDeg.toFixed(2)}°`;

  const pointing = mount.pointing();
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
  startOverlay.hidden = locked || isDialogOpen();
  resumeButton.textContent = hasEntered ? '继续观测' : '进入观测点';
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
  } else {
    const fov = currentFov();
    const perPixel = (fov / Math.max(window.innerHeight, 1)) * 2;
    mount.slew(-event.movementX * perPixel, -event.movementY * perPixel);
  }
});

window.addEventListener('keydown', (event) => {
  if (event.code === 'Escape' && isDialogOpen()) {
    closeDialog();
    return;
  }
  if (isDialogOpen() || event.repeat) return;

  keys.add(event.code);

  if (event.code === 'KeyE') {
    if (mode === 'scope') {
      exitScope();
    } else {
      interact();
    }
    event.preventDefault();
  } else if (event.code === 'KeyF' && mode === 'scope') {
    toggleFinder();
  } else if (event.code === 'KeyR' && mode === 'scope') {
    recordObservation();
  }
});

window.addEventListener('keyup', (event) => {
  keys.delete(event.code);
});

window.addEventListener('blur', () => keys.clear());

canvas.addEventListener('click', () => {
  if (!isDialogOpen()) requestLock();
});

resumeButton.addEventListener('click', () => {
  requestLock();
  if (!hasEntered) {
    window.setTimeout(() => toast('走到三脚架旁边按 E，开始装配望远镜'), 500);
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
  openSettingsPanel(
    {
      latitude: state.latitude,
      longitude: state.longitude,
      time: state.time,
      speed: state.speed,
      eyepieceMm: state.eyepieceMm,
    },
    {
      onLocationChange(latitude, longitude): void {
        state.latitude = latitude;
        state.longitude = longitude;
      },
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
  } else if (pendingMountRefresh) {
    mount.refresh();
    pendingMountRefresh = false;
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

  if (state.speed > 0) {
    state.time = new Date(state.time.getTime() + dt * state.speed * 1000);
  }

  const jd = toJulianDate(state.time);
  sky?.update(jd, state.latitude, state.longitude);
  moon?.update(jd, state.latitude, state.longitude);
  deepSky?.update(jd, state.latitude, state.longitude);
  meteors?.update(dt);
  world.update(elapsed);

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
      world.obstacles,
    );
    player.applyTo(camera);
    if (camera.fov !== 62) camera.fov = 62;
    camera.updateProjectionMatrix();

    // 红光头灯跟着人走，低头能看到脚边的装备
    world.headlamp.position.set(camera.position.x, 1.72, camera.position.z);
    world.headlamp.intensity = 4.2;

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
  } else {
    mount.tick(dt);
    world.headlamp.intensity = 0;
    const [x, y, z] = mount.pointing();
    const { yaw, pitch } = directionToYawPitch(x, y, z);
    camera.position.set(0, 1.4, 0);
    camera.rotation.set(pitch * DEG, yaw * DEG, 0, 'YXZ');
    const fov = currentFov();
    if (Math.abs(camera.fov - fov) > 1e-4) camera.fov = fov;
    camera.updateProjectionMatrix();
    updateScopeHud(dt);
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
  sky.setLimitMagnitude(6.2);
  scene.add(sky.group);

  moon = new MoonRenderer();
  scene.add(moon.group);
  camera.layers.enable(1);

  deepSky = new DeepSkyRenderer(TARGETS);
  deepSky.setVisible(false);
  scene.add(deepSky.group);

  meteors = new MeteorField();
  scene.add(meteors.group);

  refreshMissionBanner();
  updateStartOverlay();
  animate();

  toast('按 E 靠近三脚架开始装配望远镜');
}

void init();
