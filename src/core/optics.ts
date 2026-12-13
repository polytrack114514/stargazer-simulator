/**
 * 望远镜光学。这里是整个模拟器的"数值骨架"：
 * 口径、焦距、目镜共同决定放大倍率、真实视场、出瞳与极限星等。
 */

export interface Telescope {
  /** 口径，毫米 */
  apertureMm: number;
  /** 焦距，毫米 */
  focalLengthMm: number;
}

export interface Eyepiece {
  /** 目镜焦距，毫米 */
  focalLengthMm: number;
  /** 目镜表观视场，度 */
  apparentFovDeg: number;
}

export interface OpticsResult {
  magnification: number;
  trueFovDeg: number;
  exitPupilMm: number;
  limitingMagnitude: number;
  dawesLimitArcsec: number;
  /** 相对裸眼（7mm 出瞳）的集光力倍数 */
  lightGrasp: number;
}

export function magnification(telescope: Telescope, eyepiece: Eyepiece): number {
  return telescope.focalLengthMm / eyepiece.focalLengthMm;
}

/** 真实视场 ≈ 表观视场 / 放大倍率（度）。 */
export function trueFieldOfView(telescope: Telescope, eyepiece: Eyepiece): number {
  return eyepiece.apparentFovDeg / magnification(telescope, eyepiece);
}

/** 出瞳直径 = 口径 / 放大倍率（毫米）。大于 7mm 说明光被浪费。 */
export function exitPupilMm(telescope: Telescope, eyepiece: Eyepiece): number {
  return telescope.apertureMm / magnification(telescope, eyepiece);
}

/** 目视极限星等近似：点光源下约 2.7 + 5·log10(口径mm)。 */
export function limitingMagnitude(apertureMm: number): number {
  return 2.7 + 5 * Math.log10(Math.max(apertureMm, 1));
}

/** 道斯极限（角秒）= 116 / 口径(mm)。 */
export function dawesLimitArcsec(apertureMm: number): number {
  return 116 / Math.max(apertureMm, 1);
}

/** 集光力相对裸眼（出瞳按 7mm 计）的倍数。 */
export function lightGrasp(apertureMm: number, eyePupilMm = 7): number {
  return Math.pow(apertureMm / eyePupilMm, 2);
}

export function resolveOptics(telescope: Telescope, eyepiece: Eyepiece): OpticsResult {
  return {
    magnification: magnification(telescope, eyepiece),
    trueFovDeg: trueFieldOfView(telescope, eyepiece),
    exitPupilMm: exitPupilMm(telescope, eyepiece),
    limitingMagnitude: limitingMagnitude(telescope.apertureMm),
    dawesLimitArcsec: dawesLimitArcsec(telescope.apertureMm),
    lightGrasp: lightGrasp(telescope.apertureMm),
  };
}
