/**
 * 天象倒计时：把未来一年内的日月食、流星雨极大和行星冲日
 * 排成一条时间线，给玩家一个"接下来别错过什么"的提醒。
 */

import { toJulianDate } from '../core/astro';
import { angularSeparation, sunEquatorial } from '../core/moon';
import { planetEquatorial, type PlanetId } from '../core/planets';
import { LUNAR_ECLIPSES, SOLAR_ECLIPSES } from './eclipses';
import { METEOR_SHOWERS } from './events';

export type CountdownKind = 'lunar-eclipse' | 'solar-eclipse' | 'meteor' | 'opposition';

export interface CountdownEvent {
  id: string;
  kind: CountdownKind;
  title: string;
  detail: string;
  date: Date;
  /** 距离今天还有多少天，保留一位小数 */
  daysAway: number;
}

const DAY_MS = 86_400_000;

const LUNAR_NAMES = { Total: '月全食', Partial: '月偏食', Penumbral: '半影月食' } as const;
const SOLAR_NAMES = { Total: '日全食', Annular: '日环食', Partial: '日偏食', Hybrid: '全环食' } as const;

const PLANET_NAMES: Record<PlanetId, string> = {
  mars: '火星',
  jupiter: '木星',
  saturn: '土星',
};

function parseUtcDate(text: string): Date {
  const [year, month, day] = text.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day, 14, 0));
}

/** 下一次流星雨极大：按公历日期滚动到未来的那一年 */
function nextShowerPeak(month: number, day: number, from: Date): Date {
  const year = from.getUTCFullYear();
  let date = new Date(Date.UTC(year, month - 1, day, 14, 0));
  if (date.getTime() < from.getTime()) {
    date = new Date(Date.UTC(year + 1, month - 1, day, 14, 0));
  }
  return date;
}

/** 扫描未来 400 天，找出行星冲日（与太阳黄经差接近 180° 的局部极大） */
function findOppositions(from: Date, days = 400): CountdownEvent[] {
  const planets = Object.keys(PLANET_NAMES) as PlanetId[];
  const events: CountdownEvent[] = [];
  for (const planet of planets) {
    const elongations: number[] = [];
    for (let i = 0; i <= days; i += 1) {
      const date = new Date(from.getTime() + i * DAY_MS);
      const jd = toJulianDate(date);
      const sun = sunEquatorial(jd);
      const position = planetEquatorial(planet, jd);
      elongations.push(angularSeparation(sun.ra, sun.dec, position.ra, position.dec));
    }
    for (let i = 1; i < elongations.length - 1; i += 1) {
      const value = elongations[i];
      if (value > 168 && value >= elongations[i - 1] && value >= elongations[i + 1]) {
        const date = new Date(from.getTime() + i * DAY_MS);
        events.push({
          id: `opposition-${planet}-${date.toISOString().slice(0, 10)}`,
          kind: 'opposition',
          title: `${PLANET_NAMES[planet]}冲日`,
          detail: `与太阳相距约 ${value.toFixed(0)}°，日落时升起、整夜可见，视直径接近全年最大。`,
          date,
          daysAway: (date.getTime() - from.getTime()) / DAY_MS,
        });
      }
    }
  }
  return events;
}

/** 列出未来若干天内值得期待的天象，按时间排序 */
export function upcomingEvents(from: Date, withinDays = 400): CountdownEvent[] {
  const events: CountdownEvent[] = [];
  const limit = from.getTime() + withinDays * DAY_MS;
  const push = (event: CountdownEvent) => {
    if (event.date.getTime() <= from.getTime() || event.date.getTime() > limit) return;
    events.push(event);
  };

  for (const eclipse of LUNAR_ECLIPSES) {
    const date = parseUtcDate(eclipse.date);
    const parts: string[] = [LUNAR_NAMES[eclipse.type]];
    if (eclipse.magnitude !== null) parts.push(`食分 ${eclipse.magnitude.toFixed(2)}`);
    if (eclipse.duration) parts.push(`历时 ${eclipse.duration}`);
    parts.push(`可见地区（NASA）：${eclipse.visibility}`);
    push({
      id: `lunar-eclipse-${eclipse.date}`,
      kind: 'lunar-eclipse',
      title: LUNAR_NAMES[eclipse.type],
      detail: parts.join(' · '),
      date,
      daysAway: (date.getTime() - from.getTime()) / DAY_MS,
    });
  }

  for (const eclipse of SOLAR_ECLIPSES) {
    const date = parseUtcDate(eclipse.date);
    const parts: string[] = [SOLAR_NAMES[eclipse.type]];
    if (eclipse.magnitude !== null) parts.push(`食分 ${eclipse.magnitude.toFixed(2)}`);
    if (eclipse.duration) parts.push(`中心食 ${eclipse.duration}`);
    parts.push('注意：观测日食必须使用专业滤光片');
    push({
      id: `solar-eclipse-${eclipse.date}`,
      kind: 'solar-eclipse',
      title: SOLAR_NAMES[eclipse.type],
      detail: parts.join(' · '),
      date,
      daysAway: (date.getTime() - from.getTime()) / DAY_MS,
    });
  }

  for (const shower of METEOR_SHOWERS) {
    const date = nextShowerPeak(shower.month, shower.day, from);
    push({
      id: `meteor-${shower.id}-${date.getUTCFullYear()}`,
      kind: 'meteor',
      title: `${shower.name}极大`,
      detail: `${shower.detail} 极大夜前后两天都值得守在相机旁。`,
      date,
      daysAway: (date.getTime() - from.getTime()) / DAY_MS,
    });
  }

  events.push(...findOppositions(from, withinDays));
  events.sort((a, b) => a.date.getTime() - b.date.getTime());
  return events;
}

/** 最近的天象，用于开局提醒 */
export function nearestEvent(from: Date, withinDays = 30): CountdownEvent | null {
  return upcomingEvents(from, withinDays)[0] ?? null;
}

export function formatCountdown(days: number): string {
  if (days < 1) {
    const hours = Math.max(1, Math.round(days * 24));
    return `${hours} 小时后`;
  }
  if (days < 45) return `${Math.round(days)} 天后`;
  return `${(days / 30.4).toFixed(1)} 个月后`;
}
