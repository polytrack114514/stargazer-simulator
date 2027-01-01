import * as THREE from 'three';
import type { IssPass } from '../game/issPasses';

const SKY_RADIUS = 95;

function makeSatelliteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.28, 'rgba(235, 242, 255, 0.85)');
    gradient.addColorStop(0.6, 'rgba(170, 200, 255, 0.25)');
    gradient.addColorStop(1, 'rgba(140, 180, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function directionFromAltAz(altitudeDeg: number, azimuthDeg: number): THREE.Vector3 {
  const alt = THREE.MathUtils.degToRad(altitudeDeg);
  const az = THREE.MathUtils.degToRad(azimuthDeg);
  const cosAlt = Math.cos(alt);
  return new THREE.Vector3(cosAlt * Math.sin(az), Math.sin(alt), -cosAlt * Math.cos(az));
}

/** 偶发事件：一颗人造卫星缓慢划过夜空 */
export class SatelliteField {
  readonly group = new THREE.Group();
  private readonly sprite: THREE.Sprite;
  private readonly material: THREE.SpriteMaterial;
  private active = false;
  private elapsed = 0;
  private duration = 80;
  private readonly from = new THREE.Vector3();
  private readonly to = new THREE.Vector3();
  private readonly current = new THREE.Vector3();
  /** 真实 ISS 过境的轨迹采样，存在时优先按真实时间插值 */
  private predictedPass: IssPass | null = null;

  /** 星链卫星链：一串等间距小点排着队划过夜空 */
  private readonly trainSprites: THREE.Sprite[] = [];
  private readonly trainMaterial: THREE.SpriteMaterial;
  private trainActive = false;
  private trainElapsed = 0;
  private trainDuration = 75;
  private readonly trainFrom = new THREE.Vector3();
  private readonly trainTo = new THREE.Vector3();

  /** 夜航飞机：缓慢移动、带闪烁的航行灯，身后拖一条很淡的航迹云 */
  private readonly aircraftMaterial: THREE.SpriteMaterial;
  private readonly aircraftSprite: THREE.Sprite;
  private readonly contrailSprites: THREE.Sprite[] = [];
  private readonly contrailMaterial: THREE.SpriteMaterial;
  private aircraftActive = false;
  private aircraftElapsed = 0;
  private aircraftDuration = 60;
  private readonly aircraftFrom = new THREE.Vector3();
  private readonly aircraftTo = new THREE.Vector3();

