/**
 * 长期观测统计。
 *
 * 全部从观测日志现算，不额外占存档字段：每晚首末记录的时间差当作当晚观测时长
 * （上下限 10 分钟 – 6 小时），再汇总成月度柱状图、目标类型分布、站点分布、
 * 照片评级、最佳夜晚与连续观测天数。日志被裁剪到最近 60 条时统计也随之收敛。
 */

import type { LogEntry } from './session';

export interface MonthStat {
  key: string;
  label: string;
  year: number;
  month: number;
  entries: number;
  photos: number;
  hours: number;
  nights: number;
}

export interface NightStat {
  date: string;
  entries: number;
  photos: number;
  hours: number;
}

export interface ObservationStats {
  totalEntries: number;
  photoCount: number;
  totalFrames: number;
  estimatedHours: number;
  nightCount: number;
  uniqueTargets: number;
  kinds: Array<{ label: string; count: number }>;
  sites: Array<{ label: string; count: number }>;
  grades: Array<{ label: string; count: number }>;
  months: MonthStat[];
  bestNight: NightStat | null;
  streakDays: number;
  meteors: number;
  fireballs: number;
}

function dateKey(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function isPhoto(entry: LogEntry): boolean {
  return entry.targetId.startsWith('photo-') || entry.kind === '星空照片';
}

function countBy(values: string[]): Array<{ label: string; count: number }> {
  const map = new Map<string, number>();
  for (const value of values) map.set(value, (map.get(value) ?? 0) + 1);
  return [...map.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

export function buildStatistics(entries: readonly LogEntry[], now = new Date()): ObservationStats {
  const nights = new Map<string, { times: number[]; photos: number; entries: number }>();
  const kinds: string[] = [];
  const sites: string[] = [];
  const grades: string[] = [];
  const targets = new Set<string>();
  let photoCount = 0;
  let totalFrames = 0;
  let meteors = 0;
  let fireballs = 0;

  for (const entry of entries) {
    const time = Date.parse(entry.isoTime);
    if (!Number.isFinite(time)) continue;
    const key = dateKey(new Date(time));
    const night = nights.get(key) ?? { times: [], photos: 0, entries: 0 };
    night.times.push(time);
    night.entries += 1;
    kinds.push(entry.kind || '其他');
    sites.push(entry.site || '未知地点');
    targets.add(entry.targetId);
    if (isPhoto(entry)) {
      night.photos += 1;
      photoCount += 1;
      totalFrames += entry.frames ?? 1;
      if (entry.grade) grades.push(entry.grade);
      meteors += entry.meteors ?? 0;
      fireballs += entry.fireballs ?? 0;
    }
    nights.set(key, night);
  }

  const nightStats: NightStat[] = [...nights.entries()].map(([date, night]) => {
    night.times.sort((a, b) => a - b);
    const span = night.times.length > 1 ? (night.times[night.times.length - 1] - night.times[0]) / 3_600_000 : 0.25;
    return {
      date,
      entries: night.entries,
      photos: night.photos,
      hours: Math.max(0.17, Math.min(6, span || 0.25)),
    };
  });

  // 最近 12 个自然月，没有记录的月份也保留，柱状图才看得出断档
  const months: MonthStat[] = [];
  const monthIndex = new Map<string, MonthStat>();
  for (let offset = 11; offset >= 0; offset -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const month: MonthStat = {
      key,
      label: `${date.getMonth() + 1}月`,
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      entries: 0,
      photos: 0,
      hours: 0,
      nights: 0,
    };
    months.push(month);
    monthIndex.set(key, month);
  }
  for (const night of nightStats) {
    const month = monthIndex.get(night.date.slice(0, 7));
    if (!month) continue;
    month.entries += night.entries;
    month.photos += night.photos;
    month.hours += night.hours;
    month.nights += 1;
  }

  const activeNights = new Set(nightStats.map((night) => night.date));
  let streakDays = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // 今天还没观测时从昨天起算，不打断连续记录
  if (!activeNights.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (activeNights.has(dateKey(cursor)) && streakDays < 3660) {
    streakDays += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const bestNight = nightStats.reduce<NightStat | null>(
    (best, night) =>
      !best || night.entries > best.entries || (night.entries === best.entries && night.hours > best.hours)
        ? night
        : best,
    null,
  );

  return {
    totalEntries: entries.length,
    photoCount,
    totalFrames,
    estimatedHours: nightStats.reduce((sum, night) => sum + night.hours, 0),
    nightCount: nightStats.length,
    uniqueTargets: targets.size,
    kinds: countBy(kinds),
    sites: countBy(sites),
    grades: countBy(grades),
    months,
    bestNight,
    streakDays,
    meteors,
    fireballs,
  };
}
