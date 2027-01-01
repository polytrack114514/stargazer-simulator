import * as THREE from 'three';
import { DEG, clamp, equatorialToHorizontal, horizontalToEquatorial, localSiderealTime, toJulianDate } from './core/astro';
import { loadCatalog, type Star } from './core/catalog';
import { resolveOptics, type Eyepiece } from './core/optics';
import { angularSeparation, moonPhaseName, moonState, sunEquatorial } from './core/moon';
import { formatLunarCoordinates, lunarFeatureAt } from './core/lunar';
import { planetState, type PlanetId } from './core/planets';
import { SkyRenderer } from './sky/sky';
import { DeepSkyRenderer, MoonRenderer, PlanetRenderer, SunRenderer } from './sky/objects';
import { MeteorField } from './sky/meteors';
import { AuroraRenderer } from './sky/aurora';
import { CloudRenderer } from './sky/clouds';
import { RareSky } from './sky/rare';
import { StationCat } from './game/cat';
import { EASTER_EGGS } from './game/easterEggs';
import {
  auroraMultiplier,
  fetchKpIndex,
  kpLabel,
  simulatedKp,
  type KpSample,
} from './game/kpIndex';
import {
  estimatedSunspotNumber,
  fetchSunspotNumber,
  filterLabel,
  nextFilterMode,
  solarNote,
  sunViewAt,
  type SunFilterMode,
} from './game/solar';
import {
  applyTouchLayout,
  loadTouchSettings,
  saveTouchSettings,
  type TouchSettings,
} from './game/touchSettings';
import { SatelliteField } from './sky/satellites';
import { Soundscape } from './audio/soundscape';
import { Player, EYE_HEIGHT } from './game/player';
import { buildWorld, createFlashlight, type CameraRigView, type TelescopeRig, type World } from './game/world';
import { buildRoom, ROOM_POINTS } from './game/room';
import { LIGHT_POLLUTION_SOURCE, LOCATIONS, type LocationId } from './game/locations';
import { sampleBlackMarble, type BlackMarbleSample } from './game/blackMarble';
import {
  EYEPIECES,
  FINDER_FOV_DEG,
  TelescopeMount,
  altAzFromDirection,
  angleBetween,
  directionFromAltAz,
  directionToYawPitch,
  yawPitchToDirection,
} from './game/telescope';
import {
  TELESCOPES,
  findTelescope,
  typeLabel,
  type TelescopeSpec,
} from './game/telescopes';
import { Laptop, ACCESSORIES, likesFor, tipFor } from './ui/laptop';
import { CAMERAS, findCamera, type CameraSpec } from './game/cameras';
import { bountyForEntry } from './game/bounties';
import { CODEX_MILESTONES, commissionForEntry, commissionsForDate, localDateKey } from './game/commissions';
import { eventBonusOf, getTonightEvents, meteorRateOf, type SkyEvent } from './game/events';
import { DAILY_PICK_REWARD, evaluatePhoto } from './game/photography';
import { decoratePhoto, listAlbumPhotos, saveAlbumPhoto, type PhotoMeta } from './game/album';
import type { PhotoExifData } from './game/exif';
import { buildTonightPlan } from './game/planning';
import { QUALITY_PROFILES, loadQuality, saveQuality, type QualityLevel } from './game/quality';
import { loadIssTle, nextIssPass, predictIssPasses, type IssPass } from './game/issPasses';
import { ACHIEVEMENTS, type AchievementStats } from './game/achievements';
import { formatCountdown, nearestEvent } from './game/countdown';
import {
  fetchLiveWeather,
  simulatedWeatherAt,
  weatherFromForecast,
  type WeatherForecast,
  type WeatherInfo,
} from './game/weather';
import {
  extinctionCoefficient,
  extinctionMagnitudes,
  refractionArcmin,
  refractionFactor,
} from './game/atmosphere';
import { DarkAdaptation, LIGHT_MODE_LABEL } from './game/vision';
import { LightPollutionModel } from './game/lightPollution';
import { DEEP_SKY_IDS, TARGETS, findTarget, kindLabel, type SkyTarget } from './game/targets';
import { MISSIONS, Session, type LogEntry } from './game/session';
import {
  closeDialog,
  isDialogOpen,
  openDialog,
  openLogPanel,
  openMissionsPanel,
  openSettingsPanel,
  openStarChartPanel,
  setDialogStateListener,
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
const startSubEl = must<HTMLParagraphElement>('start-sub');
const promptEl = must<HTMLDivElement>('prompt');
const promptText = must<HTMLSpanElement>('prompt-text');
const guideEl = must<HTMLDivElement>('guide');
const guideStepEl = must<HTMLSpanElement>('guide-step');
const guideTitleEl = must<HTMLElement>('guide-title');
const guideTextEl = must<HTMLParagraphElement>('guide-text');
const guideCloseButton = must<HTMLButtonElement>('guide-close');
const toastEl = must<HTMLDivElement>('toast');
const eggToastEl = must<HTMLDivElement>('egg-toast');
const eggToastName = must<HTMLElement>('egg-toast-name');
const missionText = must<HTMLSpanElement>('mission-text');
const walletValue = must<HTMLSpanElement>('wallet-value');
const clockValue = must<HTMLSpanElement>('clock-value');
const crosshair = must<HTMLDivElement>('crosshair');
const scopeEl = must<HTMLDivElement>('scope');
const scopeModeEl = must<HTMLSpanElement>('scope-mode');
const scopeTitleEl = must<HTMLSpanElement>('scope-title');
const scopeCoordEl = must<HTMLSpanElement>('scope-distance');
const scopeMetaEl = must<HTMLSpanElement>('scope-meta');
const scopeGuideEl = must<HTMLSpanElement>('scope-guide');
const scopeImageRow = must<HTMLDivElement>('scope-image-row');
const scopeImageSource = must<HTMLAnchorElement>('scope-image-source');
const scopeImageStatus = must<HTMLSpanElement>('scope-image-status');
const scopeImageRetry = must<HTMLButtonElement>('scope-image-retry');
const photoImageRow = must<HTMLDivElement>('photo-image-row');
const photoImageSource = must<HTMLAnchorElement>('photo-image-source');
const photoEl = must<HTMLDivElement>('photo');
const photoLensEl = must<HTMLSpanElement>('photo-lens');
const photoExifEl = must<HTMLSpanElement>('photo-exif');
const photoStatusEl = must<HTMLSpanElement>('photo-status');
const photoTrailsEl = must<HTMLSpanElement>('photo-trails');
const photoFillEl = must<HTMLDivElement>('photo-fill');
const cameraStatusEl = must<HTMLDivElement>('camera-status');
const cameraStatusText = must<HTMLSpanElement>('camera-status-text');
const fadeEl = must<HTMLDivElement>('fade');
const loaderEl = must<HTMLDivElement>('loader');
const weatherChip = must<HTMLSpanElement>('weather-chip');
const visionChip = must<HTMLSpanElement>('vision-chip');
const eventChip = must<HTMLSpanElement>('event-chip');
const binocularEl = must<HTMLDivElement>('binocular');
const binocularTitleEl = must<HTMLSpanElement>('binocular-title');
const binocularCoordEl = must<HTMLSpanElement>('binocular-coord');
const binocularGuideEl = must<HTMLSpanElement>('binocular-guide');

/** 触屏设备：用虚拟摇杆和屏幕按钮代替键鼠 */
const isTouchDevice =
  window.matchMedia('(pointer: coarse)').matches ||
  (navigator.maxTouchPoints > 0 && window.matchMedia('(hover: none)').matches);
if (isTouchDevice) {
  document.body.classList.add('touch');
}
document.body.dataset.mode = 'walk';

/** 画质档位：手机默认流畅，桌面默认高清，可在设置里切换 */
let qualityLevel: QualityLevel = loadQuality(isTouchDevice ? 'low' : 'high');

/** 渲染分辨率上限按画质档位限制 */
const renderPixelRatio = (): number =>
  Math.min(window.devicePixelRatio || 1, QUALITY_PROFILES[qualityLevel].pixelRatio);

let renderer: THREE.WebGLRenderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: qualityLevel !== 'low',
    powerPreference: 'high-performance',
    // 拍照需要在快门结束时读回画面
    preserveDrawingBuffer: true,
  });
} catch (error) {
  // 移动端有时会因为省电模式 / 隐私限制拿不到 WebGL，给出明确提示而不是一直转圈
  const ring = loaderEl.querySelector<HTMLElement>('.loader-ring');
  if (ring) ring.style.display = 'none';
  const title = loaderEl.querySelector<HTMLElement>('.loader-title');
  if (title) title.textContent = '浏览器没有可用的 3D 画面';
  const sub = loaderEl.querySelector<HTMLElement>('.loader-sub');
  if (sub) {
    sub.textContent = '请换用最新版 Chrome / Safari，并关闭省电模式或隐私限制后刷新重试';
  }
  throw error;
}
renderer.setPixelRatio(renderPixelRatio());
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

const session = new Session();

// 三个观测点各建一套场地，旅行时直接切换；所在地从存档恢复
const worlds: Record<LocationId, World> = {
  lijiang: buildWorld('lijiang'),
  greenland: buildWorld('greenland'),
  desert: buildWorld('desert'),
};
let currentLocation: LocationId = session.location;
let world: World = worlds[currentLocation];

scene.add(worlds.lijiang.group, worlds.greenland.group, worlds.desert.group);
for (const id of Object.keys(worlds) as LocationId[]) worlds[id].group.visible = false;

const room = buildRoom();
scene.add(room.group);
room.group.visible = true;

/** 观测站常驻猫：夜里在小屋台阶边仰头看星星 */
const stationCat = new StationCat();
stationCat.setGift(session.hasEgg('cat-gift'));
scene.add(stationCat.group);
stationCat.group.visible = false;

const player = new Player();
player.position.set(ROOM_POINTS.spawn.x, 0, ROOM_POINTS.spawn.z);
player.yaw = Math.PI;
player.pitch = -0.08;
player.setRectBounds(room.bounds);

/** 场地上的一台望远镜及其运行时状态 */
interface Rig {
  id: string;
  spec: TelescopeSpec;
  view: TelescopeRig;
  mount: TelescopeMount;
  state: 'placed' | 'assembled';
  x: number;
  z: number;
  rotation: number;
  assembling: boolean;
}

const rigs: Rig[] = [];
let activeRig: Rig | null = null;

/** 没有望远镜时的备用赤道仪，给星图 / HUD 一个默认指向 */
const spareMount = new TelescopeMount();

function aimingMount(): TelescopeMount {
  return activeRig?.mount ?? rigs[0]?.mount ?? spareMount;
}

/** 在指定位置立起一台望远镜 */
function createRig(
  spec: TelescopeSpec,
  x: number,
  z: number,
  rotation: number,
  assembled: boolean,
  aim?: { yaw: number; pitch: number },
): Rig {
  const view = world.addTelescope(spec, x, z, rotation);
  const mount = new TelescopeMount();
  const rig: Rig = {
    id: spec.id,
    spec,
    view,
    mount,
    state: assembled ? 'assembled' : 'placed',
    x,
    z,
    rotation,
    assembling: false,
  };
  if (assembled) {
    const yaw = aim?.yaw ?? 0;
    const pitch = aim?.pitch ?? 35;
    mount.aimYaw = yaw;
    mount.aimPitch = pitch;
    world.setRigStage(spec.id, 6);
    view.setAim(yaw, pitch);
  }
  rigs.push(rig);
  return rig;
}

/** 把赤道仪的当前指向同步到镜筒模型上 */
function applyRigAim(rig: Rig): void {
  const [x, y, z] = rig.mount.pointing();
  const { yaw, pitch } = directionToYawPitch(x, y, z);
  rig.view.setAim(yaw, pitch);
}

/** 记录望远镜当前指向，读档后镜筒还停在这个方向 */
function saveRigDeployment(rig: Rig): void {
  const [x, y, z] = rig.mount.pointing();
  const { yaw, pitch } = directionToYawPitch(x, y, z);
  session.setDeployment(rig.id, {
    x: rig.x,
    z: rig.z,
    rotation: rig.rotation,
    state: rig.state,
    aimYaw: yaw,
    aimPitch: pitch,
  });
}

/** 已拥有但还装在铝箱里的望远镜 */
function packedSpecs(): TelescopeSpec[] {
  return TELESCOPES.filter((spec) => {
    if (!session.isOwned(spec.id)) return false;
    const deployment = session.getDeployment(spec.id);
    return !deployment || deployment.state === 'packed';
  });
}

/** 铝箱在场地上的位置 */
const fieldCase = { visible: false, x: 0, z: 0, rotation: 0 };

/**
 * 默认观测时刻：当前时间（观测站在云南丽江高美古，本机时钟为中国时区时即北京时间）。
 * 星空按这一时刻实时推进，不再提供快进。
 */
function defaultObservingTime(): Date {
  return new Date();
}

const state = {
  latitude: LOCATIONS[currentLocation].latitude,
  longitude: LOCATIONS[currentLocation].longitude,
  time: defaultObservingTime(),
  eyepieceMm: 25,
  telescopeId: 'newton150',
  cameraId: 'stock',
};

let mode: 'walk' | 'scope' | 'camera' = 'walk';
let sceneMode: 'room' | 'field' = 'room';
let finderMode = false;
/** 双筒镜模式：步行状态下举起 7×50 双筒镜巡天 */
let binocularOn = false;
/** 偶发事件计时与临时极光增强 */
let ambientTimer = 50 + Math.random() * 50;
let auroraBoostUntil = 0;

/** GoTo 自动寻星：先切到寻星镜，再平滑转向目标 */
let gotoTween: {
  targetId: string;
  targetName: string;
  elapsed: number;
  duration: number;
  fromYaw: number;
  fromPitch: number;
  toYaw: number;
  toPitch: number;
} | null = null;
let selectedTargetId: string | null = null;
let sky: SkyRenderer | null = null;
let moon: MoonRenderer | null = null;
let sunView: SunRenderer | null = null;
let planetView: PlanetRenderer | null = null;
let deepSky: DeepSkyRenderer | null = null;
const REAL_IMAGE_SETTING = 'stargazer-real-deep-sky-images';
let realDeepSkyImages = window.localStorage.getItem(REAL_IMAGE_SETTING) !== 'off';
let scopeImageTargetId: string | null = null;
let scopeImageUrl: string | null = null;
const imageStatuses = new Map<string, 'loading' | 'loaded' | 'error'>();
let meteors: MeteorField | null = null;
let aurora: AuroraRenderer | null = null;
let satellites: SatelliteField | null = null;
let rareSky: RareSky | null = null;
let moonAltitude = -90;
let moonAzimuth = 0;
let tripodShake = 0;
let tripodTapCooldown = 0;
let lastCatNotice = 0;
let greenFlashChecked = '';
let lastFestivalToast = '';
const PHOTO_COUNT_KEY = 'stargazer.photo.count';
const EGG42_KEY = 'stargazer.egg42';
let photoCount = Number(window.localStorage.getItem(PHOTO_COUNT_KEY) ?? '0') || 0;
let pumpkin: THREE.Group | null = null;
let campfire: {
  group: THREE.Group;
  light: THREE.PointLight;
  flame: THREE.Sprite;
  flameMaterial: THREE.SpriteMaterial;
} | null = null;
/** 薄雾强度 0–1，随湿度、风速缓慢起伏 */
let mist = 0;
/** 流星许愿：下一颗应验火流星的倒计时 */
let wishTimer = 0;
let lastWishDate = '';
/** 守夜累计时长（秒），从入夜一直待在户外才计入 */
let nightWatchSeconds = 0;
let christmasTree: THREE.Group | null = null;
let lastSunHaloDate = '';
let lastBloodMoonDate = '';
let lastOccultationKey = '';
let lastIssWaveAt = 0;
let lastLandingSite = '';
let fireworksCanvas: HTMLCanvasElement | null = null;
let fireworksFrame = 0;
let fireworksActive = false;
let stars: Star[] = [];
let hasEntered = false;

/** 月光把夜空提亮的程度，0 无月 – 1 满月高悬 */
let glare = 0;
let glareTimer = 0;

/** 白昼程度 0–1，以及当前的太阳高度 / 方位（度） */
let daylight = 0;
let sunAltitude = -90;
let sunAzimuth = 0;

/** 2× 巴洛镜是否接在目镜前 */
let barlowOn = false;

/** 人眼暗适应与红光 / 白光照明 */
const vision = new DarkAdaptation();
/** 随时间与周边灯光渐变的动态光害 */
const lightPollutionModel = new LightPollutionModel();
let dynamicPollution = lightPollutionModel.update(
  0,
  0,
  currentLocation,
  LOCATIONS[currentLocation].sqm,
  new Date().getHours() + new Date().getMinutes() / 60,
  0,
  LOCATIONS[currentLocation].bortle,
  0,
);
/** 当前方向的大气折射（度）与消光系数 */
let pointingRefractionDeg = 0;
let pointingExtinction = 0;
let visionHudTimer = 0;

/** 当前地点的天气与今晚天象 */
let weather: WeatherInfo = simulatedWeatherAt(currentLocation, new Date());
let skyEvents: SkyEvent[] = getTonightEvents(new Date(), currentLocation);
let eventBonus = 1;
let meteorRate = 1;
let skyInfoTimer = 0;
/** 实时天气预报（Open-Meteo），拉取失败时回退到离线模拟 */
let liveForecast: WeatherForecast | null = null;
let liveWeatherRequestId = 0;
/** 上一次天气请求还没回来时不再叠加新请求 */
let liveWeatherPending = false;
let weatherRefreshTimer = 600;
/** NASA GIBS VIIRS Black Marble 夜光采样 */
let blackMarble: BlackMarbleSample | null = null;
let blackMarbleRequestId = 0;
let blackMarbleRefreshTimer = 6 * 3600;

/** 动态云层、地磁活动与太阳观测 */
let clouds: CloudRenderer | null = null;
let lastOcclusion = 0;
let lastCloudGapToast = -120;
let lastSunWarning = 0;
let kp: KpSample = simulatedKp();
let kpRefreshTimer = 900;
let sunFilter: SunFilterMode = 'none';
let sunspots = estimatedSunspotNumber();
let sunspotsLive = false;
let sunspotRefreshTimer = 6 * 3600;
const touchSettings: TouchSettings = loadTouchSettings();
applyTouchLayout(touchSettings);

/** 真实 ISS 过境预报 */
let issPasses: IssPass[] = [];
let issPassStartedAt = 0;
let issForecastRequestId = 0;
/** 过境预报按 48 小时窗口滚动更新，避免长时间游玩后窗口气用完 */
let issRefreshTimer = 1800;

/** 正在叠加的照片（多帧堆栈） */
let photoStack: { entryId: string; frames: number; lensIndex: number; grade: string } | null = null;

const sound = new Soundscape();

/** 装备间的进度 */
const roomState = { opened: false };

/** 暗夜肉眼极限星等；月光会把它压暗 */
const NAKED_EYE_LIMIT = 6.8;
/** 目镜里的星等上限，避免要求超出星表太多 */
const MAX_SCOPE_LIMIT = 15.2;

const LENSES = [
  { mm: 8, fov: 112, label: '8 mm 全天', seconds: 30 },
  { mm: 25, fov: 51, label: '25 mm', seconds: 45 },
  { mm: 50, fov: 27, label: '50 mm', seconds: 60 },
  { mm: 85, fov: 16, label: '85 mm', seconds: 90 },
];

/** 7×50 双筒镜的视场 */
const BINOCULAR_FOV = 7.5;

/** 场地上的一台相机（各自有独立三脚架与取景方向） */
interface CameraUnit {
  id: string;
  spec: CameraSpec;
  view: CameraRigView;
  x: number;
  z: number;
  rotation: number;
  yaw: number;
  pitch: number;
}

const cameraUnits: CameraUnit[] = [];
let activeCameraUnit: CameraUnit | null = null;

/** 把一台相机架到场地空位上 */
function addCameraUnit(spec: CameraSpec): CameraUnit {
  const view = world.addCameraRig(spec.id);
  const unit: CameraUnit = {
    id: spec.id,
    spec,
    view,
    x: view.x,
    z: view.z,
    rotation: view.rotation,
    yaw: THREE.MathUtils.radToDeg(view.rotation),
    pitch: 40,
  };
  cameraUnits.push(unit);
  return unit;
}

