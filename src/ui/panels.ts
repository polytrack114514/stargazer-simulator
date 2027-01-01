import { DEG, equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { CONSTELLATIONS } from '../core/constellations';
import { resolveOptics } from '../core/optics';
import { planetState, type PlanetId } from '../core/planets';
import type { Star } from '../core/catalog';
import { MISSIONS, type LogEntry, type Session } from '../game/session';
import { QUALITY_PROFILES, type QualityLevel } from '../game/quality';
import { EYEPIECES } from '../game/telescope';
import { findTarget, kindLabel, type SkyTarget, type TargetKind } from '../game/targets';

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

/* ------------------------------------------------------------------ 设置 */

export interface SettingsState {
  latitude: number;
  longitude: number;
  time: Date;
  eyepieceMm: number;
  /** 当前望远镜的显示信息 */
  telescopeName: string;
  apertureMm: number;
  focalLengthMm: number;
  quality: QualityLevel;
  /** 触屏拖动灵敏度 0.5–2.0 */
  touchSensitivity?: number;
  touchLeftHanded?: boolean;
  isTouchDevice?: boolean;
  /** 是否在目镜中按需显示 NASA 深空实拍图 */
  realDeepSkyImages?: boolean;
}

export interface SettingsHandlers {
  onEyepieceChange(focalLengthMm: number): void;
  onResetLog(): void;
  onQualityChange(level: QualityLevel): void;
  onTouchChange?(sensitivity: number, leftHanded: boolean): void;
  onRealDeepSkyImagesChange?(enabled: boolean): void;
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
      element('p', 'muted', '坐标随所在地变化。可以在电脑的「地点」里买机票换站点；出发前所有望远镜会自动装箱。'),
    );

    const time = element('section', 'field-group');
    time.append(element('h3', undefined, '观测时间（实时，不可修改）'));
    time.append(
      element('p', 'readout-line', formatLocalTime(state.time)),
      element('p', 'muted', '星空按真实时间实时推进，观测时刻不能手动修改。'),
    );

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

    const quality = element('section', 'field-group');
    quality.append(element('h3', undefined, '画质设置'));
    const qualityRow = element('div', 'chip-row');
    const qualityNote = element('p', 'muted', '');
    const qualityButtons: HTMLButtonElement[] = [];
    const levels: QualityLevel[] = ['low', 'standard', 'high'];
    const syncQuality = () => {
      const profile = QUALITY_PROFILES[state.quality];
      qualityNote.textContent = profile.detail;
      qualityButtons.forEach((button, index) => {
        button.classList.toggle('active', levels[index] === state.quality);
      });
    };
    levels.forEach((level) => {
      const button = element('button', 'chip', QUALITY_PROFILES[level].label);
      button.type = 'button';
      button.addEventListener('click', () => {
        state.quality = level;
        handlers.onQualityChange(level);
        syncQuality();
      });
      qualityButtons.push(button);
      qualityRow.append(button);
    });
    quality.append(qualityRow, qualityNote);
    syncQuality();

    const images = element('section', 'field-group');
    images.append(element('h3', undefined, '深空实拍图'));
    const imageButton = element('button', 'chip', state.realDeepSkyImages === false ? '已关闭 · 点击开启' : '已开启 · 点击关闭');
    imageButton.type = 'button';
    imageButton.classList.toggle('active', state.realDeepSkyImages !== false);
    imageButton.addEventListener('click', () => {
      state.realDeepSkyImages = state.realDeepSkyImages === false;
      imageButton.textContent = state.realDeepSkyImages ? '已开启 · 点击关闭' : '已关闭 · 点击开启';
      imageButton.classList.toggle('active', state.realDeepSkyImages);
      handlers.onRealDeepSkyImagesChange?.(state.realDeepSkyImages);
    });
    images.append(
      imageButton,
      element('p', 'muted', '选中深空目标后即从 NASA Image Library 后台加载 640px 图像，成功后直接替代程序化贴图；主镜与相机均可用，离线或失败时保留程序化贴图。'),
    );

    if (state.isTouchDevice) {
      const touch = element('section', 'field-group');
      touch.append(element('h3', undefined, '触屏操作'));
      const sliderRow = element('div', 'field-row');
      const sliderLabel = element('label', undefined, '拖动灵敏度');
      const slider = element('input');
      slider.type = 'range';
      slider.min = '0.5';
      slider.max = '2';
      slider.step = '0.1';
      slider.value = String(state.touchSensitivity ?? 1);
      sliderLabel.append(slider);
      const valueLabel = element('span', 'readout-line', `${(state.touchSensitivity ?? 1).toFixed(1)}×`);
      sliderRow.append(sliderLabel, valueLabel);
      const hand = element('button', 'chip', (state.touchLeftHanded ? '左手' : '右手') + '布局');
      hand.type = 'button';
      let leftHanded = state.touchLeftHanded ?? false;
      slider.addEventListener('input', () => {
        const sensitivity = Number(slider.value);
        valueLabel.textContent = `${sensitivity.toFixed(1)}×`;
        handlers.onTouchChange?.(sensitivity, leftHanded);
      });
      hand.addEventListener('click', () => {
        leftHanded = !leftHanded;
        hand.textContent = (leftHanded ? '左手' : '右手') + '布局';
        handlers.onTouchChange?.(Number(slider.value), leftHanded);
      });
      touch.append(
        sliderRow,
        hand,
        element('p', 'muted', '双指捏合：目镜里切换寻星镜 / 主镜，相机里换镜头；单指轻点画面等于「互动」。'),
      );
      body.append(touch);
    }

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

    body.append(site, time, optics, quality, images, data);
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

/** 导出图片底部附带的宣传横幅，让别人知道这个网页 */
let promoPromise: Promise<HTMLImageElement | null> | null = null;

function loadPromoImage(): Promise<HTMLImageElement | null> {
  if (!promoPromise) {
    promoPromise = new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = './promo.png';
    });
  }
  return promoPromise;
}

