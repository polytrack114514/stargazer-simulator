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

  attribute float aMag;
  attribute float aSize;
  attribute float aVisible;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float t = clamp((uLimitMagnitude - aMag) / 6.5, 0.0, 1.0);
    float brightness = pow(t, 0.8);
    vAlpha = brightness * aVisible;
    vColor = aColor;
    gl_PointSize = (1.0 + 2.6 * brightness) * aSize * uPixelRatio;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 offset = gl_PointCoord - 0.5;
    float distance = length(offset) * 2.0;
    if (distance > 1.0) discard;

    float core = 1.0 - smoothstep(0.0, 0.68, distance);
    float halo = (1.0 - smoothstep(0.0, 1.0, distance)) * 0.3;
    float alpha = clamp(core + halo, 0.0, 1.0) * vAlpha;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(vColor * alpha, alpha);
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
    gradient.addColorStop(0, '#03050b');
    gradient.addColorStop(0.3, '#05070f');
    gradient.addColorStop(0.44, '#080c16');
    gradient.addColorStop(0.492, '#111827');
    gradient.addColorStop(0.52, '#151317');
    gradient.addColorStop(0.64, '#0a0a0e');
    gradient.addColorStop(1, '#050507');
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
      const index = (y * width + x) * 4;
      data[index] = 255;
      data[index + 1] = 176;
      data[index + 2] = 122;
      data[index + 3] = alpha * 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return texture;
}

