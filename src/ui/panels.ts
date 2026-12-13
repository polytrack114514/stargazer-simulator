import { DEG, equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { resolveOptics } from '../core/optics';
import type { Star } from '../core/catalog';
import { MISSIONS, type Session } from '../game/session';
import { MAIN_OPTICS, EYEPIECES, type Setup } from '../game/telescope';
import { kindLabel, type SkyTarget, type TargetKind } from '../game/targets';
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
}

export interface SettingsHandlers {
  onLocationChange(latitude: number, longitude: number): void;
  onTimeChange(date: Date): void;
  onSpeedChange(speed: number): void;
  onEyepieceChange(focalLengthMm: number): void;
  onResetLog(): void;
}

export function openSettingsPanel(state: SettingsState, handlers: SettingsHandlers): void {
  openDialog('观测设置', (body) => {
    const site = element('section', 'field-group');
    site.append(element('h3', undefined, '观测点'));

    const row = element('div', 'field-row');
    const latLabel = element('label', undefined, '纬度 °');
    const latInput = element('input');
    latInput.type = 'number';
    latInput.step = '0.01';
    latInput.value = state.latitude.toFixed(2);
    latLabel.append(latInput);

    const lonLabel = element('label', undefined, '经度 °');
    const lonInput = element('input');
    lonInput.type = 'number';
    lonInput.step = '0.01';
    lonInput.value = state.longitude.toFixed(2);
    lonLabel.append(lonInput);

    row.append(latLabel, lonLabel);
    site.append(row);

    const updateLocation = () => {
      const lat = Math.max(-89, Math.min(89, Number(latInput.value) || 0));
      const lon = Math.max(-180, Math.min(180, Number(lonInput.value) || 0));
      handlers.onLocationChange(lat, lon);
    };
    latInput.addEventListener('change', updateLocation);
    lonInput.addEventListener('change', updateLocation);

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
    optics.append(element('h3', undefined, '设备'));
    const gear = element('p', 'muted', '口径 150 mm · 焦距 1200 mm 反射式望远镜');
    optics.append(gear);

    const eyepieceRow = element('div', 'chip-row');
    const eyepieceButtons: HTMLButtonElement[] = [];
    const readout = element('p', 'readout-line', '');
    const syncOptics = () => {
      const eyepiece = EYEPIECES.find((item) => item.focalLengthMm === state.eyepieceMm) ?? EYEPIECES[0];
      const result = resolveOptics(MAIN_OPTICS, eyepiece);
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

export function openLogPanel(session: Session): void {
  openDialog('观测日志', (body) => {
    if (session.entries.length === 0) {
      body.append(
        element(
          'p',
          'muted',
          '还没有记录。把目标放进目镜视场后按 R 键，就能写进这本日志。',
        ),
      );
      return;
    }

    const list = element('div', 'log-list');
    for (const entry of session.entries) {
      const row = element('div', 'log-row');
      const head = element('div', 'log-head');
      head.append(
        element('strong', undefined, entry.targetName),
        element('span', 'muted', entry.catalog),
        element('span', 'log-time', formatLocalTime(new Date(entry.isoTime))),
      );
      const meta = element('p', 'muted', `${entry.kind} · ${entry.site} · ${entry.gear}`);
      const note = element('p', 'log-note', entry.note);
      row.append(head, meta, note);
      list.append(row);
    }
    body.append(list);
  });
}

/* ------------------------------------------------------------------ 装配 */

export interface AssemblyState {
  setup: Setup;
  installed: boolean;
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
            '把赤道仪本体装到三脚架顶盘上，再把 150 mm 反射镜筒卡进燕尾槽。',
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

const KIND_COLOR: Record<TargetKind, string> = {
  star: '#ffe9a8',
  moon: '#f4f7ff',
  galaxy: '#b9cdf5',
  nebula: '#ff8fa6',
  cluster: '#9ee4ff',
  planetary: '#7fe0c8',
};

const CHART_SIZE = 420;

function drawStarChart(canvas: HTMLCanvasElement, context: StarChartContext): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const radius = CHART_SIZE / 2;
  const lst = localSiderealTime(context.jd, context.longitude);

  ctx.clearRect(0, 0, CHART_SIZE, CHART_SIZE);

  const background = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius);
  background.addColorStop(0, '#0d1626');
  background.addColorStop(1, '#060a12');
  ctx.fillStyle = background;
  ctx.beginPath();
  ctx.arc(radius, radius, radius - 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(radius, radius, radius - 2, 0, Math.PI * 2);
  ctx.clip();

  // 高度圈
  ctx.strokeStyle = 'rgba(120, 160, 220, 0.16)';
  ctx.lineWidth = 1;
  for (const altitude of [0, 30, 60]) {
    ctx.beginPath();
    ctx.arc(radius, radius, ((90 - altitude) / 90) * (radius - 2), 0, Math.PI * 2);
    ctx.stroke();
  }

  const project = (altitude: number, azimuth: number): [number, number] => {
    const r = ((90 - altitude) / 90) * (radius - 4);
    const az = azimuth * DEG;
    return [radius + r * Math.sin(az), radius - r * Math.cos(az)];
  };

  // 恒星
  for (const star of context.stars) {
    const horizontal = equatorialToHorizontal(star.ra, star.dec, lst, context.latitude);
    if (horizontal.altitude < 0) continue;
    const [x, y] = project(horizontal.altitude, horizontal.azimuth);
    const size = Math.max(0.7, (6.4 - star.mag) * 0.5);
    ctx.globalAlpha = Math.min(1, 0.35 + (6.4 - star.mag) * 0.2);
    ctx.fillStyle = '#dbe6ff';
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 目标标记
  for (const target of context.targets) {
    const position =
      target.kind === 'moon' && context.moon ? context.moon : { ra: target.ra, dec: target.dec };
    const horizontal = equatorialToHorizontal(position.ra, position.dec, lst, context.latitude);
    if (horizontal.altitude < 0) continue;
    const [x, y] = project(horizontal.altitude, horizontal.azimuth);
    const color = KIND_COLOR[target.kind];
    const selected = target.id === context.selectedId;

    if (selected) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x - 4, y);
    ctx.lineTo(x + 4, y);
    ctx.moveTo(x, y - 4);
    ctx.lineTo(x, y + 4);
    ctx.stroke();

    ctx.fillStyle = selected ? color : 'rgba(220, 232, 250, 0.75)';
    ctx.font = '10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(target.name, x, y - 9);
  }

  // 望远镜指向
  const [ax, ay] = project(context.aim.altitude, context.aim.azimuth);
  ctx.strokeStyle = '#7fb2ff';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(ax, ay, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(ax, ay - 18);
  ctx.lineTo(ax, ay - 6);
  ctx.moveTo(ax, ay + 6);
  ctx.lineTo(ax, ay + 18);
  ctx.moveTo(ax - 18, ay);
  ctx.lineTo(ax - 6, ay);
  ctx.moveTo(ax + 6, ay);
  ctx.lineTo(ax + 18, ay);
  ctx.stroke();

  ctx.restore();

  // 方位标注
  ctx.fillStyle = 'rgba(150, 175, 210, 0.85)';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('北', radius, 14);
  ctx.fillText('南', radius, CHART_SIZE - 4);
  ctx.textAlign = 'left';
  ctx.fillText('东', 4, radius + 4);
  ctx.textAlign = 'right';
  ctx.fillText('西', CHART_SIZE - 4, radius + 4);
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
