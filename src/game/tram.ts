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
const WHEEL_RADIUS = 0.36;

/** 把侧面轮廓沿车宽方向挤出，得到圆润的车身 */
function extrudedProfile(shape: THREE.Shape, depth: number, bevel: number): THREE.BufferGeometry {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geometry.translate(0, 0, -depth / 2);
  // 轮廓的 x 变成车长方向（世界 z），挤出方向变成车宽（世界 x）
  geometry.rotateY(-Math.PI / 2);
  return geometry;
}

/**
 * 观测点里的纯电观星车：外观 + 驾驶物理 + 前灯。
 * 车头朝 -Z，和玩家的 forward 约定一致；yaw 旋转后 group 直接贴到地面。
 */
export class Tram {
  readonly group = new THREE.Group();

  private readonly exterior = new THREE.Group();
  private readonly wheelPivots: THREE.Object3D[] = [];
  private readonly frontPivots: THREE.Object3D[] = [];
  private readonly cones: THREE.Mesh[] = [];
  private readonly headlight: THREE.SpotLight;
  private readonly tailMaterial: THREE.MeshStandardMaterial;
  private readonly coneMaterial: THREE.MeshBasicMaterial;
  private headlightsOn = false;
  private interior = false;

  x = 1;
  z = 12;
  yaw = -Math.PI / 2;
  /** 当前速度（m/s，倒车为负） */
  speed = 0;
  /** 驾驶时上下看的小幅俯仰偏移 */
  lookPitch = 0;
  odometerKm = TRAM_SPEC.odometerKm;
  rangeKm = TRAM_SPEC.rangeKm;

