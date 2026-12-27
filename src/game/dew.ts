/**
 * 结露与除露带。
 *
 * 镜面温度贴近露点时，水汽会在物镜 / 目镜上凝成一层雾，星点变糊、
 * 极限星等下降。除露带是一圈低功率加热带，通电后几分钟把露水烤干。
 * 结露速度由实时天气的露点差、湿度与风速决定，没有实时数据时用离线近似。
 */

import type { WeatherInfo } from './weather';

export const DEW_HEATER = {
  id: 'dewHeater',
  name: '除露带',
  price: 1600,
  description:
    '绕在物镜前端的加热带：夜间水汽接近露点时按 H 通电，几十秒内把镜面薄雾烤干；不通电时结露会压暗星等、糊掉星点。',
} as const;

export function dewLabel(level: number): string {
  if (level < 0.08) return '无结露';
  if (level < 0.3) return '轻微起雾';
  if (level < 0.62) return '镜面结露';
  return '严重结露';
}

/** 温度 - 露点越小、湿度越高、风越小，越容易结露 */
export function dewRisk(weather: WeatherInfo, daylight = 0): number {
  const humidity = weather.humidity ?? 62;
  const temperature = weather.temperatureC ?? 8;
  const dewPoint = weather.dewPointC ?? temperature - 4;
  const wind = weather.windKmh ?? 8;
  const spread = Math.max(0, temperature - dewPoint);
  const spreadFactor = Math.max(0, Math.min(1, (7 - spread) / 7));
  const humidityFactor = Math.max(0, Math.min(1, (humidity - 35) / 60));
  const windFactor = Math.max(0.25, 1 - wind / 60);
  return Math.max(0, Math.min(1, spreadFactor * humidityFactor * windFactor * (1 - daylight * 0.8)));
}

export class DewMonitor {
  private level = 0;
  private heaterOn = false;
  private risk = 0;

  setHeater(on: boolean): void {
    this.heaterOn = on;
  }

  isHeaterOn(): boolean {
    return this.heaterOn;
  }

  currentRisk(): number {
    return this.risk;
  }

  /** 0 干燥 – 1 镜面全是露水 */
  amount(): number {
    return this.level;
  }

  label(): string {
    return dewLabel(this.level);
  }

  /** 结露对画面模糊与星等的惩罚 */
  penalty(): number {
    return this.level * 1.7;
  }

  update(dt: number, weather: WeatherInfo, daylight = 0): void {
    this.risk = dewRisk(weather, daylight);
    if (this.heaterOn) {
      // 加热带通电：露水消退，同时不会因为露点差一直很高而反复起雾
      this.level = Math.max(0, this.level - dt * 0.055);
      return;
    }
    const buildUp = this.risk * (0.014 + this.risk * 0.014);
    const dryOut = (1 - this.risk) * 0.006 + daylight * 0.01;
    this.level = Math.max(0, Math.min(1, this.level + dt * (buildUp - dryOut)));
  }

  reset(): void {
    this.level = 0;
  }
}
