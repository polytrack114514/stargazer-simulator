import * as THREE from 'three';
import { clamp, toJulianDate } from './core/astro';
import { loadCatalog } from './core/catalog';
import { limitingMagnitude, type Eyepiece, type Telescope } from './core/optics';
import { SkyRenderer } from './sky/sky';
import { Hud, type HudState } from './ui/hud';

const state: HudState = {
  latitude: 26.7,
  longitude: 100.03,
  time: new Date(),
  speed: 1,
  telescope: { apertureMm: 150, focalLengthMm: 1200 },
  eyepiece: { focalLengthMm: 25, apparentFovDeg: 52 },
};

/** 星表上限 6 等，因此把设备极限星等裁剪到可见范围。 */
const CATALOG_LIMIT = 6.4;

const canvas = document.getElementById('scene') as HTMLCanvasElement;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05070d);

const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 500);
camera.rotation.order = 'YXZ';

let dirty = true;
let sky: SkyRenderer | null = null;

const hud = new Hud(
  {
    onLocationChange(latitude, longitude) {
      state.latitude = latitude;
      state.longitude = longitude;
      dirty = true;
    },
    onTimeChange(date) {
      state.time = date;
      dirty = true;
    },
    onSpeedChange(speed) {
      state.speed = speed;
    },
    onOpticsChange(telescope: Telescope, eyepiece: Eyepiece) {
      state.telescope = telescope;
      state.eyepiece = eyepiece;
      applyOptics();
    },
  },
  state,
);

function applyOptics(): void {
  const limit = Math.min(CATALOG_LIMIT, limitingMagnitude(state.telescope.apertureMm));
  sky?.setLimitMagnitude(limit);
  dirty = true;
}

try {
  const stars = await loadCatalog(`${import.meta.env.BASE_URL}data/stars.6.json`);
  sky = new SkyRenderer(stars);
  scene.add(sky.group);
  applyOptics();
} catch (error) {
  hud.setStatus(error instanceof Error ? error.message : '星表加载失败');
}

// —— 视角控制：拖拽转动、滚轮缩放 ——
let yaw = 0;
let pitch = 0;
let dragging = false;
let pointerX = 0;
let pointerY = 0;

canvas.addEventListener('pointerdown', (event) => {
  dragging = true;
  pointerX = event.clientX;
  pointerY = event.clientY;
  canvas.setPointerCapture(event.pointerId);
  canvas.classList.add('dragging');
});

canvas.addEventListener('pointermove', (event) => {
  if (!dragging) return;
  yaw -= (event.clientX - pointerX) * 0.0035;
  pitch = clamp(pitch - (event.clientY - pointerY) * 0.0035, -1.45, 1.45);
  pointerX = event.clientX;
  pointerY = event.clientY;
});

const stopDragging = (event: PointerEvent) => {
  dragging = false;
  canvas.classList.remove('dragging');
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
};

canvas.addEventListener('pointerup', stopDragging);
canvas.addEventListener('pointercancel', stopDragging);

canvas.addEventListener(
  'wheel',
  (event) => {
    event.preventDefault();
    camera.fov = clamp(camera.fov + event.deltaY * 0.02, 12, 90);
    camera.updateProjectionMatrix();
  },
  { passive: false },
);

function resize(): void {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  sky?.setPixelRatio(renderer.getPixelRatio());
}

window.addEventListener('resize', resize);
resize();

let lastFrame = performance.now();
let elapsed = 0;
let lastShownSecond = -1;

function frame(now: number): void {
  requestAnimationFrame(frame);

  const delta = Math.min((now - lastFrame) / 1000, 1);
  lastFrame = now;

  if (state.speed > 0) {
    state.time = new Date(state.time.getTime() + delta * state.speed * 1000);
    const second = Math.floor(state.time.getTime() / 1000);
    if (second !== lastShownSecond) {
      lastShownSecond = second;
      hud.setTime(state.time);
    }
  }

  camera.rotation.set(pitch, yaw, 0);

  elapsed += delta;
  if (sky && (dirty || (state.speed > 0 && elapsed >= 0.05))) {
    sky.update(toJulianDate(state.time), state.latitude, state.longitude);
    elapsed = 0;
    dirty = false;
  }

  renderer.render(scene, camera);
}

requestAnimationFrame(frame);
