/**
 * 月球与太阳的低精度历表。
 * 月球用 Meeus《Astronomical Algorithms》第 47 章截断级数，精度约 0.2°，足够定位与目视判断。
 */

import { DEG, RAD, normalizeDegrees } from './astro';

const sin = Math.sin;
const cos = Math.cos;

export interface EquatorialPosition {
  ra: number;
  dec: number;
}

export interface MoonState extends EquatorialPosition {
  /** 被照亮的比例，0 为新月，1 为满月 */
  phase: number;
  /** 视半径，度 */
  angularRadiusDeg: number;
  /** 地心距离，公里 */
  distanceKm: number;
  /** 地心黄经 / 黄纬，度 */
  eclipticLongitude: number;
  eclipticLatitude: number;
  /** 光学天平动：地球在月面坐标系里的经度 / 纬度，度（东经、北纬为正） */
  librationLon: number;
  librationLat: number;
}

/** 把弧度归一到 (-180, 180] 度。 */
function signedDegrees(radians: number): number {
  const degrees = radians * RAD;
  return ((((degrees + 180) % 360) + 360) % 360) - 180;
}

/** 月球自转轴指向（J2000 赤道坐标，IAU 近似式，保留主周期项）。 */
export function moonNorthPole(jd: number): EquatorialPosition {
  const d = jd - 2_451_545.0;
  const t = d / 36_525;
  const e1 = (125.045 - 0.0529921 * d) * DEG;
  return {
    ra: normalizeDegrees(269.9949 + 0.0031 * t - 3.8787 * sin(e1)),
    dec: 66.5392 + 0.013 * t + 1.5419 * cos(e1),
  };
}

/** 太阳的地心赤道坐标（低精度，误差 < 0.02°）。 */
export function sunEquatorial(jd: number): EquatorialPosition {
  const n = jd - 2_451_545.0;
  const meanLongitude = normalizeDegrees(280.46 + 0.9856474 * n);
  const meanAnomaly = normalizeDegrees(357.528 + 0.9856003 * n) * DEG;
  const lambda = (meanLongitude + 1.915 * sin(meanAnomaly) + 0.02 * sin(2 * meanAnomaly)) * DEG;
  const eps = (23.439 - 0.0000004 * n) * DEG;

  return {
    ra: normalizeDegrees(Math.atan2(cos(eps) * sin(lambda), cos(lambda)) * RAD),
    dec: Math.asin(sin(eps) * sin(lambda)) * RAD,
  };
}

export function moonState(jd: number): MoonState {
  const t = (jd - 2_451_545.0) / 36_525;

  const meanLongitude = normalizeDegrees(218.3164477 + 481267.88123421 * t);
  const elongation = (297.8501921 + 445267.1114034 * t) * DEG;
  const sunAnomaly = (357.5291092 + 35999.0502909 * t) * DEG;
  const moonAnomaly = (134.9633964 + 477198.8675055 * t) * DEG;
  const argumentOfLatitude = (93.272095 + 483202.0175233 * t) * DEG;

  const longitude =
    (meanLongitude +
      6.289 * sin(moonAnomaly) +
      1.274 * sin(2 * elongation - moonAnomaly) +
      0.658 * sin(2 * elongation) +
      0.214 * sin(2 * moonAnomaly) -
      0.186 * sin(sunAnomaly) -
      0.114 * sin(2 * argumentOfLatitude) +
      0.059 * sin(2 * elongation - 2 * moonAnomaly) +
      0.057 * sin(2 * elongation - sunAnomaly - moonAnomaly) +
      0.053 * sin(2 * elongation + moonAnomaly) +
      0.046 * sin(2 * elongation - sunAnomaly) -
      0.041 * sin(sunAnomaly - moonAnomaly) -
      0.035 * sin(elongation)) *
    DEG;

  const latitude =
    (5.128 * sin(argumentOfLatitude) +
      0.281 * sin(moonAnomaly + argumentOfLatitude) -
      0.278 * sin(argumentOfLatitude - moonAnomaly) -
      0.173 * sin(argumentOfLatitude - 2 * elongation) -
      0.055 * sin(moonAnomaly - argumentOfLatitude - 2 * elongation) -
      0.046 * sin(moonAnomaly + argumentOfLatitude - 2 * elongation) +
      0.033 * sin(argumentOfLatitude + 2 * elongation) +
      0.017 * sin(2 * moonAnomaly + argumentOfLatitude)) *
    DEG;

  const eps = (23.4392911 - 0.0130042 * t) * DEG;
  const cosLat = cos(latitude);

  const x = cosLat * cos(longitude);
  const y = cosLat * sin(longitude) * cos(eps) - sin(latitude) * sin(eps);
  const z = cosLat * sin(longitude) * sin(eps) + sin(latitude) * cos(eps);

  const ra = normalizeDegrees(Math.atan2(y, x) * RAD);
  const dec = Math.asin(z) * RAD;

  // 地心距离的主周期项，用于计算视直径
  const distanceKm = 385_000.56 + 20_905 * sin(moonAnomaly) + 3_698 * sin(2 * elongation - moonAnomaly);
  const angularRadiusDeg = Math.asin(1_737.4 / distanceKm) * RAD;

  const sun = sunEquatorial(jd);
  const phase = (1 - angularSeparation(ra, dec, sun.ra, sun.dec) / 180) / 2;

  // 光学天平动（Meeus 第 53 章近似）：地球在月面坐标系中的位置
  const ascendingNode = normalizeDegrees(125.04452 - 1934.136261 * t) * DEG;
  const equatorTilt = 1.54242 * DEG;
  const w = longitude - ascendingNode;
  const a = Math.atan2(
    sin(w) * cosLat * cos(equatorTilt) - sin(latitude) * sin(equatorTilt),
    cos(w) * cosLat,
  );
  const librationLon = signedDegrees(a - argumentOfLatitude);
  const librationLat =
    Math.asin(
      -sin(w) * cosLat * sin(equatorTilt) - sin(latitude) * cos(equatorTilt),
    ) * RAD;

  return {
    ra,
    dec,
    phase,
    angularRadiusDeg,
    distanceKm,
    eclipticLongitude: normalizeDegrees(longitude * RAD),
    eclipticLatitude: latitude * RAD,
    librationLon,
    librationLat,
  };
}

/** 两个赤道坐标之间的角距离（度）。 */
export function angularSeparation(ra1: number, dec1: number, ra2: number, dec2: number): number {
  const d1 = dec1 * DEG;
  const d2 = dec2 * DEG;
  const dRa = (ra1 - ra2) * DEG;
  const cosSep = sin(d1) * sin(d2) + cos(d1) * cos(d2) * cos(dRa);
  return Math.acos(Math.max(-1, Math.min(1, cosSep))) * RAD;
}

/** 月相中文名，用于面板显示。 */
export function moonPhaseName(phase: number): string {
  if (phase < 0.03) return '新月';
  if (phase < 0.22) return '娥眉月';
  if (phase < 0.45) return '上弦';
  if (phase < 0.55) return '盈凸';
  if (phase < 0.78) return '满月';
  if (phase < 0.95) return '亏凸';
  return '残月';
}
