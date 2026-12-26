import * as THREE from 'three';
import { DEG, equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { colorFromBv, type Star } from '../core/catalog';

const SKY_RADIUS = 100;

/** 银河北极与银心方向的 J2000 赤道坐标，用来摆正银河 */
const GALACTIC_POLE = { ra: 192.85948, dec: 27.12825 };
const GALACTIC_CENTER = { ra: 266.405, dec: -28.936 };

/**
 * 星点着色器。星点要小、要锐利，亮星只比暗星大一点点，
 * 用一层紧凑的核心加一圈很淡的光晕来表现，而不是一团糊。
 */
const VERTEX_SHADER = /* glsl */ `
  uniform float uPixelRatio;
  uniform float uLimitMagnitude;
  uniform float uTime;

  attribute float aMag;
  attribute float aSize;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHorizon;

  void main() {
    float t = clamp((uLimitMagnitude - aMag) / 6.5, 0.0, 1.0);
    // 曲线压得比线性平，贴近极限星等的星也能看清，而不是一片黑
    float brightness = pow(t, 0.52);
    // 极轻的闪烁，靠位置错开相位，像有薄薄一层大气在抖
    float twinkle = 0.9 + 0.1 * sin(uTime * 1.3 + position.x * 0.7 + position.y * 1.1 + position.z * 0.9);

    // 整片星空作为一个刚体旋转，地平线以下按高度淡出，不再逐帧重算坐标
    vec4 world = modelMatrix * vec4(position, 1.0);
    float altitude = asin(clamp(normalize(world.xyz).y, -1.0, 1.0));
    float horizonFade = smoothstep(-0.01, 0.05, altitude);
    vHorizon = 1.0 - smoothstep(0.0, 0.24, altitude);
    vAlpha = brightness * twinkle * horizonFade;
    vColor = aColor;

    // 暗星保持一个像素左右的锐点，只有真正的亮星才长出光晕和星芒
    float sizeBoost = 1.05 + 2.0 * brightness + 3.2 * pow(brightness, 5.0);
    gl_PointSize = brightness < 0.004 ? 0.0 : sizeBoost * aSize * uPixelRatio;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHorizon;

  void main() {
    vec2 offset = gl_PointCoord - 0.5;
    float distance = length(offset) * 2.0;
    if (distance > 1.0) discard;

    float core = 1.0 - smoothstep(0.0, 0.5, distance);
    float halo = 1.0 - smoothstep(0.0, 1.0, distance);

    // 最亮的几颗星带一点十字星芒，口径越小越像肉眼看到的样子
    float spikeH = exp(-abs(offset.y) * 26.0) * exp(-abs(offset.x) * 4.0);
    float spikeV = exp(-abs(offset.x) * 26.0) * exp(-abs(offset.y) * 4.0);
    float spikes = (spikeH + spikeV) * pow(vAlpha, 2.5) * 0.6;

    // 靠近地平线的星被更厚的大气消光并偏红
    vec3 tinted = mix(vColor, vec3(1.0, 0.62, 0.42), vHorizon * 0.45);
    float alpha = clamp(core + halo * halo * 0.3 + spikes, 0.0, 1.0) * vAlpha * (1.0 - 0.18 * vHorizon);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(tinted * alpha, alpha);
  }
`;

/** 天穹底色：从天顶的深蓝黑渐变到地平附近略亮一点的灰蓝。 */
function makeDomeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#04070e');
    gradient.addColorStop(0.3, '#070c15');
    gradient.addColorStop(0.44, '#0c1421');
    gradient.addColorStop(0.492, '#172433');
    gradient.addColorStop(0.52, '#181b1e');
    gradient.addColorStop(0.62, '#0f1317');
    gradient.addColorStop(0.74, '#0a0c10');
    gradient.addColorStop(1, '#050608');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 2, 512);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** 白昼的蓝天：天顶深蓝，越靠近地平越浅，带一点大气散射的灰白。 */
function makeDayDomeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#1f52a8');
    gradient.addColorStop(0.22, '#2e6cc0');
    gradient.addColorStop(0.38, '#4f8cd6');
    gradient.addColorStop(0.47, '#8db4e2');
    gradient.addColorStop(0.5, '#d6e6f2');
    gradient.addColorStop(0.62, '#c9d8e2');
    gradient.addColorStop(1, '#9aa8b2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 2, 512);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** 地平线上方的暖色辉光，带几个远处的城市光穹。 */
function makeHorizonGlowTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  if (!ctx) return texture;

  const image = ctx.createImageData(width, height);
  const data = image.data;
  const domes: Array<[number, number, number]> = [
    [0.14, 0.055, 1],
    [0.47, 0.045, 0.65],
    [0.79, 0.075, 0.85],
  ];

  for (let y = 0; y < height; y += 1) {
    const heightFraction = 1 - (y + 0.5) / height;
    const falloff = Math.pow(heightFraction, 3.4);
    for (let x = 0; x < width; x += 1) {
      const u = x / width;
      let base = 0.18;
      for (const [center, spread, strength] of domes) {
        const delta = Math.min(Math.abs(u - center), 1 - Math.abs(u - center));
        base += strength * 0.8 * Math.exp(-(delta * delta) / (2 * spread * spread));
      }
      const alpha = Math.min(1, falloff * base);
      // 大部分方向是暖色光污染，少数方向偏气辉的青绿
      const hue = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(u * Math.PI * 2 + 1.1));
      const index = (y * width + x) * 4;
      data[index] = 255 * hue + 110 * (1 - hue);
      data[index + 1] = 176 * hue + 205 * (1 - hue);
      data[index + 2] = 122 * hue + 150 * (1 - hue);
      data[index + 3] = alpha * 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return texture;
}

/** 银道坐标里的亮星云团（银经 l、银纬 b、角宽、强度）：人马座、盾牌、天鹰、天鹅等 */
const STAR_CLOUDS: ReadonlyArray<{ l: number; b: number; spread: number; strength: number }> = [
  { l: 0, b: 0, spread: 0.17, strength: 1.45 },
  { l: 0.42, b: -0.04, spread: 0.13, strength: 0.75 },
  { l: 0.85, b: 0.02, spread: 0.13, strength: 0.6 },
  { l: 1.25, b: 0.03, spread: 0.12, strength: 0.65 },
  { l: 1.95, b: 0.02, spread: 0.16, strength: 0.85 },
  { l: 2.6, b: 0.05, spread: 0.15, strength: 0.45 },
  { l: 4.85, b: -0.02, spread: 0.14, strength: 0.5 },
  { l: 5.55, b: 0.02, spread: 0.15, strength: 0.55 },
];

/** 大裂谷等暗尘带：沿着银道面把银河切开 */
const DARK_RIFTS: ReadonlyArray<{
  l: number;
  b: number;
  spreadL: number;
  spreadB: number;
  strength: number;
}> = [
  { l: 0.18, b: 0.015, spreadL: 0.3, spreadB: 0.04, strength: 0.78 },
  { l: 0.78, b: -0.02, spreadL: 0.3, spreadB: 0.035, strength: 0.62 },
  { l: 1.45, b: 0.015, spreadL: 0.32, spreadB: 0.035, strength: 0.68 },
  { l: 2.15, b: 0.02, spreadL: 0.3, spreadB: 0.036, strength: 0.72 },
  { l: 5.6, b: -0.015, spreadL: 0.36, spreadB: 0.032, strength: 0.48 },
];

function wrapLongitude(delta: number): number {
  if (delta > Math.PI) return delta - Math.PI * 2;
  if (delta < -Math.PI) return delta + Math.PI * 2;
  return delta;
}

/** 银河里亮星云团的密度，0 附近是银心 */
function starCloudDensity(longitude: number, latitude: number): number {
  let sum = 0;
  for (const cloud of STAR_CLOUDS) {
    const dl = wrapLongitude(longitude - cloud.l);
    const db = latitude - cloud.b;
    sum += cloud.strength * Math.exp(-(dl * dl + db * db) / (2 * cloud.spread * cloud.spread));
  }
  return sum;
}

/** 暗尘带遮挡系数：0 全黑，1 无遮挡 */
function darkRiftFactor(longitude: number, latitude: number): number {
  let factor = 1;
  for (const rift of DARK_RIFTS) {
    const dl = wrapLongitude(longitude - rift.l) / rift.spreadL;
    const db = (latitude - rift.b) / rift.spreadB;
    factor *= 1 - rift.strength * Math.exp(-(dl * dl + db * db) * 0.5);
  }
  return Math.max(0, factor);
}

/** 银河的弥散底光：核心亮团、宽窄两层光带和几道暗尘带。 */
function makeMilkyWayGlowTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  if (!ctx) return texture;

  const image = ctx.createImageData(width, height);
  const data = image.data;

  for (let y = 0; y < height; y += 1) {
    const latitude = (0.5 - (y + 0.5) / height) * Math.PI;
    for (let x = 0; x < width; x += 1) {
      const longitude = (x / width) * Math.PI * 2;
      const towardsCenter = Math.max(0, Math.cos(longitude));
      const core = Math.pow(towardsCenter, 5);

      const wobble = 0.075 * Math.sin(longitude * 2 + 0.5) + 0.03 * Math.sin(longitude * 5 + 1.9);
      const bandWidth = 0.08 + 0.045 * towardsCenter;
      const offset = latitude - wobble;

      // 窄的亮带 + 很宽的暗晕，避免整条银河像一根均匀的荧光灯管
      const narrow = Math.exp(-(offset * offset) / (2 * bandWidth * bandWidth));
      const wide = Math.exp(-(offset * offset) / (2 * (bandWidth * 2.7) ** 2)) * 0.34;
      // 人马座方向的银心亮团
      const bulge = Math.exp(-(offset * offset) / (2 * 0.075 * 0.075)) * core * 1.35;

      // 沿银经的星云团块：用真实星云团的位置叠加，再带一点细碎起伏
      const cloudDensity = starCloudDensity(longitude, latitude);
      const cloudBoost = 0.5 + 0.58 * Math.min(2.5, cloudDensity);
      const fine =
        0.55 +
        0.28 * Math.sin(longitude * 4.3 + 1.1) * Math.sin(longitude * 7.7 + 2.3) +
        0.17 * Math.sin(longitude * 13.1 + 0.4);

      let intensity = (narrow * 0.6 + wide + bulge) * cloudBoost * (0.55 + 0.45 * fine);
      intensity *= 0.5 + 0.5 * towardsCenter;

      // 高处的丝状结构：很轻的一层，让光带不是完全平滑的色块
      const grain =
        Math.sin(longitude * 37 + latitude * 21 + 0.7) *
        Math.sin(longitude * 19 - latitude * 33 + 1.9);
      intensity *= 0.9 + 0.1 * grain;

      // 两道暗尘带：大裂谷 + 外侧一条更淡的暗带
      intensity *= darkRiftFactor(longitude, latitude);
      const lane1 = 0.032 * Math.sin(longitude * 3 + 0.9) + 0.018 * Math.sin(longitude * 8 + 2.2);
      const lane2 = 0.035 + 0.055 * Math.sin(longitude * 2 + 2.4);
      intensity *= 1 - 0.55 * Math.exp(-Math.pow((offset - lane1) / 0.024, 2));
      intensity *= 1 - 0.28 * Math.exp(-Math.pow((offset - lane2) / 0.04, 2));

      const alpha = Math.max(0, Math.min(1, intensity)) * 0.7;
      const index = (y * width + x) * 4;
      // 银心偏暖，外围偏冷，星点云的冷色压在上面
      data[index] = 206 + 46 * core;
      data[index + 1] = 214 + 24 * core;
      data[index + 2] = 244 - 28 * core;
      data[index + 3] = alpha * 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return texture;
}

/** 银河星点用的小圆点贴图 */
function makeDotTexture(): THREE.CanvasTexture {
  const size = 32;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.55)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * 银河：一条由两万个微弱星点组成的星云带（含暗尘带），
 * 再叠一层很淡的弥散底光。这样放大到目镜倍率时依然有细颗粒，
 * 而不是一张拉糊的贴图。
 */
export function buildMilkyWayPoints(count = 86_000): THREE.Points {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  let seed = 8_091_973;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  let written = 0;
  let guard = 0;
  while (written < count && guard < count * 24) {
    guard += 1;
    const longitude = random() * Math.PI * 2;
    const towardsCenter = Math.cos(longitude);
    const core = Math.pow(Math.max(0, towardsCenter), 5);

    const wobble = 0.075 * Math.sin(longitude * 2 + 0.5) + 0.03 * Math.sin(longitude * 5 + 1.9);
    const bandWidth = 0.085 + 0.05 * Math.max(0, towardsCenter) + 0.02 * core;
    const offset = (random() + random() + random() - 1.5) * bandWidth;
    const latitude = wobble + offset;

    // 主暗尘带：贴近带中心的暗缝，大部分星点被吃掉
    const lane = 0.032 * Math.sin(longitude * 3 + 0.9) + 0.018 * Math.sin(longitude * 8 + 2.2);
    if (Math.abs(latitude - lane) < 0.026 && random() < 0.9) continue;
    // 外侧一条更淡的暗带
    const outerLane = 0.035 + 0.055 * Math.sin(longitude * 2 + 2.4);
    if (Math.abs(latitude - outerLane) < 0.012 && random() < 0.55) continue;
    // 大裂谷等暗尘带按位置遮挡
    if (random() > 0.12 + 0.88 * darkRiftFactor(longitude, latitude)) continue;

    // 沿银经的星云团块：用真实星云团的位置，让光带一坨一坨地亮
    const cloudDensity = starCloudDensity(longitude, latitude);
    const accept = 0.16 + 0.5 * Math.min(1.4, cloudDensity) + 0.35 * core;
    if (random() > accept) continue;

    const cosLat = Math.cos(latitude);
    const radius = 96.5;
    const index = written * 3;
    positions[index] = cosLat * Math.cos(longitude) * radius;
    positions[index + 1] = cosLat * Math.sin(longitude) * radius;
    positions[index + 2] = Math.sin(latitude) * radius;

    const warm = Math.max(0, towardsCenter);
    const brightness =
      (0.16 + 0.84 * Math.pow(random(), 1.9)) * (0.55 + 0.45 * Math.min(1, cloudDensity));
    colors[index] = (0.88 + 0.12 * warm) * brightness;
    colors[index + 1] = (0.9 + 0.06 * warm) * brightness;
    colors[index + 2] = (1.0 - 0.22 * warm) * brightness;

    written += 1;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setDrawRange(0, written);

  const material = new THREE.PointsMaterial({
    size: 2.0,
    sizeAttenuation: false,
    map: makeDotTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.86,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

/** 银河里稍亮一些的星云团块：比星点大一点、软一点，让光带看起来有颗粒与层次。 */
function buildMilkyWayClouds(): THREE.Points {
  const count = 2200;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  let seed = 4_711_933;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  let written = 0;
  let guard = 0;
  while (written < count && guard < count * 30) {
    guard += 1;
    const longitude = random() * Math.PI * 2;
    const towardsCenter = Math.cos(longitude);
    const core = Math.pow(Math.max(0, towardsCenter), 5);

    const wobble = 0.075 * Math.sin(longitude * 2 + 0.5) + 0.03 * Math.sin(longitude * 5 + 1.9);
    const bandWidth = 0.075 + 0.05 * Math.max(0, towardsCenter) + 0.02 * core;
    const latitude = wobble + (random() + random() + random() - 1.5) * bandWidth;

    // 避开暗尘带，别让团块长在缝里
    const lane = 0.032 * Math.sin(longitude * 3 + 0.9) + 0.018 * Math.sin(longitude * 8 + 2.2);
    if (Math.abs(latitude - lane) < 0.028) continue;
    if (random() > 0.1 + 0.9 * darkRiftFactor(longitude, latitude)) continue;

    const cloudDensity = starCloudDensity(longitude, latitude);
    const accept = 0.12 + 0.58 * Math.min(1.5, cloudDensity) + 0.55 * core;
    if (random() > accept) continue;

    const cosLat = Math.cos(latitude);
    const radius = 96.0;
    const index = written * 3;
    positions[index] = cosLat * Math.cos(longitude) * radius;
    positions[index + 1] = cosLat * Math.sin(longitude) * radius;
    positions[index + 2] = Math.sin(latitude) * radius;

    const warm = Math.max(0, towardsCenter);
    const brightness =
      (0.3 + 0.7 * Math.pow(random(), 1.5)) * (0.55 + 0.45 * Math.min(1, cloudDensity));
    colors[index] = (0.9 + 0.1 * warm) * brightness;
    colors[index + 1] = (0.92 + 0.04 * warm) * brightness;
    colors[index + 2] = (1.0 - 0.2 * warm) * brightness;
    written += 1;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setDrawRange(0, written);

  const material = new THREE.PointsMaterial({
    size: 3.8,
    sizeAttenuation: false,
    map: makeDotTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

/**
 * 背景暗星：星表到 13.8 等就没了，再往暗的一层用程序生成。
 * 这一层专门给大镜子看：小口径时完全看不见，口径越大越密。
 */
const FAINT_VERTEX_SHADER = /* glsl */ `
  uniform float uPixelRatio;
  uniform float uLimitMagnitude;
  uniform float uTime;

  attribute float aMag;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHorizon;

  void main() {
    // 贴着极限星等的星刚刚能看见，低于极限越多越亮
    float t = clamp((uLimitMagnitude - aMag) / 2.2, 0.0, 1.0);
    float brightness = pow(t, 0.65);

    vec4 world = modelMatrix * vec4(position, 1.0);
    float altitude = asin(clamp(normalize(world.xyz).y, -1.0, 1.0));
    float horizonFade = smoothstep(-0.04, 0.16, altitude);
    vHorizon = 1.0 - smoothstep(0.0, 0.24, altitude);

    // 暗星闪烁更明显，越靠近地平线抖得越厉害
    float low = 1.0 - smoothstep(0.02, 0.5, altitude);
    float twinkle = 1.0 - (0.06 + 0.12 * low) * (0.5 + 0.5 * sin(uTime * 2.3 + position.x * 0.4 + position.y * 0.7 + position.z * 0.5));

    vAlpha = brightness * horizonFade * 0.9 * twinkle;
    vColor = aColor;
    gl_PointSize = brightness < 0.01 ? 0.0 : (0.95 + 1.9 * brightness) * uPixelRatio;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

function buildFaintStars(count = 380_000): THREE.Points {
  const positions = new Float32Array(count * 3);
  const magnitudes = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  let seed = 57_341;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  for (let i = 0; i < count; i += 1) {
    // 天球上均匀分布
    const ra = random() * Math.PI * 2;
    const sinDec = random() * 2 - 1;
    const dec = Math.asin(sinDec);
    const cosDec = Math.cos(dec);

    const radius = SKY_RADIUS - 1;
    positions[i * 3] = cosDec * Math.cos(ra) * radius;
    positions[i * 3 + 1] = cosDec * Math.sin(ra) * radius;
    positions[i * 3 + 2] = sinDec * radius;

    // 11.8–15.4 等，近似均匀铺开，口径越大露出来的越多
    magnitudes[i] = 11.8 + random() * 3.6;

    // 蓝白 / 纯白 / 橙黄三种色调，暗星看起来才有层次
    const tint = random();
    let r = 0.92;
    let g = 0.94;
    let b = 1.0;
    if (tint < 0.2) {
      r = 0.74;
      g = 0.83;
      b = 1.0;
    } else if (tint > 0.82) {
      r = 1.0;
      g = 0.87;
      b = 0.7;
    }
    const dim = 0.84 + random() * 0.16;
    colors[i * 3] = r * dim;
    colors[i * 3 + 1] = g * dim;
    colors[i * 3 + 2] = b * dim;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aMag', new THREE.BufferAttribute(magnitudes, 1));
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uPixelRatio: { value: 1 },
      uLimitMagnitude: { value: 7 },
      uTime: { value: 0 },
    },
    vertexShader: FAINT_VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

/**
 * 赤道坐标系下的天球网格：直接按 RA/Dec 摆放顶点，
 * UV 对齐 NASA SVS Deep Star Maps 的等距圆柱投影（0h 赤经在中央，赤经向左增大）。
 */
function makeEquatorialSkySphere(radius: number, lonSegments = 96, latSegments = 64): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let iy = 0; iy <= latSegments; iy += 1) {
    const v = iy / latSegments;
    const dec = (0.5 - v) * Math.PI;
    const cosDec = Math.cos(dec);
    const sinDec = Math.sin(dec);
    for (let ix = 0; ix <= lonSegments; ix += 1) {
      const u = ix / lonSegments;
      const ra = (0.5 - u) * Math.PI * 2;
      positions.push(
        cosDec * Math.cos(ra) * radius,
        cosDec * Math.sin(ra) * radius,
        sinDec * radius,
      );
      uvs.push(u, 1 - v);
    }
  }
  const stride = lonSegments + 1;
  for (let iy = 0; iy < latSegments; iy += 1) {
    for (let ix = 0; ix < lonSegments; ix += 1) {
      const a = iy * stride + ix + 1;
      const b = iy * stride + ix;
      const c = (iy + 1) * stride + ix;
      const d = (iy + 1) * stride + ix + 1;
      // 外法线朝向球外，从球内看是背面，配合 BackSide 正常显示
      if (iy !== 0) indices.push(a, d, b);
      if (iy !== latSegments - 1) indices.push(b, d, c);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

export interface SkyRendererOptions {
  /** 手机等低性能设备：减少星点数量、降低贴图与网格精度 */
  lowPower?: boolean;
}

/** 星空渲染：星点云 + 银河 + 天穹渐变 + 地平辉光。 */
export class SkyRenderer {
  readonly group = new THREE.Group();

  private readonly lowPower: boolean;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly material: THREE.ShaderMaterial;

  /** 整片星空（真实星表）作为一个刚体跟着天球旋转 */
  private readonly starField = new THREE.Group();

  private readonly milkyWay = new THREE.Group();
  private readonly milkyWayPoints: THREE.Points;
  private readonly milkyWayClouds: THREE.Points;
  private readonly milkyWayGlow: THREE.Mesh;
  private readonly milkyWayPhoto: THREE.Mesh;
  private readonly milkyWayPhotoMaterial: THREE.MeshBasicMaterial;
  private milkyWayPhotoReady = false;

  private readonly faintStars = new THREE.Group();
  private readonly faintPoints: THREE.Points;
  private readonly faintMaterial: THREE.ShaderMaterial;

  private readonly domeMaterial: THREE.MeshBasicMaterial;
  private readonly dayMaterial: THREE.MeshBasicMaterial;
  private readonly glowMaterial: THREE.MeshBasicMaterial;

  /** 月光把夜空整体提亮，0 为无月，1 为满月高悬 */
  private moonlight = 0;
  /** 白昼程度，0 为深夜，1 为太阳高悬 */
  private daylight = 0;
  private milkyWayOpacity = 0.8;

  private readonly e1 = new THREE.Vector3();
  private readonly e2 = new THREE.Vector3();
  private readonly e3 = new THREE.Vector3();
  private readonly eqE1 = new THREE.Vector3();
  private readonly eqE2 = new THREE.Vector3();
  private readonly eqE3 = new THREE.Vector3();
  private readonly basis = new THREE.Matrix4();

  constructor(stars: Star[], options: SkyRendererOptions = {}) {
    this.lowPower = options.lowPower === true;
    const count = stars.length;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const magnitudes = new Float32Array(count);

    stars.forEach((star, i) => {
      magnitudes[i] = star.mag;
      // 每颗星一点点尺寸差异，避免所有星点一模一样
      sizes[i] = 0.92 + ((i * 37) % 17) / 17 * 0.22;
      const [r, g, b] = colorFromBv(star.bv);
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;

      // 位置固定在赤道坐标系里：整片星空一起转，不必逐帧重算每颗星
      const ra = star.ra * DEG;
      const dec = star.dec * DEG;
      const cosDec = Math.cos(dec);
      positions[i * 3] = cosDec * Math.cos(ra) * SKY_RADIUS;
      positions[i * 3 + 1] = cosDec * Math.sin(ra) * SKY_RADIUS;
      positions[i * 3 + 2] = Math.sin(dec) * SKY_RADIUS;
    });

    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute('aMag', new THREE.BufferAttribute(magnitudes, 1));
    this.geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    this.geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: 1 },
        uLimitMagnitude: { value: 6 },
        uTime: { value: 0 },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    // 天穹底色
    this.domeMaterial = new THREE.MeshBasicMaterial({
      map: makeDomeTexture(),
      side: THREE.BackSide,
      depthWrite: false,
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(SKY_RADIUS - 1, 32, 24), this.domeMaterial);
    dome.renderOrder = -100;
    dome.frustumCulled = false;
    this.group.add(dome);

    // 白昼蓝天叠在夜空上，按太阳高度淡入
    this.dayMaterial = new THREE.MeshBasicMaterial({
      map: makeDayDomeTexture(),
      side: THREE.BackSide,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const dayDome = new THREE.Mesh(
      new THREE.SphereGeometry(SKY_RADIUS - 1.5, 32, 24),
      this.dayMaterial,
    );
    dayDome.renderOrder = -99;
    dayDome.frustumCulled = false;
    this.group.add(dayDome);

    // 地平辉光
    this.glowMaterial = new THREE.MeshBasicMaterial({
      map: makeHorizonGlowTexture(),
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glow = new THREE.Mesh(
      new THREE.CylinderGeometry(SKY_RADIUS - 3, SKY_RADIUS - 3, 46, 96, 1, true),
      this.glowMaterial,
    );
    glow.position.y = 21;
    glow.renderOrder = -90;
    glow.frustumCulled = false;
    this.group.add(glow);

    // 银河：弥散底光 + 星点云
    this.milkyWayGlow = new THREE.Mesh(
      new THREE.SphereGeometry(SKY_RADIUS - 2, 48, 32),
      new THREE.MeshBasicMaterial({
        map: makeMilkyWayGlowTexture(),
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
      }),
    );
    this.milkyWayGlow.frustumCulled = false;
    this.milkyWayGlow.renderOrder = -80;

    this.milkyWayPoints = buildMilkyWayPoints(this.lowPower ? 14_000 : 86_000);
    this.milkyWayPoints.renderOrder = -80;
    this.milkyWayClouds = buildMilkyWayClouds();
    this.milkyWayClouds.renderOrder = -80;

    this.milkyWay.add(this.milkyWayGlow, this.milkyWayPoints, this.milkyWayClouds);
    this.group.add(this.milkyWay);

    // 程序生成的暗星层（低性能设备大幅减量）
    this.faintPoints = buildFaintStars(this.lowPower ? 50_000 : 380_000);
    this.faintMaterial = this.faintPoints.material as THREE.ShaderMaterial;
    this.faintStars.add(this.faintPoints);
    this.group.add(this.faintStars);

    // NASA SVS Deep Star Maps 2020 真实银河（Gaia DR2 + Hipparcos + Tycho）
    this.milkyWayPhotoMaterial = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
    this.milkyWayPhoto = new THREE.Mesh(
      makeEquatorialSkySphere(
        SKY_RADIUS - 2.2,
        this.lowPower ? 48 : 96,
        this.lowPower ? 32 : 64,
      ),
      this.milkyWayPhotoMaterial,
    );
    this.milkyWayPhoto.visible = false;
    this.milkyWayPhoto.renderOrder = -85;
    this.milkyWayPhoto.frustumCulled = false;

    const points = new THREE.Points(this.geometry, this.material);
    points.frustumCulled = false;
    this.starField.add(points, this.milkyWayPhoto);
    this.group.add(this.starField);

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      this.lowPower ? './data/milkyway_2020_2k.webp' : './data/milkyway_2020_4k.webp',
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = this.lowPower ? 1 : 4;
        texture.wrapS = THREE.RepeatWrapping;
        this.milkyWayPhotoMaterial.map = texture;
        this.milkyWayPhotoMaterial.needsUpdate = true;
        this.milkyWayPhotoReady = true;
        this.milkyWayPhoto.visible = true;
        if (this.lowPower) {
          // 手机上有实拍银河图就够用，关掉程序化点云省一批绘制定点
          this.milkyWayGlow.visible = false;
          this.milkyWayPoints.visible = false;
          this.milkyWayClouds.visible = false;
        }
        this.setMilkyWayOpacity(this.milkyWayOpacity);
      },
      undefined,
      () => {
        this.milkyWayPhoto.visible = false;
      },
    );

    this.group.add(createHorizon());
  }

  setPixelRatio(ratio: number): void {
    this.material.uniforms.uPixelRatio.value = ratio;
    this.faintMaterial.uniforms.uPixelRatio.value = ratio;
    (this.milkyWayPoints.material as THREE.PointsMaterial).size = 2.0 * ratio;
    (this.milkyWayClouds.material as THREE.PointsMaterial).size = 3.8 * ratio;
  }

  /** 当前观测设备能看到的极限星等。 */
  setLimitMagnitude(mag: number): void {
    this.material.uniforms.uLimitMagnitude.value = mag;
    this.faintMaterial.uniforms.uLimitMagnitude.value = mag;
    // 肉眼模式下这层暗星一颗都看不到，整层跳过省掉光栅化开销
    this.faintPoints.visible = mag > 8.6;
  }

  /** 月光强度 0–1：把天穹整体提亮，银河被冲淡。 */
  setMoonlight(strength: number): void {
    this.moonlight = Math.max(0, Math.min(1, strength));
    const lift = 1 + this.moonlight * 2.1;
    this.domeMaterial.color.setRGB(lift * 0.92, lift * 0.96, lift);
    this.syncGlow();
    this.setMilkyWayOpacity(this.milkyWayOpacity);
  }

  /** 白昼程度 0–1：蓝天淡入，星星由极限星等负责压掉。 */
  setDaylight(strength: number): void {
    this.daylight = Math.max(0, Math.min(1, strength));
    this.dayMaterial.opacity = this.daylight;
    this.syncGlow();
    this.setMilkyWayOpacity(this.milkyWayOpacity);
  }

  private syncGlow(): void {
    this.glowMaterial.opacity = (0.55 + this.moonlight * 0.3) * (1 - this.daylight * 0.85);
  }

  /** 银河的亮度，长曝光时逐渐显现；月光和日光都会把它压暗。 */
  setMilkyWayOpacity(value: number): void {
    this.milkyWayOpacity = value;
    const dim = (1 - this.moonlight * 0.78) * (1 - this.daylight * 0.96);
    const photo = this.milkyWayPhotoReady;
    this.milkyWayPhotoMaterial.opacity = photo ? value * 0.78 * dim : 0;
    (this.milkyWayGlow.material as THREE.MeshBasicMaterial).opacity =
      value * 0.75 * dim * (photo ? 0.22 : 1);
    (this.milkyWayPoints.material as THREE.PointsMaterial).opacity =
      value * 0.97 * dim * (photo ? 0.5 : 1);
    (this.milkyWayClouds.material as THREE.PointsMaterial).opacity =
      value * 0.62 * dim * (photo ? 0.42 : 1);
  }

  /** 整片星空跟着天球一起转：只更新一次旋转矩阵，不再逐颗重算。 */
  update(jd: number, latitude: number, longitude: number): void {
    const time = performance.now() * 0.001;
    this.material.uniforms.uTime.value = time;
    this.faintMaterial.uniforms.uTime.value = time;

    const lst = localSiderealTime(jd, longitude);

    // 银河跟着天球转：用银心方向当 +X、银河北极当 +Z 构造一组基
    const pole = equatorialToHorizontal(GALACTIC_POLE.ra, GALACTIC_POLE.dec, lst, latitude);
    const center = equatorialToHorizontal(GALACTIC_CENTER.ra, GALACTIC_CENTER.dec, lst, latitude);

    const poleAlt = pole.altitude * DEG;
    const poleAz = pole.azimuth * DEG;
    this.e3.set(
      Math.cos(poleAlt) * Math.sin(poleAz),
      Math.sin(poleAlt),
      -Math.cos(poleAlt) * Math.cos(poleAz),
    );

    const centerAlt = center.altitude * DEG;
    const centerAz = center.azimuth * DEG;
    this.e1.set(
      Math.cos(centerAlt) * Math.sin(centerAz),
      Math.sin(centerAlt),
      -Math.cos(centerAlt) * Math.cos(centerAz),
    );

    this.e2.crossVectors(this.e3, this.e1).normalize();
    this.basis.makeBasis(this.e1, this.e2, this.e3);
    this.milkyWay.quaternion.setFromRotationMatrix(this.basis);

    // 星表层与暗星层都按赤道坐标系摆放：+X 是春分点，+Z 是天北极
    const eq0 = equatorialToHorizontal(0, 0, lst, latitude);
    const eq90 = equatorialToHorizontal(90, 0, lst, latitude);
    const ncp = equatorialToHorizontal(0, 90, lst, latitude);
    this.eqE1.set(
      Math.cos(eq0.altitude * DEG) * Math.sin(eq0.azimuth * DEG),
      Math.sin(eq0.altitude * DEG),
      -Math.cos(eq0.altitude * DEG) * Math.cos(eq0.azimuth * DEG),
    );
    this.eqE2.set(
      Math.cos(eq90.altitude * DEG) * Math.sin(eq90.azimuth * DEG),
      Math.sin(eq90.altitude * DEG),
      -Math.cos(eq90.altitude * DEG) * Math.cos(eq90.azimuth * DEG),
    );
    this.eqE3.set(
      Math.cos(ncp.altitude * DEG) * Math.sin(ncp.azimuth * DEG),
      Math.sin(ncp.altitude * DEG),
      -Math.cos(ncp.altitude * DEG) * Math.cos(ncp.azimuth * DEG),
    );
    this.basis.makeBasis(this.eqE1, this.eqE2, this.eqE3);
    this.faintStars.quaternion.setFromRotationMatrix(this.basis);
    this.starField.quaternion.setFromRotationMatrix(this.basis);
  }
}

/** 地平面，用于挡住天球下半部分。 */
function createHorizon(): THREE.Group {
  const group = new THREE.Group();

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(SKY_RADIUS, 96),
    new THREE.MeshBasicMaterial({ color: 0x04060a }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.15;
  group.add(ground);

  return group;
}
