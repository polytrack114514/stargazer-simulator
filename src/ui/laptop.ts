import { TELESCOPES, typeLabel, type TelescopeSpec } from '../game/telescopes';
import { CAMERAS, type CameraSpec } from '../game/cameras';
import { BOUNTIES, bountyForEntry } from '../game/bounties';
import { CODEX_MILESTONES, commissionsForDate } from '../game/commissions';
import type { SkyEvent } from '../game/events';
import { LIGHT_POLLUTION_SOURCE, LOCATIONS, type LocationId } from '../game/locations';
import { formatPlanTime, type NightPlan } from '../game/planning';
import { STAR_HOP_CHALLENGES } from '../game/starhop';
import { formatPassDuration, type IssPass } from '../game/issPasses';
import { ACHIEVEMENTS, type AchievementStats } from '../game/achievements';
import { formatCountdown, upcomingEvents } from '../game/countdown';
import { drawQuizQuestions, type QuizQuestion } from '../game/quiz';
import { blackMarbleTileUrl, type BlackMarbleSample } from '../game/blackMarble';
import { TARGETS, kindLabel, type SkyTarget, type TargetKind } from '../game/targets';
import { fetchNasaImage, nasaQueryFor, nasaSearchUrl } from '../game/nasaImages';
import type { WeatherInfo } from '../game/weather';
import type { LogEntry, Session } from '../game/session';
import { drawSketchCard, openDialog } from './panels';

export type LaptopApp =
  | 'shop'
  | 'plan'
  | 'challenges'
  | 'exam'
  | 'achievements'
  | 'calibrate'
  | 'community'
  | 'locations'
  | 'commissions'
  | 'codex';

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
  /** 接受寻星挑战 */
  onStartChallenge(id: string): void;
  /** 成就进度 */
  getAchievementStats(): AchievementStats;
  /** 领取成就奖励，成功返回奖励金额 */
  onClaimAchievement(id: string): number | null;
  /** 考核成绩结算，返回是否通过、是否新纪录与赏金 */
  onQuizFinish(correct: number, total: number): { passed: boolean; newBest: boolean; reward: number };
  /** 打开光轴校准小游戏 */
  onOpenCollimation(): void;
  /** 返回是否旅行成功（余额不足 / 已在该地则失败） */
  onTravel(id: LocationId): boolean;
  onPublish(entry: LogEntry): PublishResult | null;
  /** 一键上传多张还没发布的草图 */
  onPublishMany(entries: LogEntry[]): PublishBatchResult | null;
  onClose(): void;
}

/** 目镜前端拧的星云滤镜 */
export const NEBULA_FILTER = {
  id: 'uhc',
  name: 'UHC 星云滤镜',
  price: 900,
  description:
    '压掉城市光与天光，只让氧 III 和氢 β 的谱线通过。星云和行星状星云的对比度明显提升，小镜子也能看出和不开滤镜的差别。',
} as const;

/** 更窄带的 OIII 滤镜 */
export const OIII_FILTER = {
  id: 'oiii',
  name: 'OIII 窄带滤镜',
  price: 1800,
  description:
    '只让双电离氧的 500.7 nm 谱线通过，星云对比度比 UHC 更高，但恒星会明显变暗，适合专门盯行星状星云和电离氢区。',
} as const;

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

