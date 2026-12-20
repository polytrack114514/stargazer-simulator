import type { LogEntry } from './session';
import { findTarget, kindLabel, type TargetKind } from './targets';

/** 委托目标：指定天体、指定类型，或拍一张特定条件的星空照片 */
export type CommissionGoal =
  | { type: 'target'; targetId: string }
  | { type: 'kind'; kind: TargetKind }
  | { type: 'photo'; lensMm?: number; meteors?: number };

export interface Commission {
  id: string;
  /** 所属日期 YYYY-MM-DD，同一天内固定不变 */
  dateKey: string;
  title: string;
  detail: string;
  reward: number;
  goal: CommissionGoal;
}

function hash(text: string): number {
  let value = 2_166_136_261;
  for (let i = 0; i < text.length; i += 1) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16_777_619);
  }
  return Math.abs(value);
}

export function localDateKey(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const TARGET_POOL = [
  'moon',
  'jupiter',
  'saturn',
  'mars',
  'm31',
  'm42',
  'm45',
  'm13',
  'm57',
  'm51',
  'm81',
  'm44',
  'm8',
  'm27',
  'm22',
  'm11',
  'm104',
  'm1',
  'vega',
  'sirius',
  'albireo',
  'm78',
  'm101',
  'm33',
];

const KIND_POOL: TargetKind[] = ['nebula', 'cluster', 'galaxy', 'planetary', 'planet', 'moon', 'star'];

const PHOTO_GOALS: Array<{ lensMm?: number; meteors?: number; title: string; detail: string }> = [
  { lensMm: 50, title: '50 mm 星野长曝光', detail: '用 50 mm 镜头拍一张星空照片并存入日志。' },
  { lensMm: 25, title: '25 mm 广角星野', detail: '用 25 mm 镜头拍一张星空照片并存入日志。' },
  { lensMm: 85, title: '85 mm 追踪星野', detail: '用 85 mm 镜头拍一张星空照片并存入日志。' },
  { lensMm: 8, title: '8 mm 全天星空', detail: '用 8 mm 镜头拍一张全天星空照片并存入日志。' },
  { meteors: 1, title: '捕捉一颗流星', detail: '拍一张至少包含 1 条流星的星空照片。' },
  { meteors: 2, title: '流星双连拍', detail: '拍一张至少包含 2 条流星的星空照片。' },
];

/** 每天固定生成三条委托，刷新页面不会变。 */
export function commissionsForDate(date: Date): Commission[] {
  const dateKey = localDateKey(date);
  const seed = hash(dateKey);

  const targetId = TARGET_POOL[seed % TARGET_POOL.length];
  const target = findTarget(targetId);
  const targetReward = 360 + ((seed >> 3) % 5) * 40;

  const kind = KIND_POOL[(seed >> 7) % KIND_POOL.length];
  const kindReward = 220 + ((seed >> 11) % 4) * 30;

  const photoGoal = PHOTO_GOALS[(seed >> 13) % PHOTO_GOALS.length];
  const photoReward = 260 + ((seed >> 17) % 4) * 35;

  return [
    {
      id: `${dateKey}-0`,
      dateKey,
      title: target ? `观测 ${target.name}` : `观测 ${targetId}`,
      detail: target
        ? `在目镜里对准 ${target.name}（${target.catalog}）并按 R 记录。`
        : '在目镜里对准指定目标并按 R 记录。',
      reward: targetReward,
      goal: { type: 'target', targetId },
    },
    {
      id: `${dateKey}-1`,
      dateKey,
      title: `记录一个${kindLabel(kind)}`,
      detail: `用任意望远镜观测并记录一个${kindLabel(kind)}。`,
      reward: kindReward,
      goal: { type: 'kind', kind },
    },
    {
      id: `${dateKey}-2`,
      dateKey,
      title: photoGoal.title,
      detail: photoGoal.detail,
      reward: photoReward,
      goal: { type: 'photo', lensMm: photoGoal.lensMm, meteors: photoGoal.meteors },
    },
  ];
}

/** 一条新记录是否完成了某条委托 */
export function commissionMatches(commission: Commission, entry: LogEntry): boolean {
  const goal = commission.goal;
  if (goal.type === 'target') return entry.targetId === goal.targetId;
  if (goal.type === 'kind') return findTarget(entry.targetId)?.kind === goal.kind;
  if (entry.kind !== '星空照片') return false;
  if (goal.lensMm !== undefined && entry.targetId !== `photo-${goal.lensMm}`) return false;
  if (goal.meteors !== undefined && (entry.meteors ?? 0) < goal.meteors) return false;
  return true;
}

/** 找出这条记录能完成的、还没领过的委托 */
export function commissionForEntry(
  entry: LogEntry,
  commissions: readonly Commission[],
  claimed: ReadonlySet<string>,
): Commission | undefined {
  return commissions.find(
    (commission) => !claimed.has(commission.id) && commissionMatches(commission, entry),
  );
}

/** 图鉴收集里程碑 */
export interface CodexMilestone {
  id: string;
  count: number;
  reward: number;
  title: string;
}

export const CODEX_MILESTONES: readonly CodexMilestone[] = [
  { id: 'codex-10', count: 10, reward: 300, title: '初窥门径' },
  { id: 'codex-25', count: 25, reward: 650, title: '巡天达人' },
  { id: 'codex-45', count: 45, reward: 1200, title: '深空猎手' },
  { id: 'codex-72', count: 72, reward: 2500, title: '全天图鉴' },
];