/** 银河的弥散底光：一层很软的光带，颗粒感交给星点云。 */
function makeMilkyWayGlowTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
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

      const wobble = 0.075 * Math.sin(longitude * 2 + 0.5) + 0.03 * Math.sin(longitude * 5 + 1.9);
      const bandWidth = 0.085 + 0.04 * towardsCenter;
      const offset = latitude - wobble;
      let intensity = Math.exp(-(offset * offset) / (2 * bandWidth * bandWidth));
      intensity *= 0.5 + 0.5 * Math.cos(longitude);

      // 暗尘带
      const lane = 0.03 * Math.sin(longitude * 3 + 0.9) + 0.018 * Math.sin(longitude * 8 + 2.2);
      intensity *= 1 - 0.55 * Math.exp(-Math.pow((offset - lane) / 0.02, 2));

      const alpha = Math.max(0, Math.min(1, intensity)) * 0.5;
      const index = (y * width + x) * 4;
      data[index] = 214 + 26 * towardsCenter;
      data[index + 1] = 220;
      data[index + 2] = 240 - 26 * towardsCenter;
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
export function buildMilkyWayPoints(): THREE.Points {
  const count = 46_000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  let seed = 8_091_973;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  let written = 0;
  while (written < count) {
    const longitude = random() * Math.PI * 2;
    const towardsCenter = Math.cos(longitude);

    const wobble = 0.075 * Math.sin(longitude * 2 + 0.5) + 0.03 * Math.sin(longitude * 5 + 1.9);
    const bandWidth = 0.11 + 0.06 * Math.max(0, towardsCenter);
    const offset = (random() + random() + random() - 1.5) * bandWidth;
    const latitude = wobble + offset;

    // 暗尘带：贴近带中心的暗缝，大部分星点被吃掉
    const lane = 0.032 * Math.sin(longitude * 3 + 0.9) + 0.018 * Math.sin(longitude * 8 + 2.2);
    if (Math.abs(latitude - lane) < 0.024 && random() < 0.88) continue;

    // 沿银经的星云团块，让光带明暗不均
    const cloud = 0.5 + 0.5 * Math.sin(longitude * 2 + 1.1) * Math.sin(longitude * 5 + 2.3);
    if (random() > 0.38 + 0.62 * cloud) continue;

    const cosLat = Math.cos(latitude);
    const radius = 96.5;
    const index = written * 3;
    positions[index] = cosLat * Math.cos(longitude) * radius;
    positions[index + 1] = cosLat * Math.sin(longitude) * radius;
    positions[index + 2] = Math.sin(latitude) * radius;

    const warm = Math.max(0, towardsCenter);
    const brightness = (0.2 + 0.8 * Math.pow(random(), 1.7)) * (0.7 + 0.3 * cloud);
    colors[index] = (0.9 + 0.1 * warm) * brightness;
    colors[index + 1] = (0.92 + 0.01 * warm) * brightness;
    colors[index + 2] = (1.0 - 0.16 * warm) * brightness;

    written += 1;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 1.8,
    sizeAttenuation: false,
    map: makeDotTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

/** 星空渲染：星点云 + 银河 + 天穹渐变 + 地平辉光。 */
export class SkyRenderer {
  readonly group = new THREE.Group();

  private readonly geometry = new THREE.BufferGeometry();
  private readonly material: THREE.ShaderMaterial;
  private readonly positions: Float32Array;
  private readonly visibility: Float32Array;
  private readonly stars: Star[];

  private readonly milkyWay = new THREE.Group();
  private readonly milkyWayPoints: THREE.Points;
  private readonly milkyWayGlow: THREE.Mesh;

  private readonly e1 = new THREE.Vector3();
  private readonly e2 = new THREE.Vector3();
  private readonly e3 = new THREE.Vector3();
  private readonly basis = new THREE.Matrix4();

  constructor(stars: Star[]) {
    this.stars = stars;

    const count = stars.length;
    this.positions = new Float32Array(count * 3);
    this.visibility = new Float32Array(count);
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
    });

    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setAttribute('aVisible', new THREE.BufferAttribute(this.visibility, 1));
    this.geometry.setAttribute('aMag', new THREE.BufferAttribute(magnitudes, 1));
    this.geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    this.geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: 1 },
        uLimitMagnitude: { value: 6 },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    // 天穹底色
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(SKY_RADIUS - 1, 32, 24),
      new THREE.MeshBasicMaterial({
        map: makeDomeTexture(),
        side: THREE.BackSide,
        depthWrite: false,
      }),
    );
    dome.renderOrder = -100;
    dome.frustumCulled = false;
    this.group.add(dome);

    // 地平辉光
    const glow = new THREE.Mesh(
      new THREE.CylinderGeometry(SKY_RADIUS - 3, SKY_RADIUS - 3, 46, 96, 1, true),
      new THREE.MeshBasicMaterial({
        map: makeHorizonGlowTexture(),
        side: THREE.BackSide,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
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
        opacity: 0.4,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
      }),
    );
    this.milkyWayGlow.frustumCulled = false;
    this.milkyWayGlow.renderOrder = -80;

    this.milkyWayPoints = buildMilkyWayPoints();
    this.milkyWayPoints.renderOrder = -80;

    this.milkyWay.add(this.milkyWayGlow, this.milkyWayPoints);
    this.group.add(this.milkyWay);

    const points = new THREE.Points(this.geometry, this.material);
    points.frustumCulled = false;
    this.group.add(points);

    this.group.add(createHorizon());
  }

  setPixelRatio(ratio: number): void {
    this.material.uniforms.uPixelRatio.value = ratio;
    (this.milkyWayPoints.material as THREE.PointsMaterial).size = 1.8 * ratio;
  }

  /** 当前观测设备能看到的极限星等。 */
  setLimitMagnitude(mag: number): void {
    this.material.uniforms.uLimitMagnitude.value = mag;
  }

  /** 银河的亮度，长曝光时逐渐显现。 */
  setMilkyWayOpacity(value: number): void {
    (this.milkyWayGlow.material as THREE.MeshBasicMaterial).opacity = value * 0.5;
    (this.milkyWayPoints.material as THREE.PointsMaterial).opacity = value * 0.75;
  }

  /** 按观测时刻与地点重算每颗星的方位高度。 */
  update(jd: number, latitude: number, longitude: number): void {
    const lst = localSiderealTime(jd, longitude);
    const positionAttr = this.geometry.getAttribute('position') as THREE.BufferAttribute;
    const visibilityAttr = this.geometry.getAttribute('aVisible') as THREE.BufferAttribute;

    for (let i = 0; i < this.stars.length; i += 1) {
      const star = this.stars[i];
      const { altitude, azimuth } = equatorialToHorizontal(star.ra, star.dec, lst, latitude);
      const alt = altitude * DEG;
      const az = azimuth * DEG;
      const cosAlt = Math.cos(alt);
      const offset = i * 3;

      // +X 东，+Y 天顶，-Z 正北
      this.positions[offset] = cosAlt * Math.sin(az) * SKY_RADIUS;
      this.positions[offset + 1] = Math.sin(alt) * SKY_RADIUS;
      this.positions[offset + 2] = -cosAlt * Math.cos(az) * SKY_RADIUS;

      // 贴地时被大气消光压暗，地平线附近自然淡出
      this.visibility[i] = altitude > -0.5 ? Math.min(1, Math.max(0, (altitude + 1) / 10)) : 0;
    }

    positionAttr.needsUpdate = true;
    visibilityAttr.needsUpdate = true;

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
