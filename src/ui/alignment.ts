import { clamp } from '../core/astro';

export type AlignmentMode = 'level' | 'polar' | 'finder';

export interface AlignmentOptions {
  mode: AlignmentMode;
  hint: string;
  /** 初始偏离中心的距离（相对半径），0.55 表示刚开始完全没对准 */
  startDistance?: number;
  onResult(quality: number): void;
}

const SIZE = 244;

const MODE_COLOR: Record<AlignmentMode, string> = {
  level: '#8fe3b4',
  polar: '#9ec2ff',
  finder: '#ffc98a',
};

/**
 * 简易校准小游戏：把一个代表气泡 / 北极星 / 十字的圆点拖到中心圈里。
 * 宽松的容差让人能调准，但要随手一拖还是会差一点。
 */
export class AlignmentGame {
  readonly element: HTMLDivElement;

  private readonly canvas = document.createElement('canvas');
  private readonly readout = document.createElement('div');
  private readonly ctx: CanvasRenderingContext2D | null;

  private readonly startDistance: number;
  private knobX: number;
  private knobY: number;
  private dragging = false;

  constructor(private readonly options: AlignmentOptions) {
    this.startDistance = options.startDistance ?? 0.58;

    const angle = Math.random() * Math.PI * 2;
    this.knobX = Math.cos(angle) * this.startDistance;
    this.knobY = Math.sin(angle) * this.startDistance;

    this.element = document.createElement('div');
    this.element.className = 'align';

    const hint = document.createElement('p');
    hint.className = 'align-hint';
    hint.textContent = options.hint;
    this.element.append(hint);

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = SIZE * ratio;
    this.canvas.height = SIZE * ratio;
    this.canvas.style.width = `${SIZE}px`;
    this.canvas.style.height = `${SIZE}px`;
    this.canvas.className = 'align-canvas';
    this.element.append(this.canvas);

    this.readout.className = 'align-readout';
    this.element.append(this.readout);

    this.ctx = this.canvas.getContext('2d');
    if (this.ctx) {
      this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    this.canvas.addEventListener('pointerdown', (event) => {
      this.canvas.setPointerCapture(event.pointerId);
      this.dragging = true;
      this.moveTo(event);
    });
    this.canvas.addEventListener('pointermove', (event) => {
      if (this.dragging) this.moveTo(event);
    });
    const release = (event: PointerEvent) => {
      if (!this.dragging) return;
      this.dragging = false;
      this.canvas.releasePointerCapture(event.pointerId);
      this.options.onResult(this.quality());
    };
    this.canvas.addEventListener('pointerup', release);
    this.canvas.addEventListener('pointercancel', release);

    this.render();
  }

  /** 用已保存的校准质量还原圆点位置。 */
  setValue(quality: number): void {
    const distance = (1 - clamp(quality, 0, 1)) * this.startDistance;
    this.knobX = distance;
    this.knobY = 0;
    this.render();
  }

  quality(): number {
    const distance = Math.hypot(this.knobX, this.knobY);
    if (distance < 0.05) return 1;
    return clamp(1 - distance / this.startDistance, 0, 1);
  }

  private moveTo(event: PointerEvent): void {
    const rect = this.canvas.getBoundingClientRect();
    const radius = rect.width / 2;
    let x = (event.clientX - rect.left - radius) / radius;
    let y = (event.clientY - rect.top - radius) / radius;
    const distance = Math.hypot(x, y);
    if (distance > 1) {
      x /= distance;
      y /= distance;
    }
    this.knobX = x;
    this.knobY = y;
    this.render();
  }

  private render(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const radius = SIZE / 2;
    const color = MODE_COLOR[this.options.mode];

    ctx.clearRect(0, 0, SIZE, SIZE);

    const background = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius);
    background.addColorStop(0, 'rgba(28, 38, 56, 0.95)');
    background.addColorStop(1, 'rgba(10, 14, 22, 0.95)');
    ctx.fillStyle = background;
    ctx.beginPath();
    ctx.arc(radius, radius, radius - 2, 0, Math.PI * 2);
    ctx.fill();

    // 同心参考圈
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
    ctx.lineWidth = 1;
    for (const scale of [0.33, 0.66]) {
      ctx.beginPath();
      ctx.arc(radius, radius, radius * scale, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 十字线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.moveTo(radius, 8);
    ctx.lineTo(radius, SIZE - 8);
    ctx.moveTo(8, radius);
    ctx.lineTo(SIZE - 8, radius);
    ctx.stroke();

    // 中心容差圈
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(radius, radius, radius * 0.17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    const knobX = radius + this.knobX * radius;
    const knobY = radius + this.knobY * radius;

    ctx.save();
    ctx.translate(knobX, knobY);
    if (this.options.mode === 'finder') {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(-4, 0);
      ctx.moveTo(4, 0);
      ctx.lineTo(12, 0);
      ctx.moveTo(0, -12);
      ctx.lineTo(0, -4);
      ctx.moveTo(0, 4);
      ctx.lineTo(0, 12);
      ctx.stroke();
    } else if (this.options.mode === 'polar') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const a = (i / 4) * Math.PI * 2;
        ctx.moveTo(Math.cos(a) * 9, Math.sin(a) * 9);
        ctx.lineTo(Math.cos(a) * 18, Math.sin(a) * 18);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else {
      const gradient = ctx.createRadialGradient(-4, -4, 1, 0, 0, 15);
      gradient.addColorStop(0, '#f2fffa');
      gradient.addColorStop(0.6, color);
      gradient.addColorStop(1, 'rgba(120, 220, 170, 0.35)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();

    const percent = Math.round(this.quality() * 100);
    this.readout.textContent = this.dragging
      ? `对准中… ${percent}%`
      : percent > 88
        ? `校准完成 · ${percent}%`
        : `对准度 ${percent}% · 拖到中心圈`;
    this.readout.classList.toggle('good', percent > 88);
  }
}
