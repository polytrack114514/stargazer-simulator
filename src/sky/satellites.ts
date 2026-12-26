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

  constructor() {
    this.material = new THREE.SpriteMaterial({
      map: makeSatelliteTexture(),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.sprite = new THREE.Sprite(this.material);
    this.sprite.scale.setScalar(0.5);
    this.sprite.visible = false;
    this.group.add(this.sprite);
  }

  get isActive(): boolean {
    return this.active;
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
    if (!this.active) return;
    const night = Math.max(0, 1 - daylight * 1.25);
    if (this.predictedPass) {
      const pass = this.predictedPass;
      const now = Date.now();
      if (now >= pass.end) {
        this.active = false;
        this.predictedPass = null;
        this.sprite.visible = false;
        return;
      }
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
      return;
    }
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
