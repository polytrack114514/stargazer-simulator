/** 画质档位：流畅 / 标准 / 高清，设置保存在本机。 */

export type QualityLevel = 'low' | 'standard' | 'high';

export interface QualityProfile {
  label: string;
  detail: string;
  /** 渲染像素比上限 */
  pixelRatio: number;
  /** 程序暗星数量 */
  faintStars: number;
  /** 银河星点数量 */
  milkyWayPoints: number;
  /** 月面球体经纬分段 */
  moonSegments: [number, number];
  /** 是否启用 LOLA 月面凹凸贴图 */
  moonBump: boolean;
}

export const QUALITY_PROFILES: Record<QualityLevel, QualityProfile> = {
  low: {
    label: '流畅',
    detail: '1× 分辨率、5 万暗星、3 万银河星点，关闭月面凹凸，适合手机',
    pixelRatio: 1,
    faintStars: 50_000,
    milkyWayPoints: 30_000,
    moonSegments: [48, 32],
    moonBump: false,
  },
  standard: {
    label: '标准',
    detail: '1.5× 分辨率、18 万暗星、5.5 万银河星点，保留月面凹凸',
    pixelRatio: 1.5,
    faintStars: 180_000,
    milkyWayPoints: 55_000,
    moonSegments: [64, 48],
    moonBump: true,
  },
  high: {
    label: '高清',
    detail: '2× 分辨率、38 万暗星、8.6 万银河星点与完整月面细节',
    pixelRatio: 2,
    faintStars: 380_000,
    milkyWayPoints: 86_000,
    moonSegments: [96, 64],
    moonBump: true,
  },
};

const STORAGE_KEY = 'stargazer.quality.v1';

export function loadQuality(fallback: QualityLevel): QualityLevel {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'low' || raw === 'standard' || raw === 'high') return raw;
  } catch {
    // 隐私模式或无 localStorage 时用默认档
  }
  return fallback;
}

export function saveQuality(level: QualityLevel): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, level);
  } catch {
    // 写不进去也不影响本次游玩
  }
}
