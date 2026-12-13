import * as THREE from 'three';

interface Streak {
  geometry: THREE.BufferGeometry;
  material: THREE.LineBasicMaterial;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  length: number;
  /** 已经飞了多久 */
  age: number;
  duration: number;
  /** 本次结束后的冷却时间 */
  cooldown: number;
}

/**
 * 偶发流星。没有任何物理，就是让夜空每隔几秒划过一条亮线——
 * 和原版流星雨视频里的观感一致。
 */
export class MeteorField {
  readonly group = new THREE.Group();

  private readonly streaks: Streak[] = [];
  private readonly frozen: THREE.Line[] = [];
  private readonly frozenMaterial = new THREE.LineBasicMaterial({
    color: 0xd6e4ff,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  private recording = false;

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

      const streak: Streak = {
        geometry,
        material,
        origin: new THREE.Vector3(),
        direction: new THREE.Vector3(),
        length: 1,
        age: 0,
        duration: 0.6,
        // 错开首轮出现时间
        cooldown: 12 + i * 14,
      };
      this.streaks.push(streak);
    }
  }

  update(dt: number): void {
    for (const streak of this.streaks) {
      if (streak.material.opacity <= 0) {
        streak.cooldown -= dt;
        if (streak.cooldown <= 0) this.launch(streak);
        continue;
      }

      streak.age += dt;
      const progress = streak.age / streak.duration;
      if (progress >= 1) {
        if (this.recording) this.freeze(streak);
        streak.material.opacity = 0;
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

      streak.material.opacity = Math.sin(Math.PI * progress) * 0.85;
    }
  }

  get trailCount(): number {
    return this.frozen.length;
  }

  /** 开始记录：之后结束的流星会留在天上，模拟长曝光叠片。 */
  startRecording(): void {
    this.recording = true;
  }

  stopRecording(): void {
    this.recording = false;
  }

  clearTrails(): void {
    for (const line of this.frozen) {
      this.group.remove(line);
      line.geometry.dispose();
    }
    this.frozen.length = 0;
  }

  private freeze(streak: Streak): void {
    const source = streak.geometry.getAttribute('position') as THREE.BufferAttribute;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', source.clone());
    const line = new THREE.Line(geometry, this.frozenMaterial);
    line.frustumCulled = false;
    this.group.add(line);
    this.frozen.push(line);

    if (this.frozen.length > 26) {
      const oldest = this.frozen.shift();
      if (oldest) {
        this.group.remove(oldest);
        oldest.geometry.dispose();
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

    streak.length = 10 + Math.random() * 24;
    streak.age = 0;
    streak.duration = 0.45 + Math.random() * 0.5;
    streak.material.opacity = 0.0001;
  }
}
