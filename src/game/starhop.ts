/**
 * 寻星挑战：从一颗肉眼好找的亮星出发，只用寻星镜和手动微调跳到目标。
 * 不强制使用 GoTo，按找星用时和最终对中精度评分。
 */

import { findTarget, type SkyTarget } from './targets';

export interface StarHopChallenge {
  id: string;
  title: string;
  targetId: string;
  anchorId: string;
  /** 关卡提示，分两步：先对准锚点星，再跳向目标 */
  anchorHint: string;
  targetHint: string;
  /** 基础赏金 */
  reward: number;
}

export interface StarHopResult {
  grade: 'S' | 'A' | 'B' | 'C';
  score: number;
  seconds: number;
  offsetDeg: number;
}

export interface StarHopRecord {
  grade: 'S' | 'A' | 'B' | 'C';
  score: number;
  seconds: number;
  date: string;
}

export const STAR_HOP_CHALLENGES: readonly StarHopChallenge[] = [
  {
    id: 'antares-m4',
    title: '心宿二 → M4 球状星团',
    targetId: 'm4',
    anchorId: 'antares',
    anchorHint: '先用寻星镜把橙红色的心宿二放到中心。',
    targetHint: '切到主镜，从心宿二向西约 1.3° 慢慢平移，球状星团就在旁边。',
    reward: 260,
  },
  {
    id: 'alnilam-m42',
    title: '参宿二 → 猎户座大星云',
    targetId: 'm42',
    anchorId: 'alnilam',
    anchorHint: '先在寻星镜里对准猎户腰带中间的参宿二。',
    targetHint: '切到主镜，沿腰带向东南方向滑到佩剑，M42 会像一团雾一样亮起来。',
    reward: 320,
  },
  {
    id: 'sadr-m27',
    title: '天津一 → 哑铃星云 M27',
    targetId: 'm27',
    anchorId: 'sadr',
    anchorHint: '先在寻星镜里对准天鹅座十字中心的天津一。',
    targetHint: '切到主镜，向狐狸座方向（南偏东约 3°）慢慢搜索，找那团淡淡的苹果核。',
    reward: 360,
  },
  {
    id: 'albireo-m57',
    title: '辇道增七 → 环状星云 M57',
    targetId: 'm57',
    anchorId: 'albireo',
    anchorHint: '先在寻星镜里对准蓝金双星辇道增七。',
    targetHint: '切到主镜，向天琴座 β / γ 连线中间平移，找一个小小的烟圈。',
    reward: 420,
  },
  {
    id: 'dubhe-m81',
    title: '天枢 → 波德星系 M81',
    targetId: 'm81',
    anchorId: 'dubhe',
    anchorHint: '先在寻星镜里对准北斗七星勺口的天枢。',
    targetHint: '切到主镜，从天枢向西北方向（大熊座方向）慢慢滑约 10°，暗弱的椭圆光斑就是 M81。',
    reward: 520,
  },
];

export function findStarHop(id: string): StarHopChallenge | undefined {
  return STAR_HOP_CHALLENGES.find((item) => item.id === id);
}

export function starHopTargets(challenge: StarHopChallenge): { anchor: SkyTarget; target: SkyTarget } | null {
  const anchor = findTarget(challenge.anchorId);
  const target = findTarget(challenge.targetId);
  if (!anchor || !target) return null;
  return { anchor, target };
}

export function scoreStarHop(seconds: number, offsetDeg: number, fovDeg: number): StarHopResult {
  const timeScore = Math.max(0, Math.min(1, 1 - seconds / 150));
  const accuracy = Math.max(0, Math.min(1, 1 - offsetDeg / Math.max(0.05, fovDeg * 0.32)));
  const score = Math.round(timeScore * 55 + accuracy * 45);
  const grade: StarHopResult['grade'] = score >= 92 ? 'S' : score >= 78 ? 'A' : score >= 60 ? 'B' : 'C';
  return { grade, score, seconds, offsetDeg };
}

export function starHopReward(challenge: StarHopChallenge, result: StarHopResult): number {
  return Math.round((challenge.reward * (0.55 + result.score / 100)) / 10) * 10;
}