/** 记录对应的星体介绍；星野照片没有具体天体，用一段说明代替。 */
function entryIntro(entry: LogEntry): string {
  const target = findTarget(entry.targetId);
  if (target) return target.description;
  if (entry.kind === '星空照片') {
    return '三脚架长曝光拍下的星空，曝光期间的流星轨迹会叠进同一张照片里。';
  }
  return entry.note;
}

/** 按像素宽度把中文逐字换行，最多保留 maxLines 行。 */
function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const lines: string[] = [];
  let line = '';
  for (const char of text) {
    if (char === '\n') {
      lines.push(line);
      line = '';
      continue;
    }
    const candidate = line + char;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = char;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const clipped = lines.slice(0, maxLines);
    clipped[maxLines - 1] = `${clipped[maxLines - 1].slice(0, -1)}…`;
    return clipped;
  }
  return lines;
}

/** 把软木板上的手绘卡片导出成 PNG：左边是卡片，右边是宣传横幅和星体介绍。 */
async function exportSketch(canvas: HTMLCanvasElement, entry: LogEntry): Promise<void> {
  const promo = await loadPromoImage();
  const scale = 3;
  const pad = 10 * scale;
  const gap = 12 * scale;
  const cardWidth = 132 * scale;
  const cardHeight = 168 * scale;
  const rightWidth = 168 * scale;
  const bannerHeight = promo
    ? Math.round(rightWidth * (promo.naturalHeight / Math.max(promo.naturalWidth, 1)))
    : 0;

  const output = document.createElement('canvas');
  output.width = pad + cardWidth + gap + rightWidth + pad;
  output.height = pad + cardHeight + pad;
  const ctx = output.getContext('2d');
  if (!ctx) return;
  ctx.imageSmoothingQuality = 'high';

  // 深色底，和宣传横幅的夜空连成一体
  const background = ctx.createLinearGradient(0, 0, 0, output.height);
  background.addColorStop(0, '#0c1524');
  background.addColorStop(1, '#050a13');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, output.width, output.height);

  // 左侧：手绘观测卡片，带一点投影
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 12 * scale;
  ctx.shadowOffsetY = 3 * scale;
  ctx.drawImage(canvas, pad, pad, cardWidth, cardHeight);
  ctx.restore();

  // 右侧：宣传横幅
  const rightX = pad + cardWidth + gap;
  let cursorY = pad;
  if (promo && bannerHeight > 0) {
    ctx.drawImage(promo, rightX, cursorY, rightWidth, bannerHeight);
    cursorY += bannerHeight + 8 * scale;
  }

  // 星体名称与介绍
  const target = findTarget(entry.targetId);
  const catalog = target?.catalog ?? entry.catalog;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  ctx.fillStyle = '#eef4ff';
  ctx.font = `700 ${10 * scale}px system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif`;
  ctx.fillText(entry.targetName, rightX, cursorY);
  const nameWidth = ctx.measureText(entry.targetName).width;

  if (catalog) {
    const catalogX = rightX + nameWidth + 6 * scale;
    const remaining = rightWidth - nameWidth - 6 * scale;
    if (remaining > 12 * scale) {
      ctx.fillStyle = 'rgba(170, 188, 214, 0.9)';
      ctx.font = `${8 * scale}px system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif`;
      ctx.save();
      ctx.beginPath();
      ctx.rect(catalogX, cursorY, remaining, 14 * scale);
      ctx.clip();
      ctx.fillText(catalog, catalogX, cursorY + 1.5 * scale);
      ctx.restore();
    }
  }
  cursorY += 15 * scale;

  const intro = entryIntro(entry);
  ctx.fillStyle = 'rgba(186, 202, 226, 0.92)';
  ctx.font = `${8 * scale}px system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif`;
  const lineHeight = 10.5 * scale;
  const maxLines = Math.max(1, Math.floor((pad + cardHeight - cursorY) / lineHeight));
  const lines = wrapLines(ctx, intro, rightWidth, maxLines);
  lines.forEach((text, index) => {
    ctx.fillText(text, rightX, cursorY + index * lineHeight);
  });

  const padNumber = (n: number) => String(n).padStart(2, '0');
  output.toBlob((blob) => {
    if (!blob) return;
    const date = new Date(entry.isoTime);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      `${entry.targetName}-${date.getFullYear()}${padNumber(date.getMonth() + 1)}${padNumber(date.getDate())}` +
      `-${padNumber(date.getHours())}${padNumber(date.getMinutes())}.png`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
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
      const save = element('button', 'sketch-save', '存成图片');
      save.type = 'button';
      save.addEventListener('click', () => void exportSketch(canvas, entry));
      card.append(pin, canvas);
      if (entry.grade) {
        const gradeText =
          `评级 ${entry.grade}` +
          (entry.frames && entry.frames > 1 ? ` · ${entry.frames} 帧堆栈` : '') +
          (entry.event ? ` · ${entry.event}` : '');
        card.append(element('span', `sketch-grade grade-${entry.grade.toLowerCase()}`, gradeText));
      }
      card.append(note, save);
      board.append(card);
    }
    body.append(board);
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
  /** 行星实时位置，按 id 索引 */
  planets: Record<string, { ra: number; dec: number }>;
  aim: { altitude: number; azimuth: number };
  selectedId: string | null;
  onSelect(id: string): void;
  /** 触发星图里的隐藏彩蛋 */
  onEasterEgg?(id: string): void;
  /** 愚人节 / 儿童节 / 旅行者号纪念日等特殊日期的隐藏目标 */
  specialTarget?: { id?: string; name: string; meta: string; detail: string } | null;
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
      target.kind === 'moon' && context.moon
        ? context.moon
        : target.kind === 'planet' && context.planets[target.id]
          ? context.planets[target.id]
          : { ra: target.ra, dec: target.dec };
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
    const heading = element('h3', undefined, '今晚可选目标');
    const search = element('input', 'chart-search') as HTMLInputElement;
    search.type = 'search';
    search.placeholder = '搜索目标…';
    search.autocomplete = 'off';
    const filters = element('div', 'chip-row');
    const items = element('div', 'target-items');

    const draw = (selected: string | null) => {
      drawStarChart(canvas, { ...context, selectedId: selected });
    };

    const lst = localSiderealTime(context.jd, context.longitude);
    const entries = context.targets
      .map((target) => {
        const position =
          target.kind === 'moon' && context.moon
            ? context.moon
            : target.kind === 'planet' && context.planets[target.id]
              ? context.planets[target.id]
              : { ra: target.ra, dec: target.dec };
        const horizontal = equatorialToHorizontal(
          position.ra,
          position.dec,
          lst,
          context.latitude,
        );
        return { target, horizontal, visible: horizontal.altitude > 0 };
      })
      .sort(
        (a, b) =>
          Number(b.visible) - Number(a.visible) || b.horizontal.altitude - a.horizontal.altitude,
      );

    heading.textContent = `今晚可选目标 · ${entries.filter((entry) => entry.visible).length}`;

    let selected = context.selectedId;
    let filter: TargetKind | 'all' = 'all';
    let query = '';
    let stargazerFound = false;
    let specialNotified = false;
    const hiddenFound = new Set<string>();
    const hiddenMessages: Array<{ key: string; title: string; meta: string; text: string; egg: string }> = [
      {
        key: 'hello',
        title: '隐藏留言 · HELLO',
        meta: '来自观测站的一行字',
        text: '你好，观测者。今晚的星空还好吗？记得多穿一件外套。',
        egg: 'hidden-message',
      },
      {
        key: '1998',
        title: '隐藏留言 · 1998',
        meta: '1998 年 11 月 14 日',
        text: '那盘磁带里的亮点，你也看到了吗？它每年这个时候都会回来。',
        egg: 'hidden-message',
      },
      {
        key: '42',
        title: '隐藏留言 · 42',
        meta: '生命、宇宙以及一切的答案',
        text: '答案是 42——不过今晚先记得把相机电池充满。',
        egg: 'hidden-message',
      },
      {
        key: 'voyager',
        title: '隐藏目标 · VOYAGER 1',
        meta: '距离 240 亿公里 · 仍在飞行',
        text: '1977 年出发的旅行者号，带着一张录着地球声音的金唱片，还在向星际空间前进。',
        egg: 'voyager',
      },
    ];

    const renderItems = () => {
      items.replaceChildren();

      if (context.specialTarget) {
        const special = context.specialTarget;
        const card = element('div', 'target hidden-target');
        card.append(
          element('span', 'target-name', special.name),
          element('span', 'target-meta', special.meta),
          element('span', 'target-meta', special.detail),
        );
        items.append(card);
        if (!specialNotified) {
          specialNotified = true;
          context.onEasterEgg?.(special.id ?? 'special-day');
        }
      }

      if (query) {
        for (const message of hiddenMessages) {
          if (!query.includes(message.key)) continue;
          const card = element('div', 'target hidden-target');
          card.append(
            element('span', 'target-name', message.title),
            element('span', 'target-meta', message.meta),
            element('span', 'target-meta', message.text),
          );
          items.append(card);
          if (!hiddenFound.has(message.key)) {
            hiddenFound.add(message.key);
            context.onEasterEgg?.(message.egg);
          }
        }
      }

      if (query.includes('stargazer')) {
        const card = element('div', 'target hidden-target');
        card.append(
          element('span', 'target-name', '隐藏目标 · STARGAZER'),
          element('span', 'target-meta', '赤经 22h 37m · 赤纬 +34°24′ · 视星等 4.2 等'),
          element(
            'span',
            'target-meta',
            '你找到了藏在星图里的开发者留言：谢谢你在真实的星空下抬头。—— Stargazer 观测站',
          ),
        );
        items.append(card);
        if (!stargazerFound) {
          stargazerFound = true;
          context.onEasterEgg?.('stargazer');
        }
      }

      const shown = entries.filter((entry) => {
        if (filter !== 'all' && entry.target.kind !== filter) return false;
        if (!query) return true;
        return (
          entry.target.name.toLowerCase().includes(query) ||
          entry.target.catalog.toLowerCase().includes(query)
        );
      });
      if (shown.length === 0) {
        if (query && !query.includes('stargazer')) {
          items.append(element('p', 'muted', '没有找到匹配的目标'));
        } else if (!context.specialTarget) {
          items.append(element('p', 'muted', '这个分类今晚没有可显示的目标'));
        }
        return;
      }
      for (const entry of shown) {
        const { target, horizontal, visible } = entry;
        const item = element(
          'button',
          `target${visible ? '' : ' below'}${target.id === selected ? ' active' : ''}`,
        );
        item.type = 'button';
        const name = element('span', 'target-name', target.name);
        const planetSize =
          target.kind === 'planet'
            ? ` · 视直径 ${planetState(target.id as PlanetId, context.jd).angularDiameterArcsec.toFixed(1)}″`
            : '';
        const meta = element(
          'span',
          'target-meta',
          visible
            ? `${kindLabel(target.kind)}${planetSize} · ${horizontal.altitude.toFixed(0)}° 高度 · ${target.magnitude.toFixed(1)} 等`
            : `${kindLabel(target.kind)}${planetSize} · 在地平线下`,
        );
        item.append(name, meta);
        item.addEventListener('click', () => {
          selected = target.id;
          context.onSelect(target.id);
          items.querySelectorAll('.target').forEach((node) => node.classList.remove('active'));
          item.classList.add('active');
          draw(selected);
        });
        items.append(item);
      }
    };

    const filterKinds: Array<TargetKind | 'all'> = [
      'all',
      'star',
      'planet',
      'nebula',
      'cluster',
      'galaxy',
      'planetary',
      'moon',
    ];
    for (const kind of filterKinds) {
      const button = element(
        'button',
        `chip${filter === kind ? ' active' : ''}`,
        kind === 'all' ? '全部' : kindLabel(kind),
      );
      button.type = 'button';
      button.addEventListener('click', () => {
        filter = kind;
        filters.querySelectorAll('.chip').forEach((node) => node.classList.remove('active'));
        button.classList.add('active');
        renderItems();
      });
      filters.append(button);
    }

    search.addEventListener('input', () => {
      query = search.value.trim().toLowerCase();
      renderItems();
    });

    renderItems();
    draw(selected);
    list.append(search, heading, filters, items);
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
