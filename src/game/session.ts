/**
 * 观测日志与社团任务。数据落在 localStorage 里，刷新页面不会丢。
 */

import { HOME_LOCATION, LOCATIONS, type LocationId } from './locations';

export interface LogEntry {
  id: string;
  targetId: string;
  targetName: string;
  catalog: string;
  kind: string;
  /** ISO 时间字符串 */
  isoTime: string;
  site: string;
  gear: string;
  magnitude: number;
  /** 观测时的评价，例如"天体位于视场中心" */
  note: string;
  /** 星空照片里拍到的流星条数 */
  meteors?: number;
  /** 其中火流星的条数，价值远高于普通流星 */
  fireballs?: number;
  /** 拍照所用相机带来的打赏加成 */
  valueBonus?: number;
  /** 星空照片叠加的曝光帧数 */
  frames?: number;
  /** 星空照片评级 C / B / A / S */
  grade?: string;
  /** 记录时遇到的天象名称，例如"双子座流星雨极大" */
  event?: string;
}

export interface Mission {
  id: string;
  title: string;
  detail: string;
}

export const MISSIONS: readonly Mission[] = [
  {
    id: 'setup',
    title: '架好望远镜',
    detail: '按 3 放下铝箱，取出三脚架，看着赤道仪与镜筒自动装好。',
  },
  {
    id: 'star',
    title: '把一颗亮星放进主镜',
    detail: '用寻星镜粗对准，再切到主镜，把一颗亮星调到视场中心并按 R 记录下来。',
  },
  {
    id: 'moon',
    title: '记录一次月球',
    detail: '把月球放进目镜，在观测日志里留下一条记录，看看月相和环形山。',
  },
  {
    id: 'deepsky',
    title: '第一次深空天体',
    detail: '记录任意一个星系、星云或星团。这类目标表面亮度低，需要低倍率和大视场。',
  },
  {
    id: 'photo',
    title: '拍一张星空照片',
    detail: '场地里有一台架在三脚架上的相机。换一支镜头，长曝光一段时间，把流星轨迹叠进同一张照片。',
  },
];

const STORAGE_KEY = 'stargazer.log.v1';

/** 望远镜的三种状态：装在铝箱里、脚架立好、整套装好 */
export type TelescopeState = 'packed' | 'placed' | 'assembled';

export interface Deployment {
  x: number;
  z: number;
  rotation: number;
  state: TelescopeState;
  /** 上次观测时的镜筒指向（度），退出目镜后镜筒会保持在这个方向 */
  aimYaw?: number;
  aimPitch?: number;
}

interface SavedState {
  entries: LogEntry[];
  completed: string[];
  money?: number;
  owned?: string[];
  published?: string[];
  assembled?: string[];
  deployments?: Record<string, Deployment>;
  bounties?: string[];
  /** 当前所在地点 id */
  location?: string;
  /** 图鉴里已经观测过的天体 id */
  discovered?: string[];
  /** 已经领过赏金的每日委托 id */
  commissions?: string[];
  /** 已经领过奖励的图鉴里程碑 id */
  codexRewards?: string[];
  /** 寻星挑战的最好成绩 */
  starHops?: Record<string, { grade: string; score: number; seconds: number; date: string }>;
  /** 已经领取的观测成就 id */
  achievements?: string[];
  /** 考核通过次数与最好成绩 */
  quizPasses?: number;
  quizBest?: number;
  /** 光轴校准次数与完美校准次数 */
  collimationRuns?: number;
  collimationPerfect?: number;
  /** 校准加成到期时间（毫秒时间戳） */
  collimationUntil?: number;
}

