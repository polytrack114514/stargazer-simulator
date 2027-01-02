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
  /** 对应相册里的真实成片 id */
  photoId?: string;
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
const SLOT_KEY = 'stargazer.slot.v1';

/** 可选的存档槽位 */
export const SAVE_SLOTS = [1, 2, 3] as const;
export type SaveSlot = (typeof SAVE_SLOTS)[number];

function storageKeyFor(slot: SaveSlot): string {
  return `${STORAGE_KEY}.s${slot}`;
}

function isSaveSlot(value: unknown): value is SaveSlot {
  return SAVE_SLOTS.includes(value as SaveSlot);
}

/** 当前选中的存档槽位；旧版本的单存档会自动迁移到 1 号位 */
export function loadCurrentSlot(): SaveSlot {
  const storage = safeStorage();
  if (!storage) return 1;
  try {
    const raw = storage.getItem(SLOT_KEY);
    const parsed = raw ? Number(raw) : Number.NaN;
    if (isSaveSlot(parsed)) return parsed;
    const legacy = storage.getItem(STORAGE_KEY);
    if (legacy && !storage.getItem(storageKeyFor(1))) {
      storage.setItem(storageKeyFor(1), legacy);
    }
    if (legacy) storage.setItem(SLOT_KEY, '1');
    return 1;
  } catch {
    return 1;
  }
}

export function storeCurrentSlot(slot: SaveSlot): void {
  try {
    safeStorage()?.setItem(SLOT_KEY, String(slot));
  } catch {
    // 隐私模式下写入会失败，按当前页面有效即可
  }
}

export interface SaveSlotSummary {
  slot: SaveSlot;
  exists: boolean;
  /** 最近一次写入的时间戳，0 表示未知 */
  updatedAt: number;
  money: number;
  /** 日志里保留的记录条数 */
  records: number;
  /** 累计观测条数 */
  observations: number;
}

export function readSaveSlot(slot: SaveSlot): SaveSlotSummary {
  const empty: SaveSlotSummary = {
    slot,
    exists: false,
    updatedAt: 0,
    money: 0,
    records: 0,
    observations: 0,
  };
  try {
    const raw = safeStorage()?.getItem(storageKeyFor(slot));
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    if (!parsed || typeof parsed !== 'object') return empty;
    const records = Array.isArray(parsed.entries) ? parsed.entries.length : 0;
    return {
      slot,
      exists: true,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : 0,
      money: typeof parsed.money === 'number' ? parsed.money : 0,
      records,
      observations:
        typeof parsed.observations === 'number' ? Math.max(records, parsed.observations) : records,
    };
  } catch {
    return empty;
  }
}

/** 导出某个槽位的原始存档文本，没有存档时返回 null */
export function exportSaveSlot(slot: SaveSlot): string | null {
  try {
    return safeStorage()?.getItem(storageKeyFor(slot)) ?? null;
  } catch {
    return null;
  }
}

/** 把外部 JSON 导入到指定槽位；结构不像存档时返回 false */
export function importSaveSlot(slot: SaveSlot, raw: string): boolean {
  try {
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
    if (!Array.isArray(parsed.entries) && !Array.isArray(parsed.completed)) return false;
    safeStorage()?.setItem(storageKeyFor(slot), JSON.stringify(parsed));
    return true;
  } catch {
    return false;
  }
}

