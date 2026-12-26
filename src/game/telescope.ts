import { DEG, RAD, clamp } from '../core/astro';
import type { Eyepiece } from '../core/optics';

export const EYEPIECES: readonly Eyepiece[] = [
  { focalLengthMm: 25, apparentFovDeg: 52 },
  { focalLengthMm: 10, apparentFovDeg: 52 },
];

/** 寻星镜视场，比主镜宽得多，用来做粗对准。 */
export const FINDER_FOV_DEG = 6;

export function directionFromAltAz(altitude: number, azimuth: number): [number, number, number] {
  const alt = altitude * DEG;
  const az = azimuth * DEG;
  const cosAlt = Math.cos(alt);
  return [cosAlt * Math.sin(az), Math.sin(alt), -cosAlt * Math.cos(az)];
}

export function altAzFromDirection(x: number, y: number, z: number): { altitude: number; azimuth: number } {
  const length = Math.hypot(x, y, z) || 1;
  const altitude = Math.asin(clamp(y / length, -1, 1)) * RAD;
  const azimuth = ((Math.atan2(x, -z) * RAD) % 360 + 360) % 360;
  return { altitude, azimuth };
}

/** 用 yaw / pitch（度）表示望远镜指向，与相机 YXZ 旋转一致。 */
export function yawPitchToDirection(yawDeg: number, pitchDeg: number): [number, number, number] {
  const yaw = yawDeg * DEG;
  const pitch = pitchDeg * DEG;
  const cosPitch = Math.cos(pitch);
  return [-Math.sin(yaw) * cosPitch, Math.sin(pitch), -Math.cos(yaw) * cosPitch];
}

export function directionToYawPitch(x: number, y: number, z: number): { yaw: number; pitch: number } {
  const length = Math.hypot(x, y, z) || 1;
  return {
    yaw: Math.atan2(-x, -z) * RAD,
    pitch: Math.asin(clamp(y / length, -1, 1)) * RAD,
  };
}

/** 两个方向之间的夹角（度）。 */
export function angleBetween(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
): number {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  return Math.acos(clamp(dot, -1, 1)) * RAD;
}

/**
 * 赤道仪：只负责"指向"这一件事。
 * 装配由自动流程完成，所以这里只需要保存当前的 yaw / pitch。
 */
export class TelescopeMount {
  /** 目标指向，度 */
  aimYaw = 0;
  aimPitch = 35;

  pointing(): [number, number, number] {
    return yawPitchToDirection(this.aimYaw, this.aimPitch);
  }

  slew(dYawDeg: number, dPitchDeg: number): void {
    this.aimYaw += dYawDeg;
    this.aimPitch = clamp(this.aimPitch + dPitchDeg, -8, 89.5);
  }
}
