import { clamp } from '../core/astro';

/** 照明状态：关、观星红光、普通白光 */
export type LightMode = 'off' | 'red' | 'white';

const CYCLE: readonly LightMode[] = ['off', 'red', 'white'];

export const LIGHT_MODE_LABEL: Record<LightMode, string> = {
  off: '关闭',
  red: '红光',
  white: '白光',
};

/**
 * 人眼暗适应模型：从亮处进入黑暗后需要一段时间才能看到暗星，
 * 白光会迅速破坏暗适应，红光只造成轻微损失。
 */
export class DarkAdaptation {
  /** 0 完全明适应，1 完全暗适应 */
  level = 0.38;
  lightMode: LightMode = 'off';

  cycleLight(): LightMode {
    this.lightMode = CYCLE[(CYCLE.indexOf(this.lightMode) + 1) % CYCLE.length];
    return this.lightMode;
  }

  /** 按真实帧时间推进，不受模式切换影响。 */
  update(dt: number, daylight: number): void {
    const exposure =
      this.lightMode === 'white' ? 1 : this.lightMode === 'red' ? 0.26 : 0;
    const target =
      daylight > 0.35 ? 0.05 : clamp(1 - exposure * 1.08, 0.05, 1);
    const tau =
      target > this.level
        ? 24
        : this.lightMode === 'white'
          ? 2.4
          : this.lightMode === 'red'
            ? 6
            : daylight > 0.35
              ? 5
              : 9;
    this.level += (target - this.level) * (1 - Math.exp(-Math.min(dt, 1) / tau));
  }

  /** 暗适应不足时损失的肉眼星等。 */
  get magnitudePenalty(): number {
    return (1 - this.level) * 3.1;
  }
}
