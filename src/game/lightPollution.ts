import { clamp } from '../core/astro';
import type { LocationId } from './locations';

export interface DynamicLightPollution {
  /** 对极限星等的额外损失 0–1.2 等 */
  magPenalty: number;
  /** 对天空辉光 / 深空反差的影响 0–1 */
  glow: number;
  /** 供 HUD 显示的来源说明 */
  label: string;
}

/**
 * 光害不是固定数字：远处城镇的灯光随深夜逐渐减弱，
 * 偶尔有车灯或营地照明扫过，天空辉光会缓慢抬升再退去。
 */
export class LightPollutionModel {
  private pulse = 0;
  private car = 0;
  private carTimer = 18;
  private carDuration = 0;

  update(
    dt: number,
    elapsed: number,
    location: LocationId,
    sqm: number,
    localHour: number,
    daylight: number,
    bortle: number,
    viirsPenalty: number,
  ): DynamicLightPollution {
    const step = Math.min(dt, 1);
    this.carTimer -= step;
    if (this.carTimer <= 0 && daylight < 0.35) {
      this.carDuration = 5 + Math.random() * 5;
      this.carTimer = 34 + Math.random() * 55;
    }
    if (this.carDuration > 0) {
      this.carDuration -= step;
      // 车灯扫过：平滑升起再落下，不瞬间闪变
      const phase = 1 - Math.max(0, this.carDuration) / 10;
      this.car = clamp(Math.sin(phase * Math.PI), 0, 1);
    } else {
      this.car = 0;
    }

    // 入夜后城镇照明较高，午夜之后陆续熄灭；黎明前又略回升
    const nightCurve =
      localHour < 19
        ? 0.35 + 0.45 * clamp((localHour - 16) / 3, 0, 1)
        : localHour < 24
          ? 0.8 - 0.35 * ((localHour - 19) / 5)
          : localHour < 3
            ? 0.45 - 0.2 * ((localHour - 24) / 3)
            : 0.25 + 0.4 * clamp((localHour - 3) / 3, 0, 1);
    const slowWave = 0.5 + 0.5 * Math.sin(elapsed * 0.045 + (location === 'desert' ? 1.7 : 0.4));
    const town = daylight > 0.35 ? 0 : clamp(nightCurve * (0.72 + 0.28 * slowWave), 0, 1);
    const baseScale = clamp((bortle - 2) / 6, 0.2, 1);
    const target = clamp(town * 0.5 * baseScale + this.car * 0.8 * baseScale, 0, 1);
    this.pulse += (target - this.pulse) * (1 - Math.exp(-step / 3.5));

    const magPenalty = this.pulse * (0.45 + viirsPenalty) +
      clamp((sqm - 21.8) * 1.6, -1.2, 0.6);
    const glow =
      clamp((21.9 - sqm) * 0.5 + viirsPenalty * 1.2, 0, 0.7) +
      this.pulse * 0.45;

    let label = '光害平稳';
    if (this.car > 0.3) label = '车灯掠过 · 天空短暂变亮';
    else if (town > 0.6 && baseScale > 0.45) label = '城镇光穹增强';
    else if (bortle <= 3) label = '暗夜 · 光害很低';

    return { magPenalty, glow: clamp(glow, 0, 1.15), label };
  }
}
