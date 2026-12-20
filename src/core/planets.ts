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

/** 行星赤道半径，公里 */
const PLANET_RADII_KM: Record<PlanetId, number> = {
  mars: 3_396.2,
  jupiter: 71_492,
  saturn: 60_268,
};

const AU_KM = 149_597_870.7;
const ARCSEC_PER_RAD = 206_264.806;

export interface PlanetState extends EquatorialPosition {
  /** 地心距离，天文单位 */
  distanceAu: number;
  /** 视直径，角秒 */
  angularDiameterArcsec: number;
}

interface GeocentricVector {
  x: number;
  y: number;
  z: number;
  /** 从 2000-01-00.0 起算的天数 */
  d: number;
}

/** 行星相对地球的位置向量，单位天文单位，赤道坐标 */
function geocentricVector(id: PlanetId, jd: number): GeocentricVector {
  const d = jd - 2_451_543.5;
  const planet = heliocentric(ELEMENTS[id], d);
  const earth = heliocentric(EARTH, d);

  const x = planet.x - earth.x;
  const y = planet.y - earth.y;
  const z = planet.z - earth.z;

  const obliquity = (23.4393 - 3.563e-7 * d) * DEG;
  const ye = y * Math.cos(obliquity) - z * Math.sin(obliquity);
  const ze = y * Math.sin(obliquity) + z * Math.cos(obliquity);
  return { x, y: ye, z: ze, d };
}

/** 行星的地心位置、距离与视直径。 */
export function planetState(id: PlanetId, jd: number): PlanetState {
  const geo = geocentricVector(id, jd);
  const distanceAu = Math.hypot(geo.x, geo.y, geo.z);
  const angularDiameterArcsec =
    (2 * PLANET_RADII_KM[id] / (distanceAu * AU_KM)) * ARCSEC_PER_RAD;

  return {
    ra: normalizeDegrees(Math.atan2(geo.y, geo.x) * RAD),
    dec: Math.atan2(geo.z, Math.hypot(geo.x, geo.y)) * RAD,
    distanceAu,
    angularDiameterArcsec,
  };
}

/** 行星的地心赤道坐标（J2000 黄道面 → 赤道面）。 */
export function planetEquatorial(id: PlanetId, jd: number): EquatorialPosition {
  const { ra, dec } = planetState(id, jd);
  return { ra, dec };
}

/* ------------------------------------------------------------ 伽利略卫星 */

export interface GalileanMoonInfo {
  id: 'io' | 'europa' | 'ganymede' | 'callisto';
  name: string;
  /** 平均经度 L = l0 + rate·d（度），d 为 J2000 起算天数 */
  l0: number;
  rate: number;
  /** 轨道半径，公里 */
  orbitRadiusKm: number;
  /** 半径，公里 */
  radiusKm: number;
}

/** 木星四颗伽利略卫星的近似轨道参数（Meeus 平均经度，忽略微小摄动）。 */
export const GALILEAN_MOONS: readonly GalileanMoonInfo[] = [
  { id: 'io', name: '木卫一', l0: 106.07719, rate: 203.48895579, orbitRadiusKm: 421_700, radiusKm: 1_821.6 },
  { id: 'europa', name: '木卫二', l0: 175.73161, rate: 101.374724735, orbitRadiusKm: 671_034, radiusKm: 1_560.8 },
  { id: 'ganymede', name: '木卫三', l0: 120.55883, rate: 50.317609207, orbitRadiusKm: 1_070_412, radiusKm: 2_634.1 },
  { id: 'callisto', name: '木卫四', l0: 84.44459, rate: 21.571071177, orbitRadiusKm: 1_882_709, radiusKm: 2_410.3 },
];

/** 木星自转轴在 J2000 赤道坐标里的方向 */
const JUPITER_POLE = { ra: 268.0566, dec: 64.4953 };

type Vec3 = [number, number, number];

function unitFromEquatorial(raDeg: number, decDeg: number): Vec3 {
  const ra = raDeg * DEG;
  const dec = decDeg * DEG;
  const cosDec = Math.cos(dec);
  return [cosDec * Math.cos(ra), cosDec * Math.sin(ra), Math.sin(dec)];
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function normalize(v: Vec3): Vec3 {
  const length = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / length, v[1] / length, v[2] / length];
}

export interface GalileanMoonState {
  id: string;
  name: string;
  ra: number;
  dec: number;
  /** 视直径，角秒 */
  angularDiameterArcsec: number;
  /** 与木星中心的角距，角秒 */
  separationArcsec: number;
  /** 是否运行到木星背后 */
  behind: boolean;
}

/** 四颗伽利略卫星在指定时刻的真实赤道坐标与视位置。 */
export function galileanMoonStates(jd: number): GalileanMoonState[] {
  const geo = geocentricVector('jupiter', jd);
  const jupiterDistance = Math.hypot(geo.x, geo.y, geo.z);

  // 木星赤道面内的一组正交基：X 取木星赤道与天球赤道的交点方向
  const pole = unitFromEquatorial(JUPITER_POLE.ra, JUPITER_POLE.dec);
  const xAxis = normalize(cross(pole, [0, 0, 1]));
  const yAxis = normalize(cross(pole, xAxis));

  return GALILEAN_MOONS.map((moon) => {
    const longitude = normalizeDegrees(moon.l0 + moon.rate * geo.d) * DEG;
    const orbitAu = moon.orbitRadiusKm / AU_KM;
    const cosL = Math.cos(longitude);
    const sinL = Math.sin(longitude);
    const offset: Vec3 = [
      (cosL * xAxis[0] + sinL * yAxis[0]) * orbitAu,
      (cosL * xAxis[1] + sinL * yAxis[1]) * orbitAu,
      (cosL * xAxis[2] + sinL * yAxis[2]) * orbitAu,
    ];
    const x = geo.x + offset[0];
    const y = geo.y + offset[1];
    const z = geo.z + offset[2];
    const distance = Math.hypot(x, y, z);
    const separation = Math.acos(
      Math.max(-1, Math.min(1, (geo.x * x + geo.y * y + geo.z * z) / (jupiterDistance * distance))),
    );
    return {
      id: moon.id,
      name: moon.name,
      ra: normalizeDegrees(Math.atan2(y, x) * RAD),
      dec: Math.atan2(z, Math.hypot(x, y)) * RAD,
      angularDiameterArcsec: (2 * moon.radiusKm / (distance * AU_KM)) * ARCSEC_PER_RAD,
      separationArcsec: separation * ARCSEC_PER_RAD,
      behind: offset[0] * geo.x + offset[1] * geo.y + offset[2] * geo.z > 0,
    };
  });
}
