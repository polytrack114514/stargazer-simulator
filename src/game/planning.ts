/**
 * 今晚观测计划：结合当前地点、实时光照、月相与天气，
 * 在未来 12 小时里挑出适合观测的目标和最佳时段。
 */

import { equatorialToHorizontal, localSiderealTime, toJulianDate } from '../core/astro';
import { moonState, sunEquatorial } from '../core/moon';
import { planetState, type PlanetId } from '../core/planets';
import { TARGETS, kindLabel, type SkyTarget } from './targets';
import type { WeatherInfo } from './weather';

export interface PlanItem {
  targetId: string;
  name: string;
  kind: string;
  magnitude: number;
  /** 该时间段内最高地平高度（度） */
  maxAltitude: number;
  /** 最佳观测时刻 */
  bestTime: Date;
  /** 可观测区间（地平高度 ≥ 15° 且天空够暗） */
  startTime: Date | null;
  endTime: Date | null;
  /** 最佳时刻所在方位 */
  direction: string;
  score: number;
  note: string;
}

export interface NightPlan {
  windowStart: Date;
  windowEnd: Date;
  /** 天黑时段（太阳高度 < -6°） */
  darkStart: Date | null;
  darkEnd: Date | null;
  items: PlanItem[];
  moon: { phase: number; text: string; note: string };
  weather: string;
}

const DIRECTIONS = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];

function directionName(azimuth: number): string {
  const index = Math.round((((azimuth % 360) + 360) % 360) / 45) % 8;
  return DIRECTIONS[index];
}

