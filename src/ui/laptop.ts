import { TELESCOPES, typeLabel, type TelescopeSpec } from '../game/telescopes';
import { CAMERAS, type CameraSpec } from '../game/cameras';
import { BOUNTIES, bountyForEntry } from '../game/bounties';
import { CODEX_MILESTONES, commissionsForDate } from '../game/commissions';
import type { SkyEvent } from '../game/events';
import { LOCATIONS, type LocationId } from '../game/locations';
import { TARGETS, findTarget, kindLabel, type TargetKind } from '../game/targets';
import {
  CONSTELLATION_TOURS,
  THEMES,
  TOUR_FINALE,
  featuresOfTheme,
} from '../game/themed';
import type { WeatherInfo } from '../game/weather';
import type { LogEntry, Session } from '../game/session';
import { drawSketchCard } from './panels';

export type LaptopApp = 'shop' | 'community' | 'locations' | 'commissions' | 'codex' | 'themes';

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
  /** 当前望远镜（含巴洛镜）的放大倍率 */
  getMagnification(): number;
  /** 当前月相照亮比例 0–1 */
  getMoonPhase(): number;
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
      ['community', '天文社区'],
      ['locations', '地点'],
      ['commissions', '委托'],
      ['codex', '图鉴'],
      ['themes', '专题'],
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
    else if (this.app === 'community') this.renderCommunity();
    else if (this.app === 'locations') this.renderLocations();
    else if (this.app === 'commissions') this.renderCommissions();
    else if (this.app === 'themes') this.renderThemes();
    else this.renderCodex();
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
    weatherCard.append(
      el('strong', undefined, `天气 · ${weather.cloudLabel}`),
      el(
        'span',
        'status-meta',
        `云量 ${Math.round(weather.cloud * 100)}% · 视宁度 ${weather.seeingLabel}`,
      ),
    );
    status.append(weatherCard);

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
        `每记录一个新目标就会点亮图鉴。已收集 ${count} / ${total}，收集到一定数量会自动发放奖励。`,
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
        cell.title = seen
          ? `${target.name} · ${target.catalog} · ${findTarget(target.id)?.description ?? ''}`
          : `${target.name}：还没有观测记录`;
        grid.append(cell);
      }
      section.append(grid);
      this.content.append(section);
    }
  }

  /** 月面/行星专题与星座巡礼 */
  private renderThemes(): void {
    const magnification = this.handlers.getMagnification();
    const moonPhase = this.handlers.getMoonPhase();

    this.content.append(
      el('h3', 'laptop-title', '月面与行星专题'),
      el(
        'p',
        'laptop-note',
        `把月球或行星调到视场中心，按 R 记录时如果倍率够高、条件合适，就会顺手记下对应的细节。当前倍率 ${magnification.toFixed(0)}×，月相照亮 ${Math.round(moonPhase * 100)}%。`,
      ),
    );

    for (const theme of THEMES) {
      const features = featuresOfTheme(theme.id);
      const done = features.filter((feature) => this.session.hasFeature(feature.id)).length;
      const claimed = this.session.isCodexClaimed(`theme-${theme.id}`);
      const card = el('div', `theme-card${done === features.length ? ' done' : ''}`);
      const head = el('div', 'theme-head');
      head.append(
        el('strong', undefined, `${theme.name} · ${done}/${features.length}`),
        el('span', 'theme-reward', money(theme.reward)),
      );
      card.append(head, el('p', 'theme-desc', theme.description));
      if (claimed) {
        card.append(el('span', 'theme-state done', '专题奖励已领取'));
      } else if (done === features.length) {
        card.append(el('span', 'theme-state', '已集齐，奖励将在下次记录时结算'));
      }

      const list = el('div', 'feature-list');
      for (const feature of features) {
        const seen = this.session.hasFeature(feature.id);
        const parentName = findTarget(feature.parentId)?.name ?? feature.parentId;
        const requirement =
          `${parentName} · 需 ${feature.minMagnification}× 以上` +
          (feature.phaseMin !== undefined || feature.phaseMax !== undefined
            ? ` · 月相 ${Math.round((feature.phaseMin ?? 0) * 100)}%–${Math.round((feature.phaseMax ?? 1) * 100)}%`
            : '');
        const row = el('div', `feature${seen ? ' done' : ''}`);
        row.append(
          el('strong', undefined, feature.name),
          el('span', 'feature-req', requirement),
          el('span', 'feature-desc', feature.description),
          el('span', 'feature-reward', seen ? `已记录 · +${money(feature.reward)}` : `记录奖励 ${money(feature.reward)}`),
        );
        list.append(row);
      }
      card.append(list);
      this.content.append(card);
    }

    // 星座巡礼
    this.content.append(
      el('h3', 'laptop-title', '星座巡礼'),
      el(
        'p',
        'laptop-note',
        '每个星座都有一段故事和一组目标。把列表里的目标都观测一遍，就能完成该星座巡礼并领取赏金。',
      ),
    );

    const tourList = el('div', 'tour-list');
    for (const tour of CONSTELLATION_TOURS) {
      const seenCount = tour.targetIds.filter((id) => this.session.discovered.has(id)).length;
      const complete = seenCount === tour.targetIds.length;
      const claimed = this.session.isCodexClaimed(`tour-${tour.name}`);
      const card = el('div', `tour-card${claimed ? ' done' : complete ? ' ready' : ''}`);

      const head = el('div', 'tour-head');
      head.append(
        el('strong', undefined, `${tour.cn} · ${tour.name}`),
        el('span', 'tour-progress', `${seenCount}/${tour.targetIds.length} · ${money(tour.reward)}`),
      );
      card.append(head, el('p', 'tour-story', tour.story));

      const targets = el('div', 'tour-targets');
      for (const id of tour.targetIds) {
        const target = findTarget(id);
        if (!target) continue;
        const seen = this.session.discovered.has(id);
        targets.append(el('span', `tour-target${seen ? ' seen' : ''}`, target.name));
      }
      card.append(targets);
      card.append(
        el(
          'span',
          'tour-state',
          claimed ? '已完成 · 赏金已到账' : complete ? '已集齐，奖励将在下次记录时结算' : '待观测',
        ),
      );
      tourList.append(card);
    }
    this.content.append(tourList);

    const allDone = CONSTELLATION_TOURS.every((tour) =>
      tour.targetIds.every((id) => this.session.discovered.has(id)),
    );
    const finaleClaimed = this.session.isCodexClaimed(TOUR_FINALE.id);
    const finale = el('div', `tour-finale${finaleClaimed ? ' done' : allDone ? ' ready' : ''}`);
    finale.append(
      el('strong', undefined, `全部星座巡礼 · ${money(TOUR_FINALE.reward)}`),
      el('span', 'tour-state', finaleClaimed ? '已领取' : allDone ? '已全部完成，奖励将在下次记录时结算' : `还差 ${CONSTELLATION_TOURS.filter((tour) => !tour.targetIds.every((id) => this.session.discovered.has(id))).length} 个星座`),
    );
    this.content.append(finale);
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

      const desc = el('p', 'scope-desc', info.description);
      const auroraNote = el(
        'p',
        'laptop-note',
        info.aurora
          ? '夜够黑时，北天会挂起极光；把观测时间调到当地深夜（约比北京时间晚 10 小时）最容易看到。'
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

      card.append(head, coordinates, desc, auroraNote, action);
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
