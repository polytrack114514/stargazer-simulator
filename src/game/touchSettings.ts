/**
 * 触屏操作偏好：拖动灵敏度、惯用手布局、双指手势提示。
 * 存在本机 localStorage，不进存档，换存档槽位也保留手感设置。
 */

const STORAGE_KEY = 'stargazer.touch.v1';

export interface TouchSettings {
  /** 拖动灵敏度倍率 0.5–2.0 */
  sensitivity: number;
  /** 左手模式：摇杆放右边、操作按钮放左边 */
  leftHanded: boolean;
  /** 是否在首次进入时提示双指手势 */
  showGestureHint: boolean;
}

const DEFAULTS: TouchSettings = {
  sensitivity: 1,
  leftHanded: false,
  showGestureHint: true,
};

function storage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

export function loadTouchSettings(): TouchSettings {
  const store = storage();
  if (!store) return { ...DEFAULTS };
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw) as Partial<TouchSettings>;
    return {
      sensitivity:
        typeof parsed.sensitivity === 'number' && Number.isFinite(parsed.sensitivity)
          ? Math.max(0.5, Math.min(2, parsed.sensitivity))
          : DEFAULTS.sensitivity,
      leftHanded: typeof parsed.leftHanded === 'boolean' ? parsed.leftHanded : false,
      showGestureHint: typeof parsed.showGestureHint === 'boolean' ? parsed.showGestureHint : true,
    };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveTouchSettings(settings: TouchSettings): void {
  const store = storage();
  if (!store) return;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // 隐私模式下写不进去也不影响操作
  }
}

/** 让 CSS 能按惯用手切换摇杆与按钮的左右位置 */
export function applyTouchLayout(settings: TouchSettings): void {
  document.body.dataset.touchLayout = settings.leftHanded ? 'left' : 'right';
}
