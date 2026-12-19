/**
 * 行星低精度历表。轨道根数采用 Paul Schlyter 的近似值（J2000 前后几十年内
 * 位置误差约几角分），足够把火星、木星、土星放到正确的星空位置上观测。
 */

import { DEG, RAD, normalizeDegrees } from './astro';

export type PlanetId = 'mars' | 'jupiter' | 'saturn';

interface Elements {
  /** 升交点黄经 N = n0 + n1·d */
  n: [number, number];
  /** 轨道倾角 i */
  i: [number, number];
  /** 近日点幅角 w */
  w: [number, number];
  /** 半长轴，天文单位 */
  a: number;
  /** 偏心率 e */
  e: [number, number];
  /** 平近点角 M */
  m: [number, number];
}

/** d 为从 2000-01-00.0（JD 2451543.5）起算的天数。 */
const ELEMENTS: Record<PlanetId, Elements> = {
  mars: {
    n: [49.5574, 2.11081e-5],
    i: [1.8497, -1.78e-8],
    w: [286.5016, 2.92961e-5],
    a: 1.523688,
    e: [0.093405, 2.516e-9],
    m: [18.6021, 0.5240207766],
  },
  jupiter: {
    n: [100.4542, 2.76854e-5],
    i: [1.303, -1.557e-7],
    w: [273.8777, 1.64505e-5],
    a: 5.20256,
    e: [0.048498, 4.469e-9],
    m: [19.895, 0.0830853001],
  },
  saturn: {
    n: [113.6634, 2.3898e-5],
    i: [2.4886, -1.081e-7],
    w: [339.3939, 2.97661e-5],
    a: 9.55475,
    e: [0.055546, -9.499e-9],
    m: [316.967, 0.0334442282],
  },
};

const EARTH: Elements = {
  n: [0, 0],
  i: [0, 0],
  w: [282.9404, 4.70935e-5],
  a: 1,
  e: [0.016709, -1.151e-9],
  m: [356.047, 0.9856002585],
};

interface Heliocentric {
  x: number;
  y: number;
  z: number;
}

function heliocentric(elements: Elements, d: number): Heliocentric {
  const n = (elements.n[0] + elements.n[1] * d) * DEG;
  const i = (elements.i[0] + elements.i[1] * d) * DEG;
  const w = (elements.w[0] + elements.w[1] * d) * DEG;
  const e = elements.e[0] + elements.e[1] * d;
  const m = (elements.m[0] + elements.m[1] * d) * DEG;

  // 迭代解开普勒方程，三次足够收敛
  let eccentricAnomaly = m;
  for (let k = 0; k < 3; k += 1) {
    eccentricAnomaly = m + e * Math.sin(eccentricAnomaly);
  }

  const xv = elements.a * (Math.cos(eccentricAnomaly) - e);
  const yv = elements.a * Math.sqrt(1 - e * e) * Math.sin(eccentricAnomaly);
  const trueAnomaly = Math.atan2(yv, xv);
  const radius = Math.hypot(xv, yv);

  const argument = trueAnomaly + w;
  const cosArgument = Math.cos(argument);
  const sinArgument = Math.sin(argument);
  const cosNode = Math.cos(n);
  const sinNode = Math.sin(n);
  const cosInclination = Math.cos(i);

  return {
    x: radius * (cosNode * cosArgument - sinNode * sinArgument * cosInclination),
    y: radius * (sinNode * cosArgument + cosNode * sinArgument * cosInclination),
    z: radius * (sinArgument * Math.sin(i)),
  };
}

export interface EquatorialPosition {
  ra: number;
  dec: number;
}

/** 行星的地心赤道坐标（J2000 黄道面 → 赤道面）。 */
export function planetEquatorial(id: PlanetId, jd: number): EquatorialPosition {
  const d = jd - 2_451_543.5;

  const planet = heliocentric(ELEMENTS[id], d);
  const earth = heliocentric(EARTH, d);

  const x = planet.x - earth.x;
  const y = planet.y - earth.y;
  const z = planet.z - earth.z;

  const obliquity = (23.4393 - 3.563e-7 * d) * DEG;
  const ye = y * Math.cos(obliquity) - z * Math.sin(obliquity);
  const ze = y * Math.sin(obliquity) + z * Math.cos(obliquity);

  return {
    ra: normalizeDegrees(Math.atan2(ye, x) * RAD),
    dec: Math.atan2(ze, Math.hypot(x, ye)) * RAD,
  };
}