/** 相机状态：镜头、曝光进度。曝光可以离开相机继续跑。 */
const photo = {
  lens: 2,
  state: 'idle' as 'idle' | 'exposing' | 'ready',
  elapsed: 0,
  /** 正在用 / 正在曝光的那台相机 */
  unit: null as CameraUnit | null,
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

const eggDefinitions = new Map(EASTER_EGGS.map((egg) => [egg.id, egg]));
const eggToastQueue: string[] = [];
let eggToastTimer = 0;
let eggToastHideTimer = 0;

function showNextEggToast(): void {
  const name = eggToastQueue[0];
  if (!name) {
    eggToastEl.classList.remove('show');
    eggToastHideTimer = window.setTimeout(() => {
      if (eggToastQueue.length === 0) eggToastEl.hidden = true;
    }, 320);
    return;
  }
  eggToastName.textContent = name;
  eggToastEl.hidden = false;
  eggToastEl.classList.remove('show');
  // 强制重排，保证连续解锁时每次都能重新播放淡入
  void eggToastEl.offsetWidth;
  eggToastEl.classList.add('show');
  sound.eggUnlock();
  window.clearTimeout(eggToastTimer);
  eggToastTimer = window.setTimeout(() => {
    eggToastEl.classList.remove('show');
    eggToastHideTimer = window.setTimeout(() => {
      eggToastQueue.shift();
      if (eggToastQueue.length > 0) showNextEggToast();
      else eggToastEl.hidden = true;
    }, 320);
  }, 3800);
}

/** 首次发现彩蛋时记录并弹出独立的金色提示条；重复发现不再提示 */
function notifyEgg(id: string): boolean {
  if (!session.discoverEgg(id)) return false;
  const wasEmpty = eggToastQueue.length === 0;
  eggToastQueue.push(eggDefinitions.get(id)?.name ?? id);
  if (EASTER_EGGS.every((egg) => session.hasEgg(egg.id)) && session.unlockEggBadge()) {
    eggToastQueue.push('称号 · 星空收藏家');
  }
  if (wasEmpty) {
    window.clearTimeout(eggToastHideTimer);
    showNextEggToast();
  }
  return true;
}

function refreshMissionBanner(): void {
  const next = MISSIONS.find((mission) => !session.isComplete(mission.id));
  missionText.textContent = next ? next.title : '今晚的清单全部完成，继续自由观测吧';
}

function refreshWallet(): void {
  walletValue.textContent = `¥ ${session.money.toLocaleString('zh-CN')}`;
}

/** 只有在步行状态、且没举着双筒镜时才拿着照明灯 */
function applyFlashlight(): void {
  const lightMode = vision.lightMode;
  const active = lightMode !== 'off' && mode === 'walk' && !binocularOn;
  const red = lightMode === 'red';
  flashlight.group.visible = active;
  flashlight.spot.visible = active;
  flashlight.spot.color.setHex(red ? 0xff3b2f : 0xffe8c8);
  flashlight.spot.intensity = active ? (red ? 95 : 240) : 0;
  (flashlight.lens.material as THREE.MeshBasicMaterial).color.setHex(red ? 0xff5b48 : 0xfff2d6);
}

function cycleFlashlight(): void {
  const lightMode = vision.cycleLight();
  applyFlashlight();
  applySkyLimit();
  updateDeepSkyContrast();
  if (lightMode === 'red') toast('切换为观星红光：几乎不破坏暗适应');
  else if (lightMode === 'white') toast('切换为白光：会迅速破坏暗适应，暗星暂时变少');
  else toast('关闭照明：眼睛开始重新适应黑暗');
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
  const telescope = currentTelescope();
  return resolveOptics(
    {
      apertureMm: telescope.apertureMm,
      focalLengthMm: telescope.focalLengthMm * (barlowOn ? 2 : 1),
    },
    currentEyepiece(),
  );
}

function currentFov(): number {
  if (finderMode) return FINDER_FOV_DEG;
  return currentOptics().trueFovDeg;
}

/** 当前视场中心的单位方向：目镜、相机、双筒与步行各自取自己的指向。 */
function pointingDirection(): [number, number, number] {
  if (mode === 'scope') return aimingMount().pointing();
  if (mode === 'camera' && activeCameraUnit) {
    return yawPitchToDirection(activeCameraUnit.yaw, activeCameraUnit.pitch);
  }
  const cosPitch = Math.cos(player.pitch);
  return [-Math.sin(player.yaw) * cosPitch, Math.sin(player.pitch), -Math.cos(player.yaw) * cosPitch];
}

/**
 * 当前方向上的有效云量：一半来自逐小时预报的平均云量，一半来自飘过的云团。
 * 于是多云的夜里也会出现几十秒到几分钟的云隙，等一等就能拍到目标。
 */
function cloudOcclusion(): number {
  const local = clouds?.occlusionAt(pointingDirection()) ?? weather.cloud * 0.6;
  return Math.max(0, Math.min(1, weather.cloud * 0.55 + local * 0.45));
}

/** 云层遮挡带来的成片质量损失。 */
function conditionPenalty(): number {
  return Math.max(0, Math.min(1, cloudOcclusion() * 0.6));
}

/** 月光有多亮：满月当空最亮，落山后归零。 */
function computeGlare(): number {
  const jd = toJulianDate(state.time);
  const lunar = moonState(jd);
  const lst = localSiderealTime(jd, state.longitude);
  const horizontal = equatorialToHorizontal(lunar.ra, lunar.dec, lst, state.latitude);
  const altitude = clamp((horizontal.altitude + 2) / 30, 0, 1);
  return Math.pow(lunar.phase, 2.2) * altitude * (1 - daylight);
}

/** VIIRS 夜光采样带来的额外光污染修正，0 为没有数据或无人工灯光 */
function viirsPenalty(): number {
  if (!blackMarble || blackMarble.location !== currentLocation) return 0;
  return clamp(Math.log10(1 + blackMarble.warmMean * 10) * 0.16, 0, 0.35);
}

/** 光污染对肉眼极限星等的影响：由天顶亮度、VIIRS 夜光与动态灯光共同换算。 */
function lightPollutionBoost(): number {
  return dynamicPollution.magPenalty;
}

/** 光污染对深空反差的影响，0 接近无影响，越大越亮。 */
function lightPollutionGlow(): number {
  return dynamicPollution.glow;
}

/** 各观测模式独立的视觉画像：肉眼偏灰暗、双筒过渡、目镜有色彩、相机长曝光还原真实星色。 */
function observationProfile(): {
  saturation: number;
  scotopic: number;
  exposure: number;
  milkyWay: number;
  colorGain: number;
  label: string;
} {
  const scotopicBase = (1 - vision.level) * 0.9;
  if (mode === 'camera') {
    const progress = photo.state === 'exposing'
      ? Math.min(1, photo.elapsed / exposureSeconds())
      : photo.state === 'ready' ? 1 : 0;
    return {
      saturation: 1.05,
      scotopic: 0,
      exposure: progress,
      milkyWay: 0.9 + progress * 0.35,
      colorGain: 0.7 + progress * 0.4,
      label: progress > 0 ? '长曝光 · 真实色彩' : '相机取景',
    };
  }
  if (mode === 'scope') {
    return {
      saturation: 0.74,
      scotopic: scotopicBase * 0.2,
      exposure: 0,
      milkyWay: 1.0,
      colorGain: 0.92,
      label: '目镜目视 · 色彩偏淡',
    };
  }
  if (binocularOn) {
    return {
      saturation: 0.55,
      scotopic: scotopicBase * 0.45,
      exposure: 0,
      milkyWay: 0.9,
      colorGain: 0.78,
      label: '双筒目视 · 低反差',
    };
  }
  return {
    saturation: 0.32,
    scotopic: scotopicBase,
    exposure: 0,
    milkyWay: 0.72,
    colorGain: 0.56,
    label: '肉眼 · 灰暗无彩色',
  };
}

/** 肉眼能看到的极限星等：暗适应、满月、白天、云量、低空消光和光污染都会压低它。 */
function nakedLimit(): number {
  const base = NAKED_EYE_LIMIT + lightPollutionBoost() - vision.magnitudePenalty;
  return Math.max(
    -3,
    base - glare * 2.8 - cloudOcclusion() * 2.6 - pointingExtinction - mist * 0.8 - daylight * 16,
  );
}

/** 7×50 双筒镜的极限星等，比肉眼多一截，但远不如望远镜。 */
function binocularLimit(): number {
  const base = Math.min(10.4, 2.7 + 5 * Math.log10(50)) + lightPollutionBoost() * 0.6 - vision.magnitudePenalty * 0.35;
  return Math.max(
    -3,
    base - glare * 2.2 - cloudOcclusion() * 2.0 - pointingExtinction * 0.8 - mist * 0.6 - daylight * 16,
  );
}

/** 目镜里的极限星等由口径决定，再被月光、日光与云团修正。 */
function scopeLimit(): number {
  const base = Math.min(currentOptics().limitingMagnitude, MAX_SCOPE_LIMIT) - vision.magnitudePenalty * 0.12;
  return Math.max(
    -3,
    base - glare * 2.2 - cloudOcclusion() * 2.0 - pointingExtinction * 0.6 - mist * 0.5 - daylight * 16,
  );
}

/** 银河的显示强度：云量、月光、光污染和观测模式都会影响它。 */
function milkyWayOpacity(): number {
  const base = 0.8 + lightPollutionBoost() * 0.25;
  return Math.max(
    0.05,
    base *
      observationProfile().milkyWay *
      (1 - cloudOcclusion() * 0.7) *
      (1 - glare * 0.3) *
      (1 - mist * 0.5),
  );
}

/** 把当下该看到的星等与观测模式色彩交给画面。 */
function applySkyLimit(): void {
  if (!sky) return;
  const profile = observationProfile();
  sky.setVisualProfile({
    saturation: profile.saturation,
    scotopic: profile.scotopic,
    exposure: profile.exposure,
  });
  if (binocularOn) {
    sky.setLimitMagnitude(binocularLimit());
  } else if (mode === 'scope') {
    sky.setLimitMagnitude(scopeLimit());
  } else if (mode === 'camera' && photo.state === 'exposing') {
    const progress = Math.min(1, photo.elapsed / exposureSeconds());
    // 相机传感器不受人眼暗适应影响，随曝光时间累积暗星
    sky.setLimitMagnitude(nakedLimit() + vision.magnitudePenalty + progress * 2.0);
  } else {
    sky.setLimitMagnitude(nakedLimit());
  }
  sky.setMilkyWayOpacity(milkyWayOpacity());
}

/** 刷新当前方向的大气折射、消光与光害，并同步着色器参数。 */
function updateAtmosphere(): void {
  const pointing = pointingDirection();
  const alt = altAzFromDirection(pointing[0], pointing[1], pointing[2]).altitude;
  const effectiveTransparency = clamp(weather.transparency * (1 - mist * 0.35), 0.05, 1);
  pointingRefractionDeg = refractionArcmin(alt, weather.temperatureC ?? 10) / 60;
  pointingExtinction = extinctionMagnitudes(alt, effectiveTransparency, cloudOcclusion());
  sky?.setAtmosphere({
    seeing: weather.seeing,
    extinctionScale: extinctionCoefficient(effectiveTransparency, cloudOcclusion()) + mist * 0.1,
    refractionScale: refractionFactor(weather.temperatureC ?? 10),
  });
  sky?.setLightPollution(lightPollutionGlow());
  sky?.setMist(mist);
}

/** 深空天体的可见度跟着口径、月光、消光和观测模式走；双筒镜按 50 mm 口径算。 */
function updateDeepSkyContrast(): void {
  const profile = observationProfile();
  deepSky?.setContrast({
    apertureMm: binocularOn ? 50 : currentTelescope().apertureMm,
    skyBrightness: clamp(glare + cloudOcclusion() * 0.4 + lightPollutionGlow() + mist * 0.2, 0, 1.3),
    daylight,
    colorSaturation: profile.saturation,
    exposureGain: profile.colorGain,
    extinction: pointingExtinction,
  });
}

/** 拉取当前地点的实时天气；失败时保留离线模拟，不影响游戏 */
async function refreshLiveWeather(force = false): Promise<void> {
  const location = currentLocation;
  if (
    !force &&
    liveForecast &&
    liveForecast.location === location &&
    Date.now() - liveForecast.fetchedAt < 10 * 60_000
  ) {
    return;
  }
  if (liveWeatherPending) return;
  liveWeatherPending = true;
  const requestId = ++liveWeatherRequestId;
  try {
    // 弱网时最多等 8 秒，避免请求一直挂着
    const forecast = await fetchLiveWeather(location, AbortSignal.timeout(8000));
    if (requestId !== liveWeatherRequestId) return;
    if (forecast) liveForecast = forecast;
    if (location === currentLocation) {
      refreshSkyInfo();
      applySkyLimit();
      updateDeepSkyContrast();
      sky?.setMilkyWayOpacity(milkyWayOpacity());
    }
  } finally {
    liveWeatherPending = false;
  }
}

/** 拉取当前地点的 NASA GIBS VIIRS 夜光；失败时保留参考光污染数据 */
async function refreshBlackMarble(): Promise<void> {
  const location = currentLocation;
  const requestId = ++blackMarbleRequestId;
  const sample = await sampleBlackMarble(location);
  if (requestId !== blackMarbleRequestId) return;
  if (!sample || location !== currentLocation) return;
  blackMarble = sample;
  refreshSkyInfo();
  applySkyLimit();
  updateDeepSkyContrast();
  sky?.setMilkyWayOpacity(milkyWayOpacity());
}

/** 拉取 ISS TLE 并在本地推算未来 48 小时的可见过境 */
async function refreshIssForecast(): Promise<void> {
  const requestId = ++issForecastRequestId;
  const tle = await loadIssTle();
  if (requestId !== issForecastRequestId) return;
  if (!tle) {
    issPasses = [];
    return;
  }
  const passes = predictIssPasses(tle, state.latitude, state.longitude, new Date(), 48);
  if (requestId !== issForecastRequestId) return;
  issPasses = passes;
}

/** 拉取 NOAA SWPC 实时 Kp，失败时退回离线估计 */
async function refreshKp(): Promise<void> {
  const sample = await fetchKpIndex(AbortSignal.timeout(8000));
  kp = sample ?? simulatedKp();
  refreshSkyInfo();
}

/** 拉取 NOAA SWPC 实测太阳黑子数，失败时继续用 11 年周期近似 */
async function refreshSunspots(): Promise<void> {
  const value = await fetchSunspotNumber(AbortSignal.timeout(8000));
  if (value === null) return;
  sunspots = value;
  sunspotsLive = true;
  refreshSkyInfo();
}

/** 刷新天气、天象与对应的画面参数 */
function refreshSkyInfo(): void {
  const live =
    liveForecast && liveForecast.location === currentLocation
      ? weatherFromForecast(liveForecast, state.time)
      : null;
  weather = live ?? simulatedWeatherAt(currentLocation, state.time);
  skyEvents = getTonightEvents(state.time, currentLocation);
  eventBonus = eventBonusOf(skyEvents);
  meteorRate = meteorRateOf(skyEvents);
  meteors?.setActivity(meteorRate);
  // 极光强度由实时 Kp 决定，天象里的"极光爆发"再兜一个下限
  const kpStorm = auroraMultiplier(kp.kp, state.latitude);
  const eventStorm = skyEvents.some((event) => event.kind === 'aurora-storm') ? 1.5 : 1;
  aurora?.setStorm(Math.max(kpStorm, eventStorm));
  clouds?.setCover(weather.cloud);
  clouds?.setWind(weather.windKmh ?? 8);
  updateAtmosphere();
  applySkyLimit();
  updateDeepSkyContrast();

  const locationInfo = LOCATIONS[currentLocation];
  const liveTag = weather.live ? '实时' : '模拟';
  const tempText =
    weather.temperatureC !== undefined ? ` · ${Math.round(weather.temperatureC)}°C` : '';
  weatherChip.textContent =
    `${liveTag} · Bortle ${locationInfo.bortle} · 云量 ${Math.round(weather.cloud * 100)}%` +
    ` · 视宁度 ${weather.seeingLabel} · Kp ${kp.kp.toFixed(1)}${tempText}`;
  weatherChip.title = [
    weather.live
      ? `实时天气：${weather.source ?? 'Open-Meteo'}`
      : '实时天气暂不可用，当前为离线模拟',
    `天空亮度 ${locationInfo.sqm.toFixed(2)} mag/arcsec²（Bortle ${locationInfo.bortle}）`,
    weather.windKmh !== undefined ? `风速 ${Math.round(weather.windKmh)} km/h：云团随风飘动，等云隙再拍` : '',
    weather.humidity !== undefined ? `湿度 ${Math.round(weather.humidity)}%` : '',
    weather.visibilityKm !== undefined ? `能见度 ${weather.visibilityKm.toFixed(0)} km` : '',
    `地磁 Kp ${kp.kp.toFixed(1)}（${kpLabel(kp.kp)}）· ${kp.live ? kp.source : '离线估计'}`,
    `太阳黑子数 ${sunspots}${sunspotsLive ? '（NOAA SWPC 实测）' : '（周期近似）'}`,
    blackMarble && blackMarble.location === currentLocation
      ? `NASA GIBS VIIRS 夜光：${blackMarble.label}（${blackMarble.index}/100）`
      : '',
    LIGHT_POLLUTION_SOURCE,
  ]
    .filter(Boolean)
    .join(' · ');

  if (skyEvents.length > 0) {
    eventChip.hidden = false;
    eventChip.textContent = `今晚天象：${skyEvents.map((event) => event.title).join(' · ')}`;
  } else {
    eventChip.hidden = true;
  }
}

/** 从存档里现算成就进度 */
function achievementStats(): AchievementStats {
  const kinds: Record<string, number> = {};
  for (const id of session.discovered) {
    const target = findTarget(id);
    if (target) kinds[target.kind] = (kinds[target.kind] ?? 0) + 1;
  }
  let goodPhotos = 0;
  let meteors = 0;
  let fireballs = 0;
  const sites = new Set<string>();
  for (const entry of session.entries) {
    if (entry.grade === 'A' || entry.grade === 'S') goodPhotos += 1;
    meteors += entry.meteors ?? 0;
    fireballs += entry.fireballs ?? 0;
    if (entry.site) sites.add(entry.site);
  }
  return {
    observations: session.totalObservations,
    galaxies: kinds.galaxy ?? 0,
    nebulae: (kinds.nebula ?? 0) + (kinds.planetary ?? 0),
    clusters: kinds.cluster ?? 0,
    planets: kinds.planet ?? 0,
    moons: kinds.moon ?? 0,
    stars: kinds.star ?? 0,
    goodPhotos,
    published: session.published.size,
    commissions: session.claimedCommissions.size,
    // 每日一图也记在同一个集合里，统计悬赏时要排除掉
    bounties: [...session.claimedBounties].filter((id) => !id.startsWith('daily-')).length,
    locations: sites.size,
    meteors,
    fireballs,
    nightWatches: session.nightWatches,
  };
}

/** 已经提醒过的成就，避免同一条反复弹提示 */
const notifiedAchievements = new Set<string>();
let achievementBaselineReady = false;

/** 刚达成的成就弹一次提示；首次调用只记录已有进度，不刷屏 */
function notifyNewAchievements(): void {
  const stats = achievementStats();
  if (!achievementBaselineReady) {
    for (const achievement of ACHIEVEMENTS) {
      if (achievement.progress(stats) >= achievement.goal) notifiedAchievements.add(achievement.id);
    }
    achievementBaselineReady = true;
    return;
  }
  for (const achievement of ACHIEVEMENTS) {
    if (session.isAchievementClaimed(achievement.id)) continue;
    if (notifiedAchievements.has(achievement.id)) continue;
    if (achievement.progress(stats) >= achievement.goal) {
      notifiedAchievements.add(achievement.id);
      toast(`成就达成：「${achievement.title}」，打开电脑的「成就」领取奖励`, true);
    }
  }
}

const EVENT_REMINDER_KEY = 'stargazer.eventReminder.v1';

/** 最近的天象在 10 天内时提醒一次，同一条只提醒一遍 */
function maybeRemindEvent(): void {
  const next = nearestEvent(state.time, 10);
  if (!next) return;
  try {
    if (window.localStorage.getItem(EVENT_REMINDER_KEY) === next.id) return;
    window.localStorage.setItem(EVENT_REMINDER_KEY, next.id);
  } catch {
    // 隐私模式下不记忆提醒，仍然弹这一次
  }
  toast(`天象提醒：${next.title}将在${formatCountdown(next.daysAway)}到来，记得提前看天气`, true);
}

/** 记录或照片触发的委托与图鉴奖励，返回要提示的文字 */
function checkRewards(entry: LogEntry): string[] {
  const messages: string[] = [];
  const commissions = commissionsForDate(state.time);
  const commission = commissionForEntry(entry, commissions, session.claimedCommissions);
  if (commission && session.claimCommission(commission.id)) {
    session.addMoney(commission.reward);
    messages.push(`委托完成：${commission.title} +¥${commission.reward}`);
  }
  for (const milestone of CODEX_MILESTONES) {
    if (session.discoveredCount >= milestone.count && session.claimCodex(milestone.id)) {
      session.addMoney(milestone.reward);
      messages.push(`图鉴里程碑「${milestone.title}」+¥${milestone.reward}`);
    }
  }
  if (messages.length > 0) refreshWallet();
  notifyNewAchievements();
  return messages;
}

function toggleBarlow(): void {
  if (!session.isOwned('barlow')) {
    toast('还没有巴洛镜：按 1 打开电脑，在商店的「配件」里购买');
    return;
  }
  barlowOn = !barlowOn;
  syncTouchUi();
  toast(barlowOn ? '接上 2× 巴洛镜：放大倍率翻倍，视场减半' : '取下巴洛镜');
}

function selectObservationTarget(id: string): void {
  selectedTargetId = id;
  updateScopeImageSource(id);
  const target = findTarget(id);
  if (target && realDeepSkyImages && (target.kind === 'galaxy' || target.kind === 'nebula' || target.kind === 'cluster' || target.kind === 'planetary')) {
    deepSky?.requestRealImage(target);
  }
}

function gotoTarget(): void {
  if (!session.isOwned('goto')) {
    toast('还没有 GoTo 自动寻星模块：在商店的「配件」里购买');
    return;
  }
  if (!selectedTargetId) {
    toast('先在星图里选一个目标，再按 T 自动寻星');
    return;
  }
  const target = findTarget(selectedTargetId);
  if (!target) return;
  const info = targetDirection(target);
  if (!info) {
    toast(`${target.name} 现在在地平线下，等它升起来再来`);
    return;
  }
  const mount = activeRig?.mount;
  if (!mount) return;

  // 先切到寻星镜，再按当前指向与目标之间的角度算一段平滑过渡
  finderMode = true;
  const fromYaw = mount.aimYaw;
  const fromPitch = mount.aimPitch;
  let toYaw = -info.azimuth;
  // 选最近的等效角度，避免绕远路转一整圈
  while (toYaw - fromYaw > 180) toYaw -= 360;
  while (toYaw - fromYaw < -180) toYaw += 360;
  const toPitch = clamp(info.altitude, -8, 89.5);
  const angular = Math.hypot(toYaw - fromYaw, toPitch - fromPitch);
  const duration = clamp(angular / 45, 0.9, 3.0);

  gotoTween = {
    targetId: target.id,
    targetName: target.name,
    elapsed: 0,
    duration,
    fromYaw,
    fromPitch,
    toYaw,
    toPitch,
  };
  sound.gotoSlew(duration);
  syncTouchUi();
  toast(`GoTo 自动寻星：切换到寻星镜，转向 ${target.name}…`);
}

/** 推进 GoTo 过渡动画，到达后切回主镜 */
function updateGoto(dt: number): void {
  if (!gotoTween || !activeRig) return;
  gotoTween.elapsed += dt;
  tripodShake = Math.max(tripodShake, 0.14);
  const progress = Math.min(1, gotoTween.elapsed / gotoTween.duration);
  // 缓入缓出，转起来像赤道仪在稳稳加速和减速
  const eased = progress * progress * (3 - 2 * progress);
  activeRig.mount.aimYaw = gotoTween.fromYaw + (gotoTween.toYaw - gotoTween.fromYaw) * eased;
  activeRig.mount.aimPitch =
    gotoTween.fromPitch + (gotoTween.toPitch - gotoTween.fromPitch) * eased;

  if (progress >= 1) {
    // 转向期间月球/行星会缓慢移动，到达时按最新位置再校正一次
    const latestTarget = findTarget(gotoTween.targetId);
    const latestInfo = latestTarget ? targetDirection(latestTarget) : null;
    if (latestInfo) {
      const latest = directionToYawPitch(...directionFromAltAz(latestInfo.altitude, latestInfo.azimuth));
      activeRig.mount.aimYaw = latest.yaw;
      activeRig.mount.aimPitch = clamp(latest.pitch, -8, 89.5);
    } else {
      activeRig.mount.aimYaw = gotoTween.toYaw;
      activeRig.mount.aimPitch = gotoTween.toPitch;
    }
    const name = gotoTween.targetName;
    gotoTween = null;
    finderMode = false;
    sound.gotoArrive();
    tripodShake = 0.7;
    syncTouchUi();
    toast(`GoTo 已对准 ${name}，切回主镜`, true);
  }
}

function toggleMute(): void {
  toast(sound.toggleMute() ? '环境音已静音' : '恢复环境音');
}

/** 装备间桌上的旧磁带：1998 年的观测记录；找到旧星图后可以听 B 面 */
function playOldTape(): void {
  sound.tapeStart();
  const second = session.hasEgg('cat-gift');
  const title = second ? '旧磁带 B 面 · 1998 年 11 月 15 日' : '旧磁带 · 1998 年 11 月 14 日';
  const lines = second
    ? [
        '……磁带翻到 B 面，底噪比昨晚更重一些。',
        '“1998 年 11 月 15 日，晴，风力一级。今晚我们提前把镜子架在了老位置。”',
        '“23 点 05 分，昨晚那个亮点又出现了，这次在仙女座大星系的另一侧。”',
        '“它停了几秒，像是在等我们调焦。目镜里没有细节，只是一颗很稳的星。”',
        '“23 点 09 分，它突然暗了下去，再没有亮起来。”',
        '“我们在记录本上画了一个圈，旁边写着：明年同一晚，再来看看。”',
        '磁带到这里停住，只剩下一阵很轻的沙沙声。',
      ]
    : [
        '……磁带开始转动，扬声器里先是一阵沙沙的底噪。',
        '“1998 年 11 月 14 日，晴，风力二级，丽江观测点。”',
        '“22 点 40 分，把 150 毫米反射镜对准仙女座大星系。目镜里一切正常，梅西耶 31 的核球很清楚。”',
        '“23 点 07 分，西北方出现一个不闪的亮点，速度比卫星慢，持续了将近四十秒。”',
        '“它没有发出声音。我们三个人轮流看了目镜，确认不是镜片上的反光。”',
        '“23 点 12 分，亮点消失在树线后面。那晚的记录就到这里。”',
        '磁带背面用铅笔写着一行小字：『下次再见到它，记得许愿。』',
      ];
  openDialog(title, (body) => {
    for (const line of lines) {
      const paragraph = document.createElement('p');
      paragraph.className = 'laptop-note';
      paragraph.textContent = line;
      body.append(paragraph);
    }
    const hint = document.createElement('p');
    hint.className = 'muted';
    hint.textContent = second
      ? 'B 面也到头了，录音机红灯还亮着……'
      : '录音机红灯亮着，磁带还在沙沙转动……（找到旧星图后也许还有 B 面）';
    body.append(hint);
  });
  notifyEgg(second ? 'tape-2' : 'tape');
}

/** 中秋、七夕、万圣节、圣诞与跨年等节日日期 */
function festivalFor(
  date: Date,
): 'midautumn' | 'qixi' | 'halloween' | 'christmas' | 'newyear' | null {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if (month === 10 && day === 31) return 'halloween';
  if (month === 12 && (day === 24 || day === 25)) return 'christmas';
  if (month === 1 && day === 1 && date.getHours() === 0 && date.getMinutes() < 15) return 'newyear';
  const midAutumn: Record<number, [number, number]> = {
    2025: [10, 6],
    2026: [9, 25],
    2027: [9, 15],
    2028: [10, 3],
    2029: [9, 22],
    2030: [9, 12],
    2031: [10, 1],
    2032: [9, 19],
    2033: [9, 8],
    2034: [9, 27],
    2035: [9, 16],
  };
  const target = midAutumn[date.getFullYear()];
  if (target && target[0] === month && target[1] === day) return 'midautumn';
  const qixi: Record<number, [number, number]> = {
    2025: [8, 29],
    2026: [8, 19],
    2027: [8, 8],
    2028: [8, 26],
    2029: [8, 16],
    2030: [8, 5],
    2031: [8, 24],
    2032: [8, 12],
    2033: [8, 2],
    2034: [8, 20],
    2035: [8, 10],
  };
  const qixiTarget = qixi[date.getFullYear()];
  if (qixiTarget && qixiTarget[0] === month && qixiTarget[1] === day) return 'qixi';
  return null;
}

/** 万圣节小屋门口的南瓜灯 */
function createPumpkin(): THREE.Group {
  const group = new THREE.Group();
  group.position.set(-5.75, 0, 6.65);
  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 20, 16),
    new THREE.MeshStandardMaterial({
      color: 0xd96418,
      emissive: 0x7a2a00,
      emissiveIntensity: 0.55,
      roughness: 0.75,
    }),
  );
  shell.scale.set(1, 0.8, 1);
  shell.position.y = 0.24;
  group.add(shell);
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.05, 0.12, 8),
    new THREE.MeshStandardMaterial({ color: 0x46612c, roughness: 0.9 }),
  );
  stem.position.y = 0.5;
  group.add(stem);
  const dark = new THREE.MeshBasicMaterial({ color: 0x140b04 });
  for (const [x, y, w, h] of [
    [-0.1, 0.3, 0.07, 0.05],
    [0.1, 0.3, 0.07, 0.05],
    [0, 0.17, 0.18, 0.04],
  ] as const) {
    const face = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.02), dark);
    face.position.set(x, y, 0.285);
    group.add(face);
  }
  const glow = new THREE.PointLight(0xff8a2a, 3.2, 4.5, 2);
  glow.position.set(0, 0.3, 0.25);
  group.add(glow);
  return group;
}

