import * as THREE from 'three';
import { clamp } from '../core/astro';
import type { BoxObstacle, Obstacle } from './player';
import { TRAM_SPEC } from './vehicles';

/** 最高前进速度（m/s，约 97 km/h） */
const MAX_FORWARD = 27;
/** 倒车速度上限（m/s） */
const MAX_REVERSE = 9;
const ACCELERATION = 9;
const BRAKING = 18;
const COAST_DRAG = 4.2;
/** 车身碰撞半径（简化成圆形） */
const CAR_RADIUS = 1.25;
const WHEEL_RADIUS = 0.34;

/**
 * 观测点里的纯电观星车：外观 + 驾驶物理 + 前灯。
 * 车头朝 -Z，和玩家的 forward 约定一致；yaw 旋转后 group 直接贴到地面。
 */
export class Tram {
  readonly group = new THREE.Group();

  private readonly exterior = new THREE.Group();
  private readonly wheelPivots: THREE.Object3D[] = [];
  private readonly cones: THREE.Mesh[] = [];
  private readonly headlight: THREE.SpotLight;
  private readonly tailMaterial: THREE.MeshStandardMaterial;
  private readonly frontMaterial: THREE.MeshBasicMaterial;
  private readonly coneMaterial: THREE.MeshBasicMaterial;
  private headlightsOn = false;
  private interior = false;

  x = 1;
  z = 12;
  yaw = -Math.PI / 2;
  /** 当前速度（m/s，倒车为负） */
  speed = 0;
  /** 驾驶时鼠标 / 触屏环视的偏移角 */
  lookYaw = 0;
  lookPitch = 0;
  odometerKm = TRAM_SPEC.odometerKm;
  rangeKm = TRAM_SPEC.rangeKm;

