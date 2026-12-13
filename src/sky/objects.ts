import * as THREE from 'three';
import { DEG, equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { moonState, sunEquatorial } from '../core/moon';
import type { SkyTarget } from '../game/targets';
import { directionFromAltAz } from '../game/telescope';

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
function makeMoonTexture(): THREE.CanvasTexture {
  return makeTexture(1024, (ctx, size) => {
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

/** 月球：真实位置、真实视直径，光照方向由太阳位置决定，所以月相是算出来的。 */
export class MoonRenderer {
  readonly group = new THREE.Group();
  private readonly mesh: THREE.Mesh;
  private readonly glow: THREE.Sprite;
  private readonly sunlight = new THREE.DirectionalLight(0xfff6e5, 2.1);

  constructor() {
    this.mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      new THREE.MeshLambertMaterial({ map: makeMoonTexture() }),
    );
    // 月球单独放在 layer 1，让它的"阳光"只照亮月面，不污染地面场景
    this.mesh.layers.set(1);
    this.group.add(this.mesh);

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

  update(jd: number, latitude: number, longitude: number): void {
    const lst = localSiderealTime(jd, longitude);
    const moon = moonState(jd);
    const position = equatorialToHorizontal(moon.ra, moon.dec, lst, latitude);
    const [mx, my, mz] = directionFromAltAz(position.altitude, position.azimuth);

    const radius = SKY_RADIUS * Math.tan(moon.angularRadiusDeg * DEG);
    this.mesh.position.set(mx * SKY_RADIUS, my * SKY_RADIUS, mz * SKY_RADIUS);
    this.mesh.scale.setScalar(radius);
    this.glow.position.copy(this.mesh.position);
    this.glow.scale.setScalar(radius * 7);

    this.group.visible = position.altitude > -2;

    const sun = sunEquatorial(jd);
    const sunHorizontal = equatorialToHorizontal(sun.ra, sun.dec, lst, latitude);
    const [sx, sy, sz] = directionFromAltAz(sunHorizontal.altitude, sunHorizontal.azimuth);
    this.sunlight.position.set(sx * SKY_RADIUS * 1.6, sy * SKY_RADIUS * 1.6, sz * SKY_RADIUS * 1.6);
    this.sunlight.target.position.set(0, 0, 0);
  }
}

const DEEP_SKY_COLORS: Record<string, string> = {
  galaxy: '#b9c0cf',
  nebula: '#c9a4ab',
  cluster: '#c6cfdd',
  planetary: '#a8c8c0',
};

/** 深空天体用的贴图：一圈一圈的模糊光斑，按类型画成不同形状。 */
function makeDeepSkyTexture(kind: SkyTarget['kind'], seed: number): THREE.CanvasTexture {
  return makeTexture(128, (ctx, size) => {
    let value = seed;
    const random = () => {
      value = (value * 1_103_515_245 + 12_345) % 2_147_483_648;
      return value / 2_147_483_648;
    };
    const color = DEEP_SKY_COLORS[kind] ?? '#dfe6f5';
    const center = size / 2;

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

/** 深空天体精灵，只在目镜模式下显示。 */
export class DeepSkyRenderer {
  readonly group = new THREE.Group();
  private readonly sprites: Array<{ target: SkyTarget; sprite: THREE.Sprite }> = [];

  constructor(targets: readonly SkyTarget[]) {
    targets
      .filter((target) => target.kind !== 'star' && target.kind !== 'moon')
      .forEach((target, index) => {
        const sprite = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: makeDeepSkyTexture(target.kind, 1013 + index * 37),
            transparent: true,
            opacity: 0.62,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        const angularSizeDeg = target.sizeArcmin / 60;
        const worldSize = Math.max(0.35, SKY_RADIUS * Math.tan(angularSizeDeg * DEG));
        sprite.scale.setScalar(worldSize);
        sprite.visible = false;
        this.sprites.push({ target, sprite });
        this.group.add(sprite);
      });
  }

  setVisible(visible: boolean): void {
    this.group.visible = visible;
  }

  update(jd: number, latitude: number, longitude: number): void {
    const lst = localSiderealTime(jd, longitude);
    for (const { target, sprite } of this.sprites) {
      const position = equatorialToHorizontal(target.ra, target.dec, lst, latitude);
      const [x, y, z] = directionFromAltAz(position.altitude, position.azimuth);
      sprite.position.set(x * SKY_RADIUS, y * SKY_RADIUS, z * SKY_RADIUS);
      sprite.visible = this.group.visible && position.altitude > 0;
    }
  }
}
