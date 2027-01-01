import * as THREE from 'three';
import { DEG, equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { colorFromBv, type Star } from '../core/catalog';
import { moonState, sunEquatorial } from '../core/moon';
import { QUALITY_PROFILES, type QualityLevel } from '../game/quality';

const SKY_RADIUS = 100;

/** 银河北极与银心方向的 J2000 赤道坐标，用来摆正银河 */
const GALACTIC_POLE = { ra: 192.85948, dec: 27.12825 };
const GALACTIC_CENTER = { ra: 266.405, dec: -28.936 };

/** 银道坐标 → 赤道直角坐标（J2000 旋转矩阵），用于让暗星向银道面聚集 */
const GALACTIC_TO_EQUATORIAL: ReadonlyArray<[number, number, number]> = [
  [-0.0548755604, 0.4941094279, -0.867666149],
  [-0.8734370902, -0.44482963, -0.1980763734],
  [-0.4838350155, 0.7469822445, 0.4559837762],
];

function galacticToEquatorialVector(l: number, b: number): [number, number, number] {
  const cosB = Math.cos(b);
  const x = cosB * Math.cos(l);
  const y = cosB * Math.sin(l);
  const z = Math.sin(b);
  return [
    GALACTIC_TO_EQUATORIAL[0][0] * x + GALACTIC_TO_EQUATORIAL[0][1] * y + GALACTIC_TO_EQUATORIAL[0][2] * z,
    GALACTIC_TO_EQUATORIAL[1][0] * x + GALACTIC_TO_EQUATORIAL[1][1] * y + GALACTIC_TO_EQUATORIAL[1][2] * z,
    GALACTIC_TO_EQUATORIAL[2][0] * x + GALACTIC_TO_EQUATORIAL[2][1] * y + GALACTIC_TO_EQUATORIAL[2][2] * z,
  ];
}

/** 真实的 HII 发射星云（银经、银纬、直径角、颜色、强度），长曝光时给银河添一点粉红色细节 */
const EMISSION_NEBULAE: ReadonlyArray<{
  l: number;
  b: number;
  sizeDeg: number;
  color: number;
  strength: number;
}> = [
  { l: 6.0, b: -1.2, sizeDeg: 4.2, color: 0xff7280, strength: 0.75 }, // 礁湖星云 M8
  { l: 17.0, b: 0.8, sizeDeg: 3.2, color: 0xff8a7c, strength: 0.55 }, // 鹰状星云 M16
  { l: 15.0, b: -0.7, sizeDeg: 3.0, color: 0xff7f74, strength: 0.6 }, // 欧米茄星云 M17
  { l: 84.0, b: -0.5, sizeDeg: 5.2, color: 0xff6f86, strength: 0.6 }, // 北美洲星云 NGC 7000
  { l: 78.0, b: 1.6, sizeDeg: 4.4, color: 0xff8088, strength: 0.4 }, // 天鹅座 γ 星云 IC 1318
  { l: 160.0, b: -8.0, sizeDeg: 4.2, color: 0xff796f, strength: 0.45 }, // 加利福尼亚星云 NGC 1499
  { l: 209.0, b: -19.0, sizeDeg: 13.0, color: 0xff6a70, strength: 0.42 }, // 猎户座巴纳德环
];

/**
 * 星点着色器。星点要小、要锐利，亮星只比暗星大一点点，
 * 用一层紧凑的核心加一圈很淡的光晕来表现，而不是一团糊。
 */
const VERTEX_SHADER = /* glsl */ `
  uniform float uPixelRatio;
  uniform float uLimitMagnitude;
  uniform float uTime;
  uniform float uSeeing;
  uniform float uExtinctionScale;
  uniform float uRefractionScale;
  uniform float uColorSaturation;
  uniform float uScotopic;
  uniform float uExposure;

  attribute float aMag;
  attribute float aSize;
  attribute float aBv;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHorizon;
  varying float vSeed;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    // Bennett 大气折射：每颗星按自身几何高度被抬高，地平附近最多约半度
    float geomAlt = asin(clamp(normalize(world.xyz).y, -1.0, 1.0));
    float geomAltDeg = degrees(geomAlt);
    float refRad = geomAltDeg < -1.0 ? 0.0 : clamp(
      (1.02 / tan(max(0.2, geomAltDeg + 10.3 / (geomAltDeg + 5.11)) * 0.0174533)) * 0.0174533 * uRefractionScale,
      0.0,
      0.0102
    );
    vec3 skyDir = normalize(world.xyz + vec3(0.0, refRad * 100.0, 0.0));
    float altitude = asin(clamp(skyDir.y, -1.0, 1.0));
    float altDeg = degrees(altitude);
    float horizonFade = smoothstep(-0.01, 0.09, altitude);
    vHorizon = 1.0 - smoothstep(0.0, 0.24, altitude);
    vSeed = position.x * 0.31 + position.z * 0.47;

    // 大气消光：低空穿过的大气越厚，有效星等越暗
    float airmass = altDeg > 0.0
      ? 1.0 / (sin(altitude) + 0.50572 * pow(altDeg + 6.07995, -1.6364))
      : 30.0;
    float extinction = clamp(uExtinctionScale * (airmass - 1.0), 0.0, 2.2);
    float t = clamp((uLimitMagnitude - (aMag + extinction)) / 6.5, 0.0, 1.0);
    // 曲线压得比线性平，贴近极限星等的星也能看清，而不是一片黑
    float brightness = pow(t, 0.52);

    // 视宁度越差、高度越低，闪烁越剧烈；相机长曝光几乎不闪烁
    float lowAlt = 1.0 - smoothstep(0.0, 0.55, altitude);
    float seeingFactor = clamp((6.0 - uSeeing) / 3.0, 0.3, 1.8);
    float twinkleAmp = (0.012 + 0.155 * lowAlt) * seeingFactor * (1.0 - 0.45 * uExposure);
    float phase = uTime * (1.4 + lowAlt * 2.4) + position.x * 0.7 + position.y * 1.1 + position.z * 0.9;
    float twinkle =
      1.0 - twinkleAmp * (0.55 + 0.45 * sin(phase)) * (0.75 + 0.25 * sin(uTime * 4.7 + position.z * 2.1));
    vAlpha = brightness * twinkle * horizonFade;

    // 目视时颜色偏淡，长曝光才呈现完整星色；暗适应下蓝星相对突出、红星变暗
    float lum = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
    vec3 visualColor = mix(vec3(lum), aColor, uColorSaturation);
    float scotopic = 1.0 - clamp(aBv + 0.1, 0.0, 2.2) * 0.13 * uScotopic;
    vColor = visualColor * scotopic;

    // 暗星保持一个像素左右的锐点，只有真正的亮星才长出光晕和星芒
    float sizeBoost = 1.05 + 2.0 * brightness + 3.2 * pow(brightness, 5.0);
    gl_PointSize = brightness < 0.004 ? 0.0 : sizeBoost * aSize * uPixelRatio;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uExposure;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHorizon;
  varying float vSeed;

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

    // 靠近地平线的星被更厚的大气消光并偏红，目视时还会出现轻微色闪烁
    vec3 tinted = mix(vColor, vec3(1.0, 0.58, 0.38), vHorizon * (0.42 + 0.28 * (1.0 - uExposure)));
    float chroma = vHorizon * (1.0 - uExposure) * 0.12 * sin(uTime * 5.3 + vSeed);
    tinted.r *= 1.0 + chroma;
    tinted.b *= 1.0 - chroma;
    float alpha = clamp(core + halo * halo * 0.3 + spikes, 0.0, 1.0) * vAlpha * (1.0 - 0.24 * vHorizon);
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
      // 银心偏暖（奶油黄），外围偏冷（蓝白），星点云的冷色压在上面
      data[index] = 198 + 58 * core;
      data[index + 1] = 208 + 32 * core;
      data[index + 2] = 246 - 42 * core;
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

/** 椭圆柔光贴图：黄道光带、对日照与暮光地影都用它，再用颜色和缩放区分 */
function makeSoftOvalTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, width / 2);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    gradient.addColorStop(0.35, 'rgba(255, 255, 255, 0.5)');
    gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.14)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(1, 0.5);
    ctx.translate(-width / 2, -height / 2);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, -height, width, height * 3);
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** 月晕的柔和环带贴图：中间亮、内外边缘淡出 */
function makeHaloBandTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 64);
    gradient.addColorStop(0, 'rgba(210, 226, 255, 0)');
    gradient.addColorStop(0.35, 'rgba(210, 226, 255, 0.55)');
    gradient.addColorStop(0.5, 'rgba(235, 242, 255, 0.95)');
    gradient.addColorStop(0.65, 'rgba(210, 226, 255, 0.55)');
    gradient.addColorStop(1, 'rgba(210, 226, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** 完整圆环带几何体：用于 22° 月晕，半径按角半径换算到切平面 */
function makeRingBandGeometry(innerDeg: number, outerDeg: number, segments = 96): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const inner = SKY_RADIUS * Math.tan(THREE.MathUtils.degToRad(innerDeg));
  const outer = SKY_RADIUS * Math.tan(THREE.MathUtils.degToRad(outerDeg));
  for (let i = 0; i <= segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    positions.push(cos * inner, sin * inner, 0, cos * outer, sin * outer, 0);
    uvs.push(i / segments, 0, i / segments, 1);
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

/** 发射星云的柔光贴图：白色中心，边缘透明，用 sprite 颜色染成粉红 */
function makeEmissionTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    gradient.addColorStop(0.35, 'rgba(255, 255, 255, 0.45)');
    gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.12)');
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
    // 银心方向偏奶油黄，外臂偏蓝白，再掺入少量橙巨星和蓝白星
    const tint = random();
    let r = 0.84 + 0.16 * warm;
    let g = 0.86 + 0.1 * warm;
    let b = 1.0 - 0.28 * warm;
    if (tint < 0.12) {
      r = 1.0;
      g = 0.86;
      b = 0.68;
    } else if (tint > 0.9) {
      r = 0.76;
      g = 0.86;
      b = 1.0;
    }
    colors[index] = r * brightness;
    colors[index + 1] = g * brightness;
    colors[index + 2] = b * brightness;

    written += 1;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setDrawRange(0, written);
  geometry.userData.written = written;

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
    const tint = random();
    const r = tint < 0.1 ? 1.0 : 0.86 + 0.14 * warm;
    const g = tint < 0.1 ? 0.84 : 0.88 + 0.08 * warm;
    const b = tint < 0.1 ? 0.66 : 1.0 - 0.24 * warm;
    colors[index] = r * brightness;
    colors[index + 1] = g * brightness;
    colors[index + 2] = b * brightness;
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
  uniform float uSeeing;
  uniform float uExtinctionScale;
  uniform float uRefractionScale;
  uniform float uColorSaturation;
  uniform float uExposure;

  attribute float aMag;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHorizon;
  varying float vSeed;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec3 skyDir = normalize(world.xyz + vec3(0.0, uRefraction * 100.0, 0.0));
    float altitude = asin(clamp(skyDir.y, -1.0, 1.0));
    float altDeg = degrees(altitude);
    float horizonFade = smoothstep(-0.04, 0.16, altitude);
    vHorizon = 1.0 - smoothstep(0.0, 0.24, altitude);
    vSeed = position.x * 0.29 + position.z * 0.43;

    float airmass = altDeg > 0.0
      ? 1.0 / (sin(altitude) + 0.50572 * pow(altDeg + 6.07995, -1.6364))
      : 30.0;
    float extinction = clamp(uExtinctionScale * (airmass - 1.0), 0.0, 2.2);
    float t = clamp((uLimitMagnitude - (aMag + extinction)) / 2.2, 0.0, 1.0);
    float brightness = pow(t, 0.65);

    // 暗星闪烁更明显，视宁度差和低空都会放大抖动
    float low = 1.0 - smoothstep(0.02, 0.5, altitude);
    float seeingFactor = clamp((6.0 - uSeeing) / 3.0, 0.35, 1.7);
    float twinkle = 1.0 - (0.05 + 0.13 * low) * seeingFactor * (1.0 - 0.4 * uExposure) *
      (0.5 + 0.5 * sin(uTime * 2.3 + position.x * 0.4 + position.y * 0.7 + position.z * 0.5));

    float lum = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
    vAlpha = brightness * horizonFade * 0.9 * twinkle;
    vColor = mix(vec3(lum), aColor, uColorSaturation);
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
    const radius = SKY_RADIUS - 1;
    let x: number;
    let y: number;
    let z: number;
    if (random() < 0.55) {
      // 一半多的暗星向银道面聚集，模拟银河里密集的星云背景
      const l = random() * Math.PI * 2;
      const towardsCenter = Math.max(0, Math.cos(l));
      const b =
        (random() + random() + random() - 1.5) *
        (0.085 + 0.09 * random() + 0.06 * towardsCenter);
      [x, y, z] = galacticToEquatorialVector(l, b);
    } else {
      // 其余在天球上均匀分布
      const ra = random() * Math.PI * 2;
      const sinDec = random() * 2 - 1;
      const dec = Math.asin(sinDec);
      const cosDec = Math.cos(dec);
      x = cosDec * Math.cos(ra);
      y = cosDec * Math.sin(ra);
      z = sinDec;
    }
    positions[i * 3] = x * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = z * radius;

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
  geometry.userData.written = count;

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uPixelRatio: { value: 1 },
      uLimitMagnitude: { value: 7 },
      uTime: { value: 0 },
      uSeeing: { value: 3 },
      uExtinctionScale: { value: 0.2 },
      uRefractionScale: { value: 1 },
      uColorSaturation: { value: 1 },
      uExposure: { value: 0 },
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

export interface SkyRendererOptions {
  /** 初始画质档位，可在运行时通过 setQuality 切换 */
  quality?: QualityLevel;
}

/** 星空渲染：星点云 + 银河 + 天穹渐变 + 地平辉光。 */
export class SkyRenderer {
  readonly group = new THREE.Group();

  private quality: QualityLevel;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly material: THREE.ShaderMaterial;

  /** 整片星空（真实星表）作为一个刚体跟着天球旋转 */
  private readonly starField = new THREE.Group();

  private readonly milkyWay = new THREE.Group();
  private readonly milkyWayPoints: THREE.Points;
  private readonly milkyWayClouds: THREE.Points;
  private readonly milkyWayGlow: THREE.Mesh;
  private readonly emissionSprites: Array<{ sprite: THREE.Sprite; strength: number }> = [];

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
  /** 动态光害导致的地平辉光 0–1.15 */
  private lightPollution = 0;
  /** 视宁度、消光系数、折射修正系数 */
  private seeing = 3;
  private extinctionScale = 0.2;
  private refractionScale = 1;
  /** 长曝光程度 0–1，驱动银河与发射星云显色 */
  private exposure = 0;
  /** 云量 0–1，遮住黄道光、对日照与暮光地影 */
  private cloudCover = 0;
  /** 薄雾 0–1：轻微抬高地平辉光、压暗银河与极限星等 */
  private mist = 0;
  /** 22° 月晕强度 0–1 */
  private moonHaloStrength = 0;
  /** 白天 22° 日晕与幻日强度 0–1 */
  private sunHaloStrength = 0;

  /** 环境细节：黄道光、对日照、地影与金星带 */
  private readonly zodiacalBand: THREE.Mesh;
  private readonly gegenschein: THREE.Mesh;
  private readonly earthShadow: THREE.Sprite;
  private readonly beltOfVenus: THREE.Sprite;
  private readonly moonHalo: THREE.Mesh;
  private readonly sunHalo: THREE.Mesh;
  private readonly sundogs: THREE.Sprite[] = [];
  private readonly townLights: Array<{ sprite: THREE.Sprite; phase: number }> = [];
  private readonly envNormal = new THREE.Vector3();
  private readonly envTangent = new THREE.Vector3();
  private readonly envUp = new THREE.Vector3();
  private readonly envBasis = new THREE.Matrix4();

  private readonly e1 = new THREE.Vector3();
  private readonly e2 = new THREE.Vector3();
  private readonly e3 = new THREE.Vector3();
  private readonly eqE1 = new THREE.Vector3();
  private readonly eqE2 = new THREE.Vector3();
  private readonly eqE3 = new THREE.Vector3();
  private readonly basis = new THREE.Matrix4();

  constructor(stars: Star[], options: SkyRendererOptions = {}) {
    this.quality = options.quality ?? 'high';
    const count = stars.length;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const magnitudes = new Float32Array(count);
    const bv = new Float32Array(count);

    stars.forEach((star, i) => {
      magnitudes[i] = star.mag;
      bv[i] = star.bv;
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
    this.geometry.setAttribute('aBv', new THREE.BufferAttribute(bv, 1));
    this.geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: 1 },
        uLimitMagnitude: { value: 6 },
        uTime: { value: 0 },
        uSeeing: { value: 3 },
        uExtinctionScale: { value: 0.2 },
        uRefraction: { value: 0 },
        uColorSaturation: { value: 1 },
        uScotopic: { value: 0 },
        uExposure: { value: 0 },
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

    this.milkyWayPoints = buildMilkyWayPoints(QUALITY_PROFILES.high.milkyWayPoints);
    this.milkyWayPoints.renderOrder = -80;
    this.milkyWayClouds = buildMilkyWayClouds();
    this.milkyWayClouds.renderOrder = -80;

    this.milkyWay.add(this.milkyWayGlow, this.milkyWayPoints, this.milkyWayClouds);
    this.group.add(this.milkyWay);

    // 真实发射星云的粉红色光斑，长曝光和目镜里更明显
    const emissionTexture = makeEmissionTexture();
    for (const nebula of EMISSION_NEBULAE) {
      const material = new THREE.SpriteMaterial({
        map: emissionTexture,
        color: nebula.color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(material);
      const l = nebula.l * DEG;
      const b = nebula.b * DEG;
      const radius = 95.5;
      sprite.position.set(
        Math.cos(b) * Math.cos(l) * radius,
        Math.cos(b) * Math.sin(l) * radius,
        Math.sin(b) * radius,
      );
      sprite.scale.setScalar(radius * nebula.sizeDeg * DEG);
      sprite.renderOrder = -79;
      this.milkyWay.add(sprite);
      this.emissionSprites.push({ sprite, strength: nebula.strength });
    }

    // 环境细节：黄道光与对日照沿黄道面铺开，地影与金星带只在暮光时出现在反日方向
    const envTexture = makeSoftOvalTexture();
    const envMaterial = (color: number, opacity: number) =>
      new THREE.MeshBasicMaterial({
        map: envTexture,
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
    this.zodiacalBand = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), envMaterial(0xd8d2b4, 0));
    this.zodiacalBand.renderOrder = -78;
    this.zodiacalBand.frustumCulled = false;
    this.zodiacalBand.visible = false;
    this.gegenschein = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), envMaterial(0xcfd2c0, 0));
    this.gegenschein.renderOrder = -78;
    this.gegenschein.frustumCulled = false;
    this.gegenschein.visible = false;

    const spriteMaterial = (color: number) =>
      new THREE.SpriteMaterial({
        map: envTexture,
        color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
    this.earthShadow = new THREE.Sprite(spriteMaterial(0x3f5674));
    this.earthShadow.scale.set(150, 12, 1);
    this.earthShadow.renderOrder = -77;
    this.earthShadow.visible = false;
    this.beltOfVenus = new THREE.Sprite(spriteMaterial(0xc47f90));
    this.beltOfVenus.scale.set(150, 18, 1);
    this.beltOfVenus.renderOrder = -77;
    this.beltOfVenus.visible = false;

    // 22° 月晕：薄云或高湿度的夜里围在月亮周围的一圈淡白光环
    this.moonHalo = new THREE.Mesh(
      makeRingBandGeometry(20.8, 23.6, 96),
      new THREE.MeshBasicMaterial({
        map: makeHaloBandTexture(),
        color: 0xd7e6ff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    );
    this.moonHalo.renderOrder = -75;
    this.moonHalo.frustumCulled = false;
    this.moonHalo.visible = false;
    this.sunHalo = new THREE.Mesh(
      makeRingBandGeometry(20.8, 23.6, 96),
      new THREE.MeshBasicMaterial({
        map: makeHaloBandTexture(),
        color: 0xfff0c8,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    );
    this.sunHalo.renderOrder = -75;
    this.sunHalo.frustumCulled = false;
    this.sunHalo.visible = false;
    this.group.add(this.zodiacalBand, this.gegenschein, this.earthShadow, this.beltOfVenus, this.moonHalo, this.sunHalo);

    const sundogTexture = makeEmissionTexture();
    for (let i = 0; i < 2; i += 1) {
      const material = new THREE.SpriteMaterial({
        map: sundogTexture,
        color: 0xffdf9e,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(material);
      sprite.scale.setScalar(8);
      sprite.renderOrder = -75;
      sprite.visible = false;
      this.group.add(sprite);
      this.sundogs.push(sprite);
    }

    // 地平线附近的城镇灯火：随深夜逐渐熄灭，偶尔有灯重新亮起
    const townTexture = makeEmissionTexture();
    const townAzimuths = [22, 26, 31, 35, 40, 46, 132, 138, 145, 151, 158, 205, 212, 218, 292, 298, 305, 312];
    for (let i = 0; i < townAzimuths.length; i += 1) {
      const material = new THREE.SpriteMaterial({
        map: townTexture,
        color: i % 4 === 0 ? 0xffd9a0 : 0xffbe78,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(material);
      const alt = THREE.MathUtils.degToRad(0.8 + (i % 5) * 0.28);
      const az = THREE.MathUtils.degToRad(townAzimuths[i]);
      const radius = 88;
      sprite.position.set(
        Math.cos(alt) * Math.sin(az) * radius,
        Math.sin(alt) * radius,
        -Math.cos(alt) * Math.cos(az) * radius,
      );
      sprite.scale.setScalar(1.1 + (i % 4) * 0.35);
      sprite.renderOrder = -76;
      sprite.visible = false;
      this.group.add(sprite);
      this.townLights.push({ sprite, phase: i * 1.73 + (i % 3) * 0.9 });
    }

    // 程序生成的暗星层，按画质档位只用前一部分
    this.faintPoints = buildFaintStars(QUALITY_PROFILES.high.faintStars);
    this.faintMaterial = this.faintPoints.material as THREE.ShaderMaterial;
    this.faintStars.add(this.faintPoints);
    this.group.add(this.faintStars);

    const points = new THREE.Points(this.geometry, this.material);
    points.frustumCulled = false;
    this.starField.add(points);
    this.group.add(this.starField);

    this.group.add(createHorizon());
    this.setQuality(this.quality);
  }

  setQuality(level: QualityLevel): void {
    this.quality = level;
    const profile = QUALITY_PROFILES[level];
    const milkyWritten = Number(this.milkyWayPoints.geometry.userData.written ?? profile.milkyWayPoints);
    const faintWritten = Number(this.faintPoints.geometry.userData.written ?? profile.faintStars);
    this.milkyWayPoints.geometry.setDrawRange(
      0,
      Math.min(milkyWritten, profile.milkyWayPoints),
    );
    this.faintPoints.geometry.setDrawRange(0, Math.min(faintWritten, profile.faintStars));
    this.setMilkyWayOpacity(this.milkyWayOpacity);
  }

  getQuality(): QualityLevel {
    return this.quality;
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

  /** 大气折射、消光与视宁度：直接驱动星点着色器。 */
  setAtmosphere(options: {
    seeing: number;
    extinctionScale: number;
    refractionScale: number;
  }): void {
    this.seeing = options.seeing;
    this.extinctionScale = options.extinctionScale;
    this.refractionScale = options.refractionScale;
    const shared: Record<string, { value: number }> = {
      uSeeing: { value: this.seeing },
      uExtinctionScale: { value: this.extinctionScale },
      uRefractionScale: { value: this.refractionScale },
    };
    Object.assign(this.material.uniforms, shared);
    Object.assign(this.faintMaterial.uniforms, shared);
  }

  /** 不同观测设备的色彩与曝光表现：肉眼偏灰暗、相机长曝光恢复真实星色。 */
  setVisualProfile(options: {
    saturation: number;
    scotopic: number;
    exposure: number;
  }): void {
    this.exposure = options.exposure;
    this.material.uniforms.uColorSaturation.value = options.saturation;
    this.material.uniforms.uScotopic.value = options.scotopic;
    this.material.uniforms.uExposure.value = options.exposure;
    this.faintMaterial.uniforms.uColorSaturation.value = options.saturation;
    this.faintMaterial.uniforms.uExposure.value = options.exposure;
    this.setMilkyWayOpacity(this.milkyWayOpacity);
  }

  /** 云量 0–1：遮挡黄道光、对日照与暮光地影 */
  setCloudCover(cover: number): void {
    this.cloudCover = Math.max(0, Math.min(1, cover));
  }

  /** 薄雾 0–1：抬高地平辉光并压暗银河 */
  setMist(strength: number): void {
    this.mist = Math.max(0, Math.min(1, strength));
    this.syncGlow();
    this.setMilkyWayOpacity(this.milkyWayOpacity);
  }

  /** 22° 月晕强度 0–1 */
  setMoonHalo(strength: number): void {
    this.moonHaloStrength = Math.max(0, Math.min(1, strength));
  }

  /** 白天 22° 日晕与幻日强度 0–1 */
  setSunHalo(strength: number): void {
    this.sunHaloStrength = Math.max(0, Math.min(1, strength));
  }

  /** 动态光害：抬高地平光穹、压淡银河。 */
  setLightPollution(glow: number): void {
    this.lightPollution = Math.max(0, Math.min(1.15, glow));
    this.syncGlow();
    this.setMilkyWayOpacity(this.milkyWayOpacity);
  }

  /** 月光强度 0–1：把天穹整体提亮，银河被冲淡。 */
  setMoonlight(strength: number): void {
    this.moonlight = Math.max(0, Math.min(1, strength));
    const lift = 1 + this.moonlight * 2.1 + this.lightPollution * 0.75;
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
    this.glowMaterial.opacity =
      (0.55 + this.moonlight * 0.3 + this.lightPollution * 0.65 + this.mist * 0.22) *
      (1 - this.daylight * 0.85);
    const lift = 1 + this.moonlight * 2.1 + this.lightPollution * 0.75 + this.mist * 0.45;
    this.domeMaterial.color.setRGB(lift * 0.92, lift * 0.96, lift);
  }

  /** 银河的亮度，长曝光时逐渐显现；月光、光害和日光都会把它压暗。 */
  setMilkyWayOpacity(value: number): void {
    this.milkyWayOpacity = value;
    const visualGain = 0.72 + this.exposure * 0.28;
    const dim =
      (1 - this.moonlight * 0.78) *
      (1 - this.daylight * 0.96) *
      (1 - this.lightPollution * 0.32) *
      (1 - this.mist * 0.5) *
      visualGain;
    (this.milkyWayGlow.material as THREE.MeshBasicMaterial).opacity = value * 0.75 * dim;
    (this.milkyWayPoints.material as THREE.PointsMaterial).opacity = value * 0.97 * dim;
    (this.milkyWayClouds.material as THREE.PointsMaterial).opacity = value * 0.62 * dim;
    // 肉眼几乎看不出颜色，长时间曝光后粉红色星云逐渐显现
    const emission = Math.max(0, (value - 0.86 + this.exposure * 0.22) * 3.5);
    for (const item of this.emissionSprites) {
      (item.sprite.material as THREE.SpriteMaterial).opacity = dim * emission * item.strength;
    }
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

    // 环境细节：黄道光、对日照、地影与金星带
    const sun = sunEquatorial(jd);
    const sunHorizontal = equatorialToHorizontal(sun.ra, sun.dec, lst, latitude);
    const sunAlt = sunHorizontal.altitude;
    const antiAz = (sunHorizontal.azimuth + 180) * DEG;
    const antiAlt = -sunAlt * DEG;
    const cosAnti = Math.cos(antiAlt);
    const antiDir = this.envNormal
      .set(cosAnti * Math.sin(antiAz), Math.sin(antiAlt), -cosAnti * Math.cos(antiAz))
      .normalize();

    // 黄道北极 → 黄道切向，让黄道光带沿着黄道铺开
    const eclipticPole = equatorialToHorizontal(270, 66.56, lst, latitude);
    const pAlt = eclipticPole.altitude * DEG;
    const pAz = eclipticPole.azimuth * DEG;
    const poleDir = new THREE.Vector3(
      Math.cos(pAlt) * Math.sin(pAz),
      Math.sin(pAlt),
      -Math.cos(pAlt) * Math.cos(pAz),
    );
    this.envTangent.crossVectors(poleDir, antiDir);
    if (this.envTangent.lengthSq() < 1e-6) this.envTangent.set(1, 0, 0);
    this.envTangent.normalize();
    this.envUp.crossVectors(antiDir, this.envTangent).normalize();
    this.envBasis.makeBasis(this.envTangent, this.envUp, antiDir);

    this.zodiacalBand.position.copy(antiDir).multiplyScalar(91);
    this.zodiacalBand.quaternion.setFromRotationMatrix(this.envBasis);
    this.zodiacalBand.scale.set(292, 32, 1);
    this.gegenschein.position.copy(antiDir).multiplyScalar(90.5);
    this.gegenschein.quaternion.setFromRotationMatrix(this.envBasis);
    this.gegenschein.scale.set(28, 15, 1);

    const moonDim = Math.max(0.08, 1 - this.moonlight * 0.85);
    const pollutionDim = Math.max(0.05, 1 - this.lightPollution * 0.9);
    const cloudDim = Math.max(0.05, 1 - this.cloudCover * 0.85);
    const zodiacal = Math.min(1, Math.max(0, (-sunAlt - 5) / 7)) * moonDim * pollutionDim * cloudDim;
    (this.zodiacalBand.material as THREE.MeshBasicMaterial).opacity = zodiacal * 0.16;
    this.zodiacalBand.visible = zodiacal > 0.01;
    (this.gegenschein.material as THREE.MeshBasicMaterial).opacity = zodiacal * 0.2;
    this.gegenschein.visible = zodiacal > 0.01;

    // 暮光时反日方向的地影（蓝灰色）与上方的金星带（粉紫色）
    const twilight =
      Math.max(0, Math.min(1, (sunAlt + 7) / 4)) * Math.max(0, Math.min(1, (2 - sunAlt) / 3));
    const shadowAlt = THREE.MathUtils.degToRad(Math.max(1, -sunAlt * 0.7));
    this.earthShadow.position.set(
      Math.cos(shadowAlt) * Math.sin(antiAz),
      Math.sin(shadowAlt),
      -Math.cos(shadowAlt) * Math.cos(antiAz),
    ).multiplyScalar(90);
    const beltAlt = THREE.MathUtils.degToRad(Math.max(6, -sunAlt + 6));
    this.beltOfVenus.position.set(
      Math.cos(beltAlt) * Math.sin(antiAz),
      Math.sin(beltAlt),
      -Math.cos(beltAlt) * Math.cos(antiAz),
    ).multiplyScalar(90);
    const twilightOpacity = twilight * cloudDim * Math.max(0, 1 - this.daylight);
    this.earthShadow.material.opacity = twilightOpacity * 0.34;
    this.earthShadow.visible = twilightOpacity > 0.02;
    this.beltOfVenus.material.opacity = twilightOpacity * 0.2;
    this.beltOfVenus.visible = twilightOpacity > 0.02;

    // 22° 月晕
    const lunar = moonState(jd);
    const moonHorizontal = equatorialToHorizontal(lunar.ra, lunar.dec, lst, latitude);
    if (this.moonHaloStrength > 0.01 && moonHorizontal.altitude > 5) {
      const mAlt = moonHorizontal.altitude * DEG;
      const mAz = moonHorizontal.azimuth * DEG;
      const moonDir = new THREE.Vector3(
        Math.cos(mAlt) * Math.sin(mAz),
        Math.sin(mAlt),
        -Math.cos(mAlt) * Math.cos(mAz),
      ).normalize();
      const up = new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(up, moonDir);
      if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
      right.normalize();
      const upTangent = new THREE.Vector3().crossVectors(moonDir, right).normalize();
      this.envBasis.makeBasis(right, upTangent, moonDir);
      this.moonHalo.position.copy(moonDir).multiplyScalar(91);
      this.moonHalo.quaternion.setFromRotationMatrix(this.envBasis);
      const haloOpacity =
        this.moonHaloStrength * (1 - this.daylight) * Math.max(0.2, 1 - this.cloudCover * 0.45);
      (this.moonHalo.material as THREE.MeshBasicMaterial).opacity = haloOpacity * 0.55;
      this.moonHalo.visible = haloOpacity > 0.02;
    } else {
      this.moonHalo.visible = false;
    }

    // 白天日晕与两侧的幻日
    if (this.sunHaloStrength > 0.01 && sunAlt > 3) {
      const sAlt = sunAlt * DEG;
      const sAz = sunHorizontal.azimuth * DEG;
      const sunDir = new THREE.Vector3(
        Math.cos(sAlt) * Math.sin(sAz),
        Math.sin(sAlt),
        -Math.cos(sAlt) * Math.cos(sAz),
      ).normalize();
      const up = new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(up, sunDir);
      if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
      right.normalize();
      const upTangent = new THREE.Vector3().crossVectors(sunDir, right).normalize();
      this.envBasis.makeBasis(right, upTangent, sunDir);
      this.sunHalo.position.copy(sunDir).multiplyScalar(91);
      this.sunHalo.quaternion.setFromRotationMatrix(this.envBasis);
      const haloOpacity =
        this.sunHaloStrength * (1 - this.cloudCover * 0.35) * (0.35 + this.daylight * 0.5);
      (this.sunHalo.material as THREE.MeshBasicMaterial).opacity = haloOpacity * 0.6;
      this.sunHalo.visible = haloOpacity > 0.02;
      for (let i = 0; i < this.sundogs.length; i += 1) {
        const side = i === 0 ? -1 : 1;
        const angle = 22 * DEG;
        const dogDir = sunDir
          .clone()
          .multiplyScalar(Math.cos(angle))
          .add(right.clone().multiplyScalar(side * Math.sin(angle)))
          .normalize();
        const dog = this.sundogs[i];
        dog.position.copy(dogDir).multiplyScalar(90);
        (dog.material as THREE.SpriteMaterial).opacity = haloOpacity * 0.9;
        dog.visible = haloOpacity > 0.04;
      }
    } else {
      this.sunHalo.visible = false;
      for (const dog of this.sundogs) dog.visible = false;
    }

    // 城镇灯火：越到深夜亮着的越少，个别灯会缓慢明灭
    const localHour = ((((jd + 0.5 + longitude / 360) % 1) + 1) % 1) * 24;
    const lateNight = localHour > 0.5 && localHour < 4.5;
    const townVisibility = Math.max(0.08, 1 - this.daylight) * Math.max(0.1, 1 - this.cloudCover * 0.85);
    const townBase = Math.max(0.08, Math.min(1, this.lightPollution + 0.08));
    for (const item of this.townLights) {
      const duty = 0.6 + 0.4 * Math.sin(time * 0.11 + item.phase);
      const threshold = lateNight ? 0.5 : 0.22;
      const on = duty > threshold ? 1 : 0.14;
      const flicker = 0.86 + 0.14 * Math.sin(time * 3.3 + item.phase * 4);
      const opacity = Math.min(1, townVisibility * townBase * on * flicker * 0.9);
      (item.sprite.material as THREE.SpriteMaterial).opacity = opacity;
      item.sprite.visible = opacity > 0.02;
    }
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
  // 天球组会跟随相机（眼睛高度 1.65 m）平移，地平面放回世界地面附近
  ground.position.y = -1.8;
  group.add(ground);

  return group;
}