export const ACCESSORIES = [NEBULA_FILTER, OIII_FILTER, BARLOW, GOTO_MODULE] as const;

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
  /** 考核进行中的题目与作答状态 */
  private quizQuestions: QuizQuestion[] = [];
  private quizIndex = 0;
  private quizCorrect = 0;
  private quizSelected: number | null = null;
  private quizFinished = false;
  private quizSummary: { passed: boolean; newBest: boolean; reward: number } | null = null;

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
      ['challenges', '寻星挑战'],
      ['exam', '观测考核'],
      ['achievements', '成就'],
      ['calibrate', '光轴校准'],
      ['community', '天文社区'],
      ['locations', '地点'],
      ['commissions', '委托'],
      ['codex', '图鉴'],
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
    else if (this.app === 'challenges') this.renderChallenges();
    else if (this.app === 'exam') this.renderExam();
    else if (this.app === 'achievements') this.renderAchievements();
    else if (this.app === 'calibrate') this.renderCalibrate();
    else if (this.app === 'community') this.renderCommunity();
    else if (this.app === 'locations') this.renderLocations();
    else if (this.app === 'commissions') this.renderCommissions();
    else this.renderCodex();
  }

  /** 今晚观测计划：未来 12 小时内适合观测的目标与真实 ISS 过境 */
  private renderPlan(): void {
    const plan = this.handlers.getTonightPlan();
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
    this.content.append(summary);

    if (plan.items.length === 0) {
      this.content.append(el('p', 'laptop-note', '这段时间没有特别合适的目标，等天黑后再来看看。'));
      return;
    }

    const list = el('div', 'commission-list');
    plan.items.forEach((item, index) => {
      const card = el('div', 'commission');
      const head = el('div', 'commission-head');
      head.append(
        el('strong', undefined, `${index + 1}. ${item.name}`),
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
        el('span', 'commission-state', item.note),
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

  /** 寻星挑战列表 */
  private renderChallenges(): void {
    this.content.append(
      el('h3', 'laptop-title', '寻星挑战'),
      el(
        'p',
        'laptop-note',
        '从一颗好找的亮星出发，只用寻星镜与手动微调跳到目标。进入目镜即开始计时，按用时与对中精度评 S/A/B/C 级；挑战中不能使用 GoTo。',
      ),
    );

    const list = el('div', 'commission-list');
    for (const challenge of STAR_HOP_CHALLENGES) {
      const record = this.session.starHops.get(challenge.id);
      const card = el('div', `commission${record ? ' done' : ''}`);
      const head = el('div', 'commission-head');
      head.append(
        el('strong', undefined, challenge.title),
        el('span', 'commission-reward', money(challenge.reward)),
      );
      const best = record
        ? `最佳成绩：${record.grade} 级 · ${record.score} 分 · ${record.seconds.toFixed(0)} 秒`
        : '尚未完成';
      card.append(
        head,
        el('p', 'commission-detail', `${challenge.anchorHint} ${challenge.targetHint}`),
        el('span', 'commission-state', best),
      );
      const start = el('button', 'chip', record ? '再次挑战' : '开始挑战');
      start.type = 'button';
      start.style.marginTop = '8px';
      start.addEventListener('click', () => {
        this.handlers.onStartChallenge(challenge.id);
      });
      card.append(start);
      list.append(card);
    }
    this.content.append(list);
  }

  /** 观测员考核：随机抽 5 题，答对 4 题通过 */
  private renderExam(): void {
    this.content.append(
      el('h3', 'laptop-title', '观测员考核'),
      el(
        'p',
        'laptop-note',
        '每次随机抽取 5 道题，答对 4 题及以上算通过。题目涵盖星等、倍率、视场、滤镜与真实天象机制，答错会给出解释。',
      ),
    );

    if (this.quizQuestions.length === 0 || this.quizFinished) {
      if (this.quizFinished && this.quizSummary) {
        const { passed, newBest, reward } = this.quizSummary;
        const card = el('div', 'status-card');
        card.append(
          el('strong', undefined, `本次成绩：${this.quizCorrect} / ${this.quizQuestions.length} 题`),
          el('span', 'status-meta', passed ? `考核通过 · 赏金 ¥${reward}` : '未通过，再来一次会重新抽题'),
          el('span', 'status-meta', newBest ? '刷新了个人最好成绩' : `个人最好：${this.session.quizBest} 题`),
        );
        this.content.append(card);
      } else {
        const card = el('div', 'status-card');
        card.append(
          el('strong', undefined, `已通过 ${this.session.quizPasses} 次考核`),
          el('span', 'status-meta', `个人最好成绩：${this.session.quizBest} 题`),
          el('span', 'status-meta', '通过考核能获得赏金，并计入「持证观测员」成就'),
        );
        this.content.append(card);
      }
      const start = el('button', 'chip buy', this.quizFinished ? '再考一次' : '开始考核');
      start.type = 'button';
      start.addEventListener('click', () => {
        this.quizQuestions = drawQuizQuestions(5);
        this.quizIndex = 0;
        this.quizCorrect = 0;
        this.quizSelected = null;
        this.quizFinished = false;
        this.quizSummary = null;
        this.render();
      });
      this.content.append(start);
      return;
    }

    const question = this.quizQuestions[this.quizIndex];
    const card = el('div', 'commission');
    const head = el('div', 'commission-head');
    head.append(el('strong', undefined, `第 ${this.quizIndex + 1} / ${this.quizQuestions.length} 题`));
    card.append(head, el('p', 'quiz-question', question.question));

    const answers = el('div', 'chip-row quiz-options');
    question.options.forEach((option, index) => {
      const button = el('button', 'chip quiz-option', `${'ABCD'[index]} · ${option}`);
      button.type = 'button';
      if (this.quizSelected !== null) {
        if (index === question.answer) button.classList.add('correct');
        else if (index === this.quizSelected) button.classList.add('wrong');
        button.disabled = true;
      } else {
        button.addEventListener('click', () => {
          this.quizSelected = index;
          if (index === question.answer) this.quizCorrect += 1;
          this.render();
        });
      }
      answers.append(button);
    });
    card.append(answers);

    if (this.quizSelected !== null) {
      const correct = this.quizSelected === question.answer;
      card.append(
        el('p', 'quiz-explain', `${correct ? '回答正确。' : '回答错误。'}${question.explanation}`),
      );
      const next = el(
        'button',
        'chip buy',
        this.quizIndex + 1 >= this.quizQuestions.length ? '查看成绩' : '下一题',
      );
      next.type = 'button';
      next.addEventListener('click', () => {
        if (this.quizIndex + 1 >= this.quizQuestions.length) {
          this.quizSummary = this.handlers.onQuizFinish(
            this.quizCorrect,
            this.quizQuestions.length,
          );
          this.quizFinished = true;
        } else {
          this.quizIndex += 1;
          this.quizSelected = null;
        }
        this.render();
      });
      card.append(next);
    }

    this.content.append(card);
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

  /** 光轴校准入口 */
  private renderCalibrate(): void {
    this.content.append(
      el('h3', 'laptop-title', '光轴校准'),
      el(
        'p',
        'laptop-note',
        '镜筒搬动之后光轴可能轻微偏移，星点会被拉成偏离中心的光斑。拧三个螺丝把星点拉回十字中心，校准好之后的 6 小时内主镜极限星等会略微提升。',
      ),
    );
    const card = el('div', 'status-card');
    card.append(
      el('strong', undefined, this.session.collimationActive ? '当前状态：校准良好' : '当前状态：可以校准'),
      el('span', 'status-meta', `累计校准 ${this.session.collimationRuns} 次，完美 ${this.session.collimationPerfect} 次`),
      el(
        'span',
        'status-meta',
        this.session.collimationActive
          ? '主镜极限星等 +0.15，加成还在有效期内'
          : '完成后主镜极限星等 +0.15，持续 6 小时',
      ),
    );
    this.content.append(card);

    const start = el('button', 'chip buy', '开始校准');
    start.type = 'button';
    start.addEventListener('click', () => {
      this.handlers.onOpenCollimation();
    });
    this.content.append(start);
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
  }

  private renderCameras(): void {
    this.content.append(
      el('h3', 'laptop-title', '相机'),
      el(
        'p',
        'laptop-note',
        '每台相机都会单独架在三脚架上摆在观测场，买回来就能走过去用；越好的相机曝光越短、出片打赏越高。',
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
        '滤镜拧在目镜前端，目镜里按 G 循环切换；巴洛镜按 B 开关；GoTo 在星图里选好目标后进目镜按 T 自动转过去。',
      ),
    );

    const grid = el('div', 'shop-grid');

    for (const item of ACCESSORIES) {
      const owned = this.session.isOwned(item.id);
      const card = el('article', `scope-card${owned ? ' equipped' : ''}`);

      const head = el('div', 'scope-head');
      head.append(el('strong', 'scope-name', item.name), el('span', 'scope-type', '器材升级'));

      const specs = el('div', 'scope-specs');
      const rows: Array<[string, string]> =
        item.id === 'uhc'
          ? [
              ['安装', '25 / 10 mm 目镜通用'],
              ['效果', '星云对比度 +0.9 等'],
            ]
          : item.id === 'oiii'
            ? [
                ['安装', '25 / 10 mm 目镜通用'],
                ['效果', '星云对比度 +1.4 等'],
              ]
            : item.id === 'barlow'
              ? [
                  ['倍率', '有效焦距 ×2'],
                  ['代价', '视场减半'],
                ]
              : [
                  ['操作', '目镜里按 T'],
                  ['前提', '先在星图选中目标'],
                ];
      for (const [key, value] of rows) {
        const row = el('div', 'scope-row');
        row.append(el('span', undefined, key), el('span', undefined, value));
        specs.append(row);
      }

      const desc = el('p', 'scope-desc', item.description);
      const action = el('button', 'scope-action');
      action.type = 'button';

      if (owned) {
        action.textContent =
          item.id === 'uhc' || item.id === 'oiii'
            ? '已拥有 · 目镜里按 G 使用'
            : item.id === 'barlow'
              ? '已拥有 · 目镜里按 B 开关'
              : '已拥有 · 目镜里按 T 自动寻星';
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
      card.append(el('p', 'muted', '正在从 NASA Image Library 检索实拍照片…'));
      body.append(card);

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
