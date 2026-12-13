import { resolveOptics, type Eyepiece, type Telescope } from '../core/optics';

export interface HudCallbacks {
  onLocationChange(latitude: number, longitude: number): void;
  onTimeChange(date: Date): void;
  onSpeedChange(speed: number): void;
  onOpticsChange(telescope: Telescope, eyepiece: Eyepiece): void;
}

export interface HudState {
  latitude: number;
  longitude: number;
  time: Date;
  speed: number;
  telescope: Telescope;
  eyepiece: Eyepiece;
}

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`缺少界面元素 #${id}`);
  return element as T;
}

function readNumber(input: HTMLInputElement, fallback: number): number {
  const value = Number(input.value);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

/** 把 Date 格式化成 <input type="datetime-local"> 需要的本地时间字符串。 */
function toLocalInputValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return [
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`,
  ].join('T');
}

/** 左侧控制面板：观测点、时间、设备参数与实时读数。 */
export class Hud {
  private readonly latitude = byId<HTMLInputElement>('latitude');
  private readonly longitude = byId<HTMLInputElement>('longitude');
  private readonly time = byId<HTMLInputElement>('time');
  private readonly speedButtons = Array.from(
    byId<HTMLDivElement>('speed').querySelectorAll<HTMLButtonElement>('button'),
  );
  private readonly aperture = byId<HTMLInputElement>('aperture');
  private readonly focal = byId<HTMLInputElement>('focal');
  private readonly eyepiece = byId<HTMLInputElement>('eyepiece');
  private readonly afov = byId<HTMLInputElement>('afov');
  private readonly status = byId<HTMLDivElement>('status');

  constructor(
    private readonly callbacks: HudCallbacks,
    state: HudState,
  ) {
    this.latitude.value = state.latitude.toFixed(2);
    this.longitude.value = state.longitude.toFixed(2);
    this.aperture.value = String(state.telescope.apertureMm);
    this.focal.value = String(state.telescope.focalLengthMm);
    this.eyepiece.value = String(state.eyepiece.focalLengthMm);
    this.afov.value = String(state.eyepiece.apparentFovDeg);

    this.setTime(state.time);
    this.setSpeed(state.speed);
    this.renderOptics();

    this.latitude.addEventListener('input', () => {
      this.callbacks.onLocationChange(this.readLatitude(), this.readLongitude());
    });
    this.longitude.addEventListener('input', () => {
      this.callbacks.onLocationChange(this.readLatitude(), this.readLongitude());
    });

    this.time.addEventListener('input', () => {
      const parsed = new Date(this.time.value);
      if (!Number.isNaN(parsed.getTime())) this.callbacks.onTimeChange(parsed);
    });

    for (const button of this.speedButtons) {
      button.addEventListener('click', () => {
        const speed = Number(button.dataset.speed ?? 1);
        this.setSpeed(speed);
        this.callbacks.onSpeedChange(speed);
      });
    }

    byId<HTMLButtonElement>('now').addEventListener('click', () => {
      const now = new Date();
      this.setTime(now);
      this.callbacks.onTimeChange(now);
    });

    for (const input of [this.aperture, this.focal, this.eyepiece, this.afov]) {
      input.addEventListener('input', () => {
        this.renderOptics();
        this.callbacks.onOpticsChange(this.readTelescope(), this.readEyepiece());
      });
    }
  }

  readLatitude(): number {
    const value = Number(this.latitude.value);
    return Number.isFinite(value) ? Math.max(-89.5, Math.min(89.5, value)) : 26.7;
  }

  readLongitude(): number {
    const value = Number(this.longitude.value);
    return Number.isFinite(value) ? Math.max(-180, Math.min(180, value)) : 100.03;
  }

  readTelescope(): Telescope {
    return {
      apertureMm: readNumber(this.aperture, 150),
      focalLengthMm: readNumber(this.focal, 1200),
    };
  }

  readEyepiece(): Eyepiece {
    return {
      focalLengthMm: readNumber(this.eyepiece, 25),
      apparentFovDeg: readNumber(this.afov, 52),
    };
  }

  /** 跟随模拟时钟刷新输入框，但不打断正在编辑的用户。 */
  setTime(date: Date): void {
    if (document.activeElement === this.time) return;
    this.time.value = toLocalInputValue(date);
  }

  setSpeed(speed: number): void {
    for (const button of this.speedButtons) {
      button.classList.toggle('active', Number(button.dataset.speed) === speed);
    }
  }

  setStatus(message: string): void {
    this.status.textContent = message;
  }

  private renderOptics(): void {
    const optics = resolveOptics(this.readTelescope(), this.readEyepiece());
    const set = (id: string, text: string) => {
      byId<HTMLSpanElement>(id).textContent = text;
    };

    set('out-mag', `${optics.magnification.toFixed(0)}×`);
    set('out-fov', `${optics.trueFovDeg.toFixed(2)}°`);
    set('out-pupil', `${optics.exitPupilMm.toFixed(1)} mm`);
    set('out-limit', optics.limitingMagnitude.toFixed(1));
    set('out-dawes', `${optics.dawesLimitArcsec.toFixed(2)}″`);
    set('out-grasp', `${optics.lightGrasp.toFixed(0)}×`);
  }
}
