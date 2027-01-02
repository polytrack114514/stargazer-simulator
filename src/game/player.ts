import * as THREE from 'three';
import { clamp } from '../core/astro';

/** 圆形障碍，用玩家的水平位置与它做推挤。 */
export interface Obstacle {
  x: number;
  z: number;
  radius: number;
}

export interface RectBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

/** 轴对齐的矩形障碍，用来挡住房子这类方方正正的东西。 */
export interface BoxObstacle extends RectBounds {}

export interface MoveInput {
  forward: boolean;
  back: boolean;
  left: boolean;
  right: boolean;
  run: boolean;
}

export const EYE_HEIGHT = 1.65;
const WALK_SPEED = 2.4;
const RUN_SPEED = 4.2;
const ACCELERATION = 12;
const PLAYER_RADIUS = 0.34;
export const FIELD_RADIUS = 220;

/**
 * 第一人称观察者。位置只关心水平面，视角用 yaw/pitch 表示，
 * 与 camera.rotation.set(pitch, yaw, 0, 'YXZ') 一一对应。
 */
export class Player {
  readonly position = new THREE.Vector3(0.4, 0, 5.2);
  yaw = 0.12;
  pitch = -0.05;

  private readonly velocity = new THREE.Vector3();
  private bobPhase = 0;
  private bobAmount = 0;
  private bounds: { kind: 'circle'; radius: number } | { kind: 'rect'; rect: RectBounds } = {
    kind: 'circle',
    radius: FIELD_RADIUS,
  };

  setCircleBounds(radius: number): void {
    this.bounds = { kind: 'circle', radius };
  }

  setRectBounds(rect: RectBounds): void {
    this.bounds = { kind: 'rect', rect };
  }

  /** 鼠标移动换算成视角旋转。 */
  look(dx: number, dy: number, sensitivity = 0.0022): void {
    this.yaw -= dx * sensitivity;
    this.pitch = clamp(this.pitch - dy * sensitivity, -1.15, 1.15);
  }

  update(dt: number, input: MoveInput, obstacles: readonly Obstacle[], boxes: readonly BoxObstacle[] = []): void {
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    const wish = new THREE.Vector3();
    if (input.forward) wish.add(forward);
    if (input.back) wish.sub(forward);
    if (input.right) wish.add(right);
    if (input.left) wish.sub(right);

    const speed = input.run ? RUN_SPEED : WALK_SPEED;
    if (wish.lengthSq() > 0) wish.normalize().multiplyScalar(speed);

    // 简单的速度阻尼，走起来不会像贴图一样瞬间启停
    const blend = 1 - Math.exp(-ACCELERATION * dt);
    this.velocity.lerp(wish, blend);

    this.position.addScaledVector(this.velocity, dt);
    this.position.y = 0;

    this.resolveCollisions(obstacles, boxes);

    const moving = this.velocity.length();
    this.bobPhase += moving * dt * 2.2;
    this.bobAmount += ((moving > 0.2 ? 1 : 0) - this.bobAmount) * blend;
  }

  private resolveCollisions(obstacles: readonly Obstacle[], boxes: readonly BoxObstacle[]): void {
    for (const obstacle of obstacles) {
      const dx = this.position.x - obstacle.x;
      const dz = this.position.z - obstacle.z;
      const minDistance = obstacle.radius + PLAYER_RADIUS;
      const distance = Math.hypot(dx, dz);
      if (distance < minDistance && distance > 1e-4) {
        const push = (minDistance - distance) / distance;
        this.position.x += dx * push;
        this.position.z += dz * push;
      } else if (distance <= 1e-4) {
        this.position.x += minDistance;
      }
    }

    for (const box of boxes) {
      const minX = box.minX - PLAYER_RADIUS;
      const maxX = box.maxX + PLAYER_RADIUS;
      const minZ = box.minZ - PLAYER_RADIUS;
      const maxZ = box.maxZ + PLAYER_RADIUS;
      const { x, z } = this.position;
      if (x <= minX || x >= maxX || z <= minZ || z >= maxZ) continue;

      const left = x - minX;
      const right = maxX - x;
      const back = z - minZ;
      const front = maxZ - z;
      const smallest = Math.min(left, right, back, front);
      if (smallest === left) this.position.x = minX;
      else if (smallest === right) this.position.x = maxX;
      else if (smallest === back) this.position.z = minZ;
      else this.position.z = maxZ;
    }

    if (this.bounds.kind === 'circle') {
      const distanceFromCenter = Math.hypot(this.position.x, this.position.z);
      if (distanceFromCenter > this.bounds.radius) {
        const scale = this.bounds.radius / distanceFromCenter;
        this.position.x *= scale;
        this.position.z *= scale;
      }
    } else {
      const { minX, maxX, minZ, maxZ } = this.bounds.rect;
      this.position.x = clamp(this.position.x, minX, maxX);
      this.position.z = clamp(this.position.z, minZ, maxZ);
    }
  }

  /** 把玩家状态写入相机，包含很轻的走路晃动。 */
  applyTo(camera: THREE.PerspectiveCamera): void {
    const bob = Math.sin(this.bobPhase * 2) * 0.022 * this.bobAmount;
    camera.position.set(this.position.x, EYE_HEIGHT + bob, this.position.z);
    camera.rotation.set(this.pitch, this.yaw, Math.sin(this.bobPhase) * 0.006 * this.bobAmount, 'YXZ');
  }

  /** 当前视线方向（世界坐标单位向量）。 */
  viewDirection(): THREE.Vector3 {
    return new THREE.Vector3(
      -Math.sin(this.yaw) * Math.cos(this.pitch),
      Math.sin(this.pitch),
      -Math.cos(this.yaw) * Math.cos(this.pitch),
    );
  }
}