/** 社团给的启动资金 */
const STARTING_MONEY = 200;

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export class Session {
  entries: LogEntry[] = [];
  readonly completed = new Set<string>();
  /** 账户余额，单位 ¥ */
  money = STARTING_MONEY;
  /** 已拥有的望远镜 id */
  readonly owned = new Set<string>(['newton150']);
  /** 已经上传到天文社区的日志 id */
  readonly published = new Set<string>();
  /** 已经装配校准好的望远镜 id */
  readonly assembled = new Set<string>();
  /** 每台望远镜当前的摆放位置与状态 */
  readonly deployments = new Map<string, Deployment>();
  /** 已经领过赏金的社区悬赏 id */
  readonly claimedBounties = new Set<string>();
  /** 图鉴里已经观测过的天体 id */
  readonly discovered = new Set<string>();
  /** 已经完成的每日委托 id */
  readonly claimedCommissions = new Set<string>();
  /** 已经领取的图鉴里程碑 id */
  readonly claimedCodex = new Set<string>();
  /** 寻星挑战最好成绩 */
  readonly starHops = new Map<string, { grade: string; score: number; seconds: number; date: string }>();
  /** 已经领取奖励的观测成就 id */
  readonly claimedAchievements = new Set<string>();
  /** 观测员考核通过次数 */
  quizPasses = 0;
  /** 考核最好成绩（答对题数） */
  quizBest = 0;
  /** 光轴校准次数 */
  collimationRuns = 0;
  /** 完美校准次数 */
  collimationPerfect = 0;
  /** 校准加成到期时间 */
  collimationUntil = 0;
  /** 当前所在地点，换地点后会写进存档 */
  location: LocationId = HOME_LOCATION;

  constructor(private readonly storage: Storage | null = safeStorage()) {
    this.load();
  }

  private load(): void {
    if (!this.storage) return;
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedState;
      this.entries = Array.isArray(parsed.entries) ? parsed.entries : [];
      for (const id of parsed.completed ?? []) this.completed.add(id);
      if (typeof parsed.money === 'number' && Number.isFinite(parsed.money)) {
        this.money = Math.max(0, parsed.money);
      }
      for (const id of parsed.owned ?? []) this.owned.add(id);
      for (const id of parsed.published ?? []) this.published.add(id);
      for (const id of parsed.assembled ?? []) this.assembled.add(id);
      for (const id of parsed.bounties ?? []) this.claimedBounties.add(id);
      for (const id of parsed.commissions ?? []) this.claimedCommissions.add(id);
      for (const id of parsed.codexRewards ?? []) this.claimedCodex.add(id);
      for (const [id, record] of Object.entries(parsed.starHops ?? {})) {
        if (!record) continue;
        this.starHops.set(id, {
          grade: String(record.grade),
          score: Number(record.score) || 0,
          seconds: Number(record.seconds) || 0,
          date: String(record.date ?? ''),
        });
      }
      for (const id of parsed.achievements ?? []) this.claimedAchievements.add(id);
      this.quizPasses = Math.max(0, Number(parsed.quizPasses) || 0);
      this.quizBest = Math.max(0, Number(parsed.quizBest) || 0);
      this.collimationRuns = Math.max(0, Number(parsed.collimationRuns) || 0);
      this.collimationPerfect = Math.max(0, Number(parsed.collimationPerfect) || 0);
      this.collimationUntil = Number(parsed.collimationUntil) || 0;
      if (Array.isArray(parsed.discovered)) {
        for (const id of parsed.discovered) this.discovered.add(id);
      } else {
        // 旧存档没有图鉴字段，从已有观测记录里补出来
        for (const entry of this.entries) {
          if (!entry.targetId.startsWith('photo-')) this.discovered.add(entry.targetId);
        }
      }
      if (
        typeof parsed.location === 'string' &&
        Object.prototype.hasOwnProperty.call(LOCATIONS, parsed.location)
      ) {
        this.location = parsed.location as LocationId;
      }
      for (const [id, deployment] of Object.entries(parsed.deployments ?? {})) {
        if (!deployment) continue;
        this.deployments.set(id, {
          x: Number(deployment.x) || 0,
          z: Number(deployment.z) || 0,
          rotation: Number(deployment.rotation) || 0,
          state: deployment.state === 'assembled' || deployment.state === 'placed' ? deployment.state : 'packed',
          aimYaw: Number.isFinite(deployment.aimYaw) ? Number(deployment.aimYaw) : undefined,
          aimPitch: Number.isFinite(deployment.aimPitch) ? Number(deployment.aimPitch) : undefined,
        });
      }
    } catch {
      // 存档损坏时直接忽略，不影响本次观测
      this.entries = [];
      this.completed.clear();
    }
  }

  private save(): void {
    if (!this.storage) return;
    const payload: SavedState = {
      entries: this.entries,
      completed: [...this.completed],
      money: this.money,
      owned: [...this.owned],
      published: [...this.published],
      assembled: [...this.assembled],
      deployments: Object.fromEntries(this.deployments),
      bounties: [...this.claimedBounties],
      location: this.location,
      discovered: [...this.discovered],
      commissions: [...this.claimedCommissions],
      codexRewards: [...this.claimedCodex],
      starHops: Object.fromEntries(this.starHops),
      achievements: [...this.claimedAchievements],
      quizPasses: this.quizPasses,
      quizBest: this.quizBest,
      collimationRuns: this.collimationRuns,
      collimationPerfect: this.collimationPerfect,
      collimationUntil: this.collimationUntil,
    };
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // 隐私模式下写入会失败，属于正常情况
    }
  }

  addMoney(amount: number): void {
    this.money = Math.max(0, this.money + amount);
    this.save();
  }

  spend(amount: number): boolean {
    if (this.money < amount) return false;
    this.money -= amount;
    this.save();
    return true;
  }

  /** 记录当前所在地点，刷新后能回到同一片星空下 */
  setLocation(id: LocationId): void {
    if (this.location === id) return;
    this.location = id;
    this.save();
  }

  own(id: string): void {
    this.owned.add(id);
    this.save();
  }

  isOwned(id: string): boolean {
    return this.owned.has(id);
  }

  publish(entryId: string): boolean {
    if (this.published.has(entryId)) return false;
    this.published.add(entryId);
    this.save();
    return true;
  }

  isPublished(entryId: string): boolean {
    return this.published.has(entryId);
  }

  markAssembled(id: string): void {
    this.assembled.add(id);
    this.save();
  }

  isAssembled(id: string): boolean {
    return this.assembled.has(id);
  }

  getDeployment(id: string): Deployment | undefined {
    return this.deployments.get(id);
  }

  setDeployment(id: string, deployment: Deployment): void {
    this.deployments.set(id, deployment);
    this.save();
  }

  /** 拆回铝箱：只改状态，丢掉场地坐标 */
  packDeployment(id: string): void {
    this.deployments.set(id, { x: 0, z: 0, rotation: 0, state: 'packed' });
    this.save();
  }

  isBountyClaimed(id: string): boolean {
    return this.claimedBounties.has(id);
  }

  /** 标记悬赏完成，返回是否是新完成的。 */
  claimBounty(id: string): boolean {
    if (this.claimedBounties.has(id)) return false;
    this.claimedBounties.add(id);
    this.save();
    return true;
  }

  /** 完成一条任务，返回是否是新完成的。 */
  complete(id: string): boolean {
    if (this.completed.has(id)) return false;
    this.completed.add(id);
    this.save();
    return true;
  }

  isComplete(id: string): boolean {
    return this.completed.has(id);
  }

  addEntry(entry: Omit<LogEntry, 'id'>): LogEntry {
    const record: LogEntry = { ...entry, id: createId() };
    this.entries.unshift(record);
    if (this.entries.length > 60) this.entries.length = 60;
    if (!record.targetId.startsWith('photo-')) this.discovered.add(record.targetId);
    this.save();
    return record;
  }

  /** 修改一条已有记录（堆栈叠加照片时用） */
  updateEntry(id: string, patch: Partial<LogEntry>): LogEntry | null {
    const entry = this.entries.find((item) => item.id === id);
    if (!entry) return null;
    Object.assign(entry, patch);
    this.save();
    return entry;
  }

  getEntry(id: string): LogEntry | undefined {
    return this.entries.find((item) => item.id === id);
  }

  isCommissionClaimed(id: string): boolean {
    return this.claimedCommissions.has(id);
  }

  claimCommission(id: string): boolean {
    if (this.claimedCommissions.has(id)) return false;
    this.claimedCommissions.add(id);
    this.save();
    return true;
  }

  isCodexClaimed(id: string): boolean {
    return this.claimedCodex.has(id);
  }

  claimCodex(id: string): boolean {
    if (this.claimedCodex.has(id)) return false;
    this.claimedCodex.add(id);
    this.save();
    return true;
  }

  recordStarHop(
    id: string,
    result: { grade: string; score: number; seconds: number },
  ): { best: boolean; previousScore: number } {
    const previous = this.starHops.get(id);
    const best = !previous || result.score > previous.score;
    if (best) {
      this.starHops.set(id, { ...result, date: new Date().toISOString() });
      this.save();
    }
    return { best, previousScore: previous?.score ?? 0 };
  }

  isAchievementClaimed(id: string): boolean {
    return this.claimedAchievements.has(id);
  }

  claimAchievement(id: string): boolean {
    if (this.claimedAchievements.has(id)) return false;
    this.claimedAchievements.add(id);
    this.save();
    return true;
  }

  /** 记录一次考核成绩，返回最好成绩是否被刷新 */
  recordQuiz(correct: number, total: number): { passed: boolean; newBest: boolean } {
    const passed = correct >= Math.ceil(total * 0.8);
    const newBest = correct > this.quizBest;
    if (newBest) this.quizBest = correct;
    if (passed) this.quizPasses += 1;
    this.save();
    return { passed, newBest };
  }

  /** 记录一次光轴校准；perfect 表示星点几乎完全居中 */
  recordCollimation(perfect: boolean): void {
    this.collimationRuns += 1;
    if (perfect) this.collimationPerfect += 1;
    // 校准好之后的 6 小时内，主镜的极限星等有轻微提升
    this.collimationUntil = Date.now() + 6 * 3_600_000;
    this.save();
  }

  get collimationActive(): boolean {
    return Date.now() < this.collimationUntil;
  }

  get discoveredCount(): number {
    return this.discovered.size;
  }

  clearEntries(): void {
    this.entries = [];
    this.save();
  }

  get completedCount(): number {
    return this.completed.size;
  }
}

function safeStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
