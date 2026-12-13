import { DEG, equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { CONSTELLATIONS } from '../core/constellations';
import { resolveOptics } from '../core/optics';
import type { Star } from '../core/catalog';
import { MISSIONS, type LogEntry, type Session } from '../game/session';
import { EYEPIECES, type Setup } from '../game/telescope';
import { kindLabel, type SkyTarget } from '../game/targets';
import { AlignmentGame } from './alignment';

function must<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`缺少界面元素 #${id}`);
  return element as T;
}

const dialog = must<HTMLDivElement>('dialog');
const dialogTitle = must<HTMLHeadingElement>('dialog-title');
const dialogBody = must<HTMLDivElement>('dialog-body');

let dialogOpen = false;
let onDialogStateChange: (open: boolean) => void = () => {};

export function setDialogStateListener(listener: (open: boolean) => void): void {
  onDialogStateChange = listener;
}

export function isDialogOpen(): boolean {
  return dialogOpen;
}

export function closeDialog(): void {
  if (!dialogOpen) return;
  dialogOpen = false;
  dialog.hidden = true;
  dialogBody.replaceChildren();
  onDialogStateChange(false);
}

export function openDialog(title: string, build: (body: HTMLDivElement) => void): void {
  dialogTitle.textContent = title;
  dialogBody.replaceChildren();
  build(dialogBody);
  dialog.hidden = false;
  dialogOpen = true;
  onDialogStateChange(true);
}

must<HTMLButtonElement>('dialog-close').addEventListener('click', () => closeDialog());
dialog.addEventListener('pointerdown', (event) => {
  if (event.target === dialog) closeDialog();
});

