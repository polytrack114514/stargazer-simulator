/**
 * 天文基础计算：儒略日、恒星时、赤道坐标 → 地平坐标、大气质量。
 * 全部使用弧度/度双精度浮点，避免 GPU float32 在坐标计算上的精度损失。
 */

export const DEG = Math.PI / 180;
export const RAD = 180 / Math.PI;

/** 观测点。纬度北正南负，经度东正西负，单位均为度。 */
export interface GeoLocation {
  latitude: number;
  longitude: number;
}

/** 地平坐标。altitude 地平线以上为正，azimuth 自正北向东起算。 */
export interface Horizontal {
  altitude: number;
  azimuth: number;
}

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

export function normalizeDegrees(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/** UTC 时间 → 儒略日（UTC）。 */
export function toJulianDate(utc: Date): number {
  return utc.getTime() / 86_400_000 + 2_440_587.5;
}

/** 格林尼治平恒星时，单位度。精度约 0.1″/世纪，足够本模拟器使用。 */
export function greenwichMeanSiderealTime(jd: number): number {
  const d = jd - 2_451_545.0;
  const t = d / 36_525;
  const gmst =
    280.46061837 +
    360.98564736629 * d +
    0.000387933 * t * t -
    (t * t * t) / 38_710_000;
  return normalizeDegrees(gmst);
}

/** 地方恒星时，单位度。 */
export function localSiderealTime(jd: number, longitude: number): number {
  return normalizeDegrees(greenwichMeanSiderealTime(jd) + longitude);
}

/**
 * 赤道坐标 → 地平坐标（忽略章动与光行差，误差远小于肉眼可分辨的范围）。
 * @param raDeg 赤经（J2000，度）
 * @param decDeg 赤纬（J2000，度）
 * @param lstDeg 地方恒星时（度）
 * @param latDeg 观测点纬度（度）
 */
export function equatorialToHorizontal(
  raDeg: number,
  decDeg: number,
  lstDeg: number,
  latDeg: number,
): Horizontal {
  const hourAngle = normalizeDegrees(lstDeg - raDeg) * DEG;
  const dec = decDeg * DEG;
  const lat = latDeg * DEG;

  const sinAlt =
    Math.sin(dec) * Math.sin(lat) +
    Math.cos(dec) * Math.cos(lat) * Math.cos(hourAngle);

  const altitude = Math.asin(clamp(sinAlt, -1, 1)) * RAD;

  const azimuth = normalizeDegrees(
    Math.atan2(
      -Math.cos(dec) * Math.sin(hourAngle),
      Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(hourAngle),
    ) * RAD,
  );

  return { altitude, azimuth };
}

/** Kasten–Young 大气质量，用于近似低空消光。地平线以下返回 Infinity。 */
export function airmass(altitude: number): number {
  if (altitude <= 0) return Infinity;
  return 1 / (Math.sin(altitude * DEG) + 0.50572 * Math.pow(altitude + 6.07995, -1.6364));
}

/** 地平坐标 → 赤道坐标，是 equatorialToHorizontal 的逆运算。 */
export function horizontalToEquatorial(
  altitudeDeg: number,
  azimuthDeg: number,
  lstDeg: number,
  latDeg: number,
): { ra: number; dec: number } {
  const alt = altitudeDeg * DEG;
  const az = azimuthDeg * DEG;
  const lat = latDeg * DEG;

  const sinDec = Math.sin(alt) * Math.sin(lat) + Math.cos(alt) * Math.cos(lat) * Math.cos(az);
  const dec = Math.asin(clamp(sinDec, -1, 1)) * RAD;

  const hourAngle =
    Math.atan2(
      -Math.sin(az) * Math.cos(alt),
      Math.sin(alt) * Math.cos(lat) - Math.cos(alt) * Math.sin(lat) * Math.cos(az),
    ) * RAD;

  return { ra: normalizeDegrees(lstDeg - hourAngle), dec };
}
