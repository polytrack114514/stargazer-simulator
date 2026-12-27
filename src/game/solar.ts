/**
 * 太阳白光 / Hα 观测。
 *
 * 白天原本只是蓝天，装上太阳滤镜之后可以把望远镜指向太阳：
 * 白光（巴德膜）看光球黑子，Hα 窄带看色球的谱斑、暗条与边缘日珥。
 * 黑子数用 11 年太阳周期近似（可选用 NOAA SWPC 实测数据覆盖），
 * 它同时决定贴图上的黑子密度与观测日志里的描述。
 */

import { equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { sunEquatorial } from '../core/moon';
import { directionFromAltAz } from './telescope';

export type SunFilterMode = 'none' | 'white' | 'halpha';
export type Direction3 = [number, number, number];

export const SOLAR_WHITE_FILTER = {
  id: 'solarWhite',
  name: '巴德膜白光太阳滤镜',
  price: 1800,
  description:
    '装在物镜前的安全减光膜：白天把镜筒对准太阳，目镜里能看到白色光球与黑子群。进目镜后按 J 切换滤镜。',
} as const;

export const HALPHA_FILTER = {
  id: 'solarHalpha',
  name: 'Hα 窄带太阳镜',
  price: 6800,
  description:
    '656.28 nm 窄带滤镜：只透过色球的氢线，太阳变成红色圆盘，能看到谱斑、暗条与边缘日珥。需配合巴德膜滤镜使用。',
} as const;

export const SOLAR_FILTERS = [SOLAR_WHITE_FILTER, HALPHA_FILTER] as const;

export function filterLabel(mode: SunFilterMode): string {
  switch (mode) {
    case 'white':
      return '白光（巴德膜）';
    case 'halpha':
      return 'Hα 窄带';
    default:
      return '未装滤镜';
  }
}

/** 按已买到的配件列出可用的滤镜模式 */
export function availableFilters(owned: (id: string) => boolean): SunFilterMode[] {
  const modes: SunFilterMode[] = ['none'];
  if (owned(SOLAR_WHITE_FILTER.id)) modes.push('white');
  if (owned(HALPHA_FILTER.id)) modes.push('halpha');
  return modes;
}

export function nextFilterMode(current: SunFilterMode, owned: (id: string) => boolean): SunFilterMode {
  const modes = availableFilters(owned);
  const index = modes.indexOf(current);
  return modes[(index + 1) % modes.length];
}

/** 太阳周期近似：约 11 年一轮，2025 年前后是第 25 周极大。 */
export function estimatedSunspotNumber(date = new Date()): number {
  const year = date.getUTCFullYear() + (date.getUTCMonth() + date.getUTCDate() / 30.5) / 12;
  const phase = ((year - 2025.4) * Math.PI * 2) / 11;
  const cycle = 115 * (0.5 + 0.5 * Math.cos(phase));
  const rotation = 16 * Math.sin(date.getTime() / 86_400_000 / 27);
  return Math.max(0, Math.round(cycle + rotation));
}

/** NOAA SWPC 实测太阳黑子数；失败时由调用方继续用周期近似。 */
export async function fetchSunspotNumber(signal?: AbortSignal): Promise<number | null> {
  try {
    const response = await fetch(
      'https://services.swpc.noaa.gov/json/solar-cycle/observed-solar-cycle-indices.json',
      { signal },
    );
    if (!response.ok) return null;
    const data = (await response.json()) as Array<Record<string, unknown>>;
    if (!Array.isArray(data)) return null;
    for (let i = data.length - 1; i >= 0; i -= 1) {
      const row = data[i];
      const raw = row['ssn'] ?? row['observed_swpc_ssn'] ?? row['sunspot'];
      const value = typeof raw === 'string' ? Number.parseFloat(raw) : raw;
      if (typeof value === 'number' && Number.isFinite(value) && value >= 0) return Math.round(value);
    }
    return null;
  } catch {
    return null;
  }
}

export interface SunView {
  direction: Direction3;
  altitude: number;
  azimuth: number;
}

/** 太阳此刻的地平坐标与单位方向（和目镜指向同一套坐标系）。 */
export function sunViewAt(jd: number, latitude: number, longitude: number): SunView {
  const sun = sunEquatorial(jd);
  const horizontal = equatorialToHorizontal(
    sun.ra,
    sun.dec,
    localSiderealTime(jd, longitude),
    latitude,
  );
  return {
    direction: directionFromAltAz(horizontal.altitude, horizontal.azimuth),
    altitude: horizontal.altitude,
    azimuth: horizontal.azimuth,
  };
}

/** 黑子数换算成肉眼（目镜里）大致能数出的群数 */
export function sunspotGroups(spots: number): number {
  return Math.max(0, Math.round(spots / 14));
}

export function solarNote(mode: SunFilterMode, spots: number): string {
  const groups = sunspotGroups(spots);
  if (mode === 'halpha') {
    return `Hα 色球层：太阳呈红色圆盘，边缘可见日珥与暗条；当前黑子数约 ${spots}，对应 ${groups} 群活动区。`;
  }
  return `白光光球层：中性密度减光后可见米粒组织与 ${groups} 群黑子（黑子数约 ${spots}），太阳边缘略暗。`;
}
