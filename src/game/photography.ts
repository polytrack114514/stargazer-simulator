/** 天文摄影的照片评级与堆栈加成。 */

export type PhotoGrade = 'C' | 'B' | 'A' | 'S';

export interface PhotoQualityInput {
  /** 同一张照片叠加的曝光帧数 */
  frames: number;
  /** 镜头焦距 mm */
  lensMm: number;
  /** 相机打赏倍率 */
  cameraBonus: number;
  /** 流星轨迹条数 */
  meteors: number;
  /** 火流星条数 */
  fireballs: number;
  /** 当晚天象打赏倍率 */
  eventBonus: number;
  /** 视宁度 1–5 */
  seeing: number;
  /** 云层遮挡与结露带来的成片损失 0–1 */
  conditionPenalty?: number;
}

const LENS_SCORE: Record<number, number> = {
  8: 0.45,
  25: 0.7,
  50: 1.0,
  85: 1.25,
};

const GRADE_BONUS: Record<PhotoGrade, number> = {
  C: 1,
  B: 1.12,
  A: 1.3,
  S: 1.55,
};

export const DAILY_PICK_REWARD = 300;

export function evaluatePhoto(input: PhotoQualityInput): {
  grade: PhotoGrade;
  valueBonus: number;
  stackBonus: number;
} {
  const frames = Math.max(1, input.frames);
  const score =
    frames * 0.5 +
    (LENS_SCORE[input.lensMm] ?? 0.8) +
    (input.cameraBonus - 1) * 1.8 +
    Math.min(6, input.meteors) * 0.28 +
    input.fireballs * 0.9 +
    (input.eventBonus - 1) * 1.6 +
    (input.seeing - 3) * 0.08 -
    Math.max(0, Math.min(1, input.conditionPenalty ?? 0)) * 1.9;

  const grade: PhotoGrade = score >= 4.2 ? 'S' : score >= 3.2 ? 'A' : score >= 2.1 ? 'B' : 'C';
  const stackBonus = 1 + (frames - 1) * 0.12;
  const valueBonus =
    input.cameraBonus * stackBonus * input.eventBonus * GRADE_BONUS[grade] *
    (1 - Math.max(0, Math.min(1, input.conditionPenalty ?? 0)) * 0.3);
  return {
    grade,
    valueBonus: Math.round(valueBonus * 100) / 100,
    stackBonus,
  };
}

export function gradeBonus(grade: string | undefined): number {
  if (grade === 'S' || grade === 'A' || grade === 'B' || grade === 'C') return GRADE_BONUS[grade];
  return 1;
}