  constructor() {
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x929aa4,
      roughness: 0.28,
      metalness: 0.62,
    });
    const glassMaterial = new THREE.MeshStandardMaterial({
      color: 0x101f36,
      roughness: 0.1,
      metalness: 0.78,
    });
    const darkMaterial = new THREE.MeshStandardMaterial({
      color: 0x15181d,
      roughness: 0.82,
      metalness: 0.25,
    });
    const rimMaterial = new THREE.MeshStandardMaterial({
      color: 0xaab2bb,
      roughness: 0.32,
      metalness: 0.72,
    });
    const spokeMaterial = new THREE.MeshStandardMaterial({
      color: 0x3d444d,
      roughness: 0.4,
      metalness: 0.65,
    });
    const plateMaterial = new THREE.MeshStandardMaterial({ color: 0xd8e0ea, roughness: 0.5 });
    const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xffb85c });

    // 车身侧面轮廓：低矮车头、平直腰线、圆润车尾
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-1.78, 0.4);
    bodyShape.quadraticCurveTo(-1.98, 0.48, -1.98, 0.72);
    bodyShape.quadraticCurveTo(-1.96, 0.94, -1.58, 1.0);
    bodyShape.lineTo(-0.8, 1.06);
    bodyShape.lineTo(1.32, 1.06);
    bodyShape.quadraticCurveTo(1.86, 1.02, 1.96, 0.74);
    bodyShape.quadraticCurveTo(1.98, 0.5, 1.76, 0.4);
    bodyShape.closePath();
    const body = new THREE.Mesh(extrudedProfile(bodyShape, 1.5, 0.08), bodyMaterial);
    this.exterior.add(body);

    // 深蓝全景玻璃座舱
    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-1.12, 1.02);
    cabinShape.quadraticCurveTo(-0.82, 1.42, -0.28, 1.57);
    cabinShape.quadraticCurveTo(0.22, 1.63, 0.78, 1.59);
    cabinShape.quadraticCurveTo(1.24, 1.51, 1.56, 1.03);
    cabinShape.closePath();
    const cabin = new THREE.Mesh(extrudedProfile(cabinShape, 1.22, 0.06), glassMaterial);
    this.exterior.add(cabin);

    // 深色玻璃车顶与车身同色窗柱，让座舱有真实的窗框结构
    const roofGlassMaterial = new THREE.MeshStandardMaterial({
      color: 0x0b1626,
      roughness: 0.16,
      metalness: 0.7,
    });
    const roof = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), roofGlassMaterial);
    roof.scale.set(0.47, 0.04, 0.72);
    roof.position.set(0, 1.685, 0.2);
    this.exterior.add(roof);
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.035, 0.18), bodyMaterial);
    spoiler.position.set(0, 1.6, 0.98);
    this.exterior.add(spoiler);

    // 窗柱：A 柱、B 柱、C 柱与窗下密封条
    for (const side of [-1, 1]) {
      const px = side * 0.66;
      const aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.06, 0.98), bodyMaterial);
      aPillar.position.set(px, 1.31, -0.68);
      aPillar.rotation.x = -0.58;
      this.exterior.add(aPillar);
      const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.55, 0.075), darkMaterial);
      bPillar.position.set(px, 1.32, 0.12);
      this.exterior.add(bPillar);
      const cPillar = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.06, 0.92), bodyMaterial);
      cPillar.position.set(px, 1.31, 1.14);
      cPillar.rotation.x = 0.64;
      this.exterior.add(cPillar);
      const seal = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.035, 2.35), darkMaterial);
      seal.position.set(side * 0.675, 1.04, 0.2);
      this.exterior.add(seal);
    }

    // 四个车轮：轮胎 + 银色轮毂 + 轮圈 + 五根辐条
    const tireGeometry = new THREE.CylinderGeometry(WHEEL_RADIUS, WHEEL_RADIUS, 0.26, 24);
    const rimGeometry = new THREE.CylinderGeometry(0.21, 0.21, 0.27, 16);
    const hubGeometry = new THREE.CylinderGeometry(0.07, 0.07, 0.29, 12);
    const spokeGeometry = new THREE.BoxGeometry(0.285, 0.4, 0.055);
    const rimRingGeometry = new THREE.TorusGeometry(0.205, 0.022, 8, 20);
    for (const [wx, wz] of [
      [-0.82, -1.18],
      [0.82, -1.18],
      [-0.82, 1.18],
      [0.82, 1.18],
    ]) {
      const pivot = new THREE.Object3D();
      pivot.position.set(wx, WHEEL_RADIUS, wz);
      pivot.rotation.order = 'YXZ';
      const tire = new THREE.Mesh(tireGeometry, darkMaterial);
      tire.rotation.z = Math.PI / 2;
      const rim = new THREE.Mesh(rimGeometry, rimMaterial);
      rim.rotation.z = Math.PI / 2;
      const hub = new THREE.Mesh(hubGeometry, spokeMaterial);
      hub.rotation.z = Math.PI / 2;
      const rimRing = new THREE.Mesh(rimRingGeometry, rimMaterial);
      rimRing.rotation.y = Math.PI / 2;
      rimRing.position.x = wx > 0 ? 0.142 : -0.142;
      pivot.add(tire, rim, hub, rimRing);
      for (let i = 0; i < 5; i += 1) {
        const spoke = new THREE.Mesh(spokeGeometry, spokeMaterial);
        spoke.rotation.x = (i / 5) * Math.PI * 2;
        pivot.add(spoke);
      }
      this.exterior.add(pivot);
      this.wheelPivots.push(pivot);
      if (wz < 0) this.frontPivots.push(pivot);
    }

    // 轮拱、侧裙、前后包围与腰线饰条
    const archGeometry = new THREE.TorusGeometry(0.45, 0.06, 8, 18, Math.PI);
    for (const [wx, wz] of [
      [-0.85, -1.18],
      [0.85, -1.18],
      [-0.85, 1.18],
      [0.85, 1.18],
    ]) {
      const arch = new THREE.Mesh(archGeometry, darkMaterial);
      arch.rotation.y = Math.PI / 2;
      arch.position.set(wx, WHEEL_RADIUS, wz);
      this.exterior.add(arch);
    }
    for (const side of [-1, 1]) {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 2.05), darkMaterial);
      skirt.position.set(side * 0.86, 0.36, 0);
      this.exterior.add(skirt);
      const beltTrim = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 1.95), rimMaterial);
      beltTrim.position.set(side * 0.845, 0.99, 0.08);
      this.exterior.add(beltTrim);
    }
    const frontSplitter = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.06, 0.16), darkMaterial);
    frontSplitter.position.set(0, 0.34, -1.86);
    this.exterior.add(frontSplitter);
    const rearDiffuser = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.14), darkMaterial);
    rearDiffuser.position.set(0, 0.38, 1.86);
    this.exterior.add(rearDiffuser);

    // 前脸：黑色下格栅、日行灯带与两盏前灯
    const frontMaterial = new THREE.MeshBasicMaterial({ color: 0xfff4d6 });
    const drlMaterial = new THREE.MeshBasicMaterial({ color: 0xdfe8ff });
    const intake = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.14, 0.05), darkMaterial);
    intake.position.set(0, 0.56, -2.035);
    this.exterior.add(intake);
    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.03, 0.045), drlMaterial);
    drl.position.set(0, 0.7, -2.06);
    this.exterior.add(drl);
    const noseStrip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.04), darkMaterial);
    noseStrip.position.set(0, 0.84, -2.02);
    this.exterior.add(noseStrip);
    for (const lx of [-0.55, 0.55]) {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.035), darkMaterial);
      housing.position.set(lx, 0.84, -2.015);
      this.exterior.add(housing);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.05, 0.04), frontMaterial);
      lamp.position.set(lx, 0.84, -2.03);
      this.exterior.add(lamp);
      // 前保险杠两侧的导流槽
      const curtain = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.045), darkMaterial);
      curtain.position.set(lx * 1.28, 0.58, -2.0);
      this.exterior.add(curtain);
    }
    const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.1, 0.025), plateMaterial);
    frontPlate.position.set(0, 0.48, -2.045);
    this.exterior.add(frontPlate);

    // 车尾：贯穿式尾灯 + 两侧竖灯 + 牌照
    this.tailMaterial = new THREE.MeshStandardMaterial({
      color: 0x7a1512,
      emissive: 0xff2a1e,
      emissiveIntensity: 0.9,
      roughness: 0.4,
    });
    const tailHousing = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.1, 0.025), darkMaterial);
    tailHousing.position.set(0, 0.82, 1.945);
    this.exterior.add(tailHousing);
    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.04), this.tailMaterial);
    tailBar.position.set(0, 0.82, 1.965);
    this.exterior.add(tailBar);
    for (const lx of [-0.58, 0.58]) {
      const corner = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.2, 0.04), this.tailMaterial);
      corner.position.set(lx, 0.82, 1.955);
      this.exterior.add(corner);
    }
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.11, 0.03), plateMaterial);
    plate.position.set(0, 0.6, 2.015);
    this.exterior.add(plate);
    for (const lx of [-0.55, 0.55]) {
      const reflector = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.02), this.tailMaterial);
      reflector.position.set(lx, 0.44, 1.9);
      this.exterior.add(reflector);
    }

    // 后视镜（带支杆与镜面）、门把手与车顶天线
    for (const side of [-1, 1]) {
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.04), darkMaterial);
      stalk.position.set(side * 0.9, 1.11, -0.62);
      this.exterior.add(stalk);
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.085, 0.11), bodyMaterial);
      mirror.position.set(side * 0.99, 1.16, -0.62);
      this.exterior.add(mirror);
      const mirrorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.06, 0.02), darkMaterial);
      mirrorGlass.position.set(side * 0.99, 1.16, -0.565);
      this.exterior.add(mirrorGlass);
      // 门缝、隐藏式门把手与前翼子板侧标灯
      for (const seamZ of [-0.18, 0.72]) {
        const seam = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.58, 0.018), darkMaterial);
        seam.position.set(side * 0.833, 0.78, seamZ);
        this.exterior.add(seam);
      }
      for (const handleZ of [0.05, 0.86]) {
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.03, 0.17), darkMaterial);
        handle.position.set(side * 0.84, 0.95, handleZ);
        this.exterior.add(handle);
      }
      const marker = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, 0.12), markerMaterial);
      marker.position.set(side * 0.834, 0.9, -1.35);
      this.exterior.add(marker);
    }
    const antenna = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.26), darkMaterial);
    antenna.position.set(0, 1.76, 0.95);
    antenna.rotation.x = -0.35;
    this.exterior.add(antenna);

    this.group.add(this.exterior);

    // 前灯光束：聚光灯 + 两片淡淡的可见光锥
    this.headlight = new THREE.SpotLight(0xfff0cf, 0, 58, 0.46, 0.75, 1.35);
    this.headlight.position.set(0, 0.88, -2.02);
    const target = new THREE.Object3D();
    target.position.set(0, 0.15, -18);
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
    for (const lx of [-0.55, 0.55]) {
      const cone = new THREE.Mesh(coneGeometry, this.coneMaterial);
      // 锥尖朝车头，锥底朝前方
      cone.rotation.x = Math.PI / 2;
      cone.position.set(lx, 0.76, -6.52);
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
    // 前轮随转向角偏转，倒车时也保持正确的转向姿态
    const steerAngle = clamp(steer, -1, 1) * 0.42;
    for (const pivot of this.frontPivots) pivot.rotation.y = steerAngle;
  }
}
