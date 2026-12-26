/**
 * 光轴校准小游戏：星点偏离视场中心，玩家依次拧三个螺丝把它拉回中心。
 * 校准得越接近中心，效果越好。
 */

import { closeDialog, openDialog } from './panels';

export interface CollimationResult {
  offsetPx: number;
  perfect: boolean;
}

const TOLERANCE = 4;
const PERFECT = 2.6;
const STEP = 5.5;

/** 三个螺丝各自把星点拉向的方向（屏幕坐标，向上为负） */
const SCREWS: ReadonlyArray<{ label: string; angle: number; hint: string }> = [
  { label: 'A', angle: -90, hint: '向上拉' },
  { label: 'B', angle: 150, hint: '向左下拉' },
  { label: 'C', angle: 30, hint: '向右下拉' },
];

function node<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

export function openCollimation(onFinish: (result: CollimationResult) => void): void {
  openDialog('光轴校准', (body) => {
    const intro = node(
      'p',
      'laptop-note',
      '星点被拉成了偏离中心的小光斑。拧动三个螺丝，让它回到十字中心。每次拧动都会把星点朝螺丝方向拉动一小段，越接近中心成像越锐利。',
    );

    const stage = node('div', 'collim-stage');
    const reticleH = node('div', 'collim-line horizontal');
    const reticleV = node('div', 'collim-line vertical');
    const star = node('div', 'collim-star');
    const ring = node('div', 'collim-ring');
    stage.append(ring, reticleH, reticleV, star);

    // 随机初始偏离：方向随机，距离 34–62 px
    const angle = Math.random() * Math.PI * 2;
    const distance = 34 + Math.random() * 28;
    let x = Math.cos(angle) * distance;
    let y = Math.sin(angle) * distance;

    const readout = node('p', 'collim-readout', '');
    const sync = () => {
      star.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
      const offset = Math.hypot(x, y);
      const quality =
        offset <= PERFECT ? '完美' : offset <= TOLERANCE ? '可以收工' : offset <= 12 ? '还在偏' : '偏得很明显';
      readout.textContent = `偏差 ${(offset / 10).toFixed(2)}′ · ${quality}`;
      readout.classList.toggle('good', offset <= TOLERANCE);
      finish.disabled = offset > TOLERANCE;
    };

    const screws = node('div', 'collim-screws');
    for (const screw of SCREWS) {
      const button = node('button', 'chip', `${screw.label} 螺丝 · ${screw.hint}`);
      button.type = 'button';
      button.addEventListener('click', () => {
        const rad = (screw.angle * Math.PI) / 180;
        x += Math.cos(rad) * STEP;
        y += Math.sin(rad) * STEP;
        const offset = Math.hypot(x, y);
        if (offset > 110) {
          // 拉过头冲出视场：直接按当前偏离结算，避免无限乱拧
          x *= 110 / offset;
          y *= 110 / offset;
        }
        sync();
      });
      screws.append(button);
    }

    const reset = node('button', 'chip', '重新开始');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      const a = Math.random() * Math.PI * 2;
      const d = 34 + Math.random() * 28;
      x = Math.cos(a) * d;
      y = Math.sin(a) * d;
      sync();
    });

    const finish = node('button', 'chip buy', '完成校准');
    finish.type = 'button';
    finish.disabled = true;
    finish.addEventListener('click', () => {
      const offsetPx = Math.hypot(x, y);
      closeDialog();
      onFinish({ offsetPx, perfect: offsetPx <= PERFECT });
    });

    const actions = node('div', 'chip-row');
    actions.append(reset, finish);

    body.append(intro, stage, readout, screws, actions);
    sync();
  });
}

export { TOLERANCE as COLLIMATION_TOLERANCE, PERFECT as COLLIMATION_PERFECT };
