import * as THREE from 'three';
import { DEG, RAD, equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { moonNorthPole, moonState, sunEquatorial } from '../core/moon';
import { galileanMoonStates, planetState, type PlanetId } from '../core/planets';
import { QUALITY_PROFILES, type QualityLevel } from '../game/quality';
import type { SkyTarget } from '../game/targets';
import type { SunFilterMode } from '../game/solar';
import { directionFromAltAz } from '../game/telescope';
import { fetchDeepSkyImage, loadDeepSkyBlob } from '../game/deepSkyImages';

/** 天体都放在半径 100 的天球上，和星空点云同一层。 */
const SKY_RADIUS = 100;

function makeTexture(size: number, draw: (ctx: CanvasRenderingContext2D, size: number) => void): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** 程序化月面：灰色基底 + 月海 + 环形山。 */
function makeMoonTexture(size = 1024): THREE.CanvasTexture {
  return makeTexture(size, (ctx, size) => {
    const base = ctx.createLinearGradient(0, 0, size, size);
    base.addColorStop(0, '#cfcabd');
    base.addColorStop(0.5, '#b8b3a6');
    base.addColorStop(1, '#a29d92');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);

    // 月海
    ctx.fillStyle = 'rgba(92, 96, 104, 0.55)';
    const maria: Array<[number, number, number, number]> = [
      [0.3, 0.3, 0.16, 0.1],
      [0.46, 0.24, 0.12, 0.08],
      [0.6, 0.36, 0.1, 0.09],
      [0.22, 0.5, 0.13, 0.08],
      [0.68, 0.22, 0.08, 0.06],
    ];
    for (const [x, y, rx, ry] of maria) {
      ctx.beginPath();
      ctx.ellipse(x * size, y * size, rx * size, ry * size, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 环形山
    let seed = 20_231;
    const random = () => {
      seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
      return seed / 2_147_483_648;
    };
    for (let i = 0; i < 220; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const radius = 2 + random() * random() * 26;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(72, 76, 84, ${0.12 + random() * 0.2})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x - radius * 0.12, y - radius * 0.12, radius * 0.82, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(226, 222, 210, ${0.1 + random() * 0.22})`;
      ctx.lineWidth = Math.max(1, radius * 0.16);
      ctx.stroke();
    }
  });
}

function makeGlowTexture(): THREE.CanvasTexture {
  return makeTexture(256, (ctx, size) => {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(200, 214, 255, 0.5)');
    gradient.addColorStop(0.35, 'rgba(150, 175, 235, 0.16)');
    gradient.addColorStop(1, 'rgba(90, 120, 190, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  });
}

/** 月球：真实位置、真实视直径、真实月面贴图与天平动，光照方向由太阳位置决定。 */
export class MoonRenderer {
  readonly group = new THREE.Group();
  private mesh: THREE.Mesh;
  private readonly material: THREE.MeshLambertMaterial;
  private readonly glow: THREE.Sprite;
  private readonly sunlight = new THREE.DirectionalLight(0xfff6e5, 1.8);
  private daylight = 0;
  private quality: QualityLevel;
  private colorLevel: 'low' | 'high' | null = null;
  private bumpLoaded = false;
  private bumpLoading = false;
  private bumpTexture: THREE.Texture | null = null;
  private readonly loader = new THREE.TextureLoader();

  constructor(options: { quality?: QualityLevel } = {}) {
    this.quality = options.quality ?? 'high';
    const profile = QUALITY_PROFILES[this.quality];
    this.material = new THREE.MeshLambertMaterial({
      map: makeMoonTexture(profile.moonSegments[0] >= 64 ? 1024 : 512),
      transparent: true,
    });
    this.mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, profile.moonSegments[0], profile.moonSegments[1]),
      this.material,
    );
    // 月球单独放在 layer 1，让它的"阳光"只照亮月面，不污染地面场景
    this.mesh.layers.set(1);
    this.group.add(this.mesh);

    // NASA SVS CGI Moon Kit 真实月面贴图，按画质档位加载 1K / 2K
    this.loadColorTexture();
    if (profile.moonBump) this.ensureBump();

    this.glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeGlowTexture(),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    this.group.add(this.glow);

    this.group.add(this.sunlight);
    this.sunlight.layers.set(1);
    this.group.add(this.sunlight.target);
  }

  private loadColorTexture(): void {
    const level = this.quality === 'low' ? 'low' : 'high';
    if (this.colorLevel === level) return;
    this.colorLevel = level;
    this.loader.load(
      level === 'low' ? './data/moon_color_1k.webp' : './data/moon_color_2k.webp',
      (texture) => {
        if (this.colorLevel !== level) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = level === 'low' ? 2 : 8;
        texture.wrapS = THREE.RepeatWrapping;
        this.material.map = texture;
        this.material.needsUpdate = true;
      },
      undefined,
      () => {
        // 保留程序化月面
      },
    );
  }

  private ensureBump(): void {
    if (this.bumpLoaded || this.bumpLoading) return;
    this.bumpLoading = true;
    this.loader.load(
      './data/moon_height.png',
      (texture) => {
        this.bumpLoading = false;
        this.bumpLoaded = true;
        this.bumpTexture = texture;
        texture.anisotropy = this.quality === 'low' ? 1 : 8;
        texture.wrapS = THREE.RepeatWrapping;
        if (this.quality !== 'low') {
          this.material.bumpMap = texture;
          this.material.bumpScale = 0.035;
          this.material.needsUpdate = true;
        }
      },
      undefined,
      () => {
        this.bumpLoading = false;
      },
    );
  }

  setQuality(level: QualityLevel): void {
    if (level === this.quality) return;
    this.quality = level;
    const profile = QUALITY_PROFILES[level];
    const geometry = this.mesh.geometry as THREE.SphereGeometry;
    const [widthSegments, heightSegments] = profile.moonSegments;
    if (
      geometry.parameters.widthSegments !== widthSegments ||
      geometry.parameters.heightSegments !== heightSegments
    ) {
      geometry.dispose();
      this.mesh.geometry = new THREE.SphereGeometry(1, widthSegments, heightSegments);
    }
    this.loadColorTexture();
    if (profile.moonBump) {
      this.ensureBump();
      if (this.bumpLoaded && this.bumpTexture) {
        this.bumpTexture.anisotropy = 8;
        this.material.bumpMap = this.bumpTexture;
        this.material.bumpScale = 0.035;
        this.material.needsUpdate = true;
      }
    } else {
      this.material.bumpMap = null;
      this.material.needsUpdate = true;
    }
  }

  /** 月全食 / 月偏食：月面染成暗红色 */
  setEclipse(amount: number): void {
    const a = Math.max(0, Math.min(1, amount));
    this.material.color.setRGB(1 - a * 0.04, 1 - a * 0.58, 1 - a * 0.68);
    (this.glow.material as THREE.SpriteMaterial).color.setRGB(1 - a * 0.25, 1 - a * 0.72, 1 - a * 0.78);
  }

  /** 白昼时月亮被天光压淡。 */
  setDaylight(strength: number): void {
    this.daylight = Math.max(0, Math.min(1, strength));
    (this.mesh.material as THREE.MeshLambertMaterial).opacity = 1 - this.daylight * 0.85;
    (this.glow.material as THREE.SpriteMaterial).opacity = Math.max(0, 1 - this.daylight * 1.2);
  }

  update(jd: number, latitude: number, longitude: number, refractionDeg = 0): void {
    const lst = localSiderealTime(jd, longitude);
    const moon = moonState(jd);
    const position = equatorialToHorizontal(moon.ra, moon.dec, lst, latitude);
    const [mx, my, mz] = directionFromAltAz(position.altitude + refractionDeg, position.azimuth);

    const radius = SKY_RADIUS * Math.tan(moon.angularRadiusDeg * DEG);
    this.mesh.position.set(mx * SKY_RADIUS, my * SKY_RADIUS, mz * SKY_RADIUS);
    this.mesh.scale.setScalar(radius);
    this.glow.position.copy(this.mesh.position);
    this.glow.scale.setScalar(radius * 7);

    this.group.visible = position.altitude > -2;

    // 真实月面朝向：近地面中心由天平动决定，北极方向用 IAU 月球自转轴近似
    const earthDir = new THREE.Vector3(-mx, -my, -mz).normalize();
    const poleEq = moonNorthPole(jd);
    const poleHorizontal = equatorialToHorizontal(poleEq.ra, poleEq.dec, lst, latitude);
    const [px, py, pz] = directionFromAltAz(poleHorizontal.altitude, poleHorizontal.azimuth);
    const poleWorld = new THREE.Vector3(px, py, pz);
    const poleProjected = poleWorld
      .clone()
      .sub(earthDir.clone().multiplyScalar(poleWorld.dot(earthDir)));
    if (poleProjected.lengthSq() < 1e-8) poleProjected.set(0, 1, 0);
    poleProjected.normalize();

    const libLon = moon.librationLon * DEG;
    const libLat = moon.librationLat * DEG;
    const sinB = Math.sin(libLat);
    const cosB = Math.cos(libLat);
    const worldX = earthDir
      .clone()
      .multiplyScalar(cosB)
      .sub(poleProjected.clone().multiplyScalar(sinB));
    const worldY = earthDir
      .clone()
      .multiplyScalar(sinB)
      .add(poleProjected.clone().multiplyScalar(cosB));
    const worldZ = new THREE.Vector3().crossVectors(worldX, worldY);
    const localX = new THREE.Vector3(Math.cos(libLon), 0, -Math.sin(libLon));
    const localY = new THREE.Vector3(0, 1, 0);
    const localZ = new THREE.Vector3().crossVectors(localX, localY);
    const localBasis = new THREE.Matrix4().makeBasis(localX, localY, localZ);
    const worldBasis = new THREE.Matrix4().makeBasis(worldX, worldY, worldZ);
    const rotation = new THREE.Matrix4().multiplyMatrices(
      worldBasis,
      localBasis.clone().transpose(),
    );
    this.mesh.quaternion.setFromRotationMatrix(rotation);

    const sun = sunEquatorial(jd);
    const sunHorizontal = equatorialToHorizontal(sun.ra, sun.dec, lst, latitude);
    const [sx, sy, sz] = directionFromAltAz(sunHorizontal.altitude, sunHorizontal.azimuth);
    this.sunlight.position.set(sx * SKY_RADIUS * 1.6, sy * SKY_RADIUS * 1.6, sz * SKY_RADIUS * 1.6);
    this.sunlight.target.position.set(0, 0, 0);
  }

  /** 把世界方向（望远镜指向）投影到月面，返回月面经纬度；没指向月面时返回 null。 */
  selenographicCoordinates(
    direction: [number, number, number],
  ): { lon: number; lat: number } | null {
    const ray = new THREE.Vector3(direction[0], direction[1], direction[2]).normalize();
    const center = this.mesh.position;
    const radius = this.mesh.scale.x;
    const b = center.dot(ray);
    const c = center.lengthSq() - radius * radius;
    const discriminant = b * b - c;
    if (discriminant < 0) return null;
    const t = b - Math.sqrt(discriminant);
    if (t <= 0) return null;

    const hit = ray.multiplyScalar(t);
    const local = hit
      .sub(center)
      .applyQuaternion(this.mesh.quaternion.clone().invert())
      .normalize();
    const lat = Math.asin(Math.max(-1, Math.min(1, local.y))) * RAD;
    const lon = Math.atan2(-local.z, local.x) * RAD;
    return { lon, lat };
  }
}

const DEEP_SKY_COLORS: Record<string, string> = {
  galaxy: '#b9c0cf',
  nebula: '#c9a4ab',
  cluster: '#c6cfdd',
  planetary: '#a8c8c0',
};

/** 深空天体用的贴图：一圈一圈的模糊光斑，按类型画成不同形状。 */
function makeDeepSkyTexture(
  kind: SkyTarget['kind'],
  seed: number,
  detailed: boolean,
): THREE.CanvasTexture {
  return makeTexture(128, (ctx, size) => {
    const color = DEEP_SKY_COLORS[kind] ?? '#dfe6f5';
    const center = size / 2;

    const blob = (x: number, y: number, radius: number, alpha: number): void => {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(226, 230, 238, ${alpha})`);
      gradient.addColorStop(0.4, `rgba(190, 198, 214, ${alpha * 0.42})`);
      gradient.addColorStop(1, 'rgba(150, 160, 190, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    // 小口径看到的就是一团没有细节的雾
    if (!detailed) {
      if (kind === 'galaxy') {
        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(-0.45);
        ctx.scale(1, 0.55);
        blob(0, 0, center * 0.92, 0.4);
        ctx.restore();
        blob(center, center, center * 0.16, 0.3);
      } else if (kind === 'nebula') {
        blob(center * 0.8, center * 0.92, size * 0.3, 0.32);
        blob(center * 1.18, center * 0.84, size * 0.24, 0.24);
      } else if (kind === 'planetary') {
        blob(center, center, size * 0.3, 0.34);
      } else {
        blob(center, center, size * 0.34, 0.28);
        for (let i = 0; i < 16; i += 1) {
          ctx.fillStyle = 'rgba(220, 226, 240, 0.35)';
          ctx.beginPath();
          ctx.arc(center + (Math.random() - 0.5) * size * 0.4, center + (Math.random() - 0.5) * size * 0.4, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return;
    }

    let value = seed;
    const random = () => {
      value = (value * 1_103_515_245 + 12_345) % 2_147_483_648;
      return value / 2_147_483_648;
    };

    if (kind === 'galaxy') {
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(-0.5);
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, center);
      gradient.addColorStop(0, 'rgba(226, 230, 238, 0.6)');
      gradient.addColorStop(0.25, 'rgba(190, 198, 214, 0.3)');
      gradient.addColorStop(0.6, 'rgba(160, 172, 200, 0.1)');
      gradient.addColorStop(1, 'rgba(140, 155, 190, 0)');
      ctx.fillStyle = gradient;
      ctx.scale(1, 0.5);
      ctx.beginPath();
      ctx.arc(0, 0, center, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (kind === 'cluster') {
      for (let i = 0; i < 90; i += 1) {
        const angle = random() * Math.PI * 2;
        const distance = Math.pow(random(), 0.7) * center * 0.92;
        const x = center + Math.cos(angle) * distance;
        const y = center + Math.sin(angle) * distance;
        const dot = 0.6 + random() * 1.6;
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.2 + random() * 0.45;
        ctx.beginPath();
        ctx.arc(x, y, dot, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (kind === 'planetary') {
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = size * 0.12;
      ctx.beginPath();
      ctx.arc(center, center, center * 0.55, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(center, center, center * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      // 星云：几团互相叠压的气体，目视观测时其实非常暗
      for (let i = 0; i < 7; i += 1) {
        const x = center + (random() - 0.5) * size * 0.5;
        const y = center + (random() - 0.5) * size * 0.5;
        const radius = size * (0.12 + random() * 0.22);
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, 'rgba(228, 196, 200, 0.3)');
        gradient.addColorStop(0.4, 'rgba(196, 148, 158, 0.14)');
        gradient.addColorStop(1, 'rgba(150, 110, 130, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, size, size);
      }
      // 星云里嵌着的几颗亮星
      for (let i = 0; i < 5; i += 1) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(center + (random() - 0.5) * size * 0.4, center + (random() - 0.5) * size * 0.4, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

/* ------------------------------------------------------------------ 太阳 */

/** 确定性的小随机数，保证同一黑子数下贴图不闪动 */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (Math.imul(state, 1_103_515_245) + 12_345) >>> 0;
    return state / 4_294_967_296;
  };
}

/** 未装滤镜时只是一团带光晕的亮光 */
function makeSunGlowTexture(): THREE.CanvasTexture {
  return makeTexture(256, (ctx, size) => {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.1, 'rgba(255, 252, 236, 1)');
    gradient.addColorStop(0.16, 'rgba(255, 238, 190, 0.85)');
    gradient.addColorStop(0.32, 'rgba(255, 208, 130, 0.28)');
    gradient.addColorStop(0.6, 'rgba(255, 186, 105, 0.1)');
    gradient.addColorStop(1, 'rgba(255, 170, 90, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  });
}

/**
 * 白光 / Hα 滤镜下的太阳圆面。
 * 白光：暖白光球 + 临边昏暗 + 按黑子数生成的黑子群与米粒组织。
 * Hα：氢线色球的红色圆盘，带亮谱斑、暗条和边缘日珥。
 */
function makeFilteredSunTexture(mode: 'white' | 'halpha', spots: number): THREE.CanvasTexture {
  return makeTexture(512, (ctx, size) => {
    const center = size / 2;
    const radius = size * 0.47;
    const random = seededRandom(mode === 'white' ? 4021 : 9137);

    // 日珥画在圆盘外侧，先画再盖圆盘，只露出边缘的一圈
    if (mode === 'halpha') {
      for (let i = 0; i < 22; i += 1) {
        const angle = random() * Math.PI * 2;
        const height = radius * (0.03 + random() * 0.11);
        const x = center + Math.cos(angle) * radius;
        const y = center + Math.sin(angle) * radius;
        ctx.beginPath();
        ctx.moveTo(x - 5, y - 5);
        ctx.lineTo(x + Math.cos(angle) * height, y + Math.sin(angle) * height);
        ctx.strokeStyle = `rgba(255, 96, 72, ${0.45 + random() * 0.4})`;
        ctx.lineWidth = 2 + random() * 4;
        ctx.stroke();
      }
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.clip();

    const disc = ctx.createRadialGradient(center, center, radius * 0.1, center, center, radius);
    if (mode === 'white') {
      disc.addColorStop(0, '#fffdf3');
      disc.addColorStop(0.72, '#fff4d6');
      disc.addColorStop(1, '#e8c48c');
    } else {
      disc.addColorStop(0, '#ff8a63');
      disc.addColorStop(0.7, '#e24a3a');
      disc.addColorStop(1, '#8d241c');
    }
    ctx.fillStyle = disc;
    ctx.fillRect(0, 0, size, size);

    // 米粒组织 / 色球网络
    const cells = mode === 'white' ? 900 : 420;
    for (let i = 0; i < cells; i += 1) {
      const angle = random() * Math.PI * 2;
      const distance = Math.sqrt(random()) * radius;
      const x = center + Math.cos(angle) * distance;
      const y = center + Math.sin(angle) * distance;
      ctx.fillStyle =
        mode === 'white'
          ? `rgba(214, 178, 122, ${0.03 + random() * 0.09})`
          : `rgba(255, 160, 120, ${0.05 + random() * 0.16})`;
      ctx.beginPath();
      ctx.arc(x, y, 1 + random() * (mode === 'white' ? 3 : 5), 0, Math.PI * 2);
      ctx.fill();
    }

    // 黑子群：本影 + 半影，数量跟着太阳活动水平走
    const groups = Math.min(10, Math.max(0, Math.round(spots / 14)));
    if (groups > 0 && mode === 'white') {
      for (let g = 0; g < groups; g += 1) {
        const band = (random() - 0.5) * radius * 1.1;
        const gx = center + (random() - 0.5) * radius * 1.4;
        const gy = center + band * 0.8;
        const count = 2 + Math.floor(random() * 4);
        for (let i = 0; i < count; i += 1) {
          const x = gx + (random() - 0.5) * radius * 0.16;
          const y = gy + (random() - 0.5) * radius * 0.1;
          const r = radius * (0.012 + random() * 0.024);
          const penumbra = ctx.createRadialGradient(x, y, 0, x, y, r * 1.8);
          penumbra.addColorStop(0, 'rgba(38, 28, 20, 0.95)');
          penumbra.addColorStop(0.55, 'rgba(86, 62, 40, 0.72)');
          penumbra.addColorStop(1, 'rgba(120, 90, 60, 0)');
          ctx.fillStyle = penumbra;
          ctx.beginPath();
          ctx.arc(x, y, r * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Hα 的亮谱斑与暗条
    if (mode === 'halpha') {
      for (let i = 0; i < 14; i += 1) {
        const angle = random() * Math.PI * 2;
        const distance = Math.sqrt(random()) * radius * 0.85;
        const x = center + Math.cos(angle) * distance;
        const y = center + Math.sin(angle) * distance;
        const r = radius * (0.03 + random() * 0.09);
        const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
        glow.addColorStop(0, 'rgba(255, 214, 168, 0.72)');
        glow.addColorStop(1, 'rgba(255, 120, 90, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      ctx.strokeStyle = 'rgba(90, 20, 18, 0.62)';
      for (let i = 0; i < 5; i += 1) {
        const y = center + (random() - 0.5) * radius * 1.2;
        ctx.lineWidth = 1 + random() * 2;
        ctx.beginPath();
        ctx.moveTo(center - radius * 0.7, y);
        ctx.bezierCurveTo(
          center - radius * 0.2, y + (random() - 0.5) * 24,
          center + radius * 0.2, y + (random() - 0.5) * 24,
          center + radius * 0.7, y + (random() - 0.5) * 12,
        );
        ctx.stroke();
      }
    }
    ctx.restore();
  });
}

/** 太阳：白昼挂在天空，接近地平线时变橙红。 */
export class SunRenderer {
  readonly group = new THREE.Group();
  private readonly material: THREE.SpriteMaterial;
  private readonly sprite: THREE.Sprite;
  private readonly glowTexture = makeSunGlowTexture();
  private filter: SunFilterMode = 'none';
  private spots = 0;
  private filteredTextures: Partial<Record<'white' | 'halpha', THREE.CanvasTexture>> = {};
  private textureSpots: Partial<Record<'white' | 'halpha', number>> = {};

  constructor() {
    this.material = new THREE.SpriteMaterial({
      map: this.glowTexture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.sprite = new THREE.Sprite(this.material);
    this.sprite.scale.setScalar(9);
    this.group.add(this.sprite);
    this.group.visible = false;
  }

  /** 切换太阳观测滤镜；spots 是当前黑子数，决定白光贴图上的黑子群数量 */
  setFilter(mode: SunFilterMode, spots = this.spots): void {
    if (mode === this.filter && (mode === 'none' || spots === this.textureSpots[mode])) return;
    this.filter = mode;
    this.spots = spots;
    if (mode === 'none') {
      this.material.map = this.glowTexture;
      this.material.blending = THREE.AdditiveBlending;
      this.material.color.setRGB(1, 1, 1);
      this.sprite.scale.setScalar(9);
    } else {
      if (!this.filteredTextures[mode] || this.textureSpots[mode] !== spots) {
        this.filteredTextures[mode]?.dispose();
        this.filteredTextures[mode] = makeFilteredSunTexture(mode, spots);
        this.textureSpots[mode] = spots;
      }
      this.material.map = this.filteredTextures[mode] ?? null;
      // 滤镜下太阳是真实圆面而不是发光光晕：用正常混合，黑子与日珥才看得清
      this.material.blending = THREE.NormalBlending;
      this.material.color.setRGB(1, 1, 1);
      // 0.53° 视直径换算到半径 100 的天球约 0.93 个单位
      this.sprite.scale.setScalar(1.05);
    }
    this.material.needsUpdate = true;
  }

  currentFilter(): SunFilterMode {
    return this.filter;
  }

  update(jd: number, latitude: number, longitude: number, refractionDeg = 0): void {
    const lst = localSiderealTime(jd, longitude);
    const sun = sunEquatorial(jd);
    const position = equatorialToHorizontal(sun.ra, sun.dec, lst, latitude);
    const [x, y, z] = directionFromAltAz(position.altitude + refractionDeg, position.azimuth);

    const radius = SKY_RADIUS - 3;
    this.sprite.position.set(x * radius, y * radius, z * radius);

    const visibility = Math.max(0, Math.min(1, (position.altitude + 5) / 6));
    this.material.opacity = this.filter === 'none' ? visibility : Math.min(1, visibility * 1.4);
    this.group.visible = visibility > 0.01;

    // 低空偏橙红，升高后接近暖白；装了滤镜则由贴图本身决定颜色
    const warmth = Math.max(0, Math.min(1, 1 - position.altitude / 20));
    this.material.color.setRGB(
      1,
      this.filter === 'none' ? 0.95 - warmth * 0.35 : 1,
      this.filter === 'none' ? 0.82 - warmth * 0.55 : 1,
    );
  }
}

/** 深空天体的视表面亮度（mag/arcsec²），数值越小越亮。 */
export function surfaceBrightness(target: SkyTarget): number {
  const areaArcsec2 = Math.max(1, Math.PI * Math.pow((target.sizeArcmin * 60) / 2, 2));
  return target.magnitude + 2.5 * Math.log10(areaArcsec2);
}

/** 当前观测条件：口径、月光、白昼与观测模式的色彩表现。 */
export interface ContrastSettings {
  apertureMm: number;
  /** 月光、云量与动态光害叠加出的天空亮度 0–1.3 */
  skyBrightness: number;
  /** 白昼程度 0–1 */
  daylight: number;
  /** 观测模式决定的色彩饱和度：目视偏灰，长曝光接近真实色彩 */
  colorSaturation?: number;
  /** 观测模式决定的实拍图亮度倍率 */
  exposureGain?: number;
  /** 视线方向的大气消光星等 */
  extinction?: number;
}

/**
 * 深空天体精灵，只在目镜模式下显示。
 * 每个目标有两层贴图：糊的一层给小口径，带结构的一层给大口径，
 * 亮度则由表面亮度和当下的观测条件决定。
 */
/** 把实拍图的纯黑背景变成透明，保留星云结构，避免正常混合时出现黑方块。 */
function makeRealSkyTexture(bitmap: ImageBitmap | HTMLImageElement): THREE.Texture {
  const width = bitmap.width;
  const height = bitmap.height;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) {
    const fallback = new THREE.Texture(bitmap);
    fallback.colorSpace = THREE.SRGBColorSpace;
    fallback.needsUpdate = true;
    return fallback;
  }
  context.drawImage(bitmap, 0, 0);
  const pixels = context.getImageData(0, 0, width, height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const light = Math.max(pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]);
    // JPEG 的纯黑通常不是严格的 0，留一点容差避免整张图带着灰黑底色。
    pixels.data[i + 3] = light <= 20 ? 0 : Math.min(255, (light - 18) * 1.8);
  }
  context.putImageData(pixels, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export class DeepSkyRenderer {
  readonly group = new THREE.Group();
  private readonly sprites: Array<{
    target: SkyTarget;
    blur: THREE.Sprite;
    sharp: THREE.Sprite;
    brightness: number;
    proceduralMap: THREE.Texture;
    realMap: THREE.Texture | null;
    worldSize: number;
  }> = [];
  private realImagesEnabled = true;
  private readonly requested = new Set<string>();

  constructor(
    targets: readonly SkyTarget[],
    onImageSource?: (target: SkyTarget, url: string | null) => void,
    onImageStatus?: (target: SkyTarget, status: 'loading' | 'loaded' | 'error') => void,
  ) {
    this.onImageSource = onImageSource;
    this.onImageStatus = onImageStatus;
    // 目标表扩充到上百个后，给每个目标生成两张 512 贴图会吃掉大量显存；
    // 这里按「类型 + 模糊/清晰 + 4 个形态变体」共享程序化贴图。
    const textureCache = new Map<string, THREE.CanvasTexture>();
    const textureFor = (kind: SkyTarget['kind'], index: number, sharp: boolean): THREE.CanvasTexture => {
      const variant = index % 4;
      const key = `${kind}-${sharp ? 'sharp' : 'blur'}-${variant}`;
      let texture = textureCache.get(key);
      if (!texture) {
        texture = makeDeepSkyTexture(kind, 1013 + variant * 37, sharp);
        textureCache.set(key, texture);
      }
      return texture;
    };

    targets
      .filter(
        (target) =>
          target.kind === 'galaxy' ||
          target.kind === 'nebula' ||
          target.kind === 'cluster' ||
          target.kind === 'planetary',
      )
      .forEach((target, index) => {
        const angularSizeDeg = target.sizeArcmin / 60;
        const worldSize = Math.max(0.35, SKY_RADIUS * Math.tan(angularSizeDeg * DEG));

        const blur = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: textureFor(target.kind, index, false),
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        blur.scale.setScalar(worldSize * 1.2);
        blur.visible = false;

        const sharp = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: textureFor(target.kind, index, true),
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        sharp.scale.setScalar(worldSize);
        sharp.visible = false;

        this.group.add(blur, sharp);
        this.sprites.push({
          target, blur, sharp, brightness: surfaceBrightness(target),
          proceduralMap: sharp.material.map!, realMap: null, worldSize,
        });
      });
  }

  private readonly onImageSource?: (target: SkyTarget, url: string | null) => void;
  private readonly onImageStatus?: (target: SkyTarget, status: 'loading' | 'loaded' | 'error') => void;

  setRealImagesEnabled(enabled: boolean): void {
    this.realImagesEnabled = enabled;
    for (const item of this.sprites) {
      item.sharp.material.map = enabled && item.realMap ? item.realMap : item.proceduralMap;
      item.sharp.material.blending = enabled && item.realMap ? THREE.NormalBlending : THREE.AdditiveBlending;
      item.sharp.material.needsUpdate = true;
      item.sharp.scale.setScalar(item.worldSize);
      this.onImageSource?.(item.target, enabled && item.realMap ? this.realSources.get(item.target.id) ?? null : null);
    }
  }

  private readonly realSources = new Map<string, string>();

  /** 对准深空目标时调用；程序化贴图始终保留，加载失败可明确重试。 */
  requestRealImage(target: SkyTarget): void {
    if (!this.realImagesEnabled || this.requested.has(target.id)) return;
    const item = this.sprites.find((entry) => entry.target.id === target.id);
    if (!item) return;
    this.requested.add(target.id);
    this.onImageStatus?.(target, 'loading');
    void (async () => {
      const image = await fetchDeepSkyImage(target);
      if (!image || !this.realImagesEnabled) throw new Error('NASA 图像暂不可用');
      const blob = await loadDeepSkyBlob(target);
      let bitmap: ImageBitmap | HTMLImageElement | null = null;
      if (blob) {
        try {
          bitmap = await createImageBitmap(blob);
        } catch {
          bitmap = null;
        }
      }
      if (!bitmap) {
        bitmap = await new Promise<HTMLImageElement | null>((resolve) => {
          const element = new Image();
          element.crossOrigin = 'anonymous';
          element.onload = () => resolve(element);
          element.onerror = () => resolve(null);
          element.src = image.url;
        });
      }
      if (!bitmap) throw new Error('图像解码失败');
      const texture = makeRealSkyTexture(bitmap);
      item.realMap = texture;
      this.realSources.set(target.id, image.pageUrl);
      if (!this.realImagesEnabled) return;
      // 实拍图直接替代程序化贴图：关掉模糊层，使用正常混合避免黑底盖住星空。
      item.sharp.material.map = texture;
      item.sharp.material.blending = THREE.NormalBlending;
      item.sharp.material.needsUpdate = true;
      item.blur.visible = false;
      const aspect = bitmap.width / Math.max(1, bitmap.height);
      item.sharp.scale.set(item.worldSize * Math.max(1, aspect), item.worldSize * Math.max(1, 1 / aspect), 1);
      this.onImageSource?.(target, image.pageUrl);
      this.onImageStatus?.(target, 'loaded');
    })().catch(() => {
      this.requested.delete(target.id);
      this.onImageStatus?.(target, 'error');
    });
  }

  retryRealImage(target: SkyTarget): void {
    this.requested.delete(target.id);
    this.requestRealImage(target);
  }

  setVisible(visible: boolean): void {
    this.group.visible = visible;
  }

  /** 口径越大、月光越少，能看到的表面亮度极限越暗。 */
  setContrast(settings: ContrastSettings): void {
    const detail = Math.max(0, Math.min(1, (settings.apertureMm - 55) / 170));
    const saturation = settings.colorSaturation ?? 1;
    const exposureGain = settings.exposureGain ?? 1;
    const extinction = settings.extinction ?? 0;
    // 目视下实拍图按灰阶/低饱和显示，长曝光才恢复 NASA 图像原本的颜色
    const gray = 0.2126 + 0.7152 * 0.0722;
    const tintR = gray + (1 - gray) * saturation;
    const tintG = gray + (1 - gray) * saturation;
    const tintB = gray + (1 - gray) * saturation;
    for (const item of this.sprites) {
      const threshold =
        23.4 +
        2.5 * Math.log10(Math.max(settings.apertureMm, 40) / 80) -
        settings.skyBrightness * 2.1 -
        extinction -
        settings.daylight * 12;
      const contrast = Math.max(0, Math.min(1, (threshold - item.brightness) / 2.2));
      const base = 0.1 + 0.82 * contrast;
      (item.blur.material as THREE.SpriteMaterial).opacity = base * (1 - 0.5 * detail);
      if (this.realImagesEnabled && item.realMap) {
        // 云量只降低实拍图亮度，不再按小口径把它压到几乎完全透明。
        const sharpMaterial = item.sharp.material as THREE.SpriteMaterial;
        sharpMaterial.opacity = Math.min(1, (0.5 + 0.5 * contrast) * exposureGain);
        sharpMaterial.color.setRGB(tintR, tintG, tintB);
        item.blur.visible = false;
      } else {
        (item.sharp.material as THREE.SpriteMaterial).opacity = base * (0.12 + 0.88 * detail);
      }
    }
  }

  update(jd: number, latitude: number, longitude: number, refractionDeg = 0): void {
    const lst = localSiderealTime(jd, longitude);
    for (const item of this.sprites) {
      const { target, blur, sharp } = item;
      const position = equatorialToHorizontal(target.ra, target.dec, lst, latitude);
      const [x, y, z] = directionFromAltAz(position.altitude + refractionDeg, position.azimuth);
      const visible = this.group.visible && position.altitude > 0;
      blur.position.set(x * SKY_RADIUS, y * SKY_RADIUS, z * SKY_RADIUS);
      sharp.position.copy(blur.position);
      blur.visible = visible && !(this.realImagesEnabled && item.realMap);
      sharp.visible = visible;
    }
  }
}

/* ------------------------------------------------------------------ 行星 */

const PLANET_IDS = new Set(['mars', 'jupiter', 'saturn']);

/** 画一颗行星的圆面：火星发红、木星有云带和大红斑、土星带环。 */
function makePlanetTexture(id: string): THREE.CanvasTexture {
  return makeTexture(512, (ctx, size) => {
    const center = size / 2;
    const disc = (radius: number, inner: string, mid: string, outer: string): void => {
      const gradient = ctx.createRadialGradient(
        center - radius * 0.32,
        center - radius * 0.32,
        radius * 0.08,
        center,
        center,
        radius,
      );
      gradient.addColorStop(0, inner);
      gradient.addColorStop(0.6, mid);
      gradient.addColorStop(1, outer);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    if (id === 'saturn') {
      // 先画环，再让球面盖住后半环，看起来是斜着套在行星上
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(-0.16);
      ctx.scale(1, 0.3);
      ctx.strokeStyle = 'rgba(214, 198, 158, 0.88)';
      ctx.lineWidth = size * 0.075;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(110, 96, 70, 0.55)';
      ctx.lineWidth = size * 0.018;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.39, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      disc(size * 0.26, '#f2e7c6', '#d9c79a', '#8e7a52');
      ctx.save();
      ctx.beginPath();
      ctx.arc(center, center, size * 0.26, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = 'rgba(160, 138, 96, 0.22)';
      for (let i = 0; i < 6; i += 1) {
        ctx.beginPath();
        ctx.ellipse(center, center + (i - 2.5) * size * 0.055, size * 0.3, size * 0.022, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (id === 'jupiter') {
      disc(size * 0.3, '#f5ecd2', '#dcc9a1', '#8b7854');
      ctx.save();
      ctx.beginPath();
      ctx.arc(center, center, size * 0.3, 0, Math.PI * 2);
      ctx.clip();
      const bands: Array<[number, number, string]> = [
        [-0.2, 0.07, 'rgba(150, 118, 80, 0.3)'],
        [-0.05, 0.055, 'rgba(176, 146, 108, 0.28)'],
        [0.09, 0.06, 'rgba(140, 108, 74, 0.3)'],
        [0.22, 0.05, 'rgba(166, 138, 100, 0.24)'],
      ];
      for (const [y, h, color] of bands) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.ellipse(center, center + y * size, size * 0.32, h * size, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // 大红斑
      ctx.fillStyle = 'rgba(184, 96, 62, 0.75)';
      ctx.beginPath();
      ctx.ellipse(center + size * 0.1, center + size * 0.11, size * 0.055, size * 0.032, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    // 火星：橙红色圆面、暗色斑块与极冠
    disc(size * 0.32, '#e08a5a', '#c05a32', '#7d301c');
    ctx.save();
    ctx.beginPath();
    ctx.arc(center, center, size * 0.32, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = 'rgba(78, 44, 34, 0.35)';
    for (const [x, y, rx, ry, angle] of [
      [-0.12, -0.04, 0.16, 0.06, 0.3],
      [0.1, 0.1, 0.12, 0.05, -0.4],
      [-0.04, 0.19, 0.09, 0.035, 0.1],
    ]) {
      ctx.beginPath();
      ctx.ellipse(center + x * size, center + y * size, rx * size, ry * size, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(246, 240, 226, 0.9)';
    ctx.beginPath();
    ctx.ellipse(center, center - size * 0.29, size * 0.1, size * 0.035, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(center, center + size * 0.31, size * 0.08, size * 0.028, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function makeMoonletTexture(): THREE.CanvasTexture {
  return makeTexture(32, (ctx, size) => {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.35, 'rgba(220, 228, 245, 0.7)');
    gradient.addColorStop(1, 'rgba(180, 200, 235, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  });
}

/** 行星贴图里圆面直径占整张贴图的比例，用来把贴图缩放到真实视直径 */
const PLANET_DISC_FRACTION: Record<string, number> = {
  mars: 0.64,
  jupiter: 0.6,
  saturn: 0.52,
};

/** 行星渲染：按实时距离缩放视直径，木星旁的四颗伽利略卫星按真实轨道位置排布。 */
export class PlanetRenderer {
  readonly group = new THREE.Group();
  private readonly bodies: Array<{
    id: string;
    sprite: THREE.Sprite;
    moons: THREE.Sprite[];
  }> = [];

  constructor(targets: readonly SkyTarget[]) {
    const moonlet = makeMoonletTexture();

    for (const target of targets) {
      if (target.kind !== 'planet' || !PLANET_IDS.has(target.id)) continue;
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: makePlanetTexture(target.id),
          transparent: true,
          depthWrite: false,
        }),
      );
      sprite.visible = false;
      this.group.add(sprite);

      const moons: THREE.Sprite[] = [];
      if (target.id === 'jupiter') {
        for (let i = 0; i < 4; i += 1) {
          const moon = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: moonlet,
              transparent: true,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
            }),
          );
          moon.visible = false;
          moon.renderOrder = 3;
          this.group.add(moon);
          moons.push(moon);
        }
      }

      this.bodies.push({ id: target.id, sprite, moons });
    }
  }

  update(
    jd: number,
    latitude: number,
    longitude: number,
    /**
     * 肉眼 / 双筒 / 相机广角下的最小视直径（角分）。真实视直径在广角里不足 1 像素，
     * 给一个下限让它作为亮点可见；目镜里传 0，严格按真实视直径绘制并显示伽利略卫星。
     */
    minAngularArcmin: number,
    /** 白昼程度，白天行星被天光冲淡 */
    daylight: number,
    /** 大气折射抬升角度（度） */
    refractionDeg = 0,
  ): void {
    const lst = localSiderealTime(jd, longitude);
    const opacity = Math.max(0, Math.min(1, 1 - daylight * 1.2));
    const moonStates = galileanMoonStates(jd);

    for (const body of this.bodies) {
      const state = planetState(body.id as PlanetId, jd);
      const position = equatorialToHorizontal(state.ra, state.dec, lst, latitude);
      const [x, y, z] = directionFromAltAz(position.altitude + refractionDeg, position.azimuth);
      const visible = this.group.visible && position.altitude > -1;

      const discFraction = PLANET_DISC_FRACTION[body.id] ?? 1;
      const realSize = Math.max(
        0.01,
        SKY_RADIUS * Math.tan((state.angularDiameterArcsec / 3600) * DEG) / discFraction,
      );
      const minSize =
        minAngularArcmin > 0
          ? (SKY_RADIUS * Math.tan((minAngularArcmin / 60) * DEG)) / discFraction
          : 0;
      const worldSize = Math.max(realSize, minSize);
      body.sprite.position.set(x * SKY_RADIUS, y * SKY_RADIUS, z * SKY_RADIUS);
      body.sprite.scale.setScalar(worldSize);
      body.sprite.material.opacity = opacity;
      body.sprite.visible = visible;

      for (let i = 0; i < body.moons.length; i += 1) {
        const moon = body.moons[i];
        const moonState = moonStates[i];
        if (!moonState) {
          moon.visible = false;
          continue;
        }
        const moonPosition = equatorialToHorizontal(
          moonState.ra,
          moonState.dec,
          lst,
          latitude,
        );
        const [mx, my, mz] = directionFromAltAz(moonPosition.altitude, moonPosition.azimuth);
        moon.position.set(mx * SKY_RADIUS, my * SKY_RADIUS, mz * SKY_RADIUS);
        const realMoonSize =
          SKY_RADIUS * Math.tan((moonState.angularDiameterArcsec / 3600) * DEG);
        // 真实卫星只有 1 角秒左右，给一个下限让它能在目镜里作为一个亮点看见
        const jupiterDiscSize = realSize * discFraction;
        moon.scale.setScalar(Math.max(realMoonSize, jupiterDiscSize * 0.1));
        moon.material.opacity = opacity;
        const occulted =
          moonState.behind && moonState.separationArcsec < state.angularDiameterArcsec * 0.5;
        // 木星的卫星要进目镜才看得到，肉眼、双筒和相机广角里不画
        moon.visible =
          visible && minAngularArcmin <= 0 && moonPosition.altitude > -1 && !occulted;
      }
    }
  }
}