function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function formatLocalTime(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function toInputValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

/* ------------------------------------------------------------------ 设置 */

export interface SettingsState {
  latitude: number;
  longitude: number;
  time: Date;
  speed: number;
  eyepieceMm: number;
  /** 当前望远镜的显示信息 */
  telescopeName: string;
  apertureMm: number;
  focalLengthMm: number;
}

export interface SettingsHandlers {
  onTimeChange(date: Date): void;
  onSpeedChange(speed: number): void;
  onEyepieceChange(focalLengthMm: number): void;
  onResetLog(): void;
}

export function openSettingsPanel(state: SettingsState, handlers: SettingsHandlers): void {
  openDialog('观测设置', (body) => {
    const site = element('section', 'field-group');
    site.append(element('h3', undefined, '观测点（已锁定）'));

    const row = element('div', 'field-row');
    const latLabel = element('label', undefined, '纬度 °');
    const latInput = element('input');
    latInput.type = 'number';
    latInput.step = '0.01';
    latInput.value = state.latitude.toFixed(2);
    latInput.disabled = true;
    latLabel.append(latInput);

    const lonLabel = element('label', undefined, '经度 °');
    const lonInput = element('input');
    lonInput.type = 'number';
    lonInput.step = '0.01';
    lonInput.value = state.longitude.toFixed(2);
    lonInput.disabled = true;
    lonLabel.append(lonInput);

    row.append(latLabel, lonLabel);
    site.append(row);
    site.append(
      element('p', 'muted', '社团固定站点：云南丽江高美古（26.70°N, 100.03°E）。这一作暂时不能改观测点。'),
    );

    const time = element('section', 'field-group');
    time.append(element('h3', undefined, '观测时间'));
    const timeInput = element('input');
    timeInput.type = 'datetime-local';
    timeInput.step = '1';
    timeInput.value = toInputValue(state.time);
    timeInput.addEventListener('change', () => {
      const parsed = new Date(timeInput.value);
      if (!Number.isNaN(parsed.getTime())) handlers.onTimeChange(parsed);
    });
    time.append(timeInput);

    const speeds = element('div', 'chip-row');
    const speedOptions: Array<[string, number]> = [
      ['暂停', 0],
      ['实时', 1],
      ['×60', 60],
      ['×600', 600],
    ];
    const speedButtons: HTMLButtonElement[] = [];
    const syncSpeed = (speed: number) => {
      speedButtons.forEach((button, index) => {
        button.classList.toggle('active', speedOptions[index][1] === speed);
      });
    };
    for (const [label, speed] of speedOptions) {
      const button = element('button', 'chip', label);
      button.type = 'button';
      button.addEventListener('click', () => {
        handlers.onSpeedChange(speed);
        syncSpeed(speed);
        state.speed = speed;
      });
      speedButtons.push(button);
      speeds.append(button);
    }
    syncSpeed(state.speed);
    time.append(speeds);

    const nowButton = element('button', 'chip wide', '回到此刻');
    nowButton.type = 'button';
    nowButton.addEventListener('click', () => {
      const now = new Date();
      timeInput.value = toInputValue(now);
      handlers.onTimeChange(now);
    });
    time.append(nowButton);

    const optics = element('section', 'field-group');
    optics.append(element('h3', undefined, '望远镜'));
    const gear = element(
      'p',
      'muted',
      `${state.telescopeName} · 口径 ${state.apertureMm} mm · 焦距 ${state.focalLengthMm} mm`,
    );
    optics.append(gear);

    const eyepieceRow = element('div', 'chip-row');
    const eyepieceButtons: HTMLButtonElement[] = [];
    const readout = element('p', 'readout-line', '');
    const syncOptics = () => {
      const eyepiece = EYEPIECES.find((item) => item.focalLengthMm === state.eyepieceMm) ?? EYEPIECES[0];
      const result = resolveOptics(
        { apertureMm: state.apertureMm, focalLengthMm: state.focalLengthMm },
        eyepiece,
      );
      readout.textContent = `${result.magnification.toFixed(0)}× · 视场 ${result.trueFovDeg.toFixed(2)}° · 出瞳 ${result.exitPupilMm.toFixed(1)} mm · 极限星等 ${result.limitingMagnitude.toFixed(1)}`;
      eyepieceButtons.forEach((button, index) => {
        button.classList.toggle('active', EYEPIECES[index].focalLengthMm === state.eyepieceMm);
      });
    };
    EYEPIECES.forEach((eyepiece) => {
      const button = element('button', 'chip', `${eyepiece.focalLengthMm} mm 目镜`);
      button.type = 'button';
      button.addEventListener('click', () => {
        state.eyepieceMm = eyepiece.focalLengthMm;
        handlers.onEyepieceChange(eyepiece.focalLengthMm);
        syncOptics();
      });
      eyepieceButtons.push(button);
      eyepieceRow.append(button);
    });
    optics.append(eyepieceRow, readout);
    syncOptics();

    const data = element('section', 'field-group');
    data.append(element('h3', undefined, '观测数据'));
    const reset = element('button', 'chip danger', '清空观测日志');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      handlers.onResetLog();
      reset.textContent = '已清空';
      reset.disabled = true;
    });
    data.append(reset);

    body.append(site, time, optics, data);
  });
}

/* ------------------------------------------------------------------ 任务 */

export function openMissionsPanel(session: Session): void {
  openDialog('社团任务', (body) => {
    const intro = element('p', 'muted', '天文社今晚的入门清单。完成后会自动打勾，记录保存在本机。');
    body.append(intro);

    const list = element('div', 'mission-list');
    for (const mission of MISSIONS) {
      const done = session.isComplete(mission.id);
      const item = element('div', `mission${done ? ' done' : ''}`);
      const check = element('span', 'mission-check', done ? '✓' : '');
      const text = element('div', 'mission-text');
      text.append(element('strong', undefined, mission.title), element('p', undefined, mission.detail));
      item.append(check, text);
      list.append(item);
    }
    body.append(list);

    const progress = element('p', 'readout-line', `进度 ${session.completedCount} / ${MISSIONS.length}`);
    body.append(progress);
  });
}

/* ------------------------------------------------------------------ 日志 */

function hashString(text: string): number {
  let hash = 2_166_136_261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16_777_619);
  }
  return Math.abs(hash);
}

