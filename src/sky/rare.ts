import * as THREE from 'three';

const SKY_RADIUS = 92;

function makeRadialTexture(color: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.35, color.replace(/[\d.]+\)$/, '0.45)'));
    gradient.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** 半圆弧带几何体：弧长沿 U，宽度沿 V，用于月虹和 STEVE 光弧 */
function makeArcGeometry(innerDeg: number, outerDeg: number, segments = 72): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  // 天球上看到的是角半径，换算成切平面上的世界尺寸：r = R * tan(θ)
  const inner = SKY_RADIUS * Math.tan(THREE.MathUtils.degToRad(innerDeg));
  const outer = SKY_RADIUS * Math.tan(THREE.MathUtils.degToRad(outerDeg));
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const angle = Math.PI * t;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    positions.push(cos * inner, sin * inner, 0, cos * outer, sin * outer, 0);
    uvs.push(t, 0, t, 1);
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

function makeRainbowTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 32;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const image = ctx.createImageData(width, height);
    const data = image.data;
    const bands = [
      [255, 70, 70],
      [255, 165, 60],
      [255, 238, 110],
      [110, 220, 120],
      [90, 170, 255],
      [130, 110, 240],
      [175, 110, 235],
    ];
    for (let y = 0; y < height; y += 1) {
      const v = y / (height - 1);
      const band = bands[Math.min(bands.length - 1, Math.floor(v * bands.length))];
      for (let x = 0; x < width; x += 1) {
        const u = x / (width - 1);
        const endFade = Math.sin(Math.PI * u) ** 0.7;
        const edgeFade = Math.sin(Math.PI * v) ** 0.6;
        const index = (y * width + x) * 4;
        data[index] = band[0];
        data[index + 1] = band[1];
        data[index + 2] = band[2];
        data[index + 3] = 255 * endFade * edgeFade;
      }
    }
    ctx.putImageData(image, 0, 0);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeSteveTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 48;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const image = ctx.createImageData(width, height);
    const data = image.data;
    for (let y = 0; y < height; y += 1) {
      const v = y / (height - 1);
      for (let x = 0; x < width; x += 1) {
        const u = x / (width - 1);
        const endFade = Math.sin(Math.PI * u) ** 0.55;
        const core = Math.exp(-Math.pow((v - 0.52) / 0.28, 2));
        const streaks = 0.65 + 0.35 * Math.sin(u * Math.PI * 42 + Math.sin(u * 11) * 2);
        const picket = Math.exp(-Math.pow((v - 0.86) / 0.14, 2)) * streaks;
        const index = (y * width + x) * 4;
        data[index] = 190 * core + 90 * picket;
        data[index + 1] = 90 * core + 220 * picket;
        data[index + 2] = 210 * core + 130 * picket;
        data[index + 3] = Math.min(255, (core * 0.9 + picket * 0.55) * 255 * endFade);
      }
    }
    ctx.putImageData(image, 0, 0);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** 中秋玉兔：一个很淡的剪影，贴在月面旁边 */
function makeRabbitTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgba(226, 238, 255, 0.78)';
    // 身体
    ctx.beginPath();
    ctx.ellipse(64, 82, 24, 18, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // 头
    ctx.beginPath();
    ctx.arc(84, 58, 14, 0, Math.PI * 2);
    ctx.fill();
    // 两只长耳朵
    for (const [dx, rot] of [
      [-7, -0.22],
      [5, 0.12],
    ] as const) {
      ctx.save();
      ctx.translate(84 + dx, 44);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, -14, 5, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // 尾巴
    ctx.beginPath();
    ctx.arc(40, 78, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function tangentBasis(center: THREE.Vector3): THREE.Matrix4 {
  const normal = center.clone().normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(up, normal);
  if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
  right.normalize();
  const upTangent = new THREE.Vector3().crossVectors(normal, right).normalize();
  return new THREE.Matrix4().makeBasis(right, upTangent, normal);
}

/** 稀有天象：日落绿色闪光、月虹、极光 STEVE 与中秋玉兔 */
export class RareSky {
  readonly group = new THREE.Group();

  private readonly flashMaterial: THREE.SpriteMaterial;
  private readonly flashSprite: THREE.Sprite;
  private flashTimer = 0;

  private readonly moonbowMaterial: THREE.MeshBasicMaterial;
  private readonly moonbowMesh: THREE.Mesh;
  private moonbowTimer = 0;

  private readonly steveMaterial: THREE.MeshBasicMaterial;
  private readonly steveMesh: THREE.Mesh;
  private steveTimer = 0;

  private readonly rabbitMaterial: THREE.SpriteMaterial;
  private readonly rabbitSprite: THREE.Sprite;

  /** 七夕鹊桥：牛郎星与织女星之间的一串淡蓝光点 */
  private readonly qixiMaterial: THREE.SpriteMaterial;
  private readonly qixiSprites: THREE.Sprite[] = [];

  constructor() {
    this.flashMaterial = new THREE.SpriteMaterial({
      map: makeRadialTexture('rgba(120, 255, 170, 0.95)'),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.flashSprite = new THREE.Sprite(this.flashMaterial);
    this.flashSprite.scale.setScalar(9);
    this.flashSprite.visible = false;
    this.group.add(this.flashSprite);

    this.moonbowMaterial = new THREE.MeshBasicMaterial({
      map: makeRainbowTexture(),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.moonbowMesh = new THREE.Mesh(makeArcGeometry(40.5, 43.5), this.moonbowMaterial);
    this.moonbowMesh.visible = false;
    this.group.add(this.moonbowMesh);

    this.steveMaterial = new THREE.MeshBasicMaterial({
      map: makeSteveTexture(),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.steveMesh = new THREE.Mesh(makeArcGeometry(22, 29), this.steveMaterial);
    this.steveMesh.visible = false;
    this.group.add(this.steveMesh);

    this.rabbitMaterial = new THREE.SpriteMaterial({
      map: makeRabbitTexture(),
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    this.rabbitSprite = new THREE.Sprite(this.rabbitMaterial);
    this.rabbitSprite.scale.setScalar(1.6);
    this.rabbitSprite.visible = false;
    this.group.add(this.rabbitSprite);

    this.qixiMaterial = new THREE.SpriteMaterial({
      map: makeRadialTexture('rgba(190, 220, 255, 0.85)'),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    for (let i = 0; i < 11; i += 1) {
      const spark = new THREE.Sprite(this.qixiMaterial);
      spark.scale.setScalar(1.7);
      spark.visible = false;
      this.qixiSprites.push(spark);
      this.group.add(spark);
    }
  }

  /** 七夕夜在牛郎星与织女星之间铺一条淡淡的光桥 */
  setQixiBridge(from: THREE.Vector3 | null, to?: THREE.Vector3, strength = 0): void {
    if (!from || !to || strength <= 0.01) {
      this.qixiMaterial.opacity = 0;
      for (const spark of this.qixiSprites) spark.visible = false;
      return;
    }
    const a = from.clone().normalize();
    const b = to.clone().normalize();
    const radius = SKY_RADIUS - 2;
    this.qixiMaterial.opacity = strength * 0.55;
    for (let i = 0; i < this.qixiSprites.length; i += 1) {
      const t = (i + 1) / (this.qixiSprites.length + 1);
      const dir = a
        .clone()
        .multiplyScalar(1 - t)
        .add(b.clone().multiplyScalar(t))
        .normalize();
      const spark = this.qixiSprites[i];
      spark.position.copy(dir.multiplyScalar(radius));
      spark.scale.setScalar(1.3 + Math.sin(Math.PI * t) * 1.2);
      spark.visible = true;
    }
  }

  triggerGreenFlash(direction: THREE.Vector3): void {
    this.flashSprite.position.copy(direction.clone().normalize().multiplyScalar(SKY_RADIUS));
    this.flashTimer = 2.4;
    this.flashSprite.visible = true;
  }

  triggerMoonbow(antiMoonDirection: THREE.Vector3): void {
    const dir = antiMoonDirection.clone().normalize();
    this.moonbowMesh.position.copy(dir.multiplyScalar(SKY_RADIUS));
    this.moonbowMesh.quaternion.setFromRotationMatrix(tangentBasis(antiMoonDirection));
    this.moonbowTimer = 55;
    this.moonbowMesh.visible = true;
  }

  triggerSteve(): void {
    const north = new THREE.Vector3(0, Math.sin(THREE.MathUtils.degToRad(22)), -Math.cos(THREE.MathUtils.degToRad(22)));
    this.steveMesh.position.copy(north.multiplyScalar(SKY_RADIUS));
    this.steveMesh.quaternion.setFromRotationMatrix(tangentBasis(north));
    this.steveTimer = 46;
    this.steveMesh.visible = true;
  }

  /** 中秋夜把玉兔剪影贴到月球旁边 */
  setMoonRabbit(moonDirection: THREE.Vector3 | null): void {
    if (!moonDirection) {
      this.rabbitSprite.visible = false;
      return;
    }
    const base = moonDirection.clone().normalize();
    const offset = new THREE.Vector3(0.035, 0.012, 0).applyQuaternion(
      new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, -1), base),
    );
    this.rabbitSprite.position.copy(base.add(offset).normalize().multiplyScalar(SKY_RADIUS - 1));
    this.rabbitSprite.visible = true;
  }

  update(dt: number): void {
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      const t = Math.max(0, this.flashTimer / 2.4);
      this.flashMaterial.opacity = Math.sin(Math.PI * Math.min(1, 1 - t)) * 0.95;
      if (this.flashTimer <= 0) this.flashSprite.visible = false;
    }
    if (this.moonbowTimer > 0) {
      this.moonbowTimer -= dt;
      const fadeIn = Math.min(1, (55 - this.moonbowTimer) / 4);
      const fadeOut = Math.min(1, this.moonbowTimer / 6);
      this.moonbowMaterial.opacity = 0.34 * fadeIn * fadeOut;
      if (this.moonbowTimer <= 0) this.moonbowMesh.visible = false;
    }
    if (this.steveTimer > 0) {
      this.steveTimer -= dt;
      const fadeIn = Math.min(1, (46 - this.steveTimer) / 5);
      const fadeOut = Math.min(1, this.steveTimer / 6);
      this.steveMaterial.opacity = 0.78 * fadeIn * fadeOut;
      if (this.steveTimer <= 0) this.steveMesh.visible = false;
    }
  }
}
