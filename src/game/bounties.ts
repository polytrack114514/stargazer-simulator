import type { LogEntry } from './session';

/** 天文社区的悬赏：上传指定目标的观测记录，额外拿一笔赏金。 */
export interface Bounty {
  id: string;
  title: string;
  /** 需要记录 / 上传的天体 id */
  targetId: string;
  reward: number;
  detail: string;
}

export const BOUNTIES: readonly Bounty[] = [
  {
    id: 'bounty-moon',
    title: '月面特写',
    targetId: 'moon',
    reward: 350,
    detail: '社区编辑部想要一张清晰的月面：把月球放进主镜，按 R 记录后上传。',
  },
  {
    id: 'bounty-ring',
    title: '环状星云专题',
    targetId: 'm57',
    reward: 480,
    detail: '行星状星云专题：在目镜里对准 M57 环状星云，记录一张上传。',
  },
  {
    id: 'bounty-hercules',
    title: '武仙座球状星团',
    targetId: 'm13',
    reward: 430,
    detail: '夏季深空专题：M13 是北天最亮的球状星团，记录一张就够。',
  },
];

/** 这条记录能触发哪个还没完成的悬赏 */
export function bountyForEntry(entry: LogEntry, claimed: ReadonlySet<string>): Bounty | undefined {
  return BOUNTIES.find((bounty) => !claimed.has(bounty.id) && bounty.targetId === entry.targetId);
}