/** 远处营地的篝火：一小团摇曳的暖光和偶尔跳动的火苗 */
function createCampfire(): NonNullable<typeof campfire> {
  const group = new THREE.Group();
  group.position.set(-7.4, 0, 2.7);
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x4a4640, roughness: 1 });
  for (let i = 0; i < 7; i += 1) {
    const angle = (i / 7) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), stoneMat);
    stone.scale.set(1.2, 0.7, 1);
    stone.position.set(Math.cos(angle) * 0.34, 0.06, Math.sin(angle) * 0.34);
    group.add(stone);
  }
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 1 });
  for (let i = 0; i < 3; i += 1) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.55, 8), woodMat);
    log.rotation.z = Math.PI / 2;
    log.rotation.y = (i / 3) * Math.PI;
    log.position.set(0, 0.13, 0);
    group.add(log);
  }
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 36, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 248, 214, 1)');
    gradient.addColorStop(0.3, 'rgba(255, 190, 90, 0.9)');
    gradient.addColorStop(0.65, 'rgba(255, 110, 40, 0.35)');
    gradient.addColorStop(1, 'rgba(255, 80, 20, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }
  const flameTexture = new THREE.CanvasTexture(canvas);
  flameTexture.colorSpace = THREE.SRGBColorSpace;
  const flameMaterial = new THREE.SpriteMaterial({
    map: flameTexture,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const flame = new THREE.Sprite(flameMaterial);
  flame.position.set(0, 0.42, 0);
  flame.scale.setScalar(0.62);
  group.add(flame);
  const light = new THREE.PointLight(0xff9a4a, 4.5, 13, 2);
  light.position.set(0, 0.55, 0);
  group.add(light);
  group.visible = false;
  return { group, light, flame, flameMaterial };
}

/** 圣诞夜装备间角落的小圣诞树 */
function createChristmasTree(): THREE.Group {
  const group = new THREE.Group();
  group.position.set(-2.55, 0, 2.35);
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.1, 0.35, 10),
    new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 1 }),
  );
  trunk.position.y = 0.175;
  group.add(trunk);
  const green = new THREE.MeshStandardMaterial({ color: 0x1f6b3a, roughness: 0.9 });
  for (let i = 0; i < 3; i += 1) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.55 - i * 0.13, 0.6, 12), green);
    cone.position.y = 0.55 + i * 0.36;
    group.add(cone);
  }
  const star = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffe08a }),
  );
  star.position.y = 1.65;
  group.add(star);
  const lightColors = [0xff5a4a, 0xffd36e, 0x6ec8ff, 0x8dff9e];
  for (let i = 0; i < 10; i += 1) {
    const angle = (i / 10) * Math.PI * 2;
    const height = 0.5 + (i % 3) * 0.32;
    const radius = 0.46 - (i % 3) * 0.12;
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 8, 6),
      new THREE.MeshBasicMaterial({ color: lightColors[i % lightColors.length] }),
    );
    bulb.position.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
    group.add(bulb);
  }
  const glow = new THREE.PointLight(0xffc070, 4, 5, 2);
  glow.position.set(0, 1.1, 0);
  group.add(glow);
  group.visible = false;
  return group;
}

