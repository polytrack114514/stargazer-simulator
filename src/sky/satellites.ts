import * as THREE from 'three';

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

  /** 随机安排一次过境，返回卫星类型名称 */
  startPass(label = '人造卫星'): string {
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
    this.elapsed += dt;
    const t = Math.min(1, this.elapsed / this.duration);
    // 球面线性插值，轨迹是一条平滑的大圆弧
    this.current.copy(this.from).lerp(this.to, t).normalize();
    const position = this.current.clone().multiplyScalar(SKY_RADIUS);
    this.sprite.position.copy(position);
    const fade = Math.sin(Math.PI * t);
    const night = Math.max(0, 1 - daylight * 1.25);
    this.material.opacity = Math.min(1, night * fade * 1.15);
    this.sprite.visible = this.material.opacity > 0.015;
    if (t >= 1) {
      this.active = false;
      this.sprite.visible = false;
    }
  }
}
