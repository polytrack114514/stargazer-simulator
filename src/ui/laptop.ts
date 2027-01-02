import { TELESCOPES, typeLabel, type TelescopeSpec } from '../game/telescopes';
import { CAMERAS, type CameraSpec } from '../game/cameras';
import { VEHICLES } from '../game/vehicles';
import { BOUNTIES, bountyForEntry } from '../game/bounties';
import { CODEX_MILESTONES, commissionsForDate } from '../game/commissions';
import type { SkyEvent } from '../game/events';
import { LIGHT_POLLUTION_SOURCE, LOCATIONS, type LocationId } from '../game/locations';
import { formatPlanTime, type NightPlan } from '../game/planning';
import { formatPassDuration, type IssPass } from '../game/issPasses';
import { ACHIEVEMENTS, type AchievementStats } from '../game/achievements';
import { formatCountdown, upcomingEvents } from '../game/countdown';
import { blackMarbleTileUrl, type BlackMarbleSample } from '../game/blackMarble';
import { TARGETS, kindLabel, type SkyTarget, type TargetKind } from '../game/targets';
import { fetchNasaImage, nasaQueryFor, nasaSearchUrl } from '../game/nasaImages';
import { BUNDLED_DEEP_SKY_IMAGES } from '../game/deepSkyManifest';
import type { WeatherInfo } from '../game/weather';
import type { LogEntry, Session } from '../game/session';
import {
  SAVE_SLOTS,
  clearSaveSlot,
  exportSaveSlot,
  importSaveSlot,
  readSaveSlot,
  storeCurrentSlot,
} from '../game/session';
import { SOLAR_FILTERS } from '../game/solar';
import { buildStatistics } from '../game/statistics';
import { closeDialog, drawSketchCard, openDialog } from './panels';
import {
  albumPhotoExif,
  deleteAlbumPhoto,
  downloadAlbumPhoto,
  downloadBlob,
  exportTimelapse,
  listAlbumPhotos,
  type AlbumPhoto,
} from '../game/album';
import { exifSummary } from '../game/exif';
import { TAPE_CLUES, TAPE_REQUIRED_CLUES } from '../game/story';

export type LaptopApp =
  | 'shop'
  | 'plan'
  | 'achievements'
  | 'community'
  | 'locations'
  | 'commissions'
  | 'codex'
  | 'review'
  | 'album'
  | 'stats'
  | 'saves'
  | 'tape';

export interface PublishResult {
  likes: number;
  tips: number;
  bounty?: { title: string; reward: number };
}

export interface PublishBatchResult {
  count: number;
  likes: number;
  tips: number;
  bounties: Array<{ title: string; reward: number }>;
}

export interface LaptopHandlers {
  /** 返回是否购买成功 */
  onBuy(spec: TelescopeSpec): boolean;
  onBuyCamera(spec: CameraSpec): boolean;
  onBuyAccessory(id: string, price: number): boolean;
  /** 当前所在地 */
  getLocation(): LocationId;
  /** 当前游戏内时间 */
  getTime(): Date;
  /** 今晚生效的天象 */
  getSkyEvents(): SkyEvent[];
  /** 当前地点的天气 */
  getWeather(): WeatherInfo;
  /** 当前地点的 NASA GIBS VIIRS 夜光采样 */
  getBlackMarble(): BlackMarbleSample | null;
  /** 今晚观测计划（按当前时间与实时天气现算） */
  getTonightPlan(): NightPlan;
  /** 未来两次真实 ISS 过境 */
  getIssPasses(): IssPass[];
  /** 星图 / 计划里点选了某个目标 */
  onSelectTarget(id: string): void;
  /** 成就进度 */
  getAchievementStats(): AchievementStats;
  /** 领取成就奖励，成功返回奖励金额 */
  onClaimAchievement(id: string): number | null;
  /** 返回是否旅行成功（余额不足 / 已在该地则失败） */
  onTravel(id: LocationId): boolean;
  onPublish(entry: LogEntry): PublishResult | null;
  /** 一键上传多张还没发布的草图 */
  onPublishMany(entries: LogEntry[]): PublishBatchResult | null;
  onClose(): void;
}

/** 2× 巴洛镜 */
export const BARLOW = {
  id: 'barlow',
  name: '2× 巴洛增倍镜',
  price: 1400,
  description:
    '接在目镜前把有效焦距翻倍：放大倍率 ×2、视场减半，看月面和行星细节更从容。目镜里按 B 开关。',
} as const;

/** GoTo 自动寻星模块 */
export const GOTO_MODULE = {
  id: 'goto',
  name: 'GoTo 自动寻星模块',
  price: 5200,
  description:
    '装在赤道仪上的电动寻星组件：先在星图里选好目标，进目镜后按 T 自动转到目标位置，不用再手动一点点对。',
} as const;

export const ACCESSORIES = [BARLOW, GOTO_MODULE, ...SOLAR_FILTERS] as const;

const TIP_BASE: Record<string, number> = {
  星系: 340,
  星云: 290,
  星团: 170,
  行星状星云: 240,
  月球: 110,
  恒星: 60,
  行星: 180,
  星空照片: 130,
};

function hash(text: string): number {
  let value = 2_166_136_261;
  for (let i = 0; i < text.length; i += 1) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16_777_619);
  }
  return Math.abs(value);
}

/** 一条草图上传后大概能收到多少打赏（按 id 稳定，刷新也不会变） */
export function tipFor(entry: LogEntry): number {
  let base = TIP_BASE[entry.kind] ?? 110;

  // 流星照片在社区里最抢手：每拍到一条流星额外加钱，火流星更值钱
  if (entry.kind === '星空照片') {
    base += Math.min(8, entry.meteors ?? 0) * 110;
    base += (entry.fireballs ?? 0) * 520;
  }

  const jitter = (hash(entry.id) % 41) / 100;
  const bonus = entry.valueBonus ?? 1;
  return Math.round((base * (0.85 + jitter) * bonus) / 5) * 5;
}

