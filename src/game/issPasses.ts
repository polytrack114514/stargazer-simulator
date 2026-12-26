/**
 * 真实国际空间站（ISS）过境预报：
 * 从公开 TLE 接口取最新轨道根数，用 SGP4 在本地推算未来 48 小时的可见过境。
 */

import {
  degreesToRadians,
  ecfToLookAngles,
  eciToEcf,
  gstime,
  propagate,
  twoline2satrec,
} from 'satellite.js';
import { DEG, equatorialToHorizontal, localSiderealTime, toJulianDate } from '../core/astro';
import { sunEquatorial } from '../core/moon';

export interface IssTle {
  line1: string;
  line2: string;
}

export interface IssPassSample {
  /** 毫秒时间戳 */
  time: number;
  /** 地平高度，度 */
  altitude: number;
  /** 方位角，度 */
  azimuth: number;
}

export interface IssPass {
  start: number;
  end: number;
  /** 最高地平高度，度 */
  maxAltitude: number;
  startAzimuth: number;
  endAzimuth: number;
  samples: IssPassSample[];
}

const TLE_URL = 'https://tle.ivanstanojevic.me/api/tle/25544';
const TLE_CACHE_KEY = 'stargazer.iss.tle.v1';
const TLE_MAX_AGE = 6 * 3_600_000;
const EARTH_RADIUS_KM = 6371;

interface CachedTle extends IssTle {
  fetchedAt: number;
}

function readCachedTle(): CachedTle | null {
  try {
    const raw = window.localStorage.getItem(TLE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedTle;
    if (typeof parsed.line1 !== 'string' || typeof parsed.line2 !== 'string') return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedTle(tle: IssTle): void {
  try {
    const payload: CachedTle = { ...tle, fetchedAt: Date.now() };
    window.localStorage.setItem(TLE_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // 写不进去时下次再拉
  }
}

/** 获取最新 TLE；优先用 6 小时内的缓存，拉取失败时退回旧缓存。 */
export async function loadIssTle(): Promise<IssTle | null> {
  const cached = readCachedTle();
  if (cached && Date.now() - cached.fetchedAt < TLE_MAX_AGE) {
    return { line1: cached.line1, line2: cached.line2 };
  }
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    const response = await fetch(TLE_URL, { signal: controller.signal });
    window.clearTimeout(timer);
    if (!response.ok) return cached ? { line1: cached.line1, line2: cached.line2 } : null;
    const data = (await response.json()) as { line1?: string; line2?: string };
    if (!data.line1 || !data.line2) {
      return cached ? { line1: cached.line1, line2: cached.line2 } : null;
    }
    const tle: IssTle = { line1: data.line1, line2: data.line2 };
    writeCachedTle(tle);
    return tle;
  } catch {
    return cached ? { line1: cached.line1, line2: cached.line2 } : null;
  }
}

function sunAltitudeDeg(date: Date, latitude: number, longitude: number): number {
  const jd = toJulianDate(date);
  const sun = sunEquatorial(jd);
  const horizontal = equatorialToHorizontal(
    sun.ra,
    sun.dec,
    localSiderealTime(jd, longitude),
    latitude,
  );
  return horizontal.altitude;
}

function sunlit(
  position: { x: number; y: number; z: number },
  sunDir: { x: number; y: number; z: number },
): boolean {
  const dot = position.x * sunDir.x + position.y * sunDir.y + position.z * sunDir.z;
  if (dot > 0) return true;
  const lengthSq = position.x ** 2 + position.y ** 2 + position.z ** 2;
  const perpendicular = Math.sqrt(Math.max(0, lengthSq - dot * dot));
  return perpendicular > EARTH_RADIUS_KM + 40;
}

/** 用 SGP4 推算未来若干小时内、观测点天黑且卫星被太阳照亮的过境。 */
export function predictIssPasses(
  tle: IssTle,
  latitude: number,
  longitude: number,
  from: Date,
  hours = 48,
): IssPass[] {
  const satrec = twoline2satrec(tle.line1, tle.line2);
  if (!satrec) return [];
  const observer = {
    longitude: degreesToRadians(longitude),
    latitude: degreesToRadians(latitude),
    height: 0,
  };
  const start = from.getTime();
  const end = start + hours * 3_600_000;
  const stepMs = 20_000;
  const passes: IssPass[] = [];
  let current: IssPass | null = null;

  const flush = () => {
    if (current && current.samples.length >= 2) passes.push(current);
    current = null;
  };

  for (let time = start; time <= end; time += stepMs) {
    const date = new Date(time);
    const propagation = propagate(satrec, date);
    if (!propagation || typeof propagation.position !== 'object') {
      flush();
      continue;
    }
    const position = propagation.position;
    const gmst = gstime(date);
    const ecf = eciToEcf(position, gmst);
    const look = ecfToLookAngles(observer, ecf);
    const altitude = look.elevation * (180 / Math.PI);
    if (altitude < 10) {
      flush();
      continue;
    }
    const jd = toJulianDate(date);
    const sun = sunEquatorial(jd);
    const sunRa = sun.ra * DEG;
    const sunDec = sun.dec * DEG;
    const sunDir = {
      x: Math.cos(sunDec) * Math.cos(sunRa),
      y: Math.cos(sunDec) * Math.sin(sunRa),
      z: Math.sin(sunDec),
    };
    if (sunAltitudeDeg(date, latitude, longitude) > -6 || !sunlit(position, sunDir)) {
      flush();
      continue;
    }
    const azimuth = look.azimuth * (180 / Math.PI);
    if (!current) {
      current = {
        start: time,
        end: time,
        maxAltitude: altitude,
        startAzimuth: azimuth,
        endAzimuth: azimuth,
        samples: [],
      };
    }
    current.end = time;
    current.endAzimuth = azimuth;
    if (altitude > current.maxAltitude) current.maxAltitude = altitude;
    current.samples.push({ time, altitude, azimuth });
  }
  flush();
  return passes;
}

/** 找出从现在开始最近的一次过境（正在进行中的也算）。 */
export function nextIssPass(passes: readonly IssPass[], now: Date): IssPass | null {
  const nowMs = now.getTime();
  return passes.find((pass) => pass.end >= nowMs) ?? null;
}

export function formatPassDuration(pass: IssPass): string {
  const seconds = Math.max(0, Math.round((pass.end - pass.start) / 1000));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes} 分 ${rest} 秒`;
}
