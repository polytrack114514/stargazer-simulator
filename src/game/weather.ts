import type { LocationId } from './locations';

export interface WeatherInfo {
  /** 云量 0–1 */
  cloud: number;
  /** 视宁度 1（很差）– 5（极佳） */
  seeing: number;
  /** 大气透明度 0–1 */
  transparency: number;
  cloudLabel: string;
  seeingLabel: string;
}

function hash(text: string): number {
  let value = 2_166_136_261;
  for (let i = 0; i < text.length; i += 1) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16_777_619);
  }
  return Math.abs(value);
}

function cloudText(cloud: number): string {
  if (cloud < 0.15) return '晴朗';
  if (cloud < 0.35) return '少云';
  if (cloud < 0.6) return '多云';
  if (cloud < 0.8) return '阴天';
  return '浓云';
}

const SEEING_LABELS = ['', '很差', '较差', '一般', '良好', '极佳'];

/** 按地点和时刻生成天气：同一天同一个小时结果稳定，方便对照星图安排观测。 */
export function weatherAt(location: LocationId, time: Date): WeatherInfo {
  const pad = (n: number) => String(n).padStart(2, '0');
  const dayKey = `${location}-${time.getFullYear()}-${pad(time.getMonth() + 1)}-${pad(time.getDate())}`;
  const hour = time.getHours() + time.getMinutes() / 60;
  const seed = hash(dayKey);

  // 平方后偏向低云量，晴朗夜晚更多一些；每小时再叠加一点变化
  const raw = (seed % 1000) / 1000;
  const hourSeed = (hash(`${dayKey}-${Math.floor(hour)}`) % 1000) / 1000;
  const wave = 0.5 + 0.5 * Math.sin(hour * 0.55 + (seed % 17));
  const rawCloud = 0.04 + 0.42 * raw * raw + 0.22 * (hourSeed - 0.5) + 0.08 * wave;
  // 荒漠终年干燥，云量明显更少
  const cloud = Math.max(0, Math.min(1, location === 'desert' ? rawCloud * 0.45 : rawCloud));

  const seeingSeed = hash(`${dayKey}-seeing`);
  const baseSeeing = 1 + ((seeingSeed + Math.floor(hour / 6) * 2) % 5);
  // 荒漠大气干燥稳定，视宁度至少是「一般」
  const seeing = location === 'desert' ? Math.min(5, Math.max(3, baseSeeing)) : baseSeeing;

  return {
    cloud,
    seeing,
    transparency: Math.max(0.1, 1 - cloud * 0.75),
    cloudLabel: cloudText(cloud),
    seeingLabel: SEEING_LABELS[seeing],
  };
}