/** 跨年烟花：全屏 2D 粒子，持续约 5 秒 */
function launchFireworks(): void {
  if (!fireworksCanvas) {
    const element = document.getElementById('fireworks');
    if (!(element instanceof HTMLCanvasElement)) return;
    fireworksCanvas = element;
  }
  const canvas = fireworksCanvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.hidden = false;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  fireworksActive = true;
  window.cancelAnimationFrame(fireworksFrame);
  const colors = ['#ffd36e', '#ff7a6e', '#8fd0ff', '#a7ff9e', '#ff9ee6', '#fff4c9'];
  const bursts: Array<{ x: number; y: number; age: number; color: string; particles: Array<{ x: number; y: number; vx: number; vy: number }> }> = [];
  for (let i = 0; i < 6; i += 1) {
    const count = 42;
    const particles = Array.from({ length: count }, (_, index) => {
      const a = (index / count) * Math.PI * 2;
      const speed = 1.2 + Math.random() * 2.8;
      return { x: 0, y: 0, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed };
    });
    bursts.push({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * (0.18 + Math.random() * 0.35),
      age: -i * 16,
      color: colors[Math.floor(Math.random() * colors.length)],
      particles,
    });
  }
  const startedAt = performance.now();
  const draw = (now: number): void => {
    const elapsed = now - startedAt;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const burst of bursts) {
      burst.age += 1;
      if (burst.age < 0) continue;
      const fade = Math.max(0, 1 - burst.age / 95);
      if (fade <= 0) continue;
      ctx.globalAlpha = fade;
      ctx.fillStyle = burst.color;
      for (const p of burst.particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.985;
        p.vy *= 0.985;
        ctx.beginPath();
        ctx.arc(burst.x + p.x, burst.y + p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    if (elapsed < 5200 && fireworksActive) {
      fireworksFrame = window.requestAnimationFrame(draw);
    } else {
      fireworksActive = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.hidden = true;
    }
  };
  fireworksFrame = window.requestAnimationFrame(draw);
}

/** 愚人节 / 儿童节 / 旅行者号纪念日的星图隐藏目标 */
function specialTargetFor(
  date: Date,
): { id?: string; name: string; meta: string; detail: string } | null {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if (month === 4 && day === 1) {
    return {
      name: '隐藏目标 · 愚人节限定',
      meta: '视星等 -1.0 等 · 永不落下',
      detail: '今天的星空一切正常……才怪。愚人节快乐！',
    };
  }
  if (month === 6 && day === 1) {
    return {
      name: '隐藏目标 · 童年的那颗星',
      meta: '距离 0 光年 · 抬头就能看见',
      detail: '儿童节快乐：小时候以为伸手就能摘到的那颗星，其实一直都在。',
    };
  }
  if (month === 9 && day === 5) {
    return {
      id: 'voyager',
      name: '隐藏目标 · VOYAGER 1',
      meta: '1977 年 9 月 5 日发射 · 仍在星际空间飞行',
      detail: '旅行者 1 号带着录有地球声音的金唱片出发了。星图里响起一小段来自星际的问候。',
    };
  }
  if (month === 8 && day === 20) {
    return {
      id: 'voyager',
      name: '隐藏目标 · VOYAGER 2',
      meta: '1977 年 8 月 20 日发射 · 仍在星际空间飞行',
      detail: '旅行者 2 号带着金唱片飞向星际空间。星图里响起一小段来自星际的问候。',
    };
  }
  return null;
}

/** 流星许愿：按 G 对着流星许愿，当晚追加一颗应验的火流星 */
function makeWish(): void {
  if (sceneMode !== 'field') {
    toast('到户外再对着流星许愿');
    return;
  }
  if (daylight >= 0.45) {
    toast('白天看不到流星，等天黑再来许愿');
    return;
  }
  const key = localDateKey(state.time);
  if (lastWishDate === key) {
    toast('今晚已经许过愿了，流星说明天再帮你实现');
    return;
  }
  lastWishDate = key;
  meteors?.spawnFireball();
  wishTimer = 6 + Math.random() * 6;
  sound.wishChime();
  notifyEgg('wish');
  toast('一颗流星划过，你闭上眼睛许了个愿……', true);
}

/** 记录一次遇见观测站的猫：累计三个夜晚解锁后续与旧星图，七个夜晚解锁地图 */
function noteCatEncounter(): string | null {
  const nights = session.recordCatNight(localDateKey(state.time));
  if (nights >= 3 && !session.hasEgg('cat-log') && notifyEgg('cat-log')) {
    return '猫已经连续三个晚上出现在观测站，解锁彩蛋「猫的观测日志」';
  }
  if (nights >= 3 && session.hasEgg('cat-log') && !session.hasEgg('cat-gift')) {
    notifyEgg('cat-gift');
    stationCat.setGift(true);
    return '猫叼来一张泛黄的旧星图：1998 年 11 月 14 日，仙女座大星系被红笔圈了出来';
  }
  if (nights >= 7 && notifyEgg('cat-map')) {
    return '猫已经连续七个晚上出现在观测站，解锁彩蛋「猫的观测站地图」';
  }
  return null;
}

/** 喂猫：夜里走近观测站的猫，按 F 放下一小块鱼干 */
function feedCat(): void {
  if (sceneMode !== 'field') {
    toast('到户外再喂猫');
    return;
  }
  if (daylight >= 0.45) {
    toast('猫白天不在观测站，晚上再来');
    return;
  }
  if (!stationCat.group.visible) {
    toast('附近没有看到猫');
    return;
  }
  const distance = Math.hypot(
    stationCat.group.position.x - player.position.x,
    stationCat.group.position.z - player.position.z,
  );
  if (distance > 4) {
    toast('离猫太远了，走近一点再放鱼干');
    return;
  }
  stationCat.feed(16);
  sound.catMeow();
  const extra = noteCatEncounter();
  const newly = notifyEgg('cat-fish');
  const base = newly
    ? '你在猫面前放下一小块鱼干，它低头闻了闻，满足地眯起眼睛；解锁彩蛋「小鱼干」'
    : '猫低头把鱼干叼走了，尾巴轻轻晃了晃';
  toast(extra ? `${base}；${extra}` : base, true);
}

/** 日落 / 日出时低概率触发绿色闪光 */
function maybeGreenFlash(): void {
  if (!rareSky) return;
  const key = localDateKey(state.time);
  if (greenFlashChecked === key) return;
  if (sunAltitude > 1.4 || sunAltitude < -0.8 || weather.cloud > 0.4) return;
  greenFlashChecked = key;
  if (Math.random() > 0.28) return;
  const [x, y, z] = directionFromAltAz(sunAltitude, sunAzimuth);
  rareSky.triggerGreenFlash(new THREE.Vector3(x, y, z));
  notifyEgg('green-flash');
  toast(
    `${state.time.getHours() >= 12 ? '日落' : '日出'}绿色闪光！太阳边缘闪出一抹翠绿`,
    true,
  );
}

/** 检查节日彩蛋（中秋玉兔 / 七夕鹊桥 / 万圣节南瓜 / 圣诞树 / 跨年烟花） */
function checkFestival(): void {
  const festival = festivalFor(state.time);
  if (pumpkin) pumpkin.visible = festival === 'halloween' && sceneMode === 'field';
  if (christmasTree) christmasTree.visible = festival === 'christmas' && sceneMode === 'room';
  if (!festival) return;
  const key = `${localDateKey(state.time)}:${festival}`;
  if (festival === 'newyear') {
    if (lastFestivalToast !== key) {
      lastFestivalToast = key;
      notifyEgg('newyear');
      launchFireworks();
      toast('新年快乐！观测站的夜空里放起了烟花', true);
    }
    return;
  }
  if (festival === 'christmas') {
    if (lastFestivalToast === key || !isLocked()) return;
    lastFestivalToast = key;
    notifyEgg('christmas');
    toast('圣诞快乐：装备间角落里多了一棵挂着彩灯的小圣诞树', true);
    return;
  }
  if (sceneMode !== 'field' || !isLocked()) return;
  if (lastFestivalToast === key) return;
  lastFestivalToast = key;
  if (festival === 'midautumn') {
    notifyEgg('midautumn');
    toast('中秋夜：月亮格外圆，月面上隐约像蹲着一只玉兔', true);
  } else if (festival === 'qixi') {
    notifyEgg('qixi');
    toast('七夕夜：牛郎星与织女星之间亮起一座淡淡的鹊桥', true);
  } else {
    notifyEgg('halloween');
    toast('万圣节快乐：小屋门口多了一只南瓜灯', true);
  }
}

/** J：在目镜里循环切换太阳滤镜（none → 白光 → Hα） */
function cycleSunFilter(): void {
  const next = nextFilterMode(sunFilter, (id) => session.isOwned(id));
  if (next === sunFilter) {
    toast('还没有太阳滤镜，去电脑「商店 → 配件」购买巴德膜或 Hα 太阳镜');
    return;
  }
  sunFilter = next;
  sunView?.setFilter(sunFilter, sunspots);
  toast(
    sunFilter === 'none'
      ? '已取下太阳滤镜'
      : `装上${filterLabel(sunFilter)}：白天把镜筒对准太阳，按 R 记录观测`,
  );
  syncTouchUi();
}

/** A / S 级星空照片当天第一张上传，入选社区「每日一图」 */
function claimDailyPick(entry: LogEntry): boolean {
  if (entry.kind !== '星空照片') return false;
  if (entry.grade !== 'A' && entry.grade !== 'S') return false;
  const dailyId = `daily-${localDateKey(state.time)}`;
  if (!session.claimBounty(dailyId)) return false;
  session.addMoney(DAILY_PICK_REWARD);
  return true;
}

const laptop = new Laptop(session, {
  onBuy(spec): boolean {
    if (session.isOwned(spec.id)) return false;
    if (!session.spend(spec.price)) return false;
    session.own(spec.id);
    session.packDeployment(spec.id);
    refreshWallet();
    toast(`买下 ${spec.name}，已经装进铝箱；按 3 放下箱子再取出来`, true);
    return true;
  },
  onBuyCamera(spec): boolean {
    if (session.isOwned(spec.id)) return false;
    if (!session.spend(spec.price)) return false;
    session.own(spec.id);
    addCameraUnit(spec);
    refreshWallet();
    toast(`买下 ${spec.name}，已经单独架在观测场的三脚架上，走过去按 E 使用`, true);
    return true;
  },
  onBuyAccessory(id, price): boolean {
    if (session.isOwned(id)) return false;
    if (!session.spend(price)) return false;
    session.own(id);
    refreshWallet();
    const name = ACCESSORIES.find((item) => item.id === id)?.name ?? '配件';
    const hints: Record<string, string> = {
      barlow: '，进目镜后按 B 开关',
      goto: '，在星图选好目标后进目镜按 T 自动寻星',
      solarWhite: '，白天进目镜按 J 装上白光滤镜看黑子',
      solarHalpha: '，白天进目镜按 J 切到 Hα 看日珥',
    };
    toast(`买下 ${name}${hints[id] ?? ''}`, true);
    return true;
  },
  getLocation(): LocationId {
    return currentLocation;
  },
  getTime(): Date {
    return state.time;
  },
  getSkyEvents(): SkyEvent[] {
    return skyEvents;
  },
  getWeather(): WeatherInfo {
    return weather;
  },
  getBlackMarble(): BlackMarbleSample | null {
    return blackMarble && blackMarble.location === currentLocation ? blackMarble : null;
  },
  getTonightPlan() {
    return buildTonightPlan(
      state.time,
      state.latitude,
      state.longitude,
      weather,
    );
  },
  getIssPasses(): IssPass[] {
    // 只展示还没结束的过境，避免预报窗口内的历史记录被当成未来
    const now = Date.now();
    return issPasses.filter((pass) => pass.end >= now);
  },
  onSelectTarget(id: string): void {
    selectObservationTarget(id);
    const target = findTarget(id);
    if (target) toast(`已选中 ${target.name}，正在准备实拍图；按 M 打开星图查看位置`);
  },
  getAchievementStats(): AchievementStats {
    return achievementStats();
  },
  onClaimAchievement(id: string): number | null {
    const achievement = ACHIEVEMENTS.find((item) => item.id === id);
    if (!achievement) return null;
    const stats = achievementStats();
    if (achievement.progress(stats) < achievement.goal) return null;
    if (!session.claimAchievement(id)) return null;
    session.addMoney(achievement.reward);
    refreshWallet();
    toast(`领取成就「${achievement.title}」奖励 ¥${achievement.reward}`, true);
    return achievement.reward;
  },
  onTravel(id): boolean {
    return travelTo(id);
  },
  onPublish(entry) {
    if (!session.publish(entry.id)) return null;
    const tips = tipFor(entry);
    const likes = likesFor(entry);
    session.addMoney(tips);

    const bounty = bountyForEntry(entry, session.claimedBounties);
    let claimed: { title: string; reward: number } | undefined;
    if (bounty && session.claimBounty(bounty.id)) {
      session.addMoney(bounty.reward);
      claimed = { title: bounty.title, reward: bounty.reward };
    }
    const daily = claimDailyPick(entry);
    refreshWallet();
    notifyNewAchievements();
    toast(
      `《${entry.targetName}》${daily ? '入选今日每日一图！' : ''}` +
        `打赏 ${tips} 元` +
        (claimed ? `，完成悬赏《${claimed.title}》再得 ${claimed.reward} 元` : '') +
        (daily ? `，每日一图奖励 ${DAILY_PICK_REWARD} 元` : ''),
      true,
    );
    return { likes, tips, bounty: claimed };
  },
  onPublishMany(entries) {
    let count = 0;
    let likes = 0;
    let tips = 0;
    let dailyPicks = 0;
    const bounties: Array<{ title: string; reward: number }> = [];

    for (const entry of entries) {
      if (!session.publish(entry.id)) continue;
      const entryTips = tipFor(entry);
      const entryLikes = likesFor(entry);
      session.addMoney(entryTips);
      tips += entryTips;
      likes += entryLikes;
      count += 1;

      const bounty = bountyForEntry(entry, session.claimedBounties);
      if (bounty && session.claimBounty(bounty.id)) {
        session.addMoney(bounty.reward);
        bounties.push({ title: bounty.title, reward: bounty.reward });
      }
      if (claimDailyPick(entry)) dailyPicks += 1;
    }

    if (count === 0) return null;
    refreshWallet();
    notifyNewAchievements();
    const bountyTotal = bounties.reduce((sum, item) => sum + item.reward, 0);
    toast(
      `一键上传 ${count} 张草图：收到 ${likes} 个赞，打赏 ${tips} 元` +
        (bounties.length > 0 ? `，完成悬赏 ${bounties.length} 项再得 ${bountyTotal} 元` : '') +
        (dailyPicks > 0 ? `，入选每日一图 ${dailyPicks} 张再得 ${dailyPicks * DAILY_PICK_REWARD} 元` : ''),
      true,
    );
    return { count, likes, tips, bounties };
  },
  onClose(): void {
    updateStartOverlay();
  },
});
document.body.append(laptop.element);

// 开局把存档里已经放出来的望远镜摆回原来的位置
const LEGACY_SPOTS = [
  { x: 0, z: -1.6, rotation: 0 },
  { x: -3.4, z: -2.4, rotation: 0.5 },
  { x: 3.4, z: -4.2, rotation: -0.4 },
  { x: -4.4, z: 2.3, rotation: 0.9 },
  { x: 4.9, z: 1.4, rotation: -0.8 },
  { x: -6.2, z: -0.8, rotation: 0.2 },
];
let legacyIndex = 0;
for (const spec of TELESCOPES) {
  if (!session.isOwned(spec.id)) continue;
  const saved = session.getDeployment(spec.id);
  if (saved && saved.state !== 'packed') {
    createRig(spec, saved.x, saved.z, saved.rotation, saved.state === 'assembled', {
      yaw: saved.aimYaw ?? 0,
      pitch: saved.aimPitch ?? 35,
    });
    continue;
  }
  // 旧存档没有摆放信息但记着已经装好：挪到默认位置，免得读档后凭空消失
  if (!saved && session.isAssembled(spec.id)) {
    const spot = LEGACY_SPOTS[legacyIndex % LEGACY_SPOTS.length];
    legacyIndex += 1;
    createRig(spec, spot.x, spot.z, spot.rotation, true, { yaw: 0, pitch: 35 });
    session.setDeployment(spec.id, { ...spot, state: 'assembled', aimYaw: 0, aimPitch: 35 });
  }
}

// 相机：社团的入门机一直架在场上，买来的相机也各占一台三脚架
for (const spec of CAMERAS) {
  if (spec.price === 0 || session.isOwned(spec.id)) addCameraUnit(spec);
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
  } else if (target.kind === 'planet') {
    const current = planetState(target.id as PlanetId, jd);
    ra = current.ra;
    dec = current.dec;
  }
  const horizontal = equatorialToHorizontal(ra, dec, lst, state.latitude);
  if (horizontal.altitude < -0.5) return null;
  const refraction = refractionArcmin(horizontal.altitude, weather.temperatureC ?? 10) / 60;
  return {
    direction: directionFromAltAz(horizontal.altitude + refraction, horizontal.azimuth),
    altitude: horizontal.altitude + refraction,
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
  kind:
    | 'telescope'
    | 'table'
    | 'camera'
    | 'houseDoor'
    | 'case'
    | 'door'
    | 'board'
    | 'notebook'
    | 'recorder';
  x: number;
  z: number;
  label(): string;
  /** 望远镜交互时指向具体那一台 */
  rig?: Rig;
  /** 相机交互时指向具体那一台 */
  camera?: CameraUnit;
}

function rigLabel(rig: Rig): string {
  if (rig.assembling) return `${rig.spec.name} 正在装配…`;
  if (rig.state === 'placed') return `装配 ${rig.spec.name}`;
  return `用 ${rig.spec.name} 观测`;
}

function caseLabel(): string {
  const spec = packedSpecs()[0];
  return spec ? `从铝箱取出 ${spec.name}` : '铝箱已经空了';
}

function cameraLabel(unit: CameraUnit): string {
  if (photo.unit === unit) {
    if (photo.state === 'ready') {
      const frames = photoStack?.frames ?? 1;
      const grade = photoStack ? ` · ${photoStack.grade} 级` : '';
      return `取照片 · ${unit.spec.name}（${frames} 帧${grade}）`;
    }
    if (photo.state === 'exposing') return `${unit.spec.name} 曝光中 ${photo.elapsed.toFixed(0)} s`;
  }
  return `用 ${unit.spec.name} 拍星野`;
}

/** 场地交互物：每台望远镜、铝箱、星图桌、相机、回屋的门 */
function fieldInteractables(): Interactable[] {
  const list: Interactable[] = rigs.map((rig) => ({
    kind: 'telescope' as const,
    x: rig.x,
    z: rig.z,
    rig,
    label: () => rigLabel(rig),
  }));

  if (fieldCase.visible) {
    list.push({ kind: 'case', x: fieldCase.x, z: fieldCase.z, label: caseLabel });
  }

  list.push(
    { kind: 'table', x: 3.1, z: 2.2, label: () => '查看星图' },
    ...cameraUnits.map((unit) => ({
      kind: 'camera' as const,
      x: unit.x,
      z: unit.z,
      camera: unit,
      label: () => cameraLabel(unit),
    })),
    { kind: 'houseDoor', x: -5.9, z: 8.2, label: () => '回到装备间' },
  );
  return list;
}

const roomInteractables: Interactable[] = [
  {
    kind: 'case',
    x: ROOM_POINTS.case.x,
    z: ROOM_POINTS.case.z,
    label: () => (roomState.opened ? '铝箱（望远镜已经带在身上）' : '打开铝箱'),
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
    kind: 'recorder',
    x: ROOM_POINTS.recorder.x,
    z: ROOM_POINTS.recorder.z,
    label: () => '播放旧磁带（1998）',
  },
  {
    kind: 'door',
    x: ROOM_POINTS.door.x,
    z: ROOM_POINTS.door.z,
    label: () => '推门出去，到观测点',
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
      if (rig.assembling) {
        toast('正在自动装配，看着就好');
      } else if (rig.state === 'assembled') {
        enterScope(rig);
      } else {
        startAssembly(rig);
      }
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
    case 'recorder':
      playOldTape();
      break;
    case 'camera':
      if (nearby.camera) enterCamera(nearby.camera);
      break;
    case 'case':
      if (sceneMode === 'room') {
        if (!roomState.opened) {
          roomState.opened = true;
          room.openCase();
          toast('社团留下的铝箱：150 mm 镜筒、赤道仪和两只目镜');
        } else {
          toast('出门以后按 3，把铝箱摆到脚边再取出三脚架');
        }
      } else {
        takeOutTripod();
      }
      break;
    case 'door':
      leaveRoom();
      break;
    case 'houseDoor':
      enterRoom();
      break;
  }
}

/** 在玩家面前找一块空地立三脚架 */
function findPlacement(): { x: number; z: number; rotation: number } | null {
  const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  for (const distance of [1.7, 2.2, 2.7]) {
    const x = player.position.x + forward.x * distance;
    const z = player.position.z + forward.z * distance;
    if (Math.hypot(x, z) > 15.5) continue;
    if (x > -12.0 && x < -5.0 && z > 5.4 && z < 11.0) continue; // 小屋
    if (Math.hypot(x - 3.1, z - 2.2) < 1.5) continue; // 星图桌
    if (Math.hypot(x - 6.4, z + 3.4) < 1.2) continue; // 相机
    if (fieldCase.visible && Math.hypot(x - fieldCase.x, z - fieldCase.z) < 1.0) continue; // 别踩进箱子
    let blocked = false;
    for (const rig of rigs) {
      if (Math.hypot(x - rig.x, z - rig.z) < 1.9) blocked = true;
    }
    for (const unit of cameraUnits) {
      if (Math.hypot(x - unit.x, z - unit.z) < 1.8) blocked = true;
    }
    if (!blocked) return { x, z, rotation: player.yaw };
  }
  return null;
}

/** 从铝箱里取出一台装好的望远镜，先把脚架立起来 */
function takeOutTripod(): void {
  const spec = packedSpecs()[0];
  if (!spec) {
    toast('铝箱已经空了，所有望远镜都在场上');
    return;
  }
  // 最后一件取出来时箱子先收走，免得挡住三脚架的交互提示
  const last = packedSpecs().length === 1;
  if (last && fieldCase.visible) {
    world.hideCase();
    fieldCase.visible = false;
  }
  const spot = findPlacement();
  if (!spot) {
    if (last) placeCaseInFront();
    toast('前面太挤了，退后一步找块空地把箱子放下再取');
    return;
  }
  createRig(spec, spot.x, spot.z, spot.rotation, false);
  session.setDeployment(spec.id, { x: spot.x, z: spot.z, rotation: spot.rotation, state: 'placed' });
  toast(`取出 ${spec.name} 的三脚架，走近按 E 自动装配`, true);
}

/** 播放一次自动装配：赤道仪 → 配重 → 镜筒 → 寻星镜 → 目镜 → 激光 */
function startAssembly(rig: Rig): void {
  if (rig.assembling) return;
  rig.assembling = true;
  rig.view.startAssembly();
  toast('自动装配中：赤道仪 → 配重 → 镜筒 → 寻星镜 → 目镜 → 激光', true);
}

function finishAssembly(rig: Rig): void {
  rig.assembling = false;
  rig.state = 'assembled';
  applyRigAim(rig);
  session.markAssembled(rig.id);
  saveRigDeployment(rig);
  if (session.complete('setup')) {
    refreshMissionBanner();
    toast('任务完成：望远镜架好了，走近按 E 进目镜', true);
  } else {
    toast(`${rig.spec.name} 装好了，按 E 进目镜`, true);
  }
}

/** 把铝箱放在玩家脚边 */
function placeCaseInFront(): void {
  const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const x = player.position.x + forward.x * 1.15;
  const z = player.position.z + forward.z * 1.15;
  const radius = Math.hypot(x, z);
  const scale = radius > 16.5 ? 16.5 / radius : 1;
  fieldCase.x = x * scale;
  fieldCase.z = z * scale;
  fieldCase.rotation = player.yaw;
  fieldCase.visible = true;
  world.showCase(fieldCase);
}

/** 把望远镜拆开收进铝箱 */
function packRig(rig: Rig): void {
  world.removeTelescope(rig.id);
  const index = rigs.indexOf(rig);
  if (index >= 0) rigs.splice(index, 1);
  if (activeRig === rig) activeRig = null;
  if (nearby?.rig === rig) nearby = null;
  session.packDeployment(rig.id);
  if (!fieldCase.visible) placeCaseInFront();
  toast(`把 ${rig.spec.name} 拆开装进铝箱`, true);
}

/** 3 键：放下 / 收起铝箱；站在望远镜旁则把它拆回箱子 */
function toggleCase(): void {
  if (sceneMode !== 'field') {
    toast('出门到观测点再摆铝箱');
    return;
  }
  let nearestRig: Rig | null = null;
  let bestDistance = 2.4;
  for (const rig of rigs) {
    const distance = Math.hypot(rig.x - player.position.x, rig.z - player.position.z);
    if (distance < bestDistance) {
      bestDistance = distance;
      nearestRig = rig;
    }
  }
  if (nearestRig && !nearestRig.assembling) {
    packRig(nearestRig);
    return;
  }
  if (fieldCase.visible) {
    world.hideCase();
    fieldCase.visible = false;
    toast('收起铝箱');
    return;
  }
  placeCaseInFront();
  toast('铝箱放在脚边了，走近按 E 取出三脚架');
}

/** 从装备间走到野外观测点。 */
function leaveRoom(): void {
  fadeEl.classList.add('on');
  window.setTimeout(() => {
    nearby = null;
    promptEl.hidden = true;
    sceneMode = 'field';
    room.group.visible = false;
    world.group.visible = true;
    if (sky) sky.group.visible = true;
    if (moon) moon.group.visible = true;
    if (sunView) sunView.group.visible = true;
    if (planetView) planetView.group.visible = true;
    if (meteors) meteors.group.visible = true;
    if (satellites) satellites.group.visible = true;
    if (aurora) aurora.group.visible = LOCATIONS[currentLocation].aurora;
    if (clouds) clouds.group.visible = true;
    player.position.set(-5.3, 0, 8.2);
    player.yaw = -Math.PI / 2;
    player.pitch = 0.12;
    player.setCircleBounds(17);
    fadeEl.classList.remove('on');
    sound.setIndoor(false);
    const eventHint = skyEvents.length > 0 ? `；今晚天象：${skyEvents[0].title}` : '';
    toast(`按 3 把铝箱放在脚边，按 E 取出三脚架；装好后按 E 进目镜${eventHint}`);
  }, 420);
}

/** 从野外回到装备间。 */
function enterRoom(): void {
  fadeEl.classList.add('on');
  window.setTimeout(() => {
    enterRoomNow();
    fadeEl.classList.remove('on');
  }, 420);
}

/** 立即切到室内状态（不含淡入淡出），旅行到达时复用 */
function enterRoomNow(): void {
  exitBinocular(true);
  sceneMode = 'room';
  room.group.visible = true;
  world.group.visible = false;
  if (sky) sky.group.visible = false;
  if (moon) moon.group.visible = false;
  if (sunView) sunView.group.visible = false;
  if (planetView) planetView.group.visible = false;
  if (meteors) meteors.group.visible = false;
  if (satellites) satellites.group.visible = false;
  if (aurora) aurora.group.visible = false;
  if (clouds) clouds.group.visible = false;
  room.openCase();
  nightWatchSeconds = 0;
  player.position.set(ROOM_POINTS.spawn.x, 0, ROOM_POINTS.spawn.z);
  player.yaw = Math.PI;
  player.pitch = -0.05;
  player.setRectBounds(room.bounds);
  sound.setIndoor(true);
}

interface RigSnapshot {
  spec: TelescopeSpec;
  x: number;
  z: number;
  rotation: number;
  state: 'placed' | 'assembled';
  aimYaw: number;
  aimPitch: number;
}

/** 出发前记下每台望远镜的位置与状态：不装箱，到新地点后按原坐标重新立起来 */
function snapshotRigsForTravel(): RigSnapshot[] {
  return rigs.map((rig) => {
    saveRigDeployment(rig);
    return {
      spec: rig.spec,
      x: rig.x,
      z: rig.z,
      rotation: rig.rotation,
      state: rig.assembling ? 'placed' : rig.state,
      aimYaw: rig.mount.aimYaw,
      aimPitch: rig.mount.aimPitch,
    };
  });
}

function restoreRigsAfterTravel(snapshots: RigSnapshot[]): void {
  for (const snap of snapshots) {
    createRig(snap.spec, snap.x, snap.z, snap.rotation, snap.state === 'assembled', {
      yaw: snap.aimYaw,
      pitch: snap.aimPitch,
    });
    session.setDeployment(snap.spec.id, {
      x: snap.x,
      z: snap.z,
      rotation: snap.rotation,
      state: snap.state,
      aimYaw: snap.aimYaw,
      aimPitch: snap.aimPitch,
    });
  }
}

/** 旅行前收起相机与铝箱；望远镜不装箱，稍后在目的地按原坐标重新立起来 */
function packEquipmentForTravel(): void {
  exitBinocular(true);
  for (const rig of [...rigs]) {
    world.removeTelescope(rig.id);
  }
  rigs.length = 0;
  activeRig = null;
  nearby = null;
  if (fieldCase.visible) {
    world.hideCase();
    fieldCase.visible = false;
  }
  world.resetCameraRigs();
  cameraUnits.length = 0;
  activeCameraUnit = null;
  photo.state = 'idle';
  photo.elapsed = 0;
  photo.unit = null;
  photoStack = null;
}

/** 切换站点：坐标、场地、极光开关一起换，并把买下的相机重新架好 */
function switchWorld(id: LocationId): void {
  worlds[currentLocation].group.visible = false;
  currentLocation = id;
  const info = LOCATIONS[id];
  state.latitude = info.latitude;
  state.longitude = info.longitude;
  world = worlds[id];
  world.group.visible = sceneMode === 'field';
  auroraBoostUntil = 0;
  ambientTimer = 40 + Math.random() * 50;
  aurora?.setEnabled(info.aurora);
  for (const spec of CAMERAS) {
    if (spec.price === 0 || session.isOwned(spec.id)) addCameraUnit(spec);
  }
  refreshSkyInfo();
  applySkyLimit();
  updateDeepSkyContrast();
  updateStartSubtitle();
  void refreshLiveWeather();
  void refreshBlackMarble();
  void refreshIssForecast();
  maybeRemindEvent();
}

function updateStartSubtitle(): void {
  const info = LOCATIONS[currentLocation];
  startSubEl.textContent = `天文爱好者模拟器 · ${info.region}${info.name}观测点 · 当前北京时间实时星空`;
}

/** 买机票换观测点；出发前把所有望远镜装箱 */
function travelTo(id: LocationId): boolean {
  if (id === currentLocation) {
    toast('你已经在这里了');
    return false;
  }
  if (photo.state === 'exposing') {
    toast('相机正在曝光，等曝光结束再出发');
    return false;
  }

  const info = LOCATIONS[id];
  if (!session.spend(info.travelCost)) {
    toast(`余额不足：去${info.region}的机票要 ${info.travelCost.toLocaleString('zh-CN')} 元`);
    return false;
  }

  const rigSnapshots = snapshotRigsForTravel();
  packEquipmentForTravel();
  session.setLocation(id);
  refreshWallet();
  closeLaptop();
  fadeEl.classList.add('on');
  window.setTimeout(() => {
    switchWorld(id);
    restoreRigsAfterTravel(rigSnapshots);
    enterRoomNow();
    fadeEl.classList.remove('on');
    const eventHint = skyEvents.length > 0 ? `；今晚天象：${skyEvents[0].title}` : '';
    const rigHint =
      rigSnapshots.length > 0 ? '望远镜没有收起，仍摆在原来的位置' : '望远镜还在铝箱里';
    toast(`飞抵${info.region} · ${info.name}：${rigHint}${eventHint}`, true);
  }, 420);
  return true;
}

function openStarChart(): void {
  const jd = toJulianDate(state.time);
  const pointing = aimingMount().pointing();
  const altAz = altAzFromDirection(pointing[0], pointing[1], pointing[2]);
  const lunar = moonState(jd);

  const planetPositions: Record<string, { ra: number; dec: number }> = {};
  for (const target of TARGETS) {
    if (target.kind === 'planet') {
      const planet = planetState(target.id as PlanetId, jd);
      planetPositions[target.id] = { ra: planet.ra, dec: planet.dec };
    }
  }

  openStarChartPanel({
    latitude: state.latitude,
    longitude: state.longitude,
    jd,
    stars,
    targets: TARGETS,
    moon: { ra: lunar.ra, dec: lunar.dec },
    planets: planetPositions,
    aim: { altitude: altAz.altitude, azimuth: altAz.azimuth },
    selectedId: selectedTargetId,
    onSelect(id: string): void {
      selectObservationTarget(id);
      const target = findTarget(id);
      if (target) toast(`已选中 ${target.name}，实拍图已在后台准备`);
    },
    onEasterEgg(id: string): void {
      const eggId = id === 'stargazer' ? 'hidden-target' : id;
      const newly = notifyEgg(eggId);
      if (newly && eggId === 'voyager') sound.goldenRecord();
    },
    specialTarget: specialTargetFor(state.time),
  });
}

/* ---------------------------------------------------------------- 目镜模式 */

function enterScope(rig: Rig): void {
  if (mode === 'scope') return;
  mode = 'scope';
  finderMode = false;
  gotoTween = null;
  activeRig = rig;
  state.telescopeId = rig.spec.id;
  tripodShake = 0.35;
  rig.view.group.visible = false;
  scopeEl.hidden = false;
  crosshair.hidden = true;
  promptEl.hidden = true;
  deepSky?.setVisible(true);
  const selected = selectedTargetId ? findTarget(selectedTargetId) : null;
  if (selected && realDeepSkyImages) deepSky?.requestRealImage(selected);
  updateScopeImageSource(selectedTargetId);
  applySkyLimit();
  updateDeepSkyContrast();
  applyFlashlight();
  requestLock();
}

function exitScope(): void {
  if (mode === 'walk') return;
  gotoTween = null;
  const rig = activeRig;
  mode = 'walk';
  if (rig) rig.view.group.visible = true;
  scopeEl.hidden = true;
  crosshair.hidden = false;
  deepSky?.setVisible(false);
  applySkyLimit();

  // 目镜相机就架在玩家眼睛的位置，退出时把视角留在刚才看的方向，
  // 位置与朝向都不跳，抬着头看天的感觉能接上
  if (rig) {
    const [x, y, z] = rig.mount.pointing();
    const { yaw, pitch } = directionToYawPitch(x, y, z);
    player.yaw = yaw * DEG;
    player.pitch = clamp(pitch * DEG, -1.15, 1.15);
    // 镜筒停在刚才观测的方向，下次走近看到的就是它正对着月亮
    rig.view.setAim(yaw, pitch);
    saveRigDeployment(rig);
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

function enterCamera(unit: CameraUnit): void {
  if (mode === 'camera') return;
  if (photo.state === 'exposing' && photo.unit && photo.unit !== unit) {
    toast(`${photo.unit.spec.name} 还在曝光，等它拍完再来`);
    return;
  }
  if (photo.state === 'ready' && photo.unit && photo.unit !== unit) {
    toast('另一台相机上有拍好的照片，先回去取');
    return;
  }
  if (photo.state === 'ready' && photo.unit === unit) {
    collectPhoto();
    toast('照片已经存进观测日志');
  }
  mode = 'camera';
  activeCameraUnit = unit;
  state.cameraId = unit.id;
  unit.view.group.visible = false;
  photoEl.hidden = false;
  deepSky?.setVisible(true);
  const selected = selectedTargetId ? findTarget(selectedTargetId) : null;
  if (selected && realDeepSkyImages) deepSky?.requestRealImage(selected);
  updateScopeImageSource(selectedTargetId);
  photoEl.classList.toggle('fisheye', LENSES[photo.lens].mm === 8);
  crosshair.hidden = true;
  promptEl.hidden = true;
  applyFlashlight();
  requestLock();
}

function exitCamera(): void {
  if (mode !== 'camera') return;
  // 曝光不会被中断：离开相机后它继续跑，拍完会在相机上方亮红点
  if (photo.state === 'ready') collectPhoto();
  mode = 'walk';
  if (activeCameraUnit) activeCameraUnit.view.group.visible = true;
  activeCameraUnit = null;
  photoEl.hidden = true;
  photoImageRow.hidden = true;
  deepSky?.setVisible(false);
  crosshair.hidden = false;
  applySkyLimit();
  sky?.setMilkyWayOpacity(milkyWayOpacity());
  applyFlashlight();
}

function startExposure(): void {
  if (!activeCameraUnit || photo.state === 'exposing') return;
  if (photo.state === 'ready') {
    if (!photoStack || photoStack.lensIndex !== photo.lens) {
      collectPhoto();
    } else if (photoStack.frames >= 4) {
      toast('这张已经叠到 4 帧了，按 E 收起相机');
      return;
    }
  }
  photo.unit = activeCameraUnit;
  photo.state = 'exposing';
  photo.elapsed = 0;
  meteors?.clearTrails();
  meteors?.startRecording();
  world.setCameraAlert(photo.unit.id, 'busy');
  sound.shutter();
  const stackHint = photoStack ? `（第 ${photoStack.frames + 1} 帧）` : '';
  toast(`开始曝光 ${exposureSeconds()} 秒${stackHint}，可以先去干别的`);
}

function collectPhoto(): void {
  if (photo.state !== 'ready') return;
  photo.state = 'idle';
  photo.elapsed = 0;
  if (photo.unit) world.setCameraAlert(photo.unit.id, 'off');
  photo.unit = null;
  photoStack = null;
  meteors?.clearTrails();
}

function completeExposure(): void {
  if (photo.state !== 'exposing') return;
  photo.state = 'ready';
  // 快门结束的瞬间读回相机取景画面，作为相册里的真实成片
  const capturedFrame = photo.unit ? renderPhotoFrame(photo.unit, LENSES[photo.lens].fov) : null;
  meteors?.stopRecording();
  if (photo.unit) world.setCameraAlert(photo.unit.id, 'ready');

  const lens = LENSES[photo.lens];
  const seconds = exposureSeconds();
  const camera = photo.unit?.spec ?? currentCamera();
  const trails = meteors?.trailCount ?? 0;
  const fireballs = meteors?.fireballCount ?? 0;

  // 只有在相机取景里才需要把画面亮度调回来
  if (mode === 'camera') {
    applySkyLimit();
    sky?.setMilkyWayOpacity(milkyWayOpacity());
  }

  const existing =
    photoStack && photoStack.lensIndex === photo.lens ? session.getEntry(photoStack.entryId) : undefined;
  const frames = existing ? (existing.frames ?? 1) + 1 : 1;
  const meteorsTotal = (existing?.meteors ?? 0) + trails;
  const fireballsTotal = (existing?.fireballs ?? 0) + fireballs;
  const quality = evaluatePhoto({
    frames,
    lensMm: lens.mm,
    cameraBonus: camera.tipBonus,
    meteors: meteorsTotal,
    fireballs: fireballsTotal,
    eventBonus,
    seeing: weather.seeing,
    conditionPenalty: conditionPenalty(),
  });
  const totalSeconds = seconds * frames;
  const capturedAt = Date.now();
  const photoId =
    existing?.photoId ?? `shot-${capturedAt.toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const eventTitle = skyEvents[0]?.title;
  const penalty = conditionPenalty();
  const conditionText =
    penalty > 0.35
      ? ' 云层遮挡让成片反差打了折扣。'
      : '';
  const note =
    `长曝光 ${totalSeconds} 秒（${frames} 帧堆栈），记录到 ${meteorsTotal} 条流星轨迹` +
    (fireballsTotal > 0 ? `，其中 ${fireballsTotal} 颗火流星。` : '。') +
    conditionText;

  let record: LogEntry;
  if (existing) {
    record =
      session.updateEntry(existing.id, {
        catalog: `ISO 1600 · ${totalSeconds} s · ${frames} 帧`,
        note,
        meteors: meteorsTotal,
        fireballs: fireballsTotal,
        frames,
        grade: quality.grade,
        valueBonus: quality.valueBonus,
        event: eventTitle ?? existing.event,
        photoId,
      }) ?? existing;
    photoStack = { entryId: record.id, frames, lensIndex: photo.lens, grade: quality.grade };
  } else {
    record = session.addEntry({
      targetId: `photo-${lens.mm}`,
      targetName: `${lens.mm} mm 星空`,
      catalog: `ISO 1600 · ${totalSeconds} s`,
      kind: '星空照片',
      isoTime: state.time.toISOString(),
      site: `${state.latitude.toFixed(1)}°N ${state.longitude.toFixed(1)}°E`,
      gear: `三脚架相机 · ${lens.label} · ${camera.name}`,
      magnitude: 0,
      note,
      meteors: meteorsTotal,
      fireballs: fireballsTotal,
      frames,
      grade: quality.grade,
      valueBonus: quality.valueBonus,
      event: eventTitle,
      photoId,
    });
    photoStack = { entryId: record.id, frames, lensIndex: photo.lens, grade: quality.grade };
  }

  if (capturedFrame) {
    const locationInfo = LOCATIONS[currentLocation];
    const lunar = moonState(toJulianDate(state.time));
    const exif: PhotoExifData = {
      capturedAt,
      targetName: record.targetName,
      camera: camera.name,
      lens: lens.label,
      focalLengthMm: lens.mm,
      iso: 1600,
      fNumber: 2.8,
      exposureSeconds: seconds,
      totalExposureSeconds: totalSeconds,
      frames,
      latitude: state.latitude,
      longitude: state.longitude,
      altitudeM: locationInfo.altitudeM,
      site: locationInfo.name,
      grade: quality.grade,
      event: eventTitle,
      cloudCover: weather.cloud,
      seeing: weather.seeing,
      seeingLabel: weather.seeingLabel,
      transparency: weather.transparency,
      temperatureC: weather.temperatureC,
      humidity: weather.humidity,
      windKmh: weather.windKmh,
      kp: kp.kp,
      kpLive: kp.live,
      kpSource: kp.source,
      bortle: locationInfo.bortle,
      sqm: locationInfo.sqm,
      moonPhase: lunar.phase,
      moonPhaseName: moonPhaseName(lunar.phase),
      software: 'Stargazer Simulator',
    };
    void persistAlbumPhoto(capturedFrame, {
      targetName: record.targetName,
      lensMm: lens.mm,
      iso: 'ISO 1600',
      seconds: totalSeconds,
      frames,
      grade: quality.grade,
      site: record.site,
      event: eventTitle,
      capturedAt,
      exif,
    }, record);
  }

  const messages: string[] = [];
  if (session.complete('photo')) {
    refreshMissionBanner();
    messages.push('任务完成：第一张星空照片已存进日志');
  } else if (fireballsTotal > 0) {
    messages.push(`拍到 ${fireballsTotal} 颗火流星，照片评级 ${quality.grade}`);
  } else {
    messages.push(`曝光完成：${frames} 帧堆栈 · 评级 ${quality.grade}`);
  }
  photoCount += 1;
  window.localStorage.setItem(PHOTO_COUNT_KEY, String(photoCount));
  if (photoCount === 42 && window.localStorage.getItem(EGG42_KEY) !== 'on') {
    window.localStorage.setItem(EGG42_KEY, 'on');
    session.addMoney(42);
    refreshWallet();
    notifyEgg('42');
    messages.push('彩蛋：拍下 42 张照片——生命、宇宙以及一切的答案');
  }
  messages.push(...checkRewards(record));
  toast(messages.join('；'), true);
}

/** 用相机当前指向渲染一帧并读回像素，作为真实成片的底图 */
function renderPhotoFrame(unit: CameraUnit, lensFov: number): HTMLCanvasElement | null {
  if (!renderer) return null;
  const prevPosition = camera.position.clone();
  const prevQuaternion = camera.quaternion.clone();
  const prevFov = camera.fov;
  const prevAspect = camera.aspect;
  const prevLayers = camera.layers.mask;
  const prevBackground = scene.background;
  const rigVisible = unit.view.group.visible;

  // 相机就架在三脚架上，取景由相机自身的指向决定
  unit.view.group.visible = false;
  camera.position.set(unit.x, 1.22, unit.z);
  camera.rotation.set(unit.pitch * DEG, unit.yaw * DEG, 0, 'YXZ');
  camera.fov = lensFov;
  camera.aspect = renderer.domElement.width / renderer.domElement.height;
  camera.updateProjectionMatrix();

  for (const celestial of [
    sky?.group,
    moon?.group,
    sunView?.group,
    planetView?.group,
    deepSky?.group,
    meteors?.group,
    satellites?.group,
    aurora?.group,
    rareSky?.group,
  ]) {
    if (celestial) {
      celestial.position.set(camera.position.x, camera.position.y, camera.position.z);
    }
  }

  camera.layers.set(0);
  renderer.render(scene, camera);
  if (moon && moon.group.visible) {
    scene.background = null;
    camera.layers.set(1);
    renderer.autoClear = false;
    renderer.render(scene, camera);
    renderer.autoClear = true;
    scene.background = prevBackground;
  }

  const source = document.createElement('canvas');
  source.width = renderer.domElement.width;
  source.height = renderer.domElement.height;
  const context = source.getContext('2d');
  if (context) context.drawImage(renderer.domElement, 0, 0);

  // 还原相机与场景，下一帧照常渲染
  unit.view.group.visible = rigVisible;
  camera.position.copy(prevPosition);
  camera.quaternion.copy(prevQuaternion);
  camera.fov = prevFov;
  camera.aspect = prevAspect;
  camera.layers.mask = prevLayers;
  scene.background = prevBackground;
  camera.updateProjectionMatrix();

  return context ? source : null;
}

/** 后处理并写入相册；堆栈时会与同一张照片的旧帧融合 */
async function persistAlbumPhoto(
  source: HTMLCanvasElement,
  meta: PhotoMeta,
  record: LogEntry,
): Promise<void> {
  const previous =
    meta.frames > 1
      ? (await listAlbumPhotos()).find((photo) => photo.entryId === record.id)?.dataUrl
      : undefined;
  try {
    const dataUrl = await decoratePhoto(source, meta, previous);
    const saved = await saveAlbumPhoto({
      id: `photo-${record.id}`,
      entryId: record.id,
      createdAt: meta.capturedAt,
      targetName: meta.targetName,
      lensMm: meta.lensMm,
      seconds: meta.seconds,
      frames: meta.frames,
      grade: meta.grade,
      site: meta.site,
      event: meta.event,
      exif: meta.exif,
      dataUrl,
    });
    if (saved) toast('照片已存进相册，按 1 打开电脑查看', true);
    else toast('照片生成成功，但浏览器不允许写入相册');
  } catch {
    toast('这张照片没能保存下来');
  }
}

let photoHudTimer = 0;

function updatePhotoHud(dt: number): void {
  photoHudTimer -= dt;
  if (photoHudTimer > 0) return;
  photoHudTimer = 0.08;

  const selected = selectedTargetId ? findTarget(selectedTargetId) : null;
  if (selected && realDeepSkyImages && (selected.kind === 'galaxy' || selected.kind === 'nebula' || selected.kind === 'cluster' || selected.kind === 'planetary')) {
    const info = targetDirection(selected);
    if (info && angleBetween(pointingDirection(), info.direction) < Math.max(0.1, LENSES[photo.lens].fov * DEG * 0.25)) {
      deepSky?.requestRealImage(selected);
    }
  }
  updateScopeImageSource(selectedTargetId);

  const lens = LENSES[photo.lens];
  photoLensEl.textContent = lens.label;
  photoExifEl.textContent = `f/2.8 · ISO 1600 · 视场 ${lens.fov}°`;

  if (photo.state === 'exposing') {
    const total = exposureSeconds();
    const progress = Math.min(1, photo.elapsed / total);
    const frameHint = photoStack ? ` · 第 ${photoStack.frames + 1} 帧` : '';
    photoStatusEl.textContent = `曝光中 ${photo.elapsed.toFixed(0)} / ${total} s${frameHint}`;
    photoFillEl.style.width = `${(progress * 100).toFixed(1)}%`;
    const fireballs = meteors?.fireballCount ?? 0;
    photoTrailsEl.textContent =
      `流星 ${meteors?.trailCount ?? 0} 条` + (fireballs > 0 ? ` · 火流星 ${fireballs}` : '');
  } else if (photo.state === 'ready') {
    const frames = photoStack?.frames ?? 1;
    const grade = photoStack?.grade ?? 'C';
    photoStatusEl.textContent = isTouchDevice
      ? `拍摄完成 · ${frames} 帧 · 评级 ${grade} · 可继续叠加或退出相机`
      : `拍摄完成 · ${frames} 帧 · 评级 ${grade} · 空格叠加一帧 / E 收起`;
    photoFillEl.style.width = '100%';
    photoTrailsEl.textContent = `已存入日志 · 当前评级 ${grade}`;
  } else {
    photoStatusEl.textContent = isTouchDevice
      ? `点右下快门开始曝光（约 ${exposureSeconds()} s）`
      : `按 空格 开始曝光（约 ${exposureSeconds()} s）`;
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
    const frames = photoStack?.frames ?? 1;
    cameraStatusText.textContent = `相机拍摄完成 · ${frames} 帧 · 回相机处按 E 取照片`;
    cameraStatusEl.classList.add('ready');
  } else {
    cameraStatusEl.hidden = true;
  }
}

function toggleFinder(): void {
  gotoTween = null;
  finderMode = !finderMode;
  syncTouchUi();
  toast(finderMode ? '切换到寻星镜：视场 6°，用来粗对准' : `切换到主镜：视场 ${currentFov().toFixed(2)}°`);
}

/* ---------------------------------------------------------------- 双筒镜 */

function enterBinocular(): void {
  if (binocularOn || mode !== 'walk') return;
  if (sceneMode !== 'field') {
    toast('到户外再举起双筒镜');
    return;
  }
  binocularOn = true;
  binocularEl.hidden = false;
  crosshair.hidden = true;
  promptEl.hidden = true;
  nearby = null;
  deepSky?.setVisible(true);
  applySkyLimit();
  updateDeepSkyContrast();
  applyFlashlight();
  syncTouchUi();
  toast('举起 7×50 双筒镜：视场 7.5°，适合巡天、看银河和流星雨；按 R 记录目标');
}

function exitBinocular(silent = false): void {
  if (!binocularOn) return;
  binocularOn = false;
  binocularEl.hidden = true;
  crosshair.hidden = false;
  deepSky?.setVisible(false);
  applySkyLimit();
  sky?.setMilkyWayOpacity(milkyWayOpacity());
  applyFlashlight();
  syncTouchUi();
  if (!silent) toast('放下双筒镜');
}

/** 随机偶发事件：稀有真实天象、卫星/飞机、路人打赏、极光增强与夜风 */
function triggerAmbientEvent(elapsed: number): void {
  const roll = Math.random();
  const night = daylight < 0.4;

  // 稀有真实天象：月虹、STEVE 与星链/飞机
  const rareRoll = Math.random();
  if (
    rareRoll < 0.06 &&
    rareSky &&
    night &&
    moonAltitude > 15 &&
    weather.cloud > 0.15 &&
    weather.cloud < 0.8
  ) {
    const [x, y, z] = directionFromAltAz(6, moonAzimuth + 180);
    rareSky.triggerMoonbow(new THREE.Vector3(x, y, z));
    notifyEgg('moonbow');
    toast('月虹！月光穿过薄云，在反月方向架起一道淡淡的彩弧', true);
    return;
  }
  if (rareRoll < 0.11 && rareSky && night) {
    rareSky.triggerSteve();
    notifyEgg('steve');
    toast('北方天空出现一道紫红色的 STEVE 光弧，下方还挂着绿色光柱', true);
    return;
  }

  if (roll < 0.32 && satellites && !satellites.isActive) {
    const pick = Math.random();
    if (pick < 0.18) {
      satellites.startTrain();
      notifyEgg('starlink');
      toast('一串星链卫星排着队划过夜空，像一列发光的小火车', true);
      return;
    }
    if (pick < 0.32) {
      satellites.startAircraft();
      notifyEgg('aircraft');
      toast('一架夜航飞机闪着航行灯慢慢飞过，红色灯光有节奏地明灭', true);
      return;
    }
    const names = ['天宫空间站', '一颗星链卫星', '一颗气象卫星'];
    const label = satellites.startPass(names[Math.floor(Math.random() * names.length)]);
    toast(`${label}正从夜空划过，像一颗不闪的亮星慢慢移动`, true);
    return;
  }
  if (roll < 0.48 && LOCATIONS[currentLocation].aurora && night) {
    auroraBoostUntil = elapsed + 55;
    toast('极光突然增强，绿色光帘铺满了北方的天空', true);
    return;
  }
  if (roll < 0.72) {
    const tips = [
      { amount: 80 + Math.floor(Math.random() * 6) * 20, text: '路过的同学凑过来看了一眼目镜，临走前打赏了' },
      { amount: 120 + Math.floor(Math.random() * 5) * 30, text: '一位夜跑的摄影爱好者被你的望远镜吸引，赞助了' },
      { amount: 60 + Math.floor(Math.random() * 5) * 15, text: '隔壁帐篷的观星同好送来一杯热茶和' },
    ];
    const pick = tips[Math.floor(Math.random() * tips.length)];
    session.addMoney(pick.amount);
    refreshWallet();
    toast(`${pick.text} ¥${pick.amount}`, true);
    return;
  }
  if (roll < 0.88) {
    if (night && Math.random() < 0.45) {
      sound.owl();
      notifyEgg('owl');
      toast('远处传来猫头鹰低沉的叫声，夜风掠过树梢', true);
      return;
    }
    toast(
      currentLocation === 'desert'
        ? '干燥的夜风卷起细沙，远处的沙丘轮廓被月光勾了出来'
        : night
          ? '夜风掠过树梢，远处的山脊在月光下显出柔和轮廓'
          : '一阵风卷起地上的落叶，远处的山脊更清楚了',
    );
    return;
  }
  toast('云层裂开一道缝，头顶的星星忽然清晰了不少');
}

function toggleBinocular(): void {
  if (binocularOn) exitBinocular();
  else enterBinocular();
}

let binocularHudTimer = 0;

function updateBinocularHud(dt: number): void {
  binocularHudTimer -= dt;
  if (binocularHudTimer > 0) return;
  binocularHudTimer = 0.1;

  updateDeepSkyContrast();
  const cosPitch = Math.cos(player.pitch);
  const viewX = -Math.sin(player.yaw) * cosPitch;
  const viewY = Math.sin(player.pitch);
  const viewZ = -Math.cos(player.yaw) * cosPitch;

  // 彩蛋：用双筒镜看到台阶边的猫
  const nowMs = Date.now();
  if (stationCat.group.visible && nowMs - lastCatNotice > 120_000) {
    const dx = stationCat.group.position.x - player.position.x;
    const dz = stationCat.group.position.z - player.position.z;
    const distanceToCat = Math.hypot(dx, dz);
    if (distanceToCat > 0.1 && distanceToCat < 13) {
      const facing = (viewX * dx + viewZ * dz) / distanceToCat;
      if (facing > 0.955) {
        lastCatNotice = nowMs;
        notifyEgg('cat');
        const extra = noteCatEncounter();
        toast(
          extra
            ? `台阶边蹲着一只猫，也仰着头在看星星；${extra}`
            : '台阶边蹲着一只猫，也仰着头在看星星',
          true,
        );
      }
    }
  }

  const altAz = altAzFromDirection(viewX, viewY, viewZ);
  const jd = toJulianDate(state.time);
  const lst = localSiderealTime(jd, state.longitude);
  const equatorial = horizontalToEquatorial(altAz.altitude, altAz.azimuth, lst, state.latitude);
  binocularCoordEl.textContent = `${formatRa(equatorial.ra)} · ${formatDec(equatorial.dec)}`;

  const target = selectedTargetId ? findTarget(selectedTargetId) : null;
  if (!target) {
    binocularTitleEl.textContent = '自由巡天';
    binocularGuideEl.textContent = '在星图里选一个目标，或者慢慢扫过银河';
    return;
  }
  binocularTitleEl.textContent = target.name;
  const info = targetDirection(target);
  if (!info) {
    binocularGuideEl.textContent = '目标在地平线下';
    return;
  }
  const direction: [number, number, number] = [viewX, viewY, viewZ];
  const distance = angleBetween(direction, info.direction);
  if (distance < BINOCULAR_FOV * 0.25) {
    binocularGuideEl.textContent = '目标已在双筒镜中心 · 按 R 记录';
    return;
  }
  const azimuthDelta = ((info.azimuth - altAz.azimuth + 540) % 360) - 180;
  const altitudeDelta = info.altitude - altAz.altitude;
  const parts: string[] = [];
  if (Math.abs(azimuthDelta) > 0.05) {
    parts.push(`${azimuthDelta > 0 ? '右' : '左'} ${Math.abs(azimuthDelta).toFixed(1)}°`);
  }
  if (Math.abs(altitudeDelta) > 0.05) {
    parts.push(`${altitudeDelta > 0 ? '上' : '下'} ${Math.abs(altitudeDelta).toFixed(1)}°`);
  }
  binocularGuideEl.textContent = `角距 ${distance.toFixed(1)}° · ${parts.join(' ')}`;
}

function recordObservation(): void {
  if (finderMode) {
    toast('寻星镜视场太宽，切回主镜（F）再记录观测');
    return;
  }

  const fov = binocularOn ? BINOCULAR_FOV : currentFov();
  const tolerance = Math.max(0.12, fov * 0.32);
  let pointing: [number, number, number];
  if (binocularOn) {
    const cosPitch = Math.cos(player.pitch);
    pointing = [
      -Math.sin(player.yaw) * cosPitch,
      Math.sin(player.pitch),
      -Math.cos(player.yaw) * cosPitch,
    ];
  } else {
    pointing = aimingMount().pointing();
  }

  let best: { target: SkyTarget; distance: number } | null = null;
  for (const target of TARGETS) {
    // 双筒镜分辨不了太小的深空天体，只能看到星星
    if (
      binocularOn &&
      (target.kind === 'galaxy' || target.kind === 'nebula' || target.kind === 'planetary') &&
      target.sizeArcmin < 15
    ) {
      continue;
    }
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

  // 装了太阳滤镜的白天：对准太阳时记录太阳观测，而不是去找夜空目标
  if (!binocularOn && sunFilter !== 'none' && !finderMode) {
    const sun = sunViewAt(toJulianDate(state.time), state.latitude, state.longitude);
    const sunDistance = angleBetween(pointing, sun.direction);
    if (sun.altitude > 0 && sunDistance <= tolerance) {
      const opticsNow = currentOptics();
      const telescopeNow = currentTelescope();
      session.addEntry({
        targetId: sunFilter === 'halpha' ? 'sun-halpha' : 'sun-white',
        targetName: sunFilter === 'halpha' ? '太阳（Hα 色球）' : '太阳（白光光球）',
        catalog: sunFilter === 'halpha' ? 'Sol · Hα 656.3 nm' : 'Sol · White Light',
        kind: sunFilter === 'halpha' ? '太阳（Hα）' : '太阳（白光）',
        isoTime: state.time.toISOString(),
        site: `${state.latitude.toFixed(1)}°N ${state.longitude.toFixed(1)}°E`,
        gear: `${telescopeNow.apertureMm} mm ${typeLabel(telescopeNow.type)} · ${state.eyepieceMm} mm 目镜 · ${opticsNow.magnification.toFixed(0)}× · ${filterLabel(sunFilter)}`,
        magnitude: -26.7,
        note: `${solarNote(sunFilter, sunspots)} 太阳高度 ${sun.altitude.toFixed(1)}°，与视场中心角距 ${sunDistance.toFixed(2)}°。`,
        valueBonus: Math.round(eventBonus * 100) / 100,
        event: skyEvents[0]?.title,
      });
      toast(`已记录${sunFilter === 'halpha' ? ' Hα 色球' : '白光'}太阳观测 · 黑子数 ${sunspots}`, true);
      refreshMissionBanner();
      return;
    }
  }

  if (!best) {
    toast('视场里没有可记录的目标，先把天体调到中心再按 R');
    return;
  }

  const optics = currentOptics();
  const telescope = currentTelescope();
  // 天象期间观测收益更高；满月/行星在视宁度好的夜晚记录也有加成
  let valueBonus = eventBonus;
  if ((best.target.kind === 'moon' || best.target.kind === 'planet') && weather.seeing >= 4) {
    valueBonus *= 1.15;
  }
  const gearText = binocularOn
    ? '7×50 双筒镜 · 7×'
    : `${telescope.apertureMm} mm ${typeLabel(telescope.type)} · ${state.eyepieceMm} mm 目镜 · ${optics.magnification.toFixed(0)}×`;
  const record = session.addEntry({
    targetId: best.target.id,
    targetName: best.target.name,
    catalog: best.target.catalog,
    kind: kindLabel(best.target.kind),
    isoTime: state.time.toISOString(),
    site: `${state.latitude.toFixed(1)}°N ${state.longitude.toFixed(1)}°E`,
    gear: gearText,
    magnitude: best.target.magnitude,
    note: binocularOn
      ? `双筒镜里看到 ${best.target.name}，与视野中心角距 ${best.distance.toFixed(2)}°。${best.target.description}`
      : `天体位于视场中心，与视野中心角距 ${best.distance.toFixed(2)}°。${best.target.description}`,
    valueBonus: Math.round(valueBonus * 100) / 100,
    event: skyEvents[0]?.title,
  });

  const messages: string[] = [];
  if (best.target.kind === 'star' && session.complete('star')) messages.push('任务完成：把一颗亮星放进主镜');
  if (best.target.kind === 'moon' && session.complete('moon')) messages.push('任务完成：记录一次月球');
  if (DEEP_SKY_IDS.has(best.target.id) && session.complete('deepsky')) {
    messages.push('任务完成：第一次深空天体');
  }

  messages.push(...checkRewards(record));
  if (messages.length > 0) refreshWallet();

  toast(messages.length > 0 ? messages.join('；') : `已记录 ${best.target.name}`, true);
  refreshMissionBanner();
}

let scopeHudTimer = 0;

function updateScopeImageSource(targetId: string | null, url?: string | null): void {
  if (scopeImageTargetId !== targetId) {
    scopeImageTargetId = targetId;
    scopeImageUrl = url ?? null;
  } else if (url !== undefined) {
    scopeImageUrl = url;
  }
  const status = targetId ? imageStatuses.get(targetId) : undefined;
  const visible = Boolean(targetId && targetId === selectedTargetId && realDeepSkyImages && (scopeImageUrl || status));
  scopeImageRow.hidden = !visible;
  scopeImageSource.hidden = !scopeImageUrl;
  scopeImageStatus.hidden = scopeImageUrl !== null;
  scopeImageRetry.hidden = status !== 'error';
  if (scopeImageUrl) scopeImageSource.href = scopeImageUrl;
  else scopeImageSource.removeAttribute('href');
  if (status === 'loading') scopeImageStatus.textContent = 'NASA 实拍图加载中…';
  if (status === 'error') scopeImageStatus.textContent = '实拍图加载失败（仍使用程序化贴图）';
  const photoStatus = targetId ? imageStatuses.get(targetId) : undefined;
  photoImageRow.hidden = !(targetId === selectedTargetId && realDeepSkyImages && (photoStatus || (url && mode === 'camera')));
  if (url) {
    photoImageSource.href = url;
    photoImageSource.textContent = 'NASA 实拍图 · 查看来源 ↗';
  } else {
    photoImageSource.removeAttribute('href');
    photoImageSource.textContent = status === 'error'
      ? 'NASA 实拍图加载失败 · 可回目镜重试'
      : 'NASA 实拍图加载中…';
  }
}

function updateRealImageStatus(target: SkyTarget, status: 'loading' | 'loaded' | 'error'): void {
  imageStatuses.set(target.id, status);
  updateScopeImageSource(target.id);
  if (target.id === selectedTargetId) {
    photoImageRow.hidden = !realDeepSkyImages;
    photoImageSource.textContent = status === 'error'
      ? 'NASA 实拍图加载失败 · 可回目镜重试'
      : 'NASA 实拍图 · 查看来源 ↗';
  }
}

scopeImageRetry.addEventListener('click', () => {
  const target = selectedTargetId ? findTarget(selectedTargetId) : null;
  if (target) deepSky?.retryRealImage(target);
});

function updateScopeHud(dt: number): void {
  scopeHudTimer -= dt;
  if (scopeHudTimer > 0) return;
  scopeHudTimer = 0.1;
  updateScopeImageSource(selectedTargetId);

  const optics = currentOptics();
  scopeModeEl.textContent = finderMode
    ? '寻星镜'
    : `主镜 ${state.eyepieceMm} mm${barlowOn ? ' · 2× 巴洛' : ''}`;
  const refractionNote = pointingRefractionDeg * 60 > 6
    ? ` · 折射 +${(pointingRefractionDeg * 60).toFixed(0)}′`
    : '';
  const extinctionNote = pointingExtinction > 0.3
    ? ` · 消光 ${pointingExtinction.toFixed(1)} 等`
    : '';
  scopeMetaEl.textContent =
    (finderMode
      ? '视场 6.00° · 粗对准用'
      : `${optics.magnification.toFixed(0)}× · 视场 ${optics.trueFovDeg.toFixed(2)}°`) +
    (sunFilter !== 'none' ? ` · ${filterLabel(sunFilter)}` : '') +
    refractionNote + extinctionNote;
  updateDeepSkyContrast();

  const pointing = aimingMount().pointing();
  const jd = toJulianDate(state.time);
  const sun = sunViewAt(jd, state.latitude, state.longitude);
  if (
    !finderMode &&
    sunFilter === 'none' &&
    sun.altitude > 0 &&
    angleBetween(pointing, sun.direction) < Math.max(0.5, currentFov() * 0.4) &&
    Date.now() - lastSunWarning > 30_000
  ) {
    lastSunWarning = Date.now();
    toast('危险：不能用未加滤镜的望远镜对准太阳！按 J 装上巴德膜或 Hα 太阳镜');
  }
  const altAz = altAzFromDirection(pointing[0], pointing[1], pointing[2]);
  const lst = localSiderealTime(jd, state.longitude);
  const equatorial = horizontalToEquatorial(altAz.altitude, altAz.azimuth, lst, state.latitude);
  scopeCoordEl.textContent = `${formatRa(equatorial.ra)} · ${formatDec(equatorial.dec)}`;

  const target = selectedTargetId ? findTarget(selectedTargetId) : null;
  if (gotoTween) {
    const progress = Math.min(1, gotoTween.elapsed / gotoTween.duration);
    scopeTitleEl.textContent = `GoTo 转向 ${gotoTween.targetName}`;
    scopeGuideEl.textContent = `正在转动镜筒（${Math.round(progress * 100)}%）· 尚未对准`;
    return;
  }
  if (!target) {
    scopeTitleEl.textContent = '自由观测';
    const cloudText = `当前方向云量 ${Math.round(cloudOcclusion() * 100)}%`;
    scopeGuideEl.textContent = `在星图里选一个目标 · ${cloudText}`;
    return;
  }

  scopeTitleEl.textContent = target.name;
  if (target.kind === 'planet' && !finderMode) {
    const planet = planetState(target.id as PlanetId, jd);
    scopeTitleEl.textContent = `${target.name} · 视直径 ${planet.angularDiameterArcsec.toFixed(1)}″`;
  }
  const info = targetDirection(target);
  if (!info) {
    scopeGuideEl.textContent = '目标在地平线下';
    return;
  }

  // 月球：把视场中心投影到月面，显示真实月面坐标与附近地名
  if (target.kind === 'moon' && !finderMode) {
    const selenographic = moon?.selenographicCoordinates(pointing);
    if (selenographic) {
      const feature = lunarFeatureAt(selenographic.lon, selenographic.lat);
      scopeGuideEl.textContent =
        `月面坐标 ${formatLunarCoordinates(selenographic.lon, selenographic.lat)}` +
        (feature ? ` · ${feature.name}` : '');
      if (feature?.kind === 'site') {
        if (lastLandingSite !== feature.id) {
          lastLandingSite = feature.id;
          notifyEgg('landing-site');
          toast(`已对准${feature.name}，这是真实任务留下的着陆点`, true);
        }
      } else {
        lastLandingSite = '';
      }
      return;
    }
  }

  const distance = angleBetween(pointing, info.direction);
  const azimuthDelta = ((info.azimuth - altAz.azimuth + 540) % 360) - 180;
  const altitudeDelta = info.altitude - altAz.altitude;

  if (distance < Math.max(0.1, currentFov() * 0.25)) {
    const isDeepSky = target.kind === 'galaxy' || target.kind === 'nebula' || target.kind === 'cluster' || target.kind === 'planetary';
    if (!finderMode && isDeepSky && realDeepSkyImages) deepSky?.requestRealImage(target);
    const imageText = !finderMode && isDeepSky && realDeepSkyImages
      ? (scopeImageUrl ? ' · NASA 实拍图' : ' · 实拍图按需加载') : '';
    scopeGuideEl.textContent = `目标已在视场中心 · 按 R 记录${imageText}`;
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
/** 触屏模式下的"已进入观测"状态，代替 pointer lock */
let touchActive = false;

function isLocked(): boolean {
  if (isTouchDevice) return touchActive && !isDialogOpen() && !laptop.isOpen();
  return document.pointerLockElement === canvas;
}

function requestLock(): void {
  if (isLocked()) return;
  sound.start();
  sound.setIndoor(sceneMode === 'room');
  if (isTouchDevice) {
    touchActive = true;
    updateStartOverlay();
    return;
  }
  const result = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
  if (result && typeof result.catch === 'function') result.catch(() => {});
}

function updateStartOverlay(): void {
  const locked = isLocked();
  startOverlay.hidden = locked || isDialogOpen() || laptop.isOpen();
  resumeButton.textContent = hasEntered ? '继续观测' : '进入观测点';
}

/* ---------------------------------------------------------------- 新手引导 */

let guideDismissed = false;
let lastGuideId = '';

guideCloseButton.addEventListener('click', () => {
  guideDismissed = true;
  guideEl.hidden = true;
});

/** 按当前进度给出下一步该做什么；入门任务全部完成后不再提示 */
function currentGuideStep(): { id: string; title: string; text: string; index: number } | null {
  if (!hasEntered) return null;
  if (MISSIONS.every((mission) => session.isComplete(mission.id))) return null;
  const newPlayer = session.totalObservations === 0;
  if (sceneMode === 'room') {
    // 老玩家回到屋里时不再重复开箱 / 出门的提示
    if (!newPlayer) return null;
    if (!roomState.opened) {
      return {
        id: 'room-case',
        index: 1,
        title: '打开社团的铝箱',
        text: '走近木地板上的铝箱，按 E 看看社团给你留了什么。',
      };
    }
    return {
      id: 'room-exit',
      index: 2,
      title: '推门去野外观测点',
      text: '走到门口按 E 出去；观测点的小屋里有公告板和观测日志。',
    };
  }
  if (rigs.length === 0) {
    if (!fieldCase.visible) {
      return {
        id: 'case-place',
        index: 2,
        title: '先把铝箱放下',
        text: '按 3 把铝箱摆在脚边，再走过去取望远镜。',
      };
    }
    return {
      id: 'case-open',
      index: 3,
      title: '取出一台望远镜',
      text: '走近铝箱按 E，先把三脚架立起来。',
    };
  }
  if (rigs.some((rig) => rig.state === 'placed' && !rig.assembling)) {
    return {
      id: 'assemble',
      index: 4,
      title: '让望远镜自动装配',
      text: '走近三脚架按 E，赤道仪、配重、镜筒和目镜会依次装好。',
    };
  }
  if (session.totalObservations === 0) {
    return {
      id: 'first-record',
      index: 5,
      title: '记录第一个目标',
      text: '走近装好的望远镜按 E 进目镜，用 F 切寻星镜找目标，对准后按 R 记录。',
    };
  }
  if (!session.isComplete('photo')) {
    return {
      id: 'first-photo',
      index: 6,
      title: '拍一张星空照片',
      text: '场地里有架好的相机，走近按 E 取景；1–4 换镜头，空格开始长曝光。',
    };
  }
  return null;
}

function updateGuide(): void {
  if (
    guideDismissed ||
    !isLocked() ||
    isDialogOpen() ||
    laptop.isOpen() ||
    mode !== 'walk'
  ) {
    if (!guideEl.hidden) guideEl.hidden = true;
    lastGuideId = '';
    return;
  }
  const step = currentGuideStep();
  if (!step) {
    if (!guideEl.hidden) guideEl.hidden = true;
    lastGuideId = '';
    return;
  }
  if (step.id === lastGuideId && !guideEl.hidden) return;
  lastGuideId = step.id;
  guideStepEl.textContent = `新手引导 ${step.index} / 6`;
  guideTitleEl.textContent = step.title;
  guideTextEl.textContent = step.text;
  guideEl.hidden = false;
}

function openLaptop(): void {
  if (mode !== 'walk' || binocularOn) return;
  laptop.openWith('shop');
  if (isLocked()) document.exitPointerLock();
  promptEl.hidden = true;
  nearby = null;
}

function closeLaptop(): void {
  laptop.close();
  // 在电脑里可能领了计划奖励或买了东西，回来时同步一下余额
  refreshWallet();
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

/** 把一次"转视角/转镜筒"的位移应用到当前模式 */
function applyLook(dx: number, dy: number, touch = false): void {
  const touchGain = touch ? touchSettings.sensitivity : 1;
  if (mode === 'walk' && binocularOn) {
    // 双筒镜视场窄，按每像素对应的视场角换算，拖动手感接近目镜
    const perPixel = (BINOCULAR_FOV / Math.max(window.innerHeight, 1)) * 2;
    const gain = (touch ? 6 : 1) * touchGain;
    player.yaw -= dx * perPixel * DEG * gain;
    player.pitch = clamp(player.pitch - dy * perPixel * DEG * gain, -1.15, 1.15);
    return;
  }
  if (mode === 'walk') {
    player.look(dx * (touch ? 1.6 : 1) * touchGain, dy * (touch ? 1.6 : 1) * touchGain);
  } else if (mode === 'scope') {
    if (gotoTween) return;
    const fov = currentFov();
    const perPixel = (fov / Math.max(window.innerHeight, 1)) * 2;
    // 手指一次只能拖过半个屏幕，给一个较大的倍率，不然小视场里根本转不动
    const gain = (touch ? 12 : 1) * touchGain;
    activeRig?.mount.slew(-dx * perPixel * gain, -dy * perPixel * gain);
  } else {
    if (photo.state === 'exposing') return;
    if (!activeCameraUnit) return;
    const fov = LENSES[photo.lens].fov;
    const perPixel = (fov / Math.max(window.innerHeight, 1)) * 2;
    const gain = (touch ? 2.5 : 1) * touchGain;
    activeCameraUnit.yaw -= dx * perPixel * gain;
    activeCameraUnit.pitch = clamp(
      activeCameraUnit.pitch - dy * perPixel * gain,
      -3,
      88,
    );
  }
}

window.addEventListener('mousemove', (event) => {
  if (!isLocked()) return;
  applyLook(event.movementX, event.movementY);
});

// 触屏：一根手指拖动屏幕转视角，双指捏合切寻星镜 / 镜头，轻点等于互动
interface TouchPoint {
  x: number;
  y: number;
  startX: number;
  startY: number;
  time: number;
}
const touchPoints = new Map<number, TouchPoint>();
let lookPointer: number | null = null;
let lookX = 0;
let lookY = 0;
let pinchStartDistance = 0;
let pinchConsumed = false;
let multiGesture = false;

function isUiTarget(target: EventTarget | null): boolean {
  return (
    target instanceof Element &&
    Boolean(target.closest('button, input, select, textarea, #joystick, #start, #dialog, .laptop'))
  );
}

function pinchDistance(): number {
  const points = [...touchPoints.values()];
  if (points.length < 2) return 0;
  return Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
}

/** 捏合一次触发一个动作，之后直到手指全部抬起都不再重复触发 */
function triggerPinch(shrink: boolean): void {
  if (mode === 'scope') {
    toggleFinder();
  } else if (mode === 'camera') {
    applyLens((photo.lens + (shrink ? 1 : 3)) % LENSES.length);
  }
}

document.addEventListener(
  'pointerdown',
  (event) => {
    if (!isTouchDevice || event.pointerType === 'mouse') return;
    if (!isLocked() || isUiTarget(event.target)) return;
    touchPoints.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      time: performance.now(),
    });
    if (touchPoints.size === 1) {
      lookPointer = event.pointerId;
      lookX = event.clientX;
      lookY = event.clientY;
    } else {
      lookPointer = null;
      multiGesture = true;
      pinchStartDistance = pinchDistance();
      pinchConsumed = false;
    }
  },
  { passive: true },
);

document.addEventListener(
  'pointermove',
  (event) => {
    const point = touchPoints.get(event.pointerId);
    if (!point) return;
    point.x = event.clientX;
    point.y = event.clientY;

    if (touchPoints.size >= 2 && !pinchConsumed) {
      const distance = pinchDistance();
      if (Math.abs(distance - pinchStartDistance) > 55) {
        pinchConsumed = true;
        triggerPinch(distance < pinchStartDistance);
      }
      return;
    }
    if (event.pointerId !== lookPointer) return;
    const dx = event.clientX - lookX;
    const dy = event.clientY - lookY;
    lookX = event.clientX;
    lookY = event.clientY;
    // 手指拖动比鼠标位移大，稍微放大一点手感
    applyLook(dx, dy, true);
  },
  { passive: true },
);

const endLook = (event: PointerEvent): void => {
  const point = touchPoints.get(event.pointerId);
  const count = touchPoints.size;
  const quick = point ? performance.now() - point.time < 400 : false;
  const still = point ? Math.hypot(point.x - point.startX, point.y - point.startY) < 12 : false;

  // 双指轻点：开关笔记本电脑
  if (count === 2 && multiGesture && !pinchConsumed && quick && still && event.type === 'pointerup') {
    const points = [...touchPoints.values()];
    if (points.every((p) => Math.hypot(p.x - p.startX, p.y - p.startY) < 12)) toggleLaptop();
  }
  // 单指轻点：等同于「互动 / 退出目镜」
  if (count === 1 && !multiGesture && quick && still && event.type === 'pointerup') primaryAction();

  touchPoints.delete(event.pointerId);
  if (event.pointerId === lookPointer) lookPointer = null;
  if (touchPoints.size === 0) {
    multiGesture = false;
    pinchConsumed = false;
  }
};
document.addEventListener('pointerup', endLook);
document.addEventListener('pointercancel', endLook);

canvas.addEventListener('contextmenu', (event) => {
  if (isTouchDevice) event.preventDefault();
});

/** E / 互动按钮：目镜和相机里是退出，步行时是交互 */
function primaryAction(): void {
  if (binocularOn) exitBinocular();
  else if (mode === 'scope') exitScope();
  else if (mode === 'camera') exitCamera();
  else interact();
}

window.addEventListener('keydown', (event) => {
  if (event.code === 'Escape') {
    if (binocularOn) {
      exitBinocular();
      return;
    }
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
  // 未进入观测（指针锁丢失 / 触屏未激活）时屏蔽所有快捷键，避免误触
  if (!isLocked()) return;

  keys.add(event.code);

  if (event.code === 'KeyE') {
    primaryAction();
    event.preventDefault();
  } else if (event.code === 'KeyF' && mode === 'scope') {
    toggleFinder();
  } else if (event.code === 'KeyF' && mode === 'walk' && sceneMode === 'field') {
    feedCat();
  } else if (event.code === 'KeyB' && mode === 'scope') {
    toggleBarlow();
  } else if (event.code === 'KeyT' && mode === 'scope') {
    gotoTarget();
  } else if (event.code === 'KeyR' && (mode === 'scope' || (mode === 'walk' && binocularOn))) {
    recordObservation();
  } else if (event.code === 'KeyV' && mode === 'walk') {
    toggleBinocular();
  } else if (event.code === 'KeyG' && sceneMode === 'field') {
    makeWish();
  } else if (event.code === 'KeyM') {
    toggleMute();
  } else if (event.code === 'KeyJ' && mode === 'scope') {
    cycleSunFilter();
  } else if (event.code === 'Space' && mode === 'camera') {
    if (photo.state === 'exposing') toast('曝光进行中，可以先离开相机去干别的');
    else startExposure();
    event.preventDefault();
  } else if (mode === 'camera' && /^Digit[1-4]$/.test(event.code)) {
    applyLens(Number(event.code.slice(5)) - 1);
  } else if (event.code === 'Digit1' && mode === 'walk' && !binocularOn) {
    toggleLaptop();
  } else if (event.code === 'Digit2' && mode === 'walk' && !binocularOn) {
    cycleFlashlight();
  } else if (event.code === 'Digit3' && mode === 'walk' && !binocularOn) {
    toggleCase();
  }
});

window.addEventListener('keyup', (event) => {
  keys.delete(event.code);
});

window.addEventListener('blur', () => {
  keys.clear();
  setJoystick(0, 0);
});

/* ---------------------------------------------------------------- 触屏操作 */

const joystickEl = must<HTMLDivElement>('joystick');
const joystickKnob = must<HTMLDivElement>('joystick-knob');
const touchMove = { x: 0, y: 0 };
const JOY_RADIUS = 42;
let joystickPointer: number | null = null;

function setJoystick(x: number, y: number): void {
  const length = Math.hypot(x, y);
  const scale = length > JOY_RADIUS ? JOY_RADIUS / length : 1;
  const nx = x * scale;
  const ny = y * scale;
  joystickKnob.style.transform = `translate(${nx.toFixed(1)}px, ${ny.toFixed(1)}px)`;
  touchMove.x = nx / JOY_RADIUS;
  touchMove.y = ny / JOY_RADIUS;
}

function joystickCenter(): { x: number; y: number } {
  const rect = joystickEl.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

joystickEl.addEventListener('pointerdown', (event) => {
  if (joystickPointer !== null) return;
  joystickPointer = event.pointerId;
  joystickEl.setPointerCapture(event.pointerId);
  const center = joystickCenter();
  setJoystick(event.clientX - center.x, event.clientY - center.y);
  event.preventDefault();
});

joystickEl.addEventListener('pointermove', (event) => {
  if (event.pointerId !== joystickPointer) return;
  const center = joystickCenter();
  setJoystick(event.clientX - center.x, event.clientY - center.y);
});

const releaseJoystick = (event: PointerEvent): void => {
  if (event.pointerId !== joystickPointer) return;
  joystickPointer = null;
  setJoystick(0, 0);
};
joystickEl.addEventListener('pointerup', releaseJoystick);
joystickEl.addEventListener('pointercancel', releaseJoystick);

const touchInteractButton = must<HTMLButtonElement>('touch-interact');
const touchShutterButton = must<HTMLButtonElement>('touch-shutter');

document.querySelectorAll<HTMLButtonElement>('[data-touch]').forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.dataset.touch;
    if (action === 'menu') {
      if (laptop.isOpen()) closeLaptop();
      if (isDialogOpen()) closeDialog();
      touchActive = false;
      setJoystick(0, 0);
      updateStartOverlay();
      return;
    }
    if (!isLocked()) return;
    switch (action) {
      case 'interact':
        primaryAction();
        break;
      case 'laptop':
        toggleLaptop();
        break;
      case 'light':
        cycleFlashlight();
        break;
      case 'case':
        toggleCase();
        break;
      case 'finder':
        toggleFinder();
        break;
      case 'record':
        recordObservation();
        break;
      case 'barlow':
        toggleBarlow();
        break;
      case 'goto':
        gotoTarget();
        break;
      case 'binocular':
        toggleBinocular();
        break;
      case 'wish':
        makeWish();
        break;
      case 'feed':
        feedCat();
        break;
      case 'solar':
        if (mode === 'scope') cycleSunFilter();
        else toast('进目镜后才能切换太阳滤镜');
        break;
      case 'stats':
        if (mode === 'walk') {
          laptop.openWith('stats');
          if (!isTouchDevice && isLocked()) document.exitPointerLock();
          promptEl.hidden = true;
          nearby = null;
        }
        break;
      case 'mute':
        toggleMute();
        break;
      case 'lens':
        applyLens(Number(button.dataset.lens ?? 0));
        break;
      case 'shutter':
        if (photo.state === 'exposing') toast('曝光进行中，可以先离开相机去干别的');
        else startExposure();
        break;
    }
  });
});

/** 根据当前模式切换屏幕按钮文字与高亮 */
let lastTouchUiKey = '';

function syncTouchUi(): void {
  if (!isTouchDevice) return;
  document.body.dataset.mode = binocularOn ? 'binocular' : mode;
  if (mode !== 'walk' || binocularOn) setJoystick(0, 0);

  const interactLabel = binocularOn
    ? '放下双筒'
    : mode === 'walk'
      ? '互动'
      : mode === 'scope'
        ? '退出目镜'
        : '退出相机';
  if (touchInteractButton.textContent !== interactLabel) {
    touchInteractButton.textContent = interactLabel;
  }

  const shutterLabel =
    photo.state === 'ready' ? '叠加一帧' : photo.state === 'exposing' ? '曝光中…' : '开始曝光';
  if (touchShutterButton.textContent !== shutterLabel) {
    touchShutterButton.textContent = shutterLabel;
  }

  document.querySelectorAll<HTMLButtonElement>('[data-touch="lens"]').forEach((button) => {
    button.classList.toggle('active', Number(button.dataset.lens) === photo.lens);
  });

  document.querySelectorAll<HTMLButtonElement>('[data-touch="finder"]').forEach((button) => {
    button.classList.toggle('active', finderMode);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-touch="barlow"]').forEach((button) => {
    button.classList.toggle('active', barlowOn);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-touch="light"]').forEach((button) => {
    button.classList.toggle('active', vision.lightMode !== 'off');
    button.textContent =
      vision.lightMode === 'off' ? '照明' : LIGHT_MODE_LABEL[vision.lightMode];
  });
  document.querySelectorAll<HTMLButtonElement>('[data-touch="binocular"]').forEach((button) => {
    button.classList.toggle('active', binocularOn);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-touch="case"]').forEach((button) => {
    button.classList.toggle('active', fieldCase.visible);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-touch="solar"]').forEach((button) => {
    button.classList.toggle('active', sunFilter !== 'none');
    button.textContent = sunFilter === 'none' ? '太阳镜' : filterLabel(sunFilter).split('（')[0];
  });
}

canvas.addEventListener('click', () => {
  if (!isDialogOpen() && !laptop.isOpen()) requestLock();
});

resumeButton.addEventListener('click', () => {
  const first = !hasEntered;
  requestLock();
  if (first) {
    hasEntered = true;
    window.setTimeout(
      () =>
        toast(
          isTouchDevice
            ? '推门出去，点右下角「铝箱」放下箱子，再点「互动」取出三脚架'
            : '推门出去，按 3 把铝箱放在脚边再取出三脚架',
        ),
      500,
    );
  }
  updateStartOverlay();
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
      eyepieceMm: state.eyepieceMm,
      telescopeName: telescope.name,
      apertureMm: telescope.apertureMm,
      focalLengthMm: telescope.focalLengthMm,
      quality: qualityLevel,
      touchSensitivity: touchSettings.sensitivity,
      touchLeftHanded: touchSettings.leftHanded,
      isTouchDevice,
      realDeepSkyImages,
    },
    {
      onRealDeepSkyImagesChange(enabled): void {
        realDeepSkyImages = enabled;
        window.localStorage.setItem(REAL_IMAGE_SETTING, enabled ? 'on' : 'off');
        deepSky?.setRealImagesEnabled(enabled);
        if (!enabled) updateScopeImageSource(selectedTargetId, null);
        const selected = selectedTargetId ? findTarget(selectedTargetId) : null;
        if (enabled && selected) deepSky?.requestRealImage(selected);
        toast(enabled ? '深空 NASA 实拍图已开启，常用目标使用内置实拍图' : '已切换为程序化深空贴图');
      },
      onTouchChange(sensitivity, leftHanded): void {
        touchSettings.sensitivity = sensitivity;
        touchSettings.leftHanded = leftHanded;
        saveTouchSettings(touchSettings);
        applyTouchLayout(touchSettings);
      },
      onEyepieceChange(focalLengthMm): void {
        state.eyepieceMm = focalLengthMm;
      },
      onResetLog(): void {
        session.clearEntries();
        toast('观测日志已清空');
      },
      onQualityChange(level): void {
        applyQuality(level);
      },
    },
  );
}

/** 切换画质：分辨率、星点数量与月面细节立即生效；抗锯齿在刷新页面后生效 */
function applyQuality(level: QualityLevel): void {
  const antialiasChanged = (level === 'low') !== (qualityLevel === 'low');
  qualityLevel = level;
  saveQuality(level);
  renderer.setPixelRatio(renderPixelRatio());
  sky?.setPixelRatio(renderPixelRatio());
  sky?.setQuality(level);
  moon?.setQuality(level);
  resize();
  toast(
    `画质已切换为「${QUALITY_PROFILES[level].label}」` +
      (antialiasChanged ? '：抗锯齿设置刷新页面后生效' : ''),
    true,
  );
}

setDialogStateListener((open) => {
  if (open && isLocked()) document.exitPointerLock();
  if (!open) sound.tapeStop();
  updateStartOverlay();
});

/* ---------------------------------------------------------------- 主循环 */

function resize(): void {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(height, 1);
  camera.updateProjectionMatrix();
  sky?.setPixelRatio(renderPixelRatio());
}
window.addEventListener('resize', resize);

const clock = new THREE.Clock();

let lastHudClock = '';
/** 顶部 HUD 当前时间（跟随系统时钟） */
function updateHudClock(): void {
  const time = state.time;
  const pad = (value: number) => String(value).padStart(2, '0');
  const text =
    `${pad(time.getMonth() + 1)}.${pad(time.getDate())} ` +
    `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;
  if (text === lastHudClock) return;
  lastHudClock = text;
  clockValue.textContent = text;
}

function animate(): void {
  requestAnimationFrame(animate);
  const realDt = clock.getDelta();
  const dt = Math.min(realDt, 0.05);
  const elapsed = clock.elapsedTime;

  // 相机曝光独立于当前模式：人走开它也继续跑
  if (photo.state === 'exposing') {
    photo.elapsed += dt;
    if (mode === 'camera') {
      applySkyLimit();
      updateDeepSkyContrast();
    }
    if (photo.elapsed >= exposureSeconds()) completeExposure();
  }
  updateCameraStatus(dt);

  skyInfoTimer -= dt;
  if (skyInfoTimer <= 0) {
    skyInfoTimer = 5;
    refreshSkyInfo();
    checkFestival();
  }

  weatherRefreshTimer -= dt;
  if (weatherRefreshTimer <= 0) {
    weatherRefreshTimer = liveForecast ? 600 : 120;
    void refreshLiveWeather(true);
  }

  // 48 小时预报窗口滚动更新；夜光采样每 6 小时刷新一次
  issRefreshTimer -= dt;
  if (issRefreshTimer <= 0) {
    issRefreshTimer = 1800;
    void refreshIssForecast();
  }
  blackMarbleRefreshTimer -= dt;
  if (blackMarbleRefreshTimer <= 0) {
    blackMarbleRefreshTimer = 6 * 3600;
    void refreshBlackMarble();
  }

  // Kp 每 15 分钟刷新一次（NOAA 一分钟一个点），太阳黑子数每 6 小时一次
  kpRefreshTimer -= dt;
  if (kpRefreshTimer <= 0) {
    kpRefreshTimer = 900;
    void refreshKp();
  }
  sunspotRefreshTimer -= dt;
  if (sunspotRefreshTimer <= 0) {
    sunspotRefreshTimer = 6 * 3600;
    void refreshSunspots();
  }

  // 直接对齐系统时间：低帧率或标签页切走后也能保持真实时刻，与 ISS / 天气一致
  state.time = new Date();
  updateHudClock();

  // 暗适应与光害都按真实经过时间推进，不受低帧率影响
  vision.update(Math.min(realDt, 0.5), sceneMode === 'room' ? 1 : daylight);
  dynamicPollution = lightPollutionModel.update(
    Math.min(realDt, 0.5),
    elapsed,
    currentLocation,
    LOCATIONS[currentLocation].sqm,
    state.time.getHours() + state.time.getMinutes() / 60,
    sceneMode === 'room' ? 1 : daylight,
    LOCATIONS[currentLocation].bortle,
    viirsPenalty(),
  );
  visionHudTimer -= realDt;
  if (visionHudTimer <= 0) {
    visionHudTimer = 0.3;
    const lightText = vision.lightMode === 'off' ? '无照明' : LIGHT_MODE_LABEL[vision.lightMode];
    visionChip.textContent =
      `暗适应 ${Math.round(vision.level * 100)}% · ${lightText}` +
      (dynamicPollution.label === '光害平稳' ? '' : ` · ${dynamicPollution.label}`) +
      (mist > 0.35 ? ' · 薄雾' : '');
    visionChip.className = `sky-chip vision ${vision.lightMode}`;
    visionChip.title =
      `${dynamicPollution.label}；光害额外压暗 ${dynamicPollution.magPenalty.toFixed(2)} 等` +
      ` · 当前指向大气折射 ${(pointingRefractionDeg * 60).toFixed(1)}′、消光 ${pointingExtinction.toFixed(2)} 等`;
  }

  const jd = toJulianDate(state.time);
  if (sceneMode === 'field') {
    glareTimer -= realDt;
    if (glareTimer <= 0) {
      glareTimer = 0.3;
      // 先算太阳高度：低于地平 6° 开始算黄昏，升到 4° 以上是白天
      const sun = sunEquatorial(jd);
      const sunHorizontal = equatorialToHorizontal(
        sun.ra,
        sun.dec,
        localSiderealTime(jd, state.longitude),
        state.latitude,
      );
      sunAltitude = sunHorizontal.altitude;
      sunAzimuth = sunHorizontal.azimuth;
      daylight = clamp((sunAltitude + 6) / 10, 0, 1);

      // 薄雾：高湿度、小风的夜里缓慢起伏，抬高消光并压暗极限星等
      const humidity = weather.humidity ?? 55;
      const wind = weather.windKmh ?? 8;
      const mistBase = clamp((humidity - 68) / 26, 0, 1) * clamp(1 - wind / 18, 0.12, 1);
      const mistWave = 0.6 + 0.4 * Math.sin(elapsed * 0.09 + state.longitude * 0.05);
      mist = clamp(mistBase * mistWave * (1 - daylight * 0.6), 0, 1);

      glare = computeGlare();
      sky?.setDaylight(daylight);
      sky?.setMoonlight(glare);
      updateAtmosphere();
      clouds?.setDaylight(daylight);
      sunView?.setFilter(sunFilter, sunspots);
      sunView?.update(jd, state.latitude, state.longitude, pointingRefractionDeg);
      moon?.setDaylight(daylight);
      world.setDaylight(daylight, sunAltitude, sunAzimuth);
      applySkyLimit();
      updateDeepSkyContrast();

      // 月球高度与方向：月虹、中秋玉兔和光害判断都用得上
      const moonBody = moonState(jd);
      const moonHorizontal = equatorialToHorizontal(
        moonBody.ra,
        moonBody.dec,
        localSiderealTime(jd, state.longitude),
        state.latitude,
      );
      moonAltitude = moonHorizontal.altitude;
      moonAzimuth = moonHorizontal.azimuth;
      const humidityNow = weather.humidity ?? 50;
      const moonHalo =
        moonAltitude > 15 &&
        daylight < 0.2 &&
        moonBody.phase > 0.3 &&
        weather.cloud > 0.12 &&
        weather.cloud < 0.72 &&
        humidityNow > 52
          ? clamp((humidityNow - 48) / 35, 0, 1) *
            clamp((0.72 - weather.cloud) / 0.3, 0, 1) *
            0.55
          : 0;
      sky?.setMoonHalo(moonHalo);
      if (festivalFor(state.time) === 'midautumn' && moonAltitude > 3) {
        const [mx, my, mz] = directionFromAltAz(moonAltitude, moonAzimuth);
        rareSky?.setMoonRabbit(new THREE.Vector3(mx, my, mz));
      } else {
        rareSky?.setMoonRabbit(null);
      }

      // 月全食 / 月偏食：月亮染上暗红色
      const eclipseEvent = skyEvents.find((event) => event.kind === 'lunar-eclipse');
      let bloodMoon = 0;
      if (eclipseEvent && moonAltitude > 5 && daylight < 0.2) {
        bloodMoon = eclipseEvent.title.includes('月全食')
          ? 0.9
          : eclipseEvent.title.includes('月偏食')
            ? 0.35
            : 0.12;
      }
      moon?.setEclipse(bloodMoon);
      if (bloodMoon > 0.5) {
        const key = localDateKey(state.time);
        if (lastBloodMoonDate !== key) {
          lastBloodMoonDate = key;
          toast('月全食正在发生：月亮变成了暗红色', true);
        }
      }

      // 月掩行星 / 亮星：月球与目标角距小于约 0.35° 时提醒
      let occulted: { name: string; separation: number } | null = null;
      for (const planetId of ['mars', 'jupiter', 'saturn'] as PlanetId[]) {
        const body = planetState(planetId, jd);
        const separation = angularSeparation(moonBody.ra, moonBody.dec, body.ra, body.dec);
        if (separation < 0.35 && (!occulted || separation < occulted.separation)) {
          occulted = {
            name: planetId === 'mars' ? '火星' : planetId === 'jupiter' ? '木星' : '土星',
            separation,
          };
        }
      }
      for (const [starId, starName] of [
        ['vega', '织女星'],
        ['sirius', '天狼星'],
        ['antares', '心宿二'],
        ['aldebaran', '毕宿五'],
        ['regulus', '轩辕十四'],
        ['spica', '角宿一'],
      ] as const) {
        const star = findTarget(starId);
        if (!star) continue;
        const separation = angularSeparation(moonBody.ra, moonBody.dec, star.ra, star.dec);
        if (separation < 0.35 && (!occulted || separation < occulted.separation)) {
          occulted = { name: starName, separation };
        }
      }
      if (occulted && moonAltitude > 5 && daylight < 0.35) {
        const key = `${localDateKey(state.time)}:${occulted.name}`;
        if (lastOccultationKey !== key) {
          lastOccultationKey = key;
          toast(`月掩${occulted.name}！月球正从${occulted.name}前方经过`, true);
        }
      }

      // 白天日晕与幻日
      const sunHalo =
        sunAltitude > 5 &&
        weather.cloud > 0.12 &&
        weather.cloud < 0.65 &&
        humidityNow > 55
          ? clamp((humidityNow - 45) / 40, 0, 1) *
            clamp((0.65 - weather.cloud) / 0.25, 0, 1) *
            0.85
          : 0;
      sky?.setSunHalo(sunHalo);
      if (sunHalo > 0.45) {
        const key = `halo-${localDateKey(state.time)}`;
        if (lastSunHaloDate !== key) {
          lastSunHaloDate = key;
          toast('白天天空出现日晕，太阳两侧隐约可见幻日', true);
        }
      }

      // 七夕夜：牛郎星与织女星之间的鹊桥
      if (festivalFor(state.time) === 'qixi' && daylight < 0.4) {
        const altair = findTarget('altair');
        const vega = findTarget('vega');
        if (altair && vega) {
          const lst = localSiderealTime(jd, state.longitude);
          const altairHorizontal = equatorialToHorizontal(altair.ra, altair.dec, lst, state.latitude);
          const vegaHorizontal = equatorialToHorizontal(vega.ra, vega.dec, lst, state.latitude);
          if (altairHorizontal.altitude > 3 && vegaHorizontal.altitude > 3) {
            const [ax, ay, az] = directionFromAltAz(altairHorizontal.altitude, altairHorizontal.azimuth);
            const [vx, vy, vz] = directionFromAltAz(vegaHorizontal.altitude, vegaHorizontal.azimuth);
            rareSky?.setQixiBridge(
              new THREE.Vector3(ax, ay, az),
              new THREE.Vector3(vx, vy, vz),
              0.9,
            );
          } else {
            rareSky?.setQixiBridge(null);
          }
        }
      } else {
        rareSky?.setQixiBridge(null);
      }

      maybeGreenFlash();
    }
    clouds?.update(dt);
    const occlusion = cloudOcclusion();
    if (
      lastOcclusion > 0.45 &&
      occlusion < Math.min(0.4, lastOcclusion * 0.55) &&
      weather.cloud > 0.3 &&
      daylight < 0.45 &&
      elapsed - lastCloudGapToast > 90
    ) {
      lastCloudGapToast = elapsed;
      toast('云隙出现了：当前方向云量骤降，抓紧这一会儿记录目标或开始曝光', true);
    }
    lastOcclusion = occlusion;
    sky?.setCloudCover(occlusion);
    sky?.update(jd, state.latitude, state.longitude);
    moon?.update(jd, state.latitude, state.longitude, pointingRefractionDeg);
    // 广角（肉眼 / 双筒 / 相机）里行星保持约 2.5 像素的亮点，目镜里严格按真实视直径
    const wideFov =
      mode === 'scope'
        ? 0
        : binocularOn
          ? BINOCULAR_FOV
          : mode === 'camera'
            ? LENSES[photo.lens].fov
            : 62;
    const planetMinArcmin =
      wideFov > 0 ? (2.5 * wideFov * 60) / Math.max(1, window.innerHeight) : 0;
    planetView?.update(jd, state.latitude, state.longitude, planetMinArcmin, daylight, pointingRefractionDeg);
    deepSky?.update(jd, state.latitude, state.longitude, pointingRefractionDeg);
    if (meteors) {
      meteors.group.visible = daylight < 0.45;
      if (daylight < 0.45) meteors.update(dt);
    }

    // 流星许愿：几秒后应验的一颗火流星
    if (wishTimer > 0) {
      wishTimer -= dt;
      if (wishTimer <= 0) {
        wishTimer = 0;
        if (meteors?.spawnFireball()) {
          toast('许愿应验了：一颗火流星划破夜空', true);
        }
      }
    }

    // 守到日出：入夜后一直在户外，直到太阳升起
    if (sunAltitude < -2) {
      nightWatchSeconds += dt;
    } else if (sunAltitude > 0.8) {
      if (nightWatchSeconds >= 20 && session.nightWatches === 0) {
        session.recordNightWatch();
        notifyNewAchievements();
        sound.sunrise();
        toast('天亮了：你在观测点守到了日出，解锁成就「守夜人」', true);
      }
      nightWatchSeconds = 0;
    }
    if (aurora) {
      // 实时 Kp 决定常态亮度，天象里的极光爆发与偶发事件再叠加短期增强
      const kpStorm = auroraMultiplier(kp.kp, state.latitude);
      const eventStorm = skyEvents.some((event) => event.kind === 'aurora-storm') ? 1.5 : 1;
      const boost = elapsed < auroraBoostUntil && LOCATIONS[currentLocation].aurora ? 2.0 : 1;
      aurora.setStorm(Math.max(kpStorm, eventStorm, boost));
      aurora.update(elapsed, daylight);
    }
    satellites?.update(dt, daylight);

    // ISS 挥手彩蛋：过境时用双筒镜或目镜对准空间站
    if (satellites?.issActive) {
      const issDirection = satellites.issDirection;
      if (issDirection) {
        let viewDirection: [number, number, number] | null = null;
        if (mode === 'scope') {
          viewDirection = aimingMount().pointing();
        } else if (mode === 'walk' && binocularOn) {
          const cosPitch = Math.cos(player.pitch);
          viewDirection = [
            -Math.sin(player.yaw) * cosPitch,
            Math.sin(player.pitch),
            -Math.cos(player.yaw) * cosPitch,
          ];
        }
        if (viewDirection) {
          const angle = angleBetween(viewDirection, [issDirection.x, issDirection.y, issDirection.z]);
          const threshold = mode === 'scope' ? Math.max(1.2, currentFov() * 0.6) : 3.0;
          if (angle < threshold && Date.now() - lastIssWaveAt > 8 * 60_000) {
            lastIssWaveAt = Date.now();
            notifyEgg('iss-wave');
            toast('国际空间站舷窗旁好像有人朝你挥了挥手', true);
          }
        }
      }
    }

    // 真实 ISS 过境：到预报时间后在夜空中按 SGP4 轨迹移动
    if (issPasses.length > 0 && satellites && !satellites.isActive) {
      const nowMs = Date.now();
      const pass = nextIssPass(issPasses, new Date(nowMs));
      if (pass && nowMs >= pass.start && nowMs <= pass.end && issPassStartedAt !== pass.start) {
        issPassStartedAt = pass.start;
        satellites.startIssPass(pass);
        toast(`国际空间站过境开始：最高约 ${pass.maxAltitude.toFixed(0)}°，像一颗不闪的亮星划过夜空`, true);
      }
    }

    // 偶发事件：只在夜里、且玩家正在场地专注观测时出现
    ambientTimer -= dt;
    if (
      ambientTimer <= 0 &&
      isLocked() &&
      !isDialogOpen() &&
      !laptop.isOpen() &&
      daylight < 0.4
    ) {
      ambientTimer = 38 + Math.random() * 55;
      triggerAmbientEvent(elapsed);
    }
  }
  world.update(elapsed, dt);
  room.update(elapsed, dt);

  if (rareSky) {
    rareSky.update(dt);
    rareSky.group.visible = sceneMode === 'field';
  }

  if (campfire) {
    const show = sceneMode === 'field' && daylight < 0.55;
    campfire.group.visible = show;
    if (show) {
      const flicker = 0.78 + 0.22 * Math.sin(elapsed * 9.3) * Math.sin(elapsed * 5.7 + 1.2);
      campfire.light.intensity = 4.6 * flicker;
      campfire.flameMaterial.opacity = 0.78 * flicker;
      campfire.flame.scale.setScalar(0.58 + 0.1 * flicker);
    }
  }

  // 观测站常驻猫：冬天蜷进放下的铝箱里
  const month = state.time.getMonth();
  const winter = month === 11 || month === 0 || month === 1;
  stationCat.setWinterBed(
    winter && fieldCase.visible
      ? { x: fieldCase.x + 0.04, z: fieldCase.z + 0.02, y: 0.36 }
      : null,
  );
  const catResult = stationCat.update(
    dt,
    elapsed,
    player.position,
    daylight,
    sceneMode === 'field',
  );
  if (catResult === 'scared') {
    sound.catMeow();
    notifyEgg('cat');
    const extra = noteCatEncounter();
    toast(
      extra
        ? `台阶边的猫被脚步声惊动，一溜烟钻进了草丛；${extra}`
        : '台阶边的猫被脚步声惊动，一溜烟钻进了草丛',
    );
  }

  tripodShake = Math.max(0, tripodShake - dt * 1.9);
  tripodTapCooldown = Math.max(0, tripodTapCooldown - dt);

  // 装配动画播完，把望远镜标记为可用
  for (const rig of rigs) {
    if (rig.assembling && !rig.view.assembling) finishAssembly(rig);
    // 激光只在步行时显示，免得挡住目镜 / 相机视野
    rig.view.parts.laser.visible =
      mode === 'walk' && sceneMode === 'field' && rig.state === 'assembled' && !rig.assembling;
  }

  if (mode === 'walk') {
    // 举着双筒镜时站定不动，只转动视角
    const locked = isLocked() && !binocularOn;
    player.update(
      dt,
      {
        forward: locked && (keys.has('KeyW') || keys.has('ArrowUp') || touchMove.y < -0.3),
        back: locked && (keys.has('KeyS') || keys.has('ArrowDown') || touchMove.y > 0.3),
        left: locked && (keys.has('KeyA') || keys.has('ArrowLeft') || touchMove.x < -0.3),
        right: locked && (keys.has('KeyD') || keys.has('ArrowRight') || touchMove.x > 0.3),
        run:
          locked &&
          (keys.has('ShiftLeft') ||
            keys.has('ShiftRight') ||
            Math.hypot(touchMove.x, touchMove.y) > 0.85),
      },
      sceneMode === 'room' ? room.obstacles : world.obstacles,
      sceneMode === 'room' ? [] : world.boxes,
    );
    player.applyTo(camera);
    const targetFov = binocularOn ? BINOCULAR_FOV : 62;
    if (Math.abs(camera.fov - targetFov) > 1e-4) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    // 脚架被碰到：轻晃一下，再响起一声闷响
    if (sceneMode === 'field' && tripodTapCooldown <= 0) {
      const moving =
        keys.has('KeyW') ||
        keys.has('KeyS') ||
        keys.has('KeyA') ||
        keys.has('KeyD') ||
        Math.hypot(touchMove.x, touchMove.y) > 0.25;
      if (moving) {
        for (const rig of rigs) {
          const distance = Math.hypot(player.position.x - rig.x, player.position.z - rig.z);
          if (distance < 1.6) {
            tripodShake = Math.max(tripodShake, 0.32);
            tripodTapCooldown = 2.2;
            sound.tripodTap();
            break;
          }
        }
      }
    }

    // 红光头灯跟着人走，低头能看到脚边的装备
    if (sceneMode === 'field') {
      world.headlamp.position.set(camera.position.x, 1.72, camera.position.z);
      world.headlamp.intensity = binocularOn ? 0 : 4.2 * (1 - daylight);
    }

    if (binocularOn) {
      nearby = null;
      promptEl.hidden = true;
      updateBinocularHud(dt);
    } else {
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
    }
  } else if (mode === 'scope') {
    updateGoto(dt);
    if (activeRig) {
      applyRigAim(activeRig);
    }
    world.headlamp.intensity = 0;
    const [x, y, z] = aimingMount().pointing();
    const { yaw, pitch } = directionToYawPitch(x, y, z);
    // 目镜就架在玩家的眼睛上，退出时位置与朝向都不跳
    camera.position.set(player.position.x, EYE_HEIGHT, player.position.z);
    camera.rotation.set(pitch * DEG, yaw * DEG, 0, 'YXZ');
    const fov = currentFov();
    if (Math.abs(camera.fov - fov) > 1e-4) camera.fov = fov;
    camera.updateProjectionMatrix();
    // 微风里的镜筒会有一点点几乎察觉不到的晃动
    const windSway = Math.min(0.0016, (weather.windKmh ?? 0) * 0.00006);
    camera.rotation.z += Math.sin(elapsed * 1.3) * windSway;
    camera.rotation.x += Math.sin(elapsed * 0.9 + 1.1) * windSway * 0.6;
    updateScopeHud(dt);
    nearby = null;
  } else {
    // 相机模式
    world.headlamp.intensity = 0;
    const unit = activeCameraUnit;
    camera.position.set(unit ? unit.x : 0, 1.22, unit ? unit.z : 0);
    camera.rotation.set((unit ? unit.pitch : 40) * DEG, (unit ? unit.yaw : 0) * DEG, 0, 'YXZ');
    const fov = LENSES[photo.lens].fov;
    if (Math.abs(camera.fov - fov) > 1e-4) camera.fov = fov;
    camera.updateProjectionMatrix();

    updatePhotoHud(dt);
    nearby = null;
  }

  // 脚架晃动：短暂的三轴抖动，GoTo 转动和碰到脚架时触发
  if (sceneMode === 'field' && tripodShake > 0.001) {
    const amp = tripodShake;
    camera.rotation.x += Math.sin(elapsed * 43) * 0.0035 * amp;
    camera.rotation.y += Math.sin(elapsed * 37 + 1.3) * 0.0035 * amp;
    camera.rotation.z += Math.sin(elapsed * 51 + 0.7) * 0.005 * amp;
    camera.position.y += Math.sin(elapsed * 59) * 0.006 * amp;
  }

  // 所有天体按"无限远"处理：天球与日月星辰整体跟着相机平移，
  // 这样无论望远镜摆在场地哪里，指向与实际看到的星点都严格一致
  const anchorX = camera.position.x;
  const anchorZ = camera.position.z;
  for (const celestial of [
    sky?.group,
    moon?.group,
    sunView?.group,
    planetView?.group,
    deepSky?.group,
    meteors?.group,
    satellites?.group,
    aurora?.group,
    clouds?.group,
    rareSky?.group,
  ]) {
    if (celestial) celestial.position.set(anchorX, camera.position.y, anchorZ);
  }

  updateGuide();
  // 月球在 layer 1 单独渲染一次：它的平行光只照亮月面，
  // 不会把地面、望远镜和小屋一起点亮（three.js 的光源无法按物体过滤）
  camera.layers.set(0);
  renderer.render(scene, camera);
  if (moon && moon.group.visible) {
    const background = scene.background;
    scene.background = null;
    camera.layers.set(1);
    renderer.autoClear = false;
    renderer.render(scene, camera);
    renderer.autoClear = true;
    scene.background = background;
  }
  camera.layers.set(0);
  camera.layers.enable(1);

  const touchKey =
    `${mode}|${photo.state}|${photo.lens}|${barlowOn}|${finderMode}|${binocularOn}|` +
    `${vision.lightMode}|${fieldCase.visible}|${sunFilter}`;
  if (touchKey !== lastTouchUiKey) {
    lastTouchUiKey = touchKey;
    syncTouchUi();
  }
}

/** 线上环境注册 Service Worker，支持离线打开与缓存星表；开发服务器不注册 */
function registerServiceWorker(): void {
  if (!('serviceWorker' in navigator)) return;
  const local = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (local || location.protocol !== 'https:') return;
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('./sw.js').catch(() => undefined);
  });
}

async function init(): Promise<void> {
  registerServiceWorker();
  resize();

  try {
    stars = await loadCatalog('./data/stars.deep.bin');
  } catch {
    toast('星表加载失败，只有太阳系天体可见');
    stars = [];
  }

  sky = new SkyRenderer(stars, { quality: qualityLevel });
  sky.setPixelRatio(renderPixelRatio());
  sky.setLimitMagnitude(nakedLimit());
  scene.add(sky.group);

  moon = new MoonRenderer({ quality: qualityLevel });
  scene.add(moon.group);
  camera.layers.enable(1);

  sunView = new SunRenderer();
  scene.add(sunView.group);

  aurora = new AuroraRenderer();
  aurora.setEnabled(LOCATIONS[currentLocation].aurora);
  scene.add(aurora.group);

  clouds = new CloudRenderer();
  scene.add(clouds.group);

  planetView = new PlanetRenderer(TARGETS);
  scene.add(planetView.group);

  deepSky = new DeepSkyRenderer(
    TARGETS,
    (target, url) => {
      if (target.id === selectedTargetId) updateScopeImageSource(target.id, url);
    },
    updateRealImageStatus,
  );
  deepSky.setRealImagesEnabled(realDeepSkyImages);
  deepSky.setVisible(false);
  scene.add(deepSky.group);

  meteors = new MeteorField();
  scene.add(meteors.group);

  satellites = new SatelliteField();
  scene.add(satellites.group);

  rareSky = new RareSky();
  scene.add(rareSky.group);

  if (festivalFor(new Date()) === 'halloween') {
    pumpkin = createPumpkin();
    pumpkin.visible = false;
    scene.add(pumpkin);
  }
  christmasTree = createChristmasTree();
  scene.add(christmasTree);
  campfire = createCampfire();
  scene.add(campfire.group);
  refreshSkyInfo();
  sky.setLimitMagnitude(nakedLimit());
  void refreshLiveWeather();
  void refreshBlackMarble();
  void refreshIssForecast();
  void refreshKp();
  void refreshSunspots();

  // 开局在装备间里，星空先藏起来
  clouds.group.visible = false;
  sky.group.visible = false;
  moon.group.visible = false;
  sunView.group.visible = false;
  planetView.group.visible = false;
  meteors.group.visible = false;
  satellites.group.visible = false;

  refreshMissionBanner();
  refreshWallet();
  updateStartOverlay();
  updateStartSubtitle();
  syncTouchUi();
  animate();

  // 第一帧渲染出来后再撤掉加载动画，避免黑屏
  window.requestAnimationFrame(() => {
    loaderEl.classList.add('done');
    window.setTimeout(() => loaderEl.remove(), 700);
  });

  // 先记录成就基线，再在开局几秒后提醒最近的天象
  notifyNewAchievements();
  window.setTimeout(maybeRemindEvent, 6000);

  toast(
    isTouchDevice
      ? '开局在装备间：点「互动」推门出去，再用「铝箱」和「互动」架望远镜'
      : '开局在装备间：推门出去，按 3 放下铝箱，再按 E 取出三脚架',
  );

  if (isTouchDevice && touchSettings.showGestureHint) {
    touchSettings.showGestureHint = false;
    saveTouchSettings(touchSettings);
    window.setTimeout(
      () => toast('触屏：双指捏合切寻星镜 / 换镜头，单指轻点画面等于「互动」'),
      2600,
    );
  }
}

void init();