export function likesFor(entry: LogEntry): number {
  return 8 + (hash(entry.id) % 61);
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function money(value: number): string {
  return `¥ ${value.toLocaleString('zh-CN')}`;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(date.getMonth() + 1)}.${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** 按 1 打开的笔记本电脑：商店 + 天文社区。 */
export class Laptop {
  readonly element: HTMLDivElement;

  private readonly moneyLabel = el('span', 'laptop-money');
  private readonly content = el('div', 'laptop-content');
  private readonly dockButtons: HTMLButtonElement[] = [];
  private app: LaptopApp = 'shop';
  private open = false;

  constructor(
    private readonly session: Session,
    private readonly handlers: LaptopHandlers,
  ) {
    this.element = el('div', 'laptop');
    this.element.hidden = true;

    const frame = el('div', 'laptop-frame');

    const bar = el('div', 'laptop-bar');
    bar.append(el('span', 'laptop-brand', 'STARGAZER OS'), this.moneyLabel);
    const close = el('button', 'laptop-close', '×');
    close.type = 'button';
    close.addEventListener('click', () => this.close());
    bar.append(close);

    const main = el('div', 'laptop-main');
    const dock = el('nav', 'laptop-dock');
    const apps: Array<[LaptopApp, string]> = [
      ['shop', '商店'],
      ['plan', '观测计划'],
      ['review', '今晚回顾'],
      ['album', '相册'],
      ['stats', '观测统计'],
      ['achievements', '成就'],
      ['tape', '旧磁带'],
      ['community', '天文社区'],
      ['locations', '地点'],
      ['commissions', '委托'],
      ['codex', '图鉴'],
      ['saves', '存档'],
    ];
    for (const [id, label] of apps) {
      const button = el('button', 'dock-button', label);
      button.type = 'button';
      button.dataset.app = id;
      button.addEventListener('click', () => this.switchTo(id));
      this.dockButtons.push(button);
      dock.append(button);
    }

    main.append(dock, this.content);
    frame.append(bar, main);
    this.element.append(frame);
  }

  isOpen(): boolean {
    return this.open;
  }

  openWith(app: LaptopApp = 'shop'): void {
    this.app = app;
    this.element.hidden = false;
    this.open = true;
    this.render();
  }

  close(): void {
    if (!this.open) return;
    this.open = false;
    this.element.hidden = true;
    this.handlers.onClose();
  }

  private switchTo(app: LaptopApp): void {
    this.app = app;
    this.render();
  }

  private render(): void {
    this.moneyLabel.textContent = money(this.session.money);
    this.dockButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.app === this.app);
    });
    this.content.replaceChildren();
    if (this.app === 'shop') this.renderShop();
    else if (this.app === 'plan') this.renderPlan();
    else if (this.app === 'review') this.renderReview();
    else if (this.app === 'album') this.renderAlbum();
    else if (this.app === 'achievements') this.renderAchievements();
    else if (this.app === 'community') this.renderCommunity();
    else if (this.app === 'locations') this.renderLocations();
    else if (this.app === 'commissions') this.renderCommissions();
    else if (this.app === 'saves') this.renderSaves();
    else if (this.app === 'stats') this.renderStats();
    else if (this.app === 'tape') this.renderTape();
    else this.renderCodex();
  }

  /** 旧磁带主线：五条线索与进度 */
  private renderTape(): void {
    const unlocked = this.session.tapeClues;
    const requiredDone = TAPE_REQUIRED_CLUES.every((id) => unlocked.has(id));
    const endingDone = unlocked.has('ending');
    const progress = TAPE_CLUES.filter((clue) => unlocked.has(clue.id)).length;
    const summary = endingDone
      ? '主线已完成：你替 1998 年的观测社把那晚的愿望许完了。'
      : requiredDone
        ? '四条线索已经集齐，回装备间重新播放旧磁带，听听 B 面。'
        : '一盘 1998 年留下的旧磁带，还有几条线索散落在观测点和周边营地。集齐四条后回装备间重听磁带。';
    this.content.append(
      el('h3', 'laptop-title', `旧磁带 · 1998（${progress} / ${TAPE_CLUES.length}）`),
      el('p', 'laptop-note', summary),
    );

    const list = el('div', 'shop-grid');
    for (let i = 0; i < TAPE_CLUES.length; i += 1) {
      const clue = TAPE_CLUES[i];
      const got = unlocked.has(clue.id);
      const card = el('article', `scope-card${got ? ' equipped' : ''}`);
      const head = el('div', 'scope-head');
      head.append(
        el('strong', 'scope-name', got ? clue.title : `线索 ${i + 1} · 未解锁`),
        el('span', 'scope-type', got ? '已解锁' : '线索'),
      );
      const desc = el('p', 'scope-desc', got ? clue.text : clue.hint);
      card.append(head, desc);
      list.append(card);
    }
    this.content.append(list);
  }

  /** 今晚观测计划：未来 12 小时内适合观测的目标与真实 ISS 过境 */
  private renderPlan(): void {
    const plan = this.handlers.getTonightPlan();
    const now = this.handlers.getTime();
    const dayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const recordedToday = new Map<string, string>();
    for (const entry of this.session.entries) {
      const date = new Date(entry.isoTime);
      const entryKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      if (entryKey === dayKey) recordedToday.set(entry.targetId, entry.isoTime);
    }
    this.content.append(
      el('h3', 'laptop-title', '今晚观测计划'),
      el(
        'p',
        'laptop-note',
        '按当前地点、实时天气、月相和光污染，从未来 12 小时里挑出地平高度 ≥ 15° 且天色够暗的目标。点目标可同步到星图选择。',
      ),
    );

    const summary = el('div', 'commission-status');
    const windowCard = el('div', 'status-card');
    const darkText =
      plan.darkStart && plan.darkEnd
        ? `天黑时段 ${formatPlanTime(plan.darkStart)} – ${formatPlanTime(plan.darkEnd)}`
        : '未来 12 小时内没有完全天黑，深空观测会受影响';
    windowCard.append(
      el('strong', undefined, `今晚天空 · ${darkText}`),
      el('span', 'status-meta', plan.weather),
      el('span', 'status-meta', `月相：${plan.moon.text}`),
      el('span', 'status-meta', plan.moon.note),
    );
    summary.append(windowCard);

    const passes = this.handlers.getIssPasses();
    const issCard = el('div', 'status-card');
    if (passes.length > 0) {
      const lines = passes.slice(0, 3).map((pass) => {
        const start = new Date(pass.start);
        const end = new Date(pass.end);
        return `${formatPlanTime(start)}–${formatPlanTime(end)} · 最高 ${pass.maxAltitude.toFixed(0)}° · ${formatPassDuration(pass)}`;
      });
      issCard.append(
        el('strong', undefined, '国际空间站过境（SGP4 实时 TLE 预报）'),
        ...lines.map((line) => el('span', 'status-meta', line)),
      );
    } else {
      issCard.append(
        el('strong', undefined, '国际空间站过境'),
        el('span', 'status-meta', '暂时没有可见过境，或 TLE 数据尚未取得'),
      );
    }
    summary.append(issCard);

    const upcoming = upcomingEvents(this.handlers.getTime(), 120).slice(0, 4);
    const countdownCard = el('div', 'status-card');
    if (upcoming.length > 0) {
      countdownCard.append(el('strong', undefined, '天象倒计时'));
      for (const event of upcoming) {
        const date = event.date;
        const when = `${date.getUTCMonth() + 1} 月 ${date.getUTCDate()} 日`;
        countdownCard.append(
          el('span', 'status-meta', `· ${when} ${event.title} · ${formatCountdown(event.daysAway)}`),
        );
      }
    } else {
      countdownCard.append(
        el('strong', undefined, '天象倒计时'),
        el('span', 'status-meta', '未来四个月没有重大的日月食、流星雨极大或行星冲日'),
      );
    }
    summary.append(countdownCard);

    if (plan.items.length > 0) {
      const top = plan.items[0];
      const recommendCard = el('div', 'status-card');
      recommendCard.append(
        el('strong', undefined, `此刻最值得看：${top.name}`),
        el(
          'span',
          'status-meta',
          `${top.kind} · 最高 ${top.maxAltitude.toFixed(0)}° · 最佳 ${formatPlanTime(top.bestTime)} 在${top.direction}方 · ${top.note}`,
        ),
      );
      summary.append(recommendCard);

      const doneCount = plan.items.filter((item) => recordedToday.has(item.targetId)).length;
      const progressCard = el('div', 'status-card');
      progressCard.append(
        el('strong', undefined, `今晚计划进度 ${doneCount} / ${plan.items.length}`),
        el('span', 'status-meta', '目标被写进观测日志后会自动打勾，全部完成可以领一次奖励。'),
      );
      if (doneCount === plan.items.length) {
        if (this.session.isPlanRewarded(dayKey)) {
          progressCard.append(el('span', 'commission-state', '✓ 今晚的计划奖励已经领过'));
        } else {
          const claim = el('button', 'chip', '领取计划奖励 +150');
          claim.type = 'button';
          claim.addEventListener('click', () => {
            if (!this.session.rewardPlan(dayKey, 150)) return;
            this.render();
          });
          const row = el('div', 'save-actions');
          row.append(claim);
          progressCard.append(row);
        }
      }
      summary.append(progressCard);
    }
    this.content.append(summary);

    if (plan.items.length === 0) {
      this.content.append(el('p', 'laptop-note', '这段时间没有特别合适的目标，等天黑后再来看看。'));
      return;
    }

    const list = el('div', 'commission-list');
    plan.items.forEach((item, index) => {
      const recordedAt = recordedToday.get(item.targetId);
      const card = el('div', `commission${recordedAt ? ' done' : ''}`);
      const head = el('div', 'commission-head');
      head.append(
        el('strong', undefined, `${recordedAt ? '✓ ' : ''}${index + 1}. ${item.name}`),
        el('span', 'commission-reward', `最高 ${item.maxAltitude.toFixed(0)}°`),
      );
      const windowText =
        item.startTime && item.endTime
          ? `${formatPlanTime(item.startTime)}–${formatPlanTime(item.endTime)}`
          : formatPlanTime(item.bestTime);
      card.append(
        head,
        el(
          'p',
          'commission-detail',
          `${item.kind} · 星等 ${item.magnitude.toFixed(1)} · 最佳 ${formatPlanTime(item.bestTime)} 在${item.direction}方 · ${windowText}`,
        ),
        el(
          'span',
          'commission-state',
          recordedAt
            ? `已记录 ${formatPlanTime(new Date(recordedAt))} · ${item.note}`
            : item.note,
        ),
      );
      card.style.cursor = 'pointer';
      card.title = '点击在星图中选中该目标';
      card.addEventListener('click', () => {
        this.handlers.onSelectTarget(item.targetId);
      });
      list.append(card);
    });
    this.content.append(list);
  }

  /** 今晚回顾：把今天的观测记录按时间顺序排成一条轨迹 */
  private renderReview(): void {
    const entries = [...this.session.entries].sort((a, b) => a.isoTime.localeCompare(b.isoTime));
    const now = this.handlers.getTime();
    const dayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
    const dayOf = (iso: string): string => {
      const date = new Date(iso);
      return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    };
    const tonight = entries.filter((entry) => dayOf(entry.isoTime) === dayKey);
    const shown = tonight.length > 0 ? tonight : entries.slice(-8);

    this.content.append(
      el('h3', 'laptop-title', '今晚观测回顾'),
      el(
        'p',
        'laptop-note',
        tonight.length > 0
          ? '按时间顺序回看今晚写下的每一条记录，照片的评级与流星统计也在里面。'
          : '今晚还没有观测记录，先列出最近写下的几条，等今晚有收获了再回来看。',
      ),
    );

    if (shown.length === 0) {
      const empty = el('div', 'status-card');
      empty.append(
        el('strong', undefined, '还没有任何观测记录'),
        el('span', 'status-meta', '架上望远镜，把目标放进目镜中心按 R，就会写进这里。'),
      );
      this.content.append(empty);
      return;
    }

    const photos = shown.filter((entry) => entry.kind === '星空照片');
    const kinds = new Set(shown.map((entry) => entry.kind));
    const meteors = shown.reduce((sum, entry) => sum + (entry.meteors ?? 0), 0);
    const fireballs = shown.reduce((sum, entry) => sum + (entry.fireballs ?? 0), 0);
    const frames = photos.reduce((sum, entry) => sum + (entry.frames ?? 1), 0);
    const gradeOrder = ['C', 'B', 'A', 'S'];
    const bestGrade = photos
      .map((entry) => entry.grade ?? '')
      .filter((grade) => gradeOrder.includes(grade))
      .sort((a, b) => gradeOrder.indexOf(b) - gradeOrder.indexOf(a))[0];

    const summary = el('div', 'commission-status');
    const summaryCard = el('div', 'status-card');
    summaryCard.append(
      el(
        'strong',
        undefined,
        tonight.length > 0 ? `今晚记录 ${shown.length} 条` : `最近记录 ${shown.length} 条`,
      ),
      el(
        'span',
        'status-meta',
        `${kinds.size} 种目标类型 · 星空照片 ${photos.length} 张 · 累计曝光 ${frames} 帧`,
      ),
      el(
        'span',
        'status-meta',
        `流星 ${meteors} 条 · 火流星 ${fireballs} 颗${bestGrade ? ` · 最高评级 ${bestGrade}` : ''}`,
      ),
    );
    summary.append(summaryCard);
    this.content.append(summary);

    const list = el('div', 'review-list');
    shown.forEach((entry, index) => {
      const time = new Date(entry.isoTime);
      const clock = `${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`;
      const row = el('div', 'review-item');
      const main = el('div', 'review-main');
      main.append(
        el('strong', undefined, entry.targetName),
        el('span', 'status-meta', `${entry.kind} · ${entry.catalog || '—'} · ${entry.site}`),
      );
      row.append(
        el('span', 'review-time', clock),
        main,
        el('span', 'review-tag', entry.grade ? `${entry.grade} 级` : `第 ${index + 1} 条`),
      );
      list.append(row);
    });
    this.content.append(list);
  }

  /** 观测相册：真实成片网格、下载、删除与延时回放导出 */
  private renderAlbum(): void {
    this.content.append(
      el('h3', 'laptop-title', '观测相册'),
      el(
        'p',
        'laptop-note',
        '每次快门结束都会把取景画面存成一张真实照片；多帧堆栈会与上一帧融合，噪点更低。',
      ),
    );

    const toolbar = el('div', 'save-actions');
    const timelapseButton = el('button', 'chip', '导出延时回放');
    timelapseButton.type = 'button';
    timelapseButton.disabled = true;
    const status = el('span', 'status-meta', '');
    toolbar.append(timelapseButton, status);
    this.content.append(toolbar);

    const grid = el('div', 'album-grid');
    this.content.append(grid);

    let photos: AlbumPhoto[] = [];
    const refresh = (): void => {
      void listAlbumPhotos().then((loaded) => {
        photos = loaded;
        grid.replaceChildren();
        if (photos.length === 0) {
          grid.append(el('p', 'laptop-note', '还没有照片，去场地里找一台相机，按空格开始第一次曝光。'));
          timelapseButton.disabled = true;
          return;
        }
        timelapseButton.disabled = photos.length < 2;
        for (const photo of photos) grid.append(this.albumCard(photo, refresh));
      });
    };

    timelapseButton.addEventListener('click', () => {
      if (photos.length < 2) return;
      timelapseButton.disabled = true;
      status.textContent = '正在合成延时回放…';
      // 超过 12 张时取最近的 12 张，按拍摄时间正序合成
      void exportTimelapse(photos.slice(0, 12).reverse()).then((blob) => {
        timelapseButton.disabled = photos.length < 2;
        if (!blob) {
          status.textContent = '这个浏览器不支持导出视频';
          return;
        }
        status.textContent = '已导出延时回放';
        downloadBlob(blob, `stargazer-night-${Date.now()}.webm`);
      });
    });

    refresh();
  }

  /** 相册里单张照片的卡片，点击查看大图 */
  private albumCard(photo: AlbumPhoto, onChange: () => void): HTMLElement {
    const card = el('figure', 'album-card');
    const image = document.createElement('img');
    image.src = photo.dataUrl;
    image.alt = photo.targetName;
    image.loading = 'lazy';
    image.addEventListener('click', () => this.openAlbumPhoto(photo, onChange));
    const caption = el('figcaption', 'album-meta');
    const time = new Date(photo.createdAt);
    const clock = `${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`;
    caption.append(
      el('strong', undefined, photo.targetName),
      el(
        'span',
        'status-meta',
        `${clock} · ${photo.lensMm} mm · ${photo.seconds} s · ${photo.frames} 帧`,
      ),
      el('span', 'album-grade', photo.grade),
      el('span', 'album-exif-badge', 'EXIF'),
    );
    card.append(image, caption);
    return card;
  }

  /** 大图查看：下载或删除 */
  private openAlbumPhoto(photo: AlbumPhoto, onChange: () => void): void {
    openDialog(`照片 · ${photo.targetName}`, (body) => {
      const image = document.createElement('img');
      image.src = photo.dataUrl;
      image.alt = photo.targetName;
      image.className = 'album-detail-image';
      body.append(image);
      body.append(
        el(
          'p',
          'laptop-note',
          `${photo.site} · ${photo.lensMm} mm · ISO 1600 · ${photo.seconds} s × ${photo.frames} 帧${photo.event ? ` · ${photo.event}` : ''}`,
        ),
      );
      const details = el('details', 'exif-details');
      details.open = true;
      details.append(el('summary', undefined, 'EXIF 观测信息'));
      const exifList = el('dl', 'exif-list');
      for (const [label, value] of exifSummary(albumPhotoExif(photo))) {
        const row = el('div', 'exif-row');
        row.append(el('dt', undefined, label), el('dd', undefined, value));
        exifList.append(row);
      }
      details.append(exifList);
      body.append(details);
      const row = el('div', 'save-actions');
      const download = el('button', 'chip', '下载 JPG（含 EXIF）');
      download.type = 'button';
      download.addEventListener('click', () => {
        const label = download.textContent ?? '下载 JPG（含 EXIF）';
        download.disabled = true;
        download.textContent = '正在写入 EXIF…';
        void downloadAlbumPhoto(photo, `stargazer-${photo.id}.jpg`).finally(() => {
          download.disabled = false;
          download.textContent = label;
        });
      });
      const remove = el('button', 'chip danger', '删除');
      remove.type = 'button';
      remove.addEventListener('click', () => {
        if (!window.confirm('删除这张照片？')) return;
        void deleteAlbumPhoto(photo.id).then(() => {
          closeDialog();
          onChange();
        });
      });
      row.append(download, remove);
      body.append(row);
    });
  }

  /** 存档槽位：载入会重新载入页面，导出 / 导入用于备份和换设备 */
  /** 长期观测统计：从日志现算，含近 12 个月柱状图与分布 */
  private renderStats(): void {
    const stats = buildStatistics(this.session.entries, this.handlers.getTime());
    this.content.append(
      el('h3', 'laptop-title', '观测统计'),
      el(
        'p',
        'laptop-note',
        '按观测日志实时汇总：每晚首末一条记录的时间差估算当晚观测时长（10 分钟 – 6 小时）。日志只保留最近 60 条，旧记录会自动退出统计。',
      ),
    );

    const grid = el('div', 'stat-grid');
    const card = (label: string, value: string, sub = ''): HTMLElement => {
      const item = el('div', 'stat-card');
      item.append(el('span', 'stat-label', label), el('strong', 'stat-value', value));
      if (sub) item.append(el('span', 'stat-sub', sub));
      grid.append(item);
      return item;
    };
    card('观测记录', `${stats.totalEntries} 条`, `覆盖 ${stats.nightCount} 个夜晚`);
    card('累计观测时长', `${stats.estimatedHours.toFixed(1)} 小时`, '按每晚首末记录估算');
    card('星空照片', `${stats.photoCount} 张`, `叠加 ${stats.totalFrames} 帧`);
    card('不同目标', `${stats.uniqueTargets} 个`, `流星 ${stats.meteors} · 火流星 ${stats.fireballs}`);
    card('连续观测', `${stats.streakDays} 天`, '从今天或昨天向前计');
    card(
      '最佳夜晚',
      stats.bestNight ? stats.bestNight.date.slice(5) : '—',
      stats.bestNight ? `${stats.bestNight.entries} 条 · ${stats.bestNight.hours.toFixed(1)} 小时` : '还没有记录',
    );
    this.content.append(grid);

    // 近 12 个月：柱高按记录条数，悬停显示照片数与时长
    this.content.append(el('h4', 'stat-heading', '近 12 个月'));
    const chart = el('div', 'stat-chart');
    const maxEntries = Math.max(1, ...stats.months.map((month) => month.entries));
    for (const month of stats.months) {
      const col = el('div', 'stat-bar-col');
      const bar = el('div', 'stat-bar');
      bar.style.height = `${Math.max(3, (month.entries / maxEntries) * 100)}%`;
      if (month.entries > 0) bar.classList.add('filled');
      col.append(bar, el('span', 'stat-bar-label', month.label));
      col.title = `${month.year} 年 ${month.month} 月：${month.entries} 条记录 · ${month.photos} 张照片 · ${month.hours.toFixed(1)} 小时 · ${month.nights} 个夜晚`;
      chart.append(col);
    }
    this.content.append(chart);

    const rows = el('div', 'stat-rows');
    const section = (title: string, items: Array<{ label: string; count: number }>): void => {
      rows.append(el('h4', 'stat-heading', title));
      const list = el('div', 'stat-list');
      if (items.length === 0) {
        list.append(el('p', 'laptop-empty', '还没有数据'));
      } else {
        const max = Math.max(...items.map((item) => item.count), 1);
        for (const item of items.slice(0, 8)) {
          const row = el('div', 'stat-row');
          const fill = el('div', 'stat-row-fill');
          fill.style.width = `${(item.count / max) * 100}%`;
          const bar = el('span', 'stat-row-bar');
          bar.append(fill);
          row.append(
            el('span', 'stat-row-name', item.label),
            bar,
            el('span', 'stat-row-value', String(item.count)),
          );
          list.append(row);
        }
      }
      rows.append(list);
    };
    section('目标类型', stats.kinds);
    section('观测地点', stats.sites);
    section('照片评级', stats.grades);
    this.content.append(rows);
  }

  private renderSaves(): void {
    this.content.append(
      el('h3', 'laptop-title', '存档'),
      el(
        'p',
        'laptop-note',
        '三个槽位各自独立、互不影响。切换槽位会重新载入页面；导出的 JSON 可以备份到别的设备再导入。',
      ),
    );

    const list = el('div', 'commission-list');
    for (const slot of SAVE_SLOTS) {
      const info = readSaveSlot(slot);
      const current = slot === this.session.slot;
      const card = el('div', `commission${current ? ' done' : ''}`);
      const head = el('div', 'commission-head');
      head.append(
        el('strong', undefined, `存档 ${slot}${current ? ' · 当前' : ''}`),
        el('span', 'commission-reward', info.exists ? money(info.money) : '空槽位'),
      );
      card.append(head);
      if (info.exists) {
        card.append(
          el('span', 'status-meta', `日志 ${info.records} 条 · 累计观测 ${info.observations} 次`),
          el(
            'span',
            'status-meta',
            info.updatedAt
              ? `保存于 ${formatDate(new Date(info.updatedAt).toISOString())}`
              : '保存时间未知',
          ),
        );
      } else {
        card.append(el('span', 'status-meta', '还没有存档，开始观测后会自动写入'));
      }

      const actions = el('div', 'save-actions');
      if (!current) {
        const load = el('button', 'chip', info.exists ? '载入此存档' : '切换到空档位');
        load.type = 'button';
        load.addEventListener('click', () => {
          storeCurrentSlot(slot);
          window.location.reload();
        });
        actions.append(load);
      }
      if (info.exists) {
        const exportButton = el('button', 'chip', '导出');
        exportButton.type = 'button';
        exportButton.addEventListener('click', () => {
          const raw = exportSaveSlot(slot);
          if (!raw) return;
          const blob = new Blob([raw], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `stargazer-save-${slot}.json`;
          link.click();
          URL.revokeObjectURL(url);
        });
        actions.append(exportButton);

        const clear = el('button', 'chip danger', '清空');
        clear.type = 'button';
        clear.addEventListener('click', () => {
          if (!window.confirm(`清空存档 ${slot} 后无法恢复，确定吗？`)) return;
          clearSaveSlot(slot);
          if (current) window.location.reload();
          else this.render();
        });
        actions.append(clear);
      }

      const importInput = document.createElement('input');
      importInput.type = 'file';
      importInput.accept = 'application/json,.json';
      importInput.hidden = true;
      importInput.addEventListener('change', () => {
        const file = importInput.files?.[0];
        if (!file) return;
        void file.text().then((text) => {
          if (!importSaveSlot(slot, text)) {
            window.alert('这个文件不像有效的存档 JSON');
            return;
          }
          if (current) window.location.reload();
          else this.render();
        });
      });
      const importButton = el('button', 'chip', '导入');
      importButton.type = 'button';
      importButton.addEventListener('click', () => importInput.click());
      actions.append(importButton, importInput);

      card.append(actions);
      list.append(card);
    }
    this.content.append(list);
  }

  /** 观测成就列表：进度从存档里现算，完成后手动领取赏金 */
  private renderAchievements(): void {
    const stats = this.handlers.getAchievementStats();
    const claimedCount = ACHIEVEMENTS.filter((item) =>
      this.session.isAchievementClaimed(item.id),
    ).length;
    this.content.append(
      el('h3', 'laptop-title', '观测成就'),
      el(
        'p',
        'laptop-note',
        `全部进度都来自你的观测记录、照片、委托和挑战，已领取 ${claimedCount} / ${ACHIEVEMENTS.length} 项奖励。`,
      ),
    );

    const list = el('div', 'commission-list');
    for (const achievement of ACHIEVEMENTS) {
      const progress = Math.min(achievement.goal, achievement.progress(stats));
      const claimed = this.session.isAchievementClaimed(achievement.id);
      const complete = progress >= achievement.goal;
      const card = el('div', `commission${claimed ? ' done' : ''}`);
      const head = el('div', 'commission-head');
      head.append(
        el('strong', undefined, achievement.title),
        el('span', 'commission-reward', `¥${achievement.reward}`),
      );
      card.append(head, el('p', 'commission-detail', achievement.detail));
      const bar = el('div', 'achv-bar');
      const fill = el('div', 'achv-fill');
      fill.style.width = `${Math.round((progress / achievement.goal) * 100)}%`;
      bar.append(fill);
      card.append(bar, el('span', 'commission-state', `${progress} / ${achievement.goal}`));

      if (claimed) {
        card.append(el('span', 'commission-state', '已领取'));
      } else if (complete) {
        const claim = el('button', 'chip buy', '领取奖励');
        claim.type = 'button';
        claim.style.marginTop = '8px';
        claim.addEventListener('click', () => {
          const reward = this.handlers.onClaimAchievement(achievement.id);
          if (reward !== null) this.render();
        });
        card.append(claim);
      }
      list.append(card);
    }
    this.content.append(list);
  }

  private renderShop(): void {
    this.content.append(
      el('h3', 'laptop-title', '望远镜'),
      el(
        'p',
        'laptop-note',
        '全部整套出售：三脚架（道布森为木底座）、赤道仪和镜筒一起带走，买回来就摆在场地上。用社区打赏攒钱，别指望几张照片就能换一台。',
      ),
    );

    const grid = el('div', 'shop-grid');

    TELESCOPES.forEach((spec) => {
      const owned = this.session.isOwned(spec.id);
      const card = el('article', `scope-card${owned ? ' equipped' : ''}`);

      const head = el('div', 'scope-head');
      head.append(el('strong', 'scope-name', spec.name), el('span', 'scope-type', typeLabel(spec.type)));

      const bundle = el(
        'span',
        'scope-bundle',
        spec.type === 'dob' ? '整套 · 木质底座 + 镜筒' : '整套 · 三脚架 + 赤道仪 + 镜筒',
      );

      const specs = el('div', 'scope-specs');
      const rows: Array<[string, string]> = [
        ['口径', `${spec.apertureMm} mm`],
        ['焦距', `${spec.focalLengthMm} mm`],
        ['焦比', `f/${(spec.focalLengthMm / spec.apertureMm).toFixed(1)}`],
      ];
      for (const [key, value] of rows) {
        const row = el('div', 'scope-row');
        row.append(el('span', undefined, key), el('span', undefined, value));
        specs.append(row);
      }

      const desc = el('p', 'scope-desc', spec.description);

      const action = el('button', 'scope-action');
      action.type = 'button';
      if (owned) {
        action.textContent = '已摆放在观测场';
        action.disabled = true;
        action.classList.add('done');
      } else {
        const affordable = this.session.money >= spec.price;
        action.textContent = affordable ? `购买 ${money(spec.price)}` : `${money(spec.price)} · 余额不足`;
        action.disabled = !affordable;
        action.classList.toggle('buy', affordable);
        action.addEventListener('click', () => {
          if (this.handlers.onBuy(spec)) this.render();
        });
      }

      card.append(head, bundle, specs, desc, action);
      grid.append(card);
    });

    this.content.append(grid);
    this.renderCameras();
    this.renderAccessories();
    this.renderVehicles();
  }

  /** 载具：目前只有一台价格不菲的纯电观星车 */
  private renderVehicles(): void {
    this.content.append(
      el('h3', 'laptop-title', '载具'),
      el(
        'p',
        'laptop-note',
        '买下的电车会停在观测点小屋旁，走近按 E 上车。驾驶舱仪表台显示速度、里程与续航，夜里自动亮起前灯。',
      ),
    );

    const grid = el('div', 'shop-grid');
    for (const spec of VEHICLES) {
      const owned = this.session.isOwned(spec.id);
      const card = el('article', `scope-card${owned ? ' equipped' : ''}`);

      const head = el('div', 'scope-head');
      head.append(el('strong', 'scope-name', spec.name), el('span', 'scope-type', '纯电载具'));

      const specs = el('div', 'scope-specs');
      const rows: Array<[string, string]> = [
        ['续航', `${spec.rangeKm} km`],
        ['电池', `${spec.batteryKwh} kWh`],
        ['极速', `${spec.maxSpeedKph} km/h`],
        ['座位', `${spec.seats} 座`],
      ];
      for (const [key, value] of rows) {
        const row = el('div', 'scope-row');
        row.append(el('span', undefined, key), el('span', undefined, value));
        specs.append(row);
      }

      const desc = el('p', 'scope-desc', spec.description);
      const action = el('button', 'scope-action');
      action.type = 'button';

      if (owned) {
        action.textContent = '已停在观测点小屋旁';
        action.disabled = true;
        action.classList.add('done');
      } else {
        const affordable = this.session.money >= spec.price;
        action.textContent = affordable
          ? `购买 ${money(spec.price)}`
          : `${money(spec.price)} · 余额不足`;
        action.disabled = !affordable;
        action.classList.toggle('buy', affordable);
        action.addEventListener('click', () => {
          if (this.handlers.onBuyAccessory(spec.id, spec.price)) this.render();
        });
      }

      card.append(head, specs, desc, action);
      grid.append(card);
    }

    this.content.append(grid);
  }

  private renderCameras(): void {
    this.content.append(
      el('h3', 'laptop-title', '相机'),
      el(
        'p',
        'laptop-note',
        '每台相机都会单独架在三脚架上摆在观测场，买回来就能走过去用；越好的相机曝光越短、堆栈上限越高、出片打赏越高。相机里按 I 调 ISO、按 H 开关构图网格。',
      ),
    );

    const grid = el('div', 'shop-grid');

    for (const spec of CAMERAS) {
      const owned = this.session.isOwned(spec.id);
      const card = el('article', `scope-card${owned ? ' equipped' : ''}`);

      const head = el('div', 'scope-head');
      head.append(
        el('strong', 'scope-name', spec.name),
        el('span', 'scope-type', `打赏 ×${spec.tipBonus.toFixed(1)}`),
      );

      const specs = el('div', 'scope-specs');
      const rows: Array<[string, string]> = [
        ['曝光时间', `×${spec.exposureScale.toFixed(2)}`],
        ['照片打赏', `×${spec.tipBonus.toFixed(1)}`],
        ['堆栈上限', `${spec.maxFrames} 帧`],
      ];
      for (const [key, value] of rows) {
        const row = el('div', 'scope-row');
        row.append(el('span', undefined, key), el('span', undefined, value));
        specs.append(row);
      }

      const desc = el('p', 'scope-desc', spec.description);
      const action = el('button', 'scope-action');
      action.type = 'button';

      if (owned) {
        action.textContent = '已架在场地上';
        action.disabled = true;
        action.classList.add('done');
      } else {
        const affordable = this.session.money >= spec.price;
        action.textContent = affordable ? `购买 ${money(spec.price)}` : `${money(spec.price)} · 余额不足`;
        action.disabled = !affordable;
        action.classList.toggle('buy', affordable);
        action.addEventListener('click', () => {
          if (this.handlers.onBuyCamera(spec)) this.render();
        });
      }

      card.append(head, specs, desc, action);
      grid.append(card);
    }

    this.content.append(grid);
  }

  /** 目镜配件与进阶器材 */
  private renderAccessories(): void {
    this.content.append(
      el('h3', 'laptop-title', '配件'),
      el(
        'p',
        'laptop-note',
        '巴洛镜按 B、GoTo 按 T、太阳滤镜按 J 切换；白天装好滤镜才能安全观测太阳。',
      ),
    );

    const specsById: Record<string, Array<[string, string]>> = {
      barlow: [['倍率', '有效焦距 ×2'], ['代价', '视场减半']],
      goto: [['操作', '目镜里按 T'], ['前提', '先在星图选中目标']],
      solarWhite: [['操作', '目镜里按 J'], ['波段', '白光全波段减光']],
      solarHalpha: [['操作', '目镜里按 J'], ['波段', '656.28 nm 窄带']],
    };
    const ownedHint: Record<string, string> = {
      barlow: '已拥有 · 目镜里按 B 开关',
      goto: '已拥有 · 目镜里按 T 自动寻星',
      solarWhite: '已拥有 · 按 J 切换白光滤镜',
      solarHalpha: '已拥有 · 按 J 切换到 Hα',
    };

    const grid = el('div', 'shop-grid');

    for (const item of ACCESSORIES) {
      const owned = this.session.isOwned(item.id);
      const card = el('article', `scope-card${owned ? ' equipped' : ''}`);

      const head = el('div', 'scope-head');
      head.append(el('strong', 'scope-name', item.name), el('span', 'scope-type', '器材升级'));

      const specs = el('div', 'scope-specs');
      const rows: Array<[string, string]> = specsById[item.id] ?? [['操作', '见说明']];
      for (const [key, value] of rows) {
        const row = el('div', 'scope-row');
        row.append(el('span', undefined, key), el('span', undefined, value));
        specs.append(row);
      }

      const desc = el('p', 'scope-desc', item.description);
      const action = el('button', 'scope-action');
      action.type = 'button';

      if (owned) {
        action.textContent = ownedHint[item.id] ?? '已拥有';
        action.disabled = true;
        action.classList.add('done');
      } else {
        const affordable = this.session.money >= item.price;
        action.textContent = affordable
          ? `购买 ${money(item.price)}`
          : `${money(item.price)} · 余额不足`;
        action.disabled = !affordable;
        action.classList.toggle('buy', affordable);
        action.addEventListener('click', () => {
          if (this.handlers.onBuyAccessory(item.id, item.price)) this.render();
        });
      }

      card.append(head, specs, desc, action);
      grid.append(card);
    }

    this.content.append(grid);
  }

  /** 每日委托、今晚天象与天气 */
  private renderCommissions(): void {
    const now = this.handlers.getTime();
    const events = this.handlers.getSkyEvents();
    const weather = this.handlers.getWeather();

    this.content.append(
      el('h3', 'laptop-title', '今日委托'),
      el(
        'p',
        'laptop-note',
        '每天 0 点刷新三条观测委托，完成后自动结算赏金；今晚天象与天气也会影响观测收益。',
      ),
    );

    const status = el('div', 'commission-status');
    const weatherCard = el('div', 'status-card');
    const weatherDetails = [
      `云量 ${Math.round(weather.cloud * 100)}%`,
      `视宁度 ${weather.seeingLabel}`,
      weather.temperatureC !== undefined ? `${Math.round(weather.temperatureC)}°C` : '',
      weather.windKmh !== undefined ? `风 ${Math.round(weather.windKmh)} km/h` : '',
      weather.humidity !== undefined ? `湿度 ${Math.round(weather.humidity)}%` : '',
    ].filter(Boolean);
    weatherCard.append(
      el('strong', undefined, `天气 · ${weather.cloudLabel} · ${weather.live ? '实时' : '模拟'}`),
      el('span', 'status-meta', weatherDetails.join(' · ')),
    );
    if (weather.live) {
      weatherCard.title = `实时天气来源：${weather.source ?? 'Open-Meteo'}`;
    }
    const locationInfo = LOCATIONS[this.handlers.getLocation()];
    const blackMarble = this.handlers.getBlackMarble();
    const lightCard = el('div', 'status-card');
    lightCard.append(
      el('strong', undefined, `光污染 · Bortle ${locationInfo.bortle}`),
      el(
        'span',
        'status-meta',
        `天空亮度 ${locationInfo.sqm.toFixed(2)} mag/arcsec²` +
          (blackMarble
            ? ` · NASA VIIRS 夜光：${blackMarble.label}（${blackMarble.index}/100）`
            : ' · NASA VIIRS 夜光采样中…'),
      ),
      el('span', 'status-meta', LIGHT_POLLUTION_SOURCE),
    );
    status.append(weatherCard, lightCard);

    if (events.length > 0) {
      for (const event of events) {
        const card = el('div', 'status-card event');
        card.append(
          el('strong', undefined, `今晚天象 · ${event.title}`),
          el('span', 'status-meta', `${event.detail}（收益 ×${event.bonus.toFixed(2)}）`),
        );
        status.append(card);
      }
    } else {
      const card = el('div', 'status-card');
      card.append(el('strong', undefined, '今晚天象 · 无特殊天象'), el('span', 'status-meta', '适合按自己的节奏慢慢看'));
      status.append(card);
    }
    this.content.append(status);

    const list = el('div', 'commission-list');
    const commissions = commissionsForDate(now);
    for (const commission of commissions) {
      const done = this.session.isCommissionClaimed(commission.id);
      const card = el('div', `commission${done ? ' done' : ''}`);
      const head = el('div', 'commission-head');
      head.append(
        el('strong', undefined, commission.title),
        el('span', 'commission-reward', money(commission.reward)),
      );
      card.append(
        head,
        el('p', 'commission-detail', commission.detail),
        el('span', 'commission-state', done ? '已完成 · 赏金已到账' : '待完成'),
      );
      list.append(card);
    }
    this.content.append(list);
  }

  /** 天体图鉴：收集进度与里程碑 */
  private renderCodex(): void {
    const discovered = this.session.discovered;
    const total = TARGETS.length;
    const count = TARGETS.filter((target) => discovered.has(target.id)).length;

    this.content.append(
      el('h3', 'laptop-title', '天体图鉴'),
      el(
        'p',
        'laptop-note',
        `每记录一个新目标就会点亮图鉴。已收集 ${count} / ${total}，收集到一定数量会自动发放奖励。已点亮的目标可以点开查看 NASA 图库实拍照片。`,
      ),
    );

    const progress = el('div', 'codex-progress');
    const bar = el('div', 'codex-bar');
    const fill = el('div', 'codex-fill');
    fill.style.width = `${total > 0 ? (count / total) * 100 : 0}%`;
    bar.append(fill);
    progress.append(bar, el('span', 'codex-count', `${Math.round((count / Math.max(total, 1)) * 100)}%`));
    this.content.append(progress);

    const milestones = el('div', 'codex-milestones');
    for (const milestone of CODEX_MILESTONES) {
      const claimed = this.session.isCodexClaimed(milestone.id);
      const reached = count >= milestone.count;
      const item = el('div', `codex-milestone${claimed ? ' done' : reached ? ' ready' : ''}`);
      item.append(
        el('strong', undefined, milestone.title),
        el('span', undefined, `${milestone.count} 种 · ${money(milestone.reward)}`),
      );
      milestones.append(item);
    }
    this.content.append(milestones);

    const kinds: TargetKind[] = ['star', 'nebula', 'cluster', 'galaxy', 'planetary', 'planet', 'moon'];
    for (const kind of kinds) {
      const targets = TARGETS.filter((target) => target.kind === kind);
      if (targets.length === 0) continue;
      const found = targets.filter((target) => discovered.has(target.id)).length;
      const section = el('div', 'codex-section');
      section.append(el('h4', 'codex-heading', `${kindLabel(kind)} · ${found}/${targets.length}`));
      const grid = el('div', 'codex-grid');
      for (const target of targets) {
        const seen = discovered.has(target.id);
        const cell = el('div', `codex-item${seen ? ' seen' : ''}`);
        cell.append(
          el('span', 'codex-name', target.name),
          el('span', 'codex-meta', seen ? target.catalog : '未观测'),
        );
        if (seen) {
          cell.classList.add('clickable');
          cell.title = `${target.name} · ${target.catalog} · 点击查看 NASA 实拍与介绍`;
          cell.addEventListener('click', () => this.openTargetDetail(target));
        } else {
          cell.title = `${target.name}：还没有观测记录`;
        }
        grid.append(cell);
      }
      section.append(grid);
      this.content.append(section);
    }
  }

  /** 图鉴详情：目标介绍 + NASA Image Library 实拍照片 */
  private openTargetDetail(target: SkyTarget): void {
    openDialog(`${target.name} · ${target.catalog}`, (body) => {
      body.append(
        el('p', 'laptop-note', target.description),
        el(
          'p',
          'muted',
          `视星等 ${target.magnitude.toFixed(1)} · 视大小 ${
            target.sizeArcmin > 0 ? `${target.sizeArcmin}′` : '点源'
          }`,
        ),
      );
      const card = el('div', 'nasa-card');
      body.append(card);

      // 常用深空目标直接使用随应用发布的内置实拍图，不依赖外网接口
      const bundled = BUNDLED_DEEP_SKY_IMAGES[target.id];
      if (bundled) {
        const image = el('img', 'nasa-image');
        image.src = bundled.file;
        image.alt = bundled.title;
        image.loading = 'lazy';
        const link = el('a', 'nasa-link', '查看原始来源 ↗');
        link.href = bundled.pageUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        card.replaceChildren(
          image,
          el('strong', 'nasa-title', bundled.title),
          el('span', 'nasa-meta', bundled.credit),
          link,
        );
        return;
      }

      card.append(el('p', 'muted', '正在从 NASA Image Library 检索实拍照片…'));

      const query = nasaQueryFor(target);
      void fetchNasaImage(target).then((result) => {
        if (!card.isConnected) return;
        if (!result) {
          card.replaceChildren(
            el('p', 'muted', `NASA 图库暂时没有找到「${query}」的实拍照片。`),
          );
          const search = el('a', 'nasa-link', '在 NASA 图库中搜索 ↗');
          search.href = nasaSearchUrl(query);
          search.target = '_blank';
          search.rel = 'noopener noreferrer';
          card.append(search);
          return;
        }
        const image = el('img', 'nasa-image');
        image.src = result.thumbnailUrl;
        image.alt = result.title;
        image.loading = 'lazy';
        image.referrerPolicy = 'no-referrer';
        const metaParts = [result.credit, result.dateCreated.slice(0, 10)].filter(Boolean);
        const link = el('a', 'nasa-link', '在 NASA 图库查看大图 ↗');
        link.href = result.pageUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        card.replaceChildren(
          image,
          el('strong', 'nasa-title', result.title),
          el('span', 'nasa-meta', metaParts.join(' · ')),
          el('p', 'nasa-desc', result.description.slice(0, 420)),
          link,
        );
      });
    });
  }

  /** 地点：买机票换观测点，装备全部打包带走 */
  private renderLocations(): void {
    const current = this.handlers.getLocation();
    this.content.append(
      el('h3', 'laptop-title', '地点'),
      el(
        'p',
        'laptop-note',
        '机票从余额里扣。出发前场地上的望远镜会全部拆回铝箱，相机也一起收走，到了新地方再重新架。',
      ),
    );

    const grid = el('div', 'shop-grid');
    for (const info of Object.values(LOCATIONS)) {
      const isCurrent = info.id === current;
      const card = el('article', `scope-card${isCurrent ? ' equipped' : ''}`);

      const head = el('div', 'scope-head');
      head.append(el('strong', 'scope-name', info.name), el('span', 'scope-type', info.region));

      const coordinates = el(
        'span',
        'scope-bundle',
        `${info.latitude.toFixed(2)}°${info.latitude >= 0 ? 'N' : 'S'} · ` +
          `${Math.abs(info.longitude).toFixed(2)}°${info.longitude >= 0 ? 'E' : 'W'} · 海拔 ${info.altitudeM} m`,
      );

      const lightPollution = el(
        'span',
        'scope-bundle',
        `光污染 Bortle ${info.bortle} · 天空亮度 ${info.sqm.toFixed(2)} mag/arcsec²`,
      );
      lightPollution.title = LIGHT_POLLUTION_SOURCE;

      const tileUrl = blackMarbleTileUrl(info.id);
      const mapLink = el('a', 'lp-map-link');
      mapLink.href = tileUrl;
      mapLink.target = '_blank';
      mapLink.rel = 'noopener noreferrer';
      mapLink.title = 'NASA GIBS · VIIRS Black Marble 夜光图（点击查看原图）';
      const mapImage = el('img', 'lp-map');
      mapImage.src = tileUrl;
      mapImage.alt = `${info.name} 附近 VIIRS 夜光图`;
      mapImage.loading = 'lazy';
      mapImage.referrerPolicy = 'no-referrer';
      mapLink.append(mapImage);
      const currentSample =
        info.id === current ? this.handlers.getBlackMarble() : null;
      const mapCaption = el(
        'span',
        'lp-map-caption',
        currentSample
          ? `NASA GIBS VIIRS 夜光：${currentSample.label}（${currentSample.index}/100）`
          : 'NASA GIBS · VIIRS Black Marble 夜光图',
      );

      const desc = el('p', 'scope-desc', info.description);
      const auroraNote = el(
        'p',
        'laptop-note',
        info.aurora
          ? '夜够黑时，北天会挂起极光；当地入夜后（约比北京时间晚 10 小时）最容易看到。'
          : '看不到极光，但银河和深空目标条件很好。',
      );

      const action = el('button', 'scope-action');
      action.type = 'button';
      if (isCurrent) {
        action.textContent = '当前所在地';
        action.disabled = true;
        action.classList.add('done');
      } else {
        const affordable = this.session.money >= info.travelCost;
        const homeward = info.id === 'lijiang';
        action.textContent = affordable
          ? `${homeward ? '返回' : '飞往'} · ${money(info.travelCost)}`
          : `${money(info.travelCost)} · 余额不足`;
        action.disabled = !affordable;
        action.classList.toggle('buy', affordable);
        action.addEventListener('click', () => {
          if (this.handlers.onTravel(info.id)) this.render();
        });
      }

      card.append(
        head,
        coordinates,
        lightPollution,
        mapLink,
        mapCaption,
        desc,
        auroraNote,
        action,
      );
      grid.append(card);
    }
    this.content.append(grid);
  }

  private renderCommunity(): void {
    this.content.append(
      el('h3', 'laptop-title', '天文社区'),
      el(
        'p',
        'laptop-note',
        '把你的观测草图发到社区，其他爱好者会点赞并打赏。同一张草图只能发一次；拍到悬赏目标还能额外领一笔赏金。想省事可以直接一键上传全部草图。A / S 级星空照片当天第一张上传会入选「每日一图」，额外奖励 ¥300。',
      ),
    );
    if (this.session.entries.length === 0) {
      this.renderBounties();
      this.content.append(
        el('p', 'laptop-empty', '还没有观测记录。先去目镜里按 R 记录一个目标，再回来发帖。'),
      );
      return;
    }

    this.renderBounties();

    const pending = this.session.entries.filter((entry) => !this.session.isPublished(entry.id));
    const toolbar = el('div', 'community-toolbar');
    const uploadAll = el('button', 'post-action upload-all');
    uploadAll.type = 'button';
    if (pending.length === 0) {
      uploadAll.textContent = '草图都已上传';
      uploadAll.disabled = true;
      uploadAll.classList.add('done');
    } else {
      // 预估总收益时按上传顺序模拟领悬赏，避免重复计算同一悬赏
      const claimed = new Set(this.session.claimedBounties);
      let estimated = 0;
      for (const entry of pending) {
        estimated += tipFor(entry);
        const bounty = bountyForEntry(entry, claimed);
        if (bounty) {
          estimated += bounty.reward;
          claimed.add(bounty.id);
        }
      }
      uploadAll.textContent = `一键上传全部草图（${pending.length} 张 · 预计 ${money(estimated)}）`;
      uploadAll.classList.add('buy');
      uploadAll.addEventListener('click', () => {
        if (this.handlers.onPublishMany(pending)) this.render();
      });
    }
    toolbar.append(uploadAll);
    this.content.append(toolbar);

    const list = el('div', 'post-list');
    for (const entry of this.session.entries) {
      const published = this.session.isPublished(entry.id);
      const bounty = published ? undefined : bountyForEntry(entry, this.session.claimedBounties);
      const row = el('div', `post-row${published ? ' published' : ''}`);

      const thumb = el('canvas', 'post-thumb');
      drawSketchCard(thumb, entry);
      thumb.style.width = '64px';
      thumb.style.height = '82px';

      const info = el('div', 'post-info');
      const metaParts = [`${entry.kind} · ${formatDate(entry.isoTime)}`];
      if (entry.grade) metaParts.push(`评级 ${entry.grade}`);
      if (entry.frames && entry.frames > 1) metaParts.push(`${entry.frames} 帧堆栈`);
      if (entry.event) metaParts.push(entry.event);
      info.append(
        el('strong', undefined, entry.targetName),
        el('span', 'post-meta', metaParts.join(' · ')),
      );

      const action = el('button', 'post-action');
      action.type = 'button';
      if (published) {
        action.textContent = `已发布 · ${likesFor(entry)} 赞`;
        action.disabled = true;
        action.classList.add('done');
      } else {
        action.textContent = bounty
          ? `上传 · 预计 ${money(tipFor(entry))} + 悬赏 ${money(bounty.reward)}`
          : `上传草图 · 预计 ${money(tipFor(entry))}`;
        action.classList.add('buy');
        action.addEventListener('click', () => {
          const result = this.handlers.onPublish(entry);
          if (result) this.render();
        });
      }

      row.append(thumb, info, action);
      list.append(row);
    }
    this.content.append(list);
  }

  /** 社区顶部的悬赏栏 */
  private renderBounties(): void {
    this.content.append(el('h4', 'bounty-title', '社区悬赏'));
    const list = el('div', 'bounty-list');

    for (const bounty of BOUNTIES) {
      const done = this.session.isBountyClaimed(bounty.id);
      const card = el('div', `bounty${done ? ' done' : ''}`);
      const head = el('div', 'bounty-head');
      head.append(
        el('strong', undefined, bounty.title),
        el('span', 'bounty-reward', money(bounty.reward)),
      );
      card.append(
        head,
        el('p', 'bounty-detail', bounty.detail),
        el('span', 'bounty-status', done ? '已完成' : '待完成 · 上传对应观测记录即可领取'),
      );
      list.append(card);
    }

    this.content.append(list);
  }
}