/** 把一次观测画成钉在软木板上的手绘卡片。 */
export function drawSketchCard(canvas: HTMLCanvasElement, entry: LogEntry): void {
  const width = 132;
  const height = 168;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  let seed = hashString(entry.id) % 100_000 + 1;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  // 卡片纸
  ctx.fillStyle = '#e0d9c4';
  ctx.fillRect(0, 0, width, height);
  const shade = ctx.createRadialGradient(width / 2, height * 0.45, 10, width / 2, height * 0.45, height * 0.7);
  shade.addColorStop(0, 'rgba(255, 253, 244, 0.35)');
  shade.addColorStop(1, 'rgba(120, 106, 84, 0.22)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height);

  const cx = width / 2;
  const cy = 68;
  const radius = 42;

  // 目镜圆形视场
  ctx.strokeStyle = 'rgba(96, 82, 62, 0.45)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(96, 82, 62, 0.18)';
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 3.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 2, 0, Math.PI * 2);
  ctx.clip();

  const smudge = (x: number, y: number, r: number, alpha: number) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, `rgba(58, 50, 40, ${alpha})`);
    gradient.addColorStop(0.45, `rgba(58, 50, 40, ${alpha * 0.45})`);
    gradient.addColorStop(1, 'rgba(58, 50, 40, 0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };

  if (entry.kind === '星系') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((random() - 0.5) * 1.4);
    ctx.scale(1, 0.42 + random() * 0.2);
    smudge(0, 0, radius * 0.8, 0.5);
    ctx.restore();
    smudge(cx, cy, 5, 0.6);
  } else if (entry.kind === '星云') {
    for (let i = 0; i < 5; i += 1) {
      smudge(cx + (random() - 0.5) * 34, cy + (random() - 0.5) * 30, 12 + random() * 14, 0.3);
    }
  } else if (entry.kind === '星团' || entry.kind === '球状星团') {
    for (let i = 0; i < 46; i += 1) {
      const angle = random() * Math.PI * 2;
      const distance = Math.pow(random(), 0.6) * radius * 0.85;
      ctx.fillStyle = `rgba(48, 42, 34, ${0.3 + random() * 0.5})`;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(angle) * distance, cy + Math.sin(angle) * distance, 0.7 + random() * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (entry.kind === '行星状星云') {
    ctx.strokeStyle = 'rgba(58, 50, 40, 0.5)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.34, 0, Math.PI * 2);
    ctx.stroke();
    smudge(cx, cy, 8, 0.2);
  } else if (entry.kind === '星空照片') {
    // 一片暗色天空，外加几条叠上去的流星
    ctx.fillStyle = 'rgba(36, 42, 56, 0.9)';
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 110; i += 1) {
      const angle = random() * Math.PI * 2;
      const distance = Math.sqrt(random()) * radius;
      ctx.fillStyle = `rgba(226, 233, 245, ${0.25 + random() * 0.6})`;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(angle) * distance, cy + Math.sin(angle) * distance, 0.4 + random() * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 4; i += 1) {
      const angle = random() * Math.PI * 2;
      const startX = cx + (random() - 0.5) * radius * 1.2;
      const startY = cy + (random() - 0.5) * radius * 1.2;
      const length = 14 + random() * 16;
      ctx.strokeStyle = `rgba(236, 242, 255, ${0.5 + random() * 0.35})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(startX + Math.cos(angle) * length, startY + Math.sin(angle) * length);
      ctx.stroke();
    }
  } else if (entry.kind === '月球') {
    ctx.fillStyle = 'rgba(58, 50, 40, 0.5)';
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.62, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 12; i += 1) {
      ctx.fillStyle = `rgba(210, 202, 182, ${0.25 + random() * 0.35})`;
      ctx.beginPath();
      ctx.arc(cx + (random() - 0.5) * radius, cy + (random() - 0.5) * radius, 1 + random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // 恒星：一个亮点加四道衍射星芒
    smudge(cx, cy, 16, 0.4);
    ctx.strokeStyle = 'rgba(58, 50, 40, 0.45)';
    ctx.lineWidth = 0.8;
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * 3, cy + dy * 3);
      ctx.lineTo(cx + dx * (10 + random() * 12), cy + dy * (10 + random() * 12));
      ctx.stroke();
    }
  }

  // 周围零星几颗星
  for (let i = 0; i < 6; i += 1) {
    ctx.fillStyle = `rgba(48, 42, 34, ${0.25 + random() * 0.35})`;
    ctx.beginPath();
    ctx.arc(cx + (random() - 0.5) * radius * 1.7, cy + (random() - 0.5) * radius * 1.7, 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // 手写标签
  const date = new Date(entry.isoTime);
  ctx.fillStyle = 'rgba(62, 54, 42, 0.9)';
  ctx.textAlign = 'center';
  ctx.font = '600 9px system-ui, sans-serif';
  ctx.fillText(entry.targetName, width / 2, 126);
  ctx.font = '8px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(92, 80, 62, 0.85)';
  ctx.fillText(entry.catalog, width / 2, 138);
  const pad = (n: number) => String(n).padStart(2, '0');
  ctx.fillText(
    `${pad(date.getMonth() + 1)}.${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`,
    width / 2,
    152,
  );
}

export function openLogPanel(session: Session): void {
  openDialog('观测日志', (body) => {
    if (session.entries.length === 0) {
      body.append(
        element(
          'p',
          'muted',
          '软木板上还空着。把目标放进目镜视场后按 R 键，就会钉上一张手绘卡片。',
        ),
      );
      return;
    }

    body.append(
      element('p', 'muted', '每记录一次目标，墙上就多一张观测草图。'),
    );

    const board = element('div', 'sketch-board');
    for (const entry of session.entries) {
      const card = element('div', 'sketch-card');
      const tilt = ((hashString(entry.id) % 7) - 3) * 0.7;
      card.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
      card.title = `${formatLocalTime(new Date(entry.isoTime))} · ${entry.site} · ${entry.gear}`;

      const pin = element('span', 'sketch-pin');
      const canvas = element('canvas', 'sketch-canvas');
      drawSketchCard(canvas, entry);

      const note = element('p', 'sketch-note', entry.note);
      card.append(pin, canvas, note);
      board.append(card);
    }
    body.append(board);
  });
}

/* ------------------------------------------------------------------ 装配 */

export interface AssemblyState {
  setup: Setup;
  installed: boolean;
  /** 当前待安装的镜筒名称，例如 "150 mm 反射镜筒" */
  telescopeLabel: string;
}

export interface AssemblyHandlers {
  onChange(): void;
  onFinish(): void;
}

interface StepHandle {
  card: HTMLElement;
  update(): void;
}

function stepCard(
  index: number,
  title: string,
  status: () => { text: string; done: boolean },
  build: (slot: HTMLDivElement) => void,
): StepHandle {
  const card = element('section', 'step');
  const header = element('button', 'step-head');
  header.type = 'button';
  const badge = element('span', 'step-index', String(index));
  const label = element('span', 'step-title', title);
  const state = element('span', 'step-status', '');
  header.append(badge, label, state);

  const slot = element('div', 'step-body');
  build(slot);

  header.addEventListener('click', () => card.classList.toggle('open'));
  card.append(header, slot);

  return {
    card,
    update(): void {
      const info = status();
      state.textContent = info.text;
      card.classList.toggle('done', info.done);
      card.classList.toggle('pending', !info.done);
    },
  };
}

export function openAssemblyPanel(state: AssemblyState, handlers: AssemblyHandlers): void {
  openDialog('装配望远镜', (body) => {
    const steps: StepHandle[] = [];
    let installButton: HTMLButtonElement | null = null;
    let finishButton: HTMLButtonElement | null = null;

    const refresh = () => {
      for (const step of steps) step.update();
      if (installButton) {
        installButton.disabled = state.installed || state.setup.level <= 0.85;
      }
      if (finishButton) {
        finishButton.disabled = !(
          state.installed &&
          state.setup.level > 0.85 &&
          state.setup.balance > 0.75 &&
          state.setup.polar > 0.85 &&
          state.setup.finder > 0.85
        );
      }
    };

    /* 1 调平 */
    const levelStep = stepCard(
      1,
      '调平三脚架',
      () =>
        state.setup.level > 0.85
          ? { text: '已调平', done: true }
          : { text: state.setup.level > 0 ? `对准度 ${Math.round(state.setup.level * 100)}%` : '待调平', done: false },
      (slot) => {
        const game = new AlignmentGame({
          mode: 'level',
          hint: '气泡偏离中心说明脚架是斜的。拖动气泡进入中心圈。',
          onResult(quality) {
            state.setup.level = quality;
            handlers.onChange();
            refresh();
          },
        });
        if (state.setup.level > 0) game.setValue(state.setup.level);
        slot.append(game.element);
      },
    );

    /* 2 安装 */
    const installStep = stepCard(
      2,
      '安装赤道仪与镜筒',
      () =>
        state.installed
          ? { text: '已安装', done: true }
          : state.setup.level > 0.85
            ? { text: '可以安装', done: false }
            : { text: '需要先调平', done: false },
      (slot) => {
        slot.append(
          element(
            'p',
            'muted',
            `把赤道仪本体装到三脚架顶盘上，再把${state.telescopeLabel}卡进燕尾槽。`,
          ),
        );
        const button = element('button', 'chip wide', state.installed ? '已安装' : '安装赤道仪与镜筒');
        button.type = 'button';
        button.disabled = state.installed || state.setup.level <= 0.85;
        installButton = button;
        button.addEventListener('click', () => {
          state.installed = true;
          handlers.onChange();
          button.disabled = true;
          button.textContent = '已安装';
          button.classList.add('active');
          refresh();
        });
        slot.append(button);
      },
    );

    /* 3 配重 */
    const balanceStep = stepCard(
      3,
      '平衡配重',
      () =>
        state.setup.balance > 0.75
          ? { text: '已平衡', done: true }
          : { text: state.setup.balance > 0 ? `偏差 ${Math.round((1 - state.setup.balance) * 100)}%` : '待平衡', done: false },
      (slot) => {
        slot.append(
          element(
            'p',
            'muted',
            '放松赤经轴，镜筒和配重哪边重就会往下沉。移动配重直到镜筒水平。',
          ),
        );

        const view = element('div', 'balance-view');
        const tube = element('div', 'balance-tube');
        view.append(tube);

        const slider = element('input');
        slider.type = 'range';
        slider.min = '0';
        slider.max = '100';
        slider.step = '1';
        slider.className = 'balance-slider';
        const ideal = 30 + Math.random() * 40;
        slider.value =
          state.setup.balance > 0.75 ? String(Math.round(ideal)) : String(ideal > 50 ? 8 : 92);
        const apply = () => {
          const value = Number(slider.value);
          const angle = (value - ideal) * 0.55;
          tube.style.transform = `rotate(${angle.toFixed(1)}deg)`;
          state.setup.balance = Math.max(0, 1 - Math.abs(angle) / 14);
        };
        apply();
        slider.addEventListener('input', apply);
        slider.addEventListener('change', () => {
          handlers.onChange();
          refresh();
        });

        const labels = element('div', 'balance-labels');
        labels.append(element('span', undefined, '镜筒侧'), element('span', undefined, '配重侧'));
        slot.append(view, slider, labels);
      },
    );

    /* 4 极轴 */
    const polarStep = stepCard(
      4,
      '极轴对准',
      () =>
        state.setup.polar > 0.85
          ? { text: '已对准', done: true }
          : { text: state.setup.polar > 0 ? `对准度 ${Math.round(state.setup.polar * 100)}%` : '待对准', done: false },
      (slot) => {
        const game = new AlignmentGame({
          mode: 'polar',
          hint: '把极轴镜里的北极星拖到十字中心，赤道仪的跟踪才准。',
          onResult(quality) {
            state.setup.polar = quality;
            handlers.onChange();
            refresh();
          },
        });
        if (state.setup.polar > 0) game.setValue(state.setup.polar);
        slot.append(game.element);
      },
    );

    /* 5 寻星镜 */
    const finderStep = stepCard(
      5,
      '校准寻星镜',
      () =>
        state.setup.finder > 0.85
          ? { text: '已校准', done: true }
          : { text: state.setup.finder > 0 ? `对准度 ${Math.round(state.setup.finder * 100)}%` : '待校准', done: false },
      (slot) => {
        slot.append(
          element('p', 'muted', '白天用远处目标、夜里用一颗亮星：主镜看到的目标，寻星镜也必须看到。'),
        );
        const game = new AlignmentGame({
          mode: 'finder',
          hint: '拖动寻星镜十字，让它的中心与主镜十字重合。',
          onResult(quality) {
            state.setup.finder = quality;
            handlers.onChange();
            refresh();
          },
        });
        if (state.setup.finder > 0) game.setValue(state.setup.finder);
        slot.append(game.element);
      },
    );

    steps.push(levelStep, installStep, balanceStep, polarStep, finderStep);
    const list = element('div', 'steps');
    for (const step of steps) list.append(step.card);
    body.append(list);

    const footer = element('div', 'dialog-footer');
    const finish = element('button', 'primary', '完成装配');
    finish.type = 'button';
    finish.addEventListener('click', () => {
      handlers.onFinish();
      closeDialog();
    });
    finishButton = finish;
    footer.append(finish);
    body.append(footer);

    refresh();
    const firstOpen = steps.find((step) => step.card.classList.contains('pending'));
    firstOpen?.card.classList.add('open');
  });
}

/* ------------------------------------------------------------------ 星图 */

export interface StarChartContext {
  latitude: number;
  longitude: number;
  jd: number;
  stars: readonly Star[];
  targets: readonly SkyTarget[];
  /** 月球实时位置；为 null 时跳过 */
  moon: { ra: number; dec: number } | null;
  aim: { altitude: number; azimuth: number };
  selectedId: string | null;
  onSelect(id: string): void;
}

const CHART_SIZE = 420;

/** 纸质星图上的墨水色 */
const INK = 'rgba(52, 45, 36, 0.92)';
const INK_LABEL = 'rgba(94, 84, 68, 0.9)';
const MARK_RED = 'rgba(150, 58, 46, 0.92)';

/**
 * 画一张纸质星图：米色纸、墨色星点、星座连线与英文星座名。
 * 和原版里拿在手上的星图册页一个观感。
 */
export function drawStarChart(canvas: HTMLCanvasElement, context: StarChartContext): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const center = CHART_SIZE / 2;
  const plate = center - 30;
  const lst = localSiderealTime(context.jd, context.longitude);

  // 纸
  ctx.fillStyle = '#d8d2c1';
  ctx.fillRect(0, 0, CHART_SIZE, CHART_SIZE);
  const shade = ctx.createRadialGradient(center, center, plate * 0.4, center, center, CHART_SIZE * 0.75);
  shade.addColorStop(0, 'rgba(255, 252, 240, 0.25)');
  shade.addColorStop(1, 'rgba(120, 108, 88, 0.22)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, CHART_SIZE, CHART_SIZE);

  // 纸纹
  let seed = 7_919;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };
  ctx.fillStyle = 'rgba(110, 96, 74, 0.05)';
  for (let i = 0; i < 700; i += 1) {
    ctx.fillRect(random() * CHART_SIZE, random() * CHART_SIZE, 1, 1);
  }

  const project = (altitude: number, azimuth: number): [number, number] => {
    const r = ((90 - altitude) / 90) * plate;
    const az = azimuth * DEG;
    return [center + r * Math.sin(az), center - r * Math.cos(az)];
  };

  ctx.save();
  ctx.beginPath();
  ctx.arc(center, center, plate, 0, Math.PI * 2);
  ctx.clip();

  // 高度圈
  ctx.strokeStyle = 'rgba(96, 86, 70, 0.22)';
  ctx.lineWidth = 0.8;
  ctx.setLineDash([2, 4]);
  for (const altitude of [30, 60]) {
    ctx.beginPath();
    ctx.arc(center, center, ((90 - altitude) / 90) * plate, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // 星座连线
  const constellationLabels: Array<{ name: string; x: number; y: number }> = [];
  ctx.strokeStyle = 'rgba(78, 66, 50, 0.6)';
  ctx.lineWidth = 1;
  for (const constellation of CONSTELLATIONS) {
    const points = constellation.stars.map(([ra, dec]) => {
      const horizontal = equatorialToHorizontal(ra, dec, lst, context.latitude);
      return horizontal.altitude > 0 ? project(horizontal.altitude, horizontal.azimuth) : null;
    });

    for (const [a, b] of constellation.lines) {
      const from = points[a];
      const to = points[b];
      if (!from || !to) continue;
      ctx.beginPath();
      ctx.moveTo(from[0], from[1]);
      ctx.lineTo(to[0], to[1]);
      ctx.stroke();
    }

    const visible = points.filter((point): point is [number, number] => point !== null);
    if (visible.length > 0) {
      constellationLabels.push({
        name: constellation.name,
        x: visible.reduce((sum, point) => sum + point[0], 0) / visible.length,
        y: visible.reduce((sum, point) => sum + point[1], 0) / visible.length,
      });
    }
  }

  // 恒星
  for (const star of context.stars) {
    if (star.mag > 5.2) continue;
    const horizontal = equatorialToHorizontal(star.ra, star.dec, lst, context.latitude);
    if (horizontal.altitude < 0) continue;
    const [x, y] = project(horizontal.altitude, horizontal.azimuth);
    const weight = Math.max(0, 6.4 - star.mag);
    ctx.globalAlpha = Math.min(0.96, 0.42 + weight * 0.11);
    ctx.fillStyle = '#221e18';
    ctx.beginPath();
    ctx.arc(x, y, 0.5 + weight * 0.26, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 望远镜指向：手绘蓝圈
  const [ax, ay] = project(context.aim.altitude, context.aim.azimuth);
  ctx.strokeStyle = 'rgba(58, 88, 128, 0.75)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.arc(ax, ay, 13, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(ax - 18, ay);
  ctx.lineTo(ax - 8, ay);
  ctx.moveTo(ax + 8, ay);
  ctx.lineTo(ax + 18, ay);
  ctx.moveTo(ax, ay - 18);
  ctx.lineTo(ax, ay - 8);
  ctx.moveTo(ax, ay + 8);
  ctx.lineTo(ax, ay + 18);
  ctx.stroke();

  // 目标标记
  const taken: Array<[number, number, number, number]> = [];

  for (const target of context.targets) {
    const position =
      target.kind === 'moon' && context.moon ? context.moon : { ra: target.ra, dec: target.dec };
    const horizontal = equatorialToHorizontal(position.ra, position.dec, lst, context.latitude);
    if (horizontal.altitude < 0) continue;
    const [x, y] = project(horizontal.altitude, horizontal.azimuth);
    const selected = target.id === context.selectedId;

    ctx.strokeStyle = selected ? MARK_RED : 'rgba(96, 74, 58, 0.85)';
    ctx.lineWidth = selected ? 1.6 : 1;
    ctx.beginPath();
    ctx.arc(x, y, selected ? 6 : 3.4, 0, Math.PI * 2);
    ctx.stroke();
    if (selected) {
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.stroke();
    }

    const labelY = y - (selected ? 14 : 8);
    const width = target.name.length * 9;
    const blocked = taken.some(
      ([px, py, pw, ph]) => Math.abs(x - px) < (width + pw) / 2 + 2 && Math.abs(labelY - py) < (8 + ph) / 2 + 1,
    );
    taken.push([x, labelY, width, 8]);

    if (blocked && !selected) continue;
    ctx.fillStyle = selected ? MARK_RED : 'rgba(80, 68, 54, 0.9)';
    ctx.font = selected ? '600 9px system-ui, sans-serif' : '9px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(target.name, x, labelY);
  }

  // 星座名：避让已经占用的位置
  ctx.fillStyle = INK_LABEL;
  ctx.font = '600 8px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (const label of constellationLabels) {
    const width = label.name.length * 5.2;
    const blocked = taken.some(
      ([px, py, pw, ph]) =>
        Math.abs(label.x - px) < (width + pw) / 2 + 2 && Math.abs(label.y - py) < (8 + ph) / 2 + 1,
    );
    if (blocked) continue;
    ctx.fillText(label.name, label.x, label.y);
    taken.push([label.x, label.y, width, 8]);
  }

  ctx.restore();

  // 图版边线
  ctx.strokeStyle = 'rgba(84, 72, 56, 0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(center, center, plate, 0, Math.PI * 2);
  ctx.stroke();

  // 方位
  ctx.fillStyle = INK;
  ctx.font = '10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('北', center, center - plate + 12);
  ctx.fillText('南', center, center + plate - 4);
  ctx.textAlign = 'left';
  ctx.fillText('东', center + plate - 14, center + 4);
  ctx.textAlign = 'right';
  ctx.fillText('西', center - plate + 14, center + 4);

  // 页眉
  const date = new Date((context.jd - 2_440_587.5) * 86_400_000);
  const pad = (n: number) => String(n).padStart(2, '0');
  ctx.fillStyle = INK_LABEL;
  ctx.font = '600 10px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('全天星图 · J2000', 22, 22);
  ctx.textAlign = 'right';
  ctx.fillText(
    `${pad(date.getHours())}:${pad(date.getMinutes())} · ${context.latitude.toFixed(1)}°N`,
    CHART_SIZE - 22,
    22,
  );
}

export function openStarChartPanel(context: StarChartContext): void {
  openDialog('星图', (body) => {
    const layout = element('div', 'chart-layout');

    const canvas = element('canvas', 'chart-canvas');
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = CHART_SIZE * ratio;
    canvas.height = CHART_SIZE * ratio;
    canvas.style.width = `${CHART_SIZE}px`;
    canvas.style.height = `${CHART_SIZE}px`;
    const ctx = canvas.getContext('2d');
    ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);

    const list = element('div', 'target-list');
    list.append(element('h3', undefined, '今晚可选目标'));

    const draw = (selected: string | null) => {
      drawStarChart(canvas, { ...context, selectedId: selected });
    };

    let selected = context.selectedId;
    for (const target of context.targets) {
      const position =
        target.kind === 'moon' && context.moon ? context.moon : { ra: target.ra, dec: target.dec };
      const horizontal = equatorialToHorizontal(
        position.ra,
        position.dec,
        localSiderealTime(context.jd, context.longitude),
        context.latitude,
      );
      const visible = horizontal.altitude > 0;

      const item = element('button', `target${visible ? '' : ' below'}${target.id === selected ? ' active' : ''}`);
      item.type = 'button';
      const name = element('span', 'target-name', target.name);
      const meta = element(
        'span',
        'target-meta',
        visible
          ? `${kindLabel(target.kind)} · ${horizontal.altitude.toFixed(0)}° 高度`
          : `${kindLabel(target.kind)} · 在地平线下`,
      );
      item.append(name, meta);
      item.addEventListener('click', () => {
        selected = target.id;
        context.onSelect(target.id);
        list.querySelectorAll('.target').forEach((node) => node.classList.remove('active'));
        item.classList.add('active');
        draw(selected);
      });
      list.append(item);
    }

    draw(selected);
    layout.append(canvas, list);
    body.append(layout);
    body.append(
      element(
        'p',
        'muted',
        '蓝圈是望远镜当前指向。选好目标后，进目镜模式用鼠标拖动镜筒，让它靠近目标标记。',
      ),
    );
  });
}
