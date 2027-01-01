import * as THREE from 'three';

interface Streak {
  geometry: THREE.BufferGeometry;
  material: THREE.LineBasicMaterial;
  glow: THREE.Sprite;
  glowMaterial: THREE.SpriteMaterial;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  length: number;
  /** 已经飞了多久 */
  age: number;
  duration: number;
  /** 本次结束后的冷却时间 */
  cooldown: number;
  /** 火流星：又长又亮，尾巴带一颗火头 */
  fireball: boolean;
}

/** 火流星头部的光团贴图 */
function makeGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255, 250, 235, 1)');
    gradient.addColorStop(0.25, 'rgba(255, 226, 170, 0.85)');
    gradient.addColorStop(0.55, 'rgba(255, 170, 90, 0.32)');
    gradient.addColorStop(1, 'rgba(255, 140, 60, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * 偶发流星。没有任何物理，就是让夜空每隔几秒划过一条亮线——
 * 和原版流星雨视频里的观感一致。偶尔会有一颗火流星，又粗又亮。
 */
export class MeteorField {
  readonly group = new THREE.Group();

  private readonly streaks: Streak[] = [];
  private readonly frozen: Array<{ line: THREE.Line; fireball: boolean }> = [];
  private readonly frozenMaterial = new THREE.LineBasicMaterial({
    color: 0xd6e4ff,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  private readonly frozenFireballMaterial = new THREE.LineBasicMaterial({
    color: 0xffe2ab,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  private readonly glowTexture = makeGlowTexture();
  private recording = false;
  /** 流星活动倍率：1 为常态，流星雨极大期可以到 8 倍以上 */
  private activity = 1;

  constructor(count = 2) {
    for (let i = 0; i < count; i += 1) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const material = new THREE.LineBasicMaterial({
        color: 0xdce8ff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(geometry, material);
      line.frustumCulled = false;
      this.group.add(line);

      const glowMaterial = new THREE.SpriteMaterial({
        map: this.glowTexture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const glow = new THREE.Sprite(glowMaterial);
      glow.visible = false;
      glow.scale.setScalar(2.6);
      this.group.add(glow);

      const streak: Streak = {
        geometry,
        material,
        glow,
        glowMaterial,
        origin: new THREE.Vector3(),
        direction: new THREE.Vector3(),
        length: 1,
        age: 0,
        duration: 0.6,
        // 错开首轮出现时间
        cooldown: 12 + i * 14,
        fireball: false,
      };
      this.streaks.push(streak);
    }
  }

  update(dt: number): void {
    for (const streak of this.streaks) {
      if (streak.material.opacity <= 0) {
        streak.cooldown -= dt * this.activity;
        if (streak.cooldown <= 0) this.launch(streak);
        continue;
      }

      streak.age += dt;
      const progress = streak.age / streak.duration;
      if (progress >= 1) {
        if (this.recording) this.freeze(streak);
        streak.material.opacity = 0;
        streak.glowMaterial.opacity = 0;
        streak.glow.visible = false;
        streak.cooldown = 26 + Math.random() * 30;
        continue;
      }

      // 头部先划出去，尾巴随后收进来，然后整条淡出
      const head = Math.min(1, progress * 2.4);
      const tail = Math.max(0, progress * 2.4 - 1);
      const start = tail * streak.length;
      const end = head * streak.length;

      const positions = streak.geometry.getAttribute('position') as THREE.BufferAttribute;
      positions.setXYZ(
        0,
        streak.origin.x + streak.direction.x * start,
        streak.origin.y + streak.direction.y * start,
        streak.origin.z + streak.direction.z * start,
      );
      positions.setXYZ(
        1,
        streak.origin.x + streak.direction.x * end,
        streak.origin.y + streak.direction.y * end,
        streak.origin.z + streak.direction.z * end,
      );
      positions.needsUpdate = true;

      const fade = Math.sin(Math.PI * progress);
      streak.material.opacity = fade * (streak.fireball ? 1 : 0.85);
      if (streak.fireball) {
        streak.glow.visible = true;
        streak.glow.position.set(
          streak.origin.x + streak.direction.x * end,
          streak.origin.y + streak.direction.y * end,
          streak.origin.z + streak.direction.z * end,
        );
        streak.glowMaterial.opacity = fade;
        streak.glow.scale.setScalar(2.2 + 1.6 * fade);
      }
    }
  }

  get trailCount(): number {
    return this.frozen.length;
  }

  /** 本次曝光里拍到的火流星数量 */
  get fireballCount(): number {
    return this.frozen.filter((item) => item.fireball).length;
  }

  /** 设置流星活动倍率，流星雨期间调高 */
  setActivity(multiplier: number): void {
    this.activity = Math.max(0.2, Math.min(12, multiplier));
  }

  /** 许愿触发的火流星：立即发射一颗又长又亮的火流星 */
  spawnFireball(): boolean {
    if (this.streaks.length === 0) return false;
    const streak = this.streaks.find((item) => item.material.opacity <= 0) ?? this.streaks[0];
    this.launch(streak);
    streak.fireball = true;
    streak.length = 34 + Math.random() * 26;
    streak.age = 0;
    streak.duration = 1.25 + Math.random() * 0.5;
    streak.material.color.setHex(0xffe9c2);
    streak.material.opacity = 0.0001;
    streak.glow.visible = true;
    streak.glowMaterial.opacity = 0.0001;
    streak.glow.position.copy(streak.origin);
    return true;
  }

  /** 开始记录：之后结束的流星会留在天上，模拟长曝光叠片。 */
  startRecording(): void {
    this.recording = true;
  }

  stopRecording(): void {
    this.recording = false;
  }

  clearTrails(): void {
    for (const item of this.frozen) {
      this.group.remove(item.line);
      item.line.geometry.dispose();
    }
    this.frozen.length = 0;
  }

  private freeze(streak: Streak): void {
    const source = streak.geometry.getAttribute('position') as THREE.BufferAttribute;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', source.clone());
    const line = new THREE.Line(
      geometry,
      streak.fireball ? this.frozenFireballMaterial : this.frozenMaterial,
    );
    line.frustumCulled = false;
    this.group.add(line);
    this.frozen.push({ line, fireball: streak.fireball });

    if (this.frozen.length > 26) {
      const oldest = this.frozen.shift();
      if (oldest) {
        this.group.remove(oldest.line);
        oldest.line.geometry.dispose();
      }
    }
  }

  private launch(streak: Streak): void {
    const azimuth = Math.random() * Math.PI * 2;
    const altitude = (25 + Math.random() * 55) * (Math.PI / 180);
    const radius = 96;
    const cosAlt = Math.cos(altitude);

    streak.origin.set(
      cosAlt * Math.sin(azimuth) * radius,
      Math.sin(altitude) * radius,
      -cosAlt * Math.cos(azimuth) * radius,
    );

    // 在球面切平面里取一个随机方向
    const normal = new THREE.Vector3().randomDirection();
    streak.direction.crossVectors(streak.origin, normal).normalize();

    // 约 9% 的流星是火流星：更长、更亮、还带一颗火头
    streak.fireball = Math.random() < 0.09;
    if (streak.fireball) {
      streak.length = 30 + Math.random() * 26;
      streak.age = 0;
      streak.duration = 1.0 + Math.random() * 0.6;
      streak.material.color.setHex(0xffe9c2);
      streak.material.opacity = 0.0001;
      streak.glow.visible = true;
      streak.glowMaterial.opacity = 0.0001;
      streak.glow.position.copy(streak.origin);
    } else {
      streak.length = 10 + Math.random() * 24;
      streak.age = 0;
      streak.duration = 0.45 + Math.random() * 0.5;
      streak.material.color.setHex(0xdce8ff);
      streak.material.opacity = 0.0001;
      streak.glow.visible = false;
      streak.glowMaterial.opacity = 0;
    }
  }
}