  constructor() {
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x9aa1a8,
      roughness: 0.42,
      metalness: 0.55,
    });
    const glassMaterial = new THREE.MeshStandardMaterial({
      color: 0x16273f,
      roughness: 0.2,
      metalness: 0.65,
    });
    const darkMaterial = new THREE.MeshStandardMaterial({
      color: 0x15181d,
      roughness: 0.85,
      metalness: 0.2,
    });
    const hubMaterial = new THREE.MeshStandardMaterial({
      color: 0x8d949c,
      roughness: 0.4,
      metalness: 0.6,
    });

    // 圆润车身：胶囊沿 Z 轴放倒，再压扁高度
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.72, 2.3, 8, 20), bodyMaterial);
    body.rotation.x = Math.PI / 2;
    body.scale.set(1, 1, 0.62);
    body.position.y = 0.78;
    this.exterior.add(body);

    // 深蓝色全景玻璃车顶
    const cabin = new THREE.Mesh(new THREE.CapsuleGeometry(0.56, 1.5, 8, 20), glassMaterial);
    cabin.rotation.x = Math.PI / 2;
    cabin.scale.set(1, 1, 0.58);
    cabin.position.set(0, 1.25, 0.12);
    this.exterior.add(cabin);

    // 四个车轮
    const wheelGeometry = new THREE.CylinderGeometry(WHEEL_RADIUS, WHEEL_RADIUS, 0.24, 20);
    const hubGeometry = new THREE.CylinderGeometry(0.16, 0.16, 0.26, 12);
    for (const [wx, wz] of [
      [-0.72, -1.14],
      [0.72, -1.14],
      [-0.72, 1.14],
      [0.72, 1.14],
    ]) {
      const pivot = new THREE.Object3D();
      pivot.position.set(wx, WHEEL_RADIUS, wz);
      const wheel = new THREE.Mesh(wheelGeometry, darkMaterial);
      wheel.rotation.z = Math.PI / 2;
      const hub = new THREE.Mesh(hubGeometry, hubMaterial);
      hub.rotation.z = Math.PI / 2;
      pivot.add(wheel, hub);
      this.exterior.add(pivot);
      this.wheelPivots.push(pivot);
    }

    // 前灯与红色尾灯
    this.frontMaterial = new THREE.MeshBasicMaterial({ color: 0xfff4d6 });
    for (const lx of [-0.44, 0.44]) {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.09, 0.06), this.frontMaterial);
      lamp.position.set(lx, 0.82, -1.82);
      this.exterior.add(lamp);
    }
    this.tailMaterial = new THREE.MeshStandardMaterial({
      color: 0x7a1512,
      emissive: 0xff2a1e,
      emissiveIntensity: 0.9,
      roughness: 0.4,
    });
    for (const lx of [-0.48, 0.48]) {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.06), this.tailMaterial);
      lamp.position.set(lx, 0.86, 1.82);
      this.exterior.add(lamp);
    }

    this.group.add(this.exterior);

    // 前灯光束：两盏聚光灯合成一束，再加两片淡淡的可见光锥
    this.headlight = new THREE.SpotLight(0xfff0cf, 0, 58, 0.46, 0.75, 1.35);
    this.headlight.position.set(0, 0.86, -1.75);
    const target = new THREE.Object3D();
    target.position.set(0, 0.15, -16);
    this.group.add(this.headlight, target);
    this.headlight.target = target;

    this.coneMaterial = new THREE.MeshBasicMaterial({
      color: 0xfff3d0,
      transparent: true,
      opacity: 0.045,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const coneGeometry = new THREE.ConeGeometry(2.4, 9, 18, 1, true);
    for (const lx of [-0.44, 0.44]) {
      const cone = new THREE.Mesh(coneGeometry, this.coneMaterial);
      // 锥尖朝车头，锥底朝前方
      cone.rotation.x = Math.PI / 2;
      cone.position.set(lx, 0.75, -6.3);
      cone.visible = false;
      this.exterior.add(cone);
      this.cones.push(cone);
    }
  }

  /** 停到指定位置并熄火 */
  place(x: number, z: number, yaw: number): void {
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.speed = 0;
    this.lookYaw = 0;
    this.lookPitch = 0;
    this.group.position.set(x, 0, z);
    this.group.rotation.y = yaw;
  }

  /** 下车后玩家站的位置：驾驶座一侧的车门外 */
  exitPoint(): { x: number; z: number } {
    const cos = Math.cos(this.yaw);
    const sin = Math.sin(this.yaw);
    const lx = -1.35;
    return { x: this.x + lx * cos, z: this.z - lx * sin };
  }

  /** 驾驶视角（车内驾驶座）的世界坐标 */
  cameraPoint(): { x: number; z: number } {
    const cos = Math.cos(this.yaw);
    const sin = Math.sin(this.yaw);
    const lx = -0.34;
    const lz = 0.16;
    return { x: this.x + lx * cos + lz * sin, z: this.z - lx * sin + lz * cos };
  }

  /** 进入 / 离开车内：车内视角隐藏车身，避免挡住镜头 */
  setInterior(value: boolean): void {
    this.interior = value;
    this.exterior.visible = !value;
    this.syncLightVisuals();
  }

  setHeadlights(on: boolean): void {
    if (this.headlightsOn === on) return;
    this.headlightsOn = on;
    this.headlight.intensity = on ? 180 : 0;
    this.tailMaterial.emissiveIntensity = on ? 1.4 : 0.35;
    this.syncLightVisuals();
  }

  private syncLightVisuals(): void {
    const visible = this.headlightsOn && !this.interior;
    for (const cone of this.cones) cone.visible = visible;
  }

  /**
   * 一帧驾驶更新：throttle 与 steer 均为 -1..1。
   * 场地边界是半径 maxRadius 的圆，撞到障碍会推回并掉速。
   */
  update(
    dt: number,
    throttle: number,
    steer: number,
    maxRadius: number,
    obstacles: readonly Obstacle[],
    boxes: readonly BoxObstacle[],
  ): void {
    const desired = throttle * (throttle >= 0 ? MAX_FORWARD : MAX_REVERSE);
    const sameDirection = Math.sign(desired) === Math.sign(this.speed || desired);
    const rate = Math.abs(throttle) < 0.05 ? COAST_DRAG : sameDirection ? ACCELERATION : BRAKING;
    const diff = desired - this.speed;
    const step = rate * dt;
    this.speed += clamp(diff, -step, step);
    if (Math.abs(this.speed) < 0.02 && Math.abs(throttle) < 0.05) this.speed = 0;

    const speedFactor =
      clamp(Math.abs(this.speed) / 5, 0, 1) *
      (1 - clamp(Math.abs(this.speed) / MAX_FORWARD, 0, 1) * 0.45);
    if (Math.abs(steer) > 0.01 && Math.abs(this.speed) > 0.1) {
      this.yaw += steer * 1.15 * speedFactor * dt * Math.sign(this.speed);
    }

    this.x += -Math.sin(this.yaw) * this.speed * dt;
    this.z += -Math.cos(this.yaw) * this.speed * dt;

    for (const obstacle of obstacles) {
      const dx = this.x - obstacle.x;
      const dz = this.z - obstacle.z;
      const minDistance = obstacle.radius + CAR_RADIUS;
      const distance = Math.hypot(dx, dz);
      if (distance < minDistance && distance > 1e-4) {
        const push = (minDistance - distance) / distance;
        this.x += dx * push;
        this.z += dz * push;
        this.speed *= 0.35;
      }
    }

    for (const box of boxes) {
      const minX = box.minX - CAR_RADIUS;
      const maxX = box.maxX + CAR_RADIUS;
      const minZ = box.minZ - CAR_RADIUS;
      const maxZ = box.maxZ + CAR_RADIUS;
      if (this.x <= minX || this.x >= maxX || this.z <= minZ || this.z >= maxZ) continue;
      const left = this.x - minX;
      const right = maxX - this.x;
      const back = this.z - minZ;
      const front = maxZ - this.z;
      const smallest = Math.min(left, right, back, front);
      if (smallest === left) this.x = minX;
      else if (smallest === right) this.x = maxX;
      else if (smallest === back) this.z = minZ;
      else this.z = maxZ;
      this.speed *= 0.35;
    }

    const limit = Math.max(4, maxRadius - 1.4);
    const distanceFromCenter = Math.hypot(this.x, this.z);
    if (distanceFromCenter > limit) {
      const scale = limit / distanceFromCenter;
      this.x *= scale;
      this.z *= scale;
      this.speed *= 0.3;
    }

    const travelled = Math.abs(this.speed) * dt;
    this.odometerKm += travelled / 1000;
    this.rangeKm = Math.max(0, this.rangeKm - (travelled / 1000) * 1.2);

    this.group.position.set(this.x, 0, this.z);
    this.group.rotation.y = this.yaw;
    const spin = (this.speed * dt) / WHEEL_RADIUS;
    for (const pivot of this.wheelPivots) pivot.rotation.x -= spin;
  }
}
