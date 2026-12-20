import { TELESCOPES, typeLabel, type TelescopeSpec } from '../game/telescopes';
import { CAMERAS, type CameraSpec } from '../game/cameras';
import { BOUNTIES, bountyForEntry } from '../game/bounties';
import { LOCATIONS, type LocationId } from '../game/locations';
import type { LogEntry, Session } from '../game/session';
import { drawSketchCard } from './panels';

export type LaptopApp = 'shop' | 'community' | 'locations';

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
  onBuyFilter(): boolean;
  /** 当前所在地 */
  getLocation(): LocationId;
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
    else this.renderLocations();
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
    this.renderFilters();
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

  /** 目镜滤镜商品 */
  private renderFilters(): void {
    this.content.append(
      el('h3', 'laptop-title', '配件'),
      el('p', 'laptop-note', '滤镜拧在目镜前端，目镜里按 G 开关，只影响目视观察。'),
    );

    const grid = el('div', 'shop-grid');
    const owned = this.session.isOwned(NEBULA_FILTER.id);
    const card = el('article', `scope-card${owned ? ' equipped' : ''}`);

    const head = el('div', 'scope-head');
    head.append(el('strong', 'scope-name', NEBULA_FILTER.name), el('span', 'scope-type', '目镜滤镜'));

    const specs = el('div', 'scope-specs');
    for (const [key, value] of [
      ['安装', '25 / 10 mm 目镜通用'],
      ['效果', '星云对比度 +0.9 等'],
    ]) {
      const row = el('div', 'scope-row');
      row.append(el('span', undefined, key), el('span', undefined, value));
      specs.append(row);
    }

    const desc = el('p', 'scope-desc', NEBULA_FILTER.description);
    const action = el('button', 'scope-action');
    action.type = 'button';

    if (owned) {
      action.textContent = '已拥有 · 目镜里按 G 使用';
      action.disabled = true;
      action.classList.add('done');
    } else {
      const affordable = this.session.money >= NEBULA_FILTER.price;
      action.textContent = affordable
        ? `购买 ${money(NEBULA_FILTER.price)}`
        : `${money(NEBULA_FILTER.price)} · 余额不足`;
      action.disabled = !affordable;
      action.classList.toggle('buy', affordable);
      action.addEventListener('click', () => {
        if (this.handlers.onBuyFilter()) this.render();
      });
    }

    card.append(head, specs, desc, action);
    grid.append(card);
    this.content.append(grid);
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
        '把你的观测草图发到社区，其他爱好者会点赞并打赏。同一张草图只能发一次；拍到悬赏目标还能额外领一笔赏金。想省事可以直接一键上传全部草图。',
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
      info.append(
        el('strong', undefined, entry.targetName),
        el('span', 'post-meta', `${entry.kind} · ${formatDate(entry.isoTime)}`),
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