function formatClock(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function formatPlanTime(date: Date): string {
  return formatClock(date);
}

function positionAt(target: SkyTarget, date: Date, latitude: number, longitude: number): { altitude: number; azimuth: number } | null {
  const jd = toJulianDate(date);
  const lst = localSiderealTime(jd, longitude);
  let ra = target.ra;
  let dec = target.dec;
  if (target.kind === 'moon') {
    const moon = moonState(jd);
    ra = moon.ra;
    dec = moon.dec;
  } else if (target.kind === 'planet') {
    const planet = planetState(target.id as PlanetId, jd);
    ra = planet.ra;
    dec = planet.dec;
  }
  if (!Number.isFinite(ra) || !Number.isFinite(dec)) return null;
  const horizontal = equatorialToHorizontal(ra, dec, lst, latitude);
  return { altitude: horizontal.altitude, azimuth: horizontal.azimuth };
}

export function buildTonightPlan(
  now: Date,
  latitude: number,
  longitude: number,
  weather: WeatherInfo,
): NightPlan {
  const windowStart = new Date(now);
  const windowEnd = new Date(now.getTime() + 12 * 3_600_000);
  const steps = 48; // 每 15 分钟采样一次
  const stepMs = (windowEnd.getTime() - windowStart.getTime()) / steps;

  const sunAltitudes: number[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const date = new Date(windowStart.getTime() + stepMs * i);
    const jd = toJulianDate(date);
    const lst = localSiderealTime(jd, longitude);
    const sun = sunPosition(jd, lst, latitude);
    sunAltitudes.push(sun.altitude);
  }

  // 找到未来 12 小时里的天黑时段（太阳低于 -6°）
  const darkIndexes: number[] = [];
  for (let i = 0; i <= steps; i += 1) {
    if (sunAltitudes[i] < -6) darkIndexes.push(i);
  }
  const darkStart = darkIndexes.length > 0 ? new Date(windowStart.getTime() + stepMs * darkIndexes[0]) : null;
  const darkEnd =
    darkIndexes.length > 0
      ? new Date(windowStart.getTime() + stepMs * darkIndexes[darkIndexes.length - 1])
      : null;

  const luminancePenalty = weather.cloud * 2.2;
  const items: PlanItem[] = [];

  for (const target of TARGETS) {
    let bestAltitude = -90;
    let bestTime: Date | null = null;
    let bestAzimuth = 0;
    let firstGood: Date | null = null;
    let lastGood: Date | null = null;
    let goodSamples = 0;

    for (let i = 0; i <= steps; i += 1) {
      if (sunAltitudes[i] >= -6) continue;
      const date = new Date(windowStart.getTime() + stepMs * i);
      const position = positionAt(target, date, latitude, longitude);
      if (!position) continue;
      if (position.altitude >= 15) {
        goodSamples += 1;
        if (!firstGood) firstGood = date;
        lastGood = date;
      }
      if (position.altitude > bestAltitude) {
        bestAltitude = position.altitude;
        bestTime = date;
        bestAzimuth = position.azimuth;
      }
    }

    if (!bestTime || bestAltitude < 15 || goodSamples < 2) continue;

    // 目标本身暗、且高挂在天空时更容易出好照片
    const brightness = target.kind === 'moon' ? 0 : target.kind === 'planet' ? 0.6 : Math.max(0, 6 - target.magnitude) * 0.12;
    const altitudeScore = Math.min(1, bestAltitude / 70);
    const kindScore =
      target.kind === 'galaxy' || target.kind === 'nebula' || target.kind === 'planetary'
        ? 0.35
        : target.kind === 'planet'
          ? 0.4
          : target.kind === 'moon'
            ? 0.25
            : target.kind === 'cluster'
              ? 0.2
              : 0.05;
    const moonPenalty = moonBrightness(now, latitude, longitude) * (target.kind === 'moon' ? 0 : 0.35);
    const score = altitudeScore * 1.4 + kindScore + brightness - luminancePenalty - moonPenalty;

    items.push({
      targetId: target.id,
      name: target.name,
      kind: kindLabel(target.kind),
      magnitude: target.magnitude,
      maxAltitude: bestAltitude,
      bestTime,
      startTime: firstGood,
      endTime: lastGood,
      direction: directionName(bestAzimuth),
      score,
      note: target.description,
    });
  }

  items.sort((a, b) => b.score - a.score);

  const moonInfo = moonState(toJulianDate(now));
  const phaseText =
    moonInfo.phase < 0.08
      ? '新月'
      : moonInfo.phase < 0.45
        ? '渐盈'
        : moonInfo.phase < 0.55
          ? '满月'
          : moonInfo.phase < 0.92
            ? '渐亏'
            : '残月';
  const moonNote =
    moonInfo.phase > 0.75
      ? '月光较强，深空天体反差会明显下降，优先看月球和行星。'
      : moonInfo.phase < 0.2
        ? '月光很弱，是观测深空天体和银河的好时机。'
        : '月光会影响深空观测，尽量选择背向月亮的方向。';
  const weatherText = `云量 ${Math.round(weather.cloud * 100)}% · 视宁度 ${weather.seeingLabel}${weather.live ? ' · 实时天气' : ' · 离线模拟'}`;

  return {
    windowStart,
    windowEnd,
    darkStart,
    darkEnd,
    items: items.slice(0, 10),
    moon: {
      phase: moonInfo.phase,
      text: `${phaseText} · 被照亮 ${(moonInfo.phase * 100).toFixed(0)}%`,
      note: moonNote,
    },
    weather: weatherText,
  };
}

function sunPosition(jd: number, lst: number, latitude: number): { altitude: number; azimuth: number } {
  const sun = sunEquatorial(jd);
  return equatorialToHorizontal(sun.ra, sun.dec, lst, latitude);
}

function moonBrightness(now: Date, latitude: number, longitude: number): number {
  const jd = toJulianDate(now);
  const moon = moonState(jd);
  const lst = localSiderealTime(jd, longitude);
  const horizontal = equatorialToHorizontal(moon.ra, moon.dec, lst, latitude);
  if (horizontal.altitude < 0) return 0;
  return Math.pow(moon.phase, 2) * Math.min(1, horizontal.altitude / 25) * 0.5;
}
