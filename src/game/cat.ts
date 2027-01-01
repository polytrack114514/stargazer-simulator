import * as THREE from 'three';

/**
 * 观测站常驻猫：夜里蹲在小屋台阶边仰头看星星，
 * 人走得太近会起身溜走，过一阵子再回来。
 */
export class StationCat {
  readonly group = new THREE.Group();
  readonly home = new THREE.Vector3(-4.4, 0, 10.5);
  private readonly body: THREE.Group;
  private readonly tail: THREE.Mesh;
  private readonly head: THREE.Group;
  private readonly gift: THREE.Mesh;
  private state: 'sitting' | 'fleeing' | 'away' = 'sitting';
  private respawnTimer = 0;
  private fleeTime = 0;
  private readonly fleeTarget = new THREE.Vector3();
  private active = true;
  /** 冬天猫会蜷进铝箱里：由主循环设置床的位置 */
  private winterBed: { x: number; z: number; y: number } | null = null;
  /** 被喂了小鱼干之后的友好时间，期间不会因为人靠近而逃跑 */
  private friendlyTimer = 0;

  constructor() {
    const fur = new THREE.MeshStandardMaterial({ color: 0x3b3a3e, roughness: 1 });
    const pale = new THREE.MeshStandardMaterial({ color: 0xb9b4aa, roughness: 1 });
    const eye = new THREE.MeshBasicMaterial({ color: 0xd8f28a });

    this.body = new THREE.Group();
    this.body.position.y = 0.02;
    this.group.add(this.body);

    // 坐姿：竖起的身体 + 胸口白毛
    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), fur);
    torso.scale.set(0.85, 1.25, 0.9);
    torso.position.y = 0.3;
    this.body.add(torso);
    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), pale);
    chest.scale.set(0.75, 1.05, 0.55);
    chest.position.set(0, 0.34, 0.16);
    this.body.add(chest);

    // 头：稍微仰起来看天
    this.head = new THREE.Group();
    this.head.position.set(0, 0.62, 0.04);
    this.head.rotation.x = -0.42;
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), fur);
    skull.scale.set(1, 0.9, 1);
    this.head.add(skull);
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), pale);
    muzzle.position.set(0, -0.035, 0.12);
    muzzle.scale.set(1.1, 0.75, 0.8);
    this.head.add(muzzle);
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.13, 4), fur);
      ear.position.set(side * 0.085, 0.14, -0.01);
      ear.rotation.z = side * -0.18;
      this.head.add(ear);
      const eyeball = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), eye);
      eyeball.position.set(side * 0.062, 0.025, 0.125);
      this.head.add(eyeball);
    }
    this.body.add(this.head);

    // 尾巴绕在身侧
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.12, 0.14, -0.16),
      new THREE.Vector3(0.32, 0.08, -0.1),
      new THREE.Vector3(0.4, 0.05, 0.08),
      new THREE.Vector3(0.34, 0.03, 0.24),
    ]);
    this.tail = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.032, 6, false), fur);
    this.body.add(this.tail);

    // 和猫混熟后，它会叼来一卷旧星图放在身边
    this.gift = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.24, 8),
      new THREE.MeshStandardMaterial({ color: 0xd8c7a0, roughness: 1 }),
    );
    this.gift.rotation.z = Math.PI / 2;
    this.gift.position.set(0.3, 0.055, 0.14);
    this.gift.visible = false;
    this.body.add(this.gift);

    this.group.position.copy(this.home);
    this.group.rotation.y = -0.85;
  }

  setActive(active: boolean): void {
    this.active = active;
    if (!active) this.group.visible = false;
  }

  setGift(visible: boolean): void {
    this.gift.visible = visible;
  }

  /** 冬天把铝箱位置当作猫窝；传 null 回到台阶边 */
  setWinterBed(bed: { x: number; z: number; y?: number } | null): void {
    this.winterBed = bed ? { x: bed.x, z: bed.z, y: bed.y ?? 0.34 } : null;
  }

  /** 喂小鱼干：接下来一段时间它不会被人吓跑 */
  feed(seconds = 14): void {
    this.friendlyTimer = seconds;
  }

  /** 返回 'scared' 表示这一帧刚被人惊动 */
  update(
    dt: number,
    elapsed: number,
    player: THREE.Vector3,
    daylight: number,
    field: boolean,
  ): 'scared' | null {
    if (!this.active) {
      this.group.visible = false;
      return null;
    }
    const night = field && daylight < 0.45;
    if (this.friendlyTimer > 0) this.friendlyTimer = Math.max(0, this.friendlyTimer - dt);

    if (this.state === 'away') {
      this.respawnTimer -= dt;
      this.group.visible = false;
      if (this.respawnTimer <= 0) {
        this.state = 'sitting';
        if (this.winterBed) this.group.position.set(this.winterBed.x, this.winterBed.y, this.winterBed.z);
        else this.group.position.copy(this.home);
        this.group.rotation.y = -0.85;
      }
      return null;
    }

    if (this.state === 'fleeing') {
      this.group.visible = night;
      this.fleeTime += dt;
      const t = Math.min(1, this.fleeTime / 1.4);
      this.group.position.lerp(this.fleeTarget, Math.min(1, dt * 7));
      this.group.position.y = Math.abs(Math.sin(t * Math.PI * 5)) * 0.14;
      this.group.rotation.y += dt * 9 * (1 - t);
      if (t >= 1) {
        this.state = 'away';
        this.respawnTimer = 95 + Math.random() * 80;
        this.group.visible = false;
      }
      return null;
    }

    this.group.visible = night;
    if (!night) return null;

    // 坐着：尾巴轻摆、偶尔抖一下耳朵；冬天慢慢挪进铝箱里
    this.tail.rotation.y = Math.sin(elapsed * 1.3) * 0.16;
    this.head.rotation.z = Math.sin(elapsed * 0.6) * 0.05;
    this.head.rotation.x = -0.42 + Math.sin(elapsed * 0.35) * 0.06;
    if (this.winterBed) {
      this.group.position.lerp(
        new THREE.Vector3(this.winterBed.x, this.winterBed.y, this.winterBed.z),
        Math.min(1, dt * 1.8),
      );
    } else {
      this.group.position.lerp(this.home, Math.min(1, dt * 1.8));
    }

    const dx = player.x - this.group.position.x;
    const dz = player.z - this.group.position.z;
    if (this.friendlyTimer <= 0 && Math.hypot(dx, dz) < 2.1) {
      const away = new THREE.Vector3(-dx, 0, -dz);
      if (away.lengthSq() < 0.01) away.set(1, 0, 0);
      away.normalize().multiplyScalar(7.5);
      this.fleeTarget.copy(this.group.position).add(away);
      this.fleeTarget.y = 0;
      const radius = Math.hypot(this.fleeTarget.x, this.fleeTarget.z);
      if (radius > 15.5) this.fleeTarget.multiplyScalar(15.5 / radius);
      this.fleeTarget.y = 0;
      this.state = 'fleeing';
      this.fleeTime = 0;
      return 'scared';
    }
    return null;
  }
}
