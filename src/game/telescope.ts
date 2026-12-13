import { DEG, RAD, clamp } from '../core/astro';
import type { Eyepiece } from '../core/optics';

/** 装配质量，0 表示完全没做，1 表示调到最好。 */
export interface Setup {
  /** 三脚架调平 */
  level: number;
  /** 赤经轴配重平衡 */
  balance: number;
  /** 极轴对准 */
  polar: number;
  /** 寻星镜同轴校准 */
  finder: number;
}

export interface AlignmentStep {
  key: keyof Setup;
  title: string;
  hint: string;
}

export const ALIGNMENT_STEPS: readonly AlignmentStep[] = [
  {
    key: 'level',
    title: '调平三脚架',
    hint: '拖动气泡进入中心圈。脚架不平时，赤道仪的刻度全部失真。',
  },
  {
    key: 'polar',
    title: '极轴对准',
    hint: '把北极星拖到极轴镜十字中心。偏得越多，跟踪时目标漂移越快。',
  },
  {
    key: 'finder',
    title: '校准寻星镜',
    hint: '让寻星镜的十字对准主镜视野中心，之后找星就靠它了。',
  },
];

export const MAIN_OPTICS = { apertureMm: 150, focalLengthMm: 1200 } as const;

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
 * 赤道仪。只负责"指向"这一件事：
 * 装配误差变成一个固定的指向偏差，配重不平衡变成持续漂移，
 * 玩家必须自己拖着镜筒把它修回来。
 */
export class TelescopeMount {
  setup: Setup = { level: 0, balance: 0, polar: 0, finder: 0 };

  /** 目标指向（玩家操作的部分），度 */
  aimYaw = 0;
  aimPitch = 35;

  /** 装配误差造成的固定指向偏差，度 */
  private errorYaw = 0;
  private errorPitch = 0;

  /** 配重不平衡造成的持续漂移，度/秒 */
  private driftYaw = 0;
  private driftPitch = 0;

  constructor(seed = Math.random) {
    this.refresh(seed);
  }

  /** 装配质量变化后重新摇一次误差。 */
  refresh(random: () => number = Math.random): void {
    const magnitude = this.pointingErrorDeg();
    const angle = random() * Math.PI * 2;
    const cosPitch = Math.max(Math.cos(this.aimPitch * DEG), 0.25);
    this.errorYaw = (magnitude * Math.sin(angle)) / cosPitch;
    this.errorPitch = magnitude * Math.cos(angle);

    const drift = this.driftDegPerSec();
    const driftAngle = random() * Math.PI * 2;
    this.driftYaw = drift * Math.sin(driftAngle);
    this.driftPitch = drift * Math.cos(driftAngle);
  }

  /** 未校准项越多，指向误差越大。 */
  pointingErrorDeg(): number {
    return 2.6 * (1 - this.setup.polar) + 1.1 * (1 - this.setup.finder) + 0.6 * (1 - this.setup.level);
  }

  /** 配重越不平衡，目标漂出视野的速度越快。 */
  driftDegPerSec(): number {
    return 0.05 * (1 - this.setup.balance);
  }

  /** 实际指向 = 玩家拨动的方向 + 装配误差。 */
  pointing(): [number, number, number] {
    return yawPitchToDirection(this.aimYaw + this.errorYaw, this.aimPitch + this.errorPitch);
  }

  aimingAt(altitude: number, azimuth: number): void {
    this.aimYaw = -azimuth;
    this.aimPitch = clamp(altitude, -10, 89);
  }

  slew(dYawDeg: number, dPitchDeg: number): void {
    this.aimYaw += dYawDeg;
    this.aimPitch = clamp(this.aimPitch + dPitchDeg, -8, 89.5);
  }

  /** 让目标漂移，玩家需要不断修正。 */
  tick(dt: number): void {
    this.aimYaw += this.driftYaw * dt;
    this.aimPitch = clamp(this.aimPitch + this.driftPitch * dt, -8, 89.5);
  }

  /** 当前误差折算成"偏离视场中心的角分"，用于面板文字。 */
  errorArcmin(): number {
    return this.pointingErrorDeg() * 60;
  }

  get assembled(): boolean {
    return this.setup.level > 0.85 && this.setup.polar > 0.85 && this.setup.finder > 0.85;
  }

  get calibrated(): boolean {
    return this.assembled && this.setup.balance > 0.75;
  }
}