  constructor() {
    const texture = makeSatelliteTexture();
    this.material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.sprite = new THREE.Sprite(this.material);
    this.sprite.scale.setScalar(0.5);
    this.sprite.visible = false;
    this.group.add(this.sprite);

    this.trainMaterial = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    for (let i = 0; i < 18; i += 1) {
      const member = new THREE.Sprite(this.trainMaterial);
      member.scale.setScalar(0.34);
      member.visible = false;
      this.trainSprites.push(member);
      this.group.add(member);
    }

    this.aircraftMaterial = new THREE.SpriteMaterial({
      map: texture,
      color: 0xff5a48,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.aircraftSprite = new THREE.Sprite(this.aircraftMaterial);
    this.aircraftSprite.scale.setScalar(0.65);
    this.aircraftSprite.visible = false;
    this.group.add(this.aircraftSprite);

    this.contrailMaterial = new THREE.SpriteMaterial({
      map: texture,
      color: 0xcfe0ff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    for (let i = 0; i < 14; i += 1) {
      const puff = new THREE.Sprite(this.contrailMaterial);
      puff.scale.setScalar(0.75 + i * 0.1);
      puff.visible = false;
      this.contrailSprites.push(puff);
      this.group.add(puff);
    }
  }

  get isActive(): boolean {
    return this.active || this.trainActive || this.aircraftActive;
  }

  /** 当前是否正在播放真实 ISS 过境 */
  get issActive(): boolean {
    return this.active && this.predictedPass !== null;
  }

  /** ISS 当前在天空中的单位方向；没有过境时返回 null */
  get issDirection(): THREE.Vector3 | null {
    if (!this.active || !this.predictedPass || !this.sprite.visible) return null;
    return this.sprite.position.clone().normalize();
  }

  /** 安排一串星链卫星过境 */
  startTrain(): string {
    this.predictedPass = null;
    this.active = false;
    this.sprite.visible = false;
    const startAz = Math.random() * 360;
    this.trainFrom.copy(directionFromAltAz(12 + Math.random() * 12, startAz));
    this.trainTo.copy(directionFromAltAz(10 + Math.random() * 16, startAz + 75 + Math.random() * 60));
    this.trainElapsed = 0;
    this.trainDuration = 70 + Math.random() * 25;
    this.trainActive = true;
    return '一串星链卫星';
  }

  /** 安排一架夜航飞机缓慢穿过夜空 */
  startAircraft(): string {
    const startAz = Math.random() * 360;
    this.aircraftFrom.copy(directionFromAltAz(24 + Math.random() * 22, startAz));
    this.aircraftTo.copy(directionFromAltAz(20 + Math.random() * 26, startAz + 40 + Math.random() * 35));
    this.aircraftElapsed = 0;
    this.aircraftDuration = 52 + Math.random() * 20;
    this.aircraftActive = true;
    return '一架夜航飞机';
  }

  /** 播放一次真实 ISS 过境，按 SGP4 预报的轨迹采样移动 */
  startIssPass(pass: IssPass): void {
    this.predictedPass = pass;
    this.active = true;
    this.elapsed = 0;
    this.sprite.visible = true;
  }

  /** 随机安排一次过境，返回卫星类型名称 */
  startPass(label = '人造卫星'): string {
    this.predictedPass = null;
    const startAz = Math.random() * 360;
    const sweep = 90 + Math.random() * 80;
    const endAz = startAz + sweep;
    this.from.copy(directionFromAltAz(8 + Math.random() * 10, startAz));
    this.to.copy(directionFromAltAz(8 + Math.random() * 10, endAz));
    this.elapsed = 0;
    this.duration = 65 + Math.random() * 35;
    this.active = true;
    this.sprite.visible = true;
    return label;
  }

  update(dt: number, daylight: number): void {
    const night = Math.max(0, 1 - daylight * 1.25);

    if (this.active) {
      if (this.predictedPass) {
        const pass = this.predictedPass;
        const now = Date.now();
        if (now >= pass.end) {
          this.active = false;
          this.predictedPass = null;
          this.sprite.visible = false;
        } else {
          let index = 0;
          while (index < pass.samples.length - 1 && pass.samples[index + 1].time < now) {
            index += 1;
          }
          const a = pass.samples[index];
          const b = pass.samples[Math.min(index + 1, pass.samples.length - 1)];
          const t = b.time > a.time ? Math.min(1, Math.max(0, (now - a.time) / (b.time - a.time))) : 0;
          const altitude = a.altitude + (b.altitude - a.altitude) * t;
          let deltaAz = b.azimuth - a.azimuth;
          if (deltaAz > 180) deltaAz -= 360;
          if (deltaAz < -180) deltaAz += 360;
          const azimuth = a.azimuth + deltaAz * t;
          const direction = directionFromAltAz(altitude, azimuth);
          this.sprite.position.copy(direction.multiplyScalar(SKY_RADIUS));
          const progress = (now - pass.start) / Math.max(1, pass.end - pass.start);
          const fade = Math.min(1, progress * 6, (1 - progress) * 6);
          this.material.opacity = Math.min(1, night * fade * 1.15);
          this.sprite.visible = this.material.opacity > 0.015;
        }
      } else {
        this.elapsed += dt;
        const t = Math.min(1, this.elapsed / this.duration);
        // 球面线性插值，轨迹是一条平滑的大圆弧
        this.current.copy(this.from).lerp(this.to, t).normalize();
        const position = this.current.clone().multiplyScalar(SKY_RADIUS);
        this.sprite.position.copy(position);
        const fade = Math.sin(Math.PI * t);
        this.material.opacity = Math.min(1, night * fade * 1.15);
        this.sprite.visible = this.material.opacity > 0.015;
        if (t >= 1) {
          this.active = false;
          this.sprite.visible = false;
        }
      }
    }

    if (this.trainActive) {
      this.trainElapsed += dt;
      const t = this.trainElapsed / this.trainDuration;
      const spacing = 0.012;
      this.trainMaterial.opacity = Math.min(1, night * 0.9);
      for (let i = 0; i < this.trainSprites.length; i += 1) {
        const s = t - i * spacing;
        const member = this.trainSprites[i];
        if (s <= 0 || s >= 1) {
          member.visible = false;
          continue;
        }
        const dir = this.trainFrom.clone().lerp(this.trainTo, s).normalize();
        member.position.copy(dir.multiplyScalar(SKY_RADIUS));
        member.visible = this.trainMaterial.opacity > 0.02;
      }
      if (t > 1 + this.trainSprites.length * spacing) {
        this.trainActive = false;
        for (const member of this.trainSprites) member.visible = false;
      }
    }

    if (this.aircraftActive) {
      this.aircraftElapsed += dt;
      const t = this.aircraftElapsed / this.aircraftDuration;
      const dir = this.aircraftFrom.clone().lerp(this.aircraftTo, t).normalize();
      this.aircraftSprite.position.copy(dir.multiplyScalar(SKY_RADIUS));
      const fade = Math.min(1, t * 8, (1 - t) * 8);
      const blink = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(this.aircraftElapsed * 6.2), 3);
      this.aircraftMaterial.opacity = Math.min(1, night * fade * blink);
      this.aircraftSprite.visible = this.aircraftMaterial.opacity > 0.02;

      // 飞机身后的航迹云：沿同一条轨迹落后一小段，越靠后越淡
      this.contrailMaterial.opacity = Math.min(0.55, night * 0.32 * Math.min(1, t * 6, (1 - t) * 6));
      for (let i = 0; i < this.contrailSprites.length; i += 1) {
        const s = t - (i + 1) * 0.006;
        const puff = this.contrailSprites[i];
        if (s <= 0 || s >= 1) {
          puff.visible = false;
          continue;
        }
        const trailDir = this.aircraftFrom.clone().lerp(this.aircraftTo, s).normalize();
        puff.position.copy(trailDir.multiplyScalar(SKY_RADIUS));
        puff.visible = this.contrailMaterial.opacity > 0.02;
      }

      if (t >= 1) {
        this.aircraftActive = false;
        this.aircraftSprite.visible = false;
        for (const puff of this.contrailSprites) puff.visible = false;
      }
    }
  }
}