export function clearSaveSlot(slot: SaveSlot): void {
  try {
    safeStorage()?.removeItem(storageKeyFor(slot));
  } catch {
    // 忽略
  }
}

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
  /** 累计观测记录条数（日志只保留最近 60 条，成就用它统计总量） */
  observations?: number;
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
  /** 已经领取的观测成就 id */
  achievements?: string[];
  /** 已经领过奖励的观测计划日期（YYYY-MM-DD） */
  plans?: string[];
  /** 守到日出的次数 */
  nightWatches?: number;
  /** 电车累计里程（km）与剩余续航（km） */
  tramOdometerKm?: number;
  tramRangeKm?: number;
  /** 旧磁带主线已经解锁的线索 id */
  tapeClues?: string[];
  /** 已经扎营过的露营地 id（地点:营地） */
  campedSpots?: string[];
  /** 最近一次保存的时间戳（毫秒），用于存档槽位列表 */
  updatedAt?: number;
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
  /** 已经领取奖励的观测成就 id */
  readonly claimedAchievements = new Set<string>();
  /** 已经领过奖励的观测计划日期 */
  readonly claimedPlans = new Set<string>();
  /** 守到日出的次数 */
  nightWatches = 0;
  /** 电车累计里程（km）与剩余续航（km），刷新后保留 */
  tramOdometerKm = 0;
  tramRangeKm = -1;
  /** 旧磁带主线线索与露营记录 */
  readonly tapeClues = new Set<string>();
  readonly campedSpots = new Set<string>();
  /** 当前所在地点，换地点后会写进存档 */
  location: LocationId = HOME_LOCATION;
  /** 累计观测记录条数，日志被裁剪后仍然保留 */
  totalObservations = 0;
  /** 当前使用的存档槽位 */
  readonly slot: SaveSlot;
  private readonly storageKey: string;

  constructor(
    private readonly storage: Storage | null = safeStorage(),
    slot: SaveSlot = loadCurrentSlot(),
  ) {
    this.slot = slot;
    this.storageKey = storageKeyFor(slot);
    this.load();
  }

  private load(): void {
    if (!this.storage) return;
    let parsed: SavedState | null = null;
    try {
      const raw = this.storage.getItem(this.storageKey);
      if (!raw) return;
      parsed = JSON.parse(raw) as SavedState;
    } catch {
      // 存档不是合法 JSON 时忽略，不影响本次观测
      return;
    }
    if (!parsed || typeof parsed !== 'object') return;

    const ids = (value: unknown): string[] =>
      Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];

    // 旧存档里可能有残缺记录，先过滤掉，避免一条坏数据清空整个日志
    this.entries = Array.isArray(parsed.entries)
      ? parsed.entries.filter(
          (entry): entry is LogEntry =>
            !!entry && typeof entry === 'object' && typeof (entry as LogEntry).targetId === 'string',
        )
      : [];
    this.totalObservations = Number.isFinite(parsed.observations)
      ? Math.max(this.entries.length, Number(parsed.observations))
      : this.entries.length;
    for (const id of ids(parsed.completed)) this.completed.add(id);
    if (typeof parsed.money === 'number' && Number.isFinite(parsed.money)) {
      this.money = Math.max(0, parsed.money);
    }
    for (const id of ids(parsed.owned)) this.owned.add(id);
    for (const id of ids(parsed.published)) this.published.add(id);
    for (const id of ids(parsed.assembled)) this.assembled.add(id);
    for (const id of ids(parsed.bounties)) this.claimedBounties.add(id);
    for (const id of ids(parsed.commissions)) this.claimedCommissions.add(id);
    for (const id of ids(parsed.codexRewards)) this.claimedCodex.add(id);
    for (const id of ids(parsed.achievements)) this.claimedAchievements.add(id);
    for (const id of ids(parsed.plans)) this.claimedPlans.add(id);
    if (typeof parsed.nightWatches === 'number' && Number.isFinite(parsed.nightWatches)) {
      this.nightWatches = Math.max(0, Math.floor(parsed.nightWatches));
    }
    if (typeof parsed.tramOdometerKm === 'number' && Number.isFinite(parsed.tramOdometerKm)) {
      this.tramOdometerKm = Math.max(0, parsed.tramOdometerKm);
    }
    if (typeof parsed.tramRangeKm === 'number' && Number.isFinite(parsed.tramRangeKm)) {
      this.tramRangeKm = Math.max(0, parsed.tramRangeKm);
    }
    for (const id of ids(parsed.tapeClues)) this.tapeClues.add(id);
    for (const id of ids(parsed.campedSpots)) this.campedSpots.add(id);
    if (Array.isArray(parsed.discovered)) {
      for (const id of ids(parsed.discovered)) this.discovered.add(id);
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
    if (parsed.deployments && typeof parsed.deployments === 'object') {
      for (const [id, deployment] of Object.entries(parsed.deployments)) {
        if (!deployment) continue;
        this.deployments.set(id, {
          x: Number(deployment.x) || 0,
          z: Number(deployment.z) || 0,
          rotation: Number(deployment.rotation) || 0,
          state:
            deployment.state === 'assembled' || deployment.state === 'placed'
              ? deployment.state
              : 'packed',
          aimYaw: Number.isFinite(deployment.aimYaw) ? Number(deployment.aimYaw) : undefined,
          aimPitch: Number.isFinite(deployment.aimPitch) ? Number(deployment.aimPitch) : undefined,
        });
      }
    }
  }

  private save(): void {
    if (!this.storage) return;
    const payload: SavedState = {
      entries: this.entries,
      completed: [...this.completed],
      observations: this.totalObservations,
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
      achievements: [...this.claimedAchievements],
      plans: [...this.claimedPlans],
      nightWatches: this.nightWatches,
      tramOdometerKm: this.tramOdometerKm,
      tramRangeKm: this.tramRangeKm,
      tapeClues: [...this.tapeClues],
      campedSpots: [...this.campedSpots],
      updatedAt: Date.now(),
    };
    try {
      this.storage.setItem(this.storageKey, JSON.stringify(payload));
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

  hasTapeClue(id: string): boolean {
    return this.tapeClues.has(id);
  }

  /** 解锁一条旧磁带线索，新解锁返回 true */
  unlockTapeClue(id: string): boolean {
    if (this.tapeClues.has(id)) return false;
    this.tapeClues.add(id);
    this.save();
    return true;
  }

  /** 记录一次露营，首次到达该营地返回 true */
  markCampedSpot(id: string): boolean {
    if (this.campedSpots.has(id)) return false;
    this.campedSpots.add(id);
    this.save();
    return true;
  }

  /** 保存电车当前里程与续航，刷新页面后继续沿用 */
  setTramState(odometerKm: number, rangeKm: number): void {
    const nextOdometer = Math.max(0, odometerKm);
    const nextRange = Math.max(0, rangeKm);
    if (
      Math.abs(nextOdometer - this.tramOdometerKm) < 1e-6 &&
      Math.abs(nextRange - this.tramRangeKm) < 1e-6
    ) {
      return;
    }
    this.tramOdometerKm = nextOdometer;
    this.tramRangeKm = nextRange;
    this.save();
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

  /** 记录一次守到日出 */
  recordNightWatch(): number {
    this.nightWatches += 1;
    this.save();
    return this.nightWatches;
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
    this.totalObservations += 1;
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

  isAchievementClaimed(id: string): boolean {
    return this.claimedAchievements.has(id);
  }

  claimAchievement(id: string): boolean {
    if (this.claimedAchievements.has(id)) return false;
    this.claimedAchievements.add(id);
    this.save();
    return true;
  }

  /** 今晚计划是否已经领过奖励（dateKey 形如 2026-12-26） */
  isPlanRewarded(dateKey: string): boolean {
    return this.claimedPlans.has(dateKey);
  }

  /** 领取今晚计划奖励；同一天只能领一次 */
  rewardPlan(dateKey: string, amount: number): boolean {
    if (this.claimedPlans.has(dateKey)) return false;
    this.claimedPlans.add(dateKey);
    this.addMoney(amount);
    return true;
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
