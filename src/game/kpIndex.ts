/**
 * 实时地磁活动：NOAA SWPC 行星 K 指数（1 分钟分辨率，免费无需 API key）。
 *
 * Kp 从 0 到 9，越大表示地磁扰动越强、极光椭圆越向低纬扩张。
 * 极光帘幕本来就只在格陵兰站点出现，这里再用 Kp 决定它的强度与出现概率：
 * Kp 低时只剩淡绿余光，Kp ≥ 5（G1 以上磁暴）时帘幕明显变亮、向天顶爬升。
 * 请求失败时退回按日期稳定的离线估计，不影响离线游玩。
 */

export interface KpSample {
  kp: number;
  /** 观测时刻毫秒时间戳 */
  time: number;
  live: boolean;
  source: string;
}

export const KP_SOURCE = 'NOAA SWPC planetary K-index (1-minute)';

export function kpLabel(kp: number): string {
  if (kp < 2) return '宁静';
  if (kp < 4) return '轻微扰动';
  if (kp < 5) return '活跃';
  if (kp < 6) return 'G1 小磁暴';
  if (kp < 7) return 'G2 中等磁暴';
  if (kp < 8) return 'G3 强磁暴';
  return 'G4+ 强烈磁暴';
}

/**
 * 由 Kp 与观测点纬度换算极光强度倍率（0.25–2.2，1 为常态）。
 * 极光椭圆的赤道侧边界经验上约在 67° − 2.2·Kp（地磁纬度，这里用地理纬度近似）。
 */
export function auroraMultiplier(kp: number, latitude: number): number {
  const boundary = 67 - 2.2 * Math.max(0, Math.min(9, kp));
  const visibility = Math.max(0, Math.min(1, (latitude - (boundary - 6)) / 10));
  const strength = 0.35 + Math.max(0, Math.min(9, kp)) * 0.205;
  return Math.max(0.25, Math.min(2.2, strength * visibility));
}

/** 离线回退：按日期给出稳定的弱扰动，避免每次刷新都跳变。 */
export function simulatedKp(date = new Date()): KpSample {
  const day = Math.floor(date.getTime() / 86_400_000);
  const base = 1.6 + 1.3 * (0.5 + 0.5 * Math.sin(day * 0.37));
  return {
    kp: Math.round(base * 10) / 10,
    time: date.getTime(),
    live: false,
    source: '离线估计',
  };
}

export async function fetchKpIndex(signal?: AbortSignal): Promise<KpSample | null> {
  try {
    const response = await fetch('https://services.swpc.noaa.gov/json/planetary_k_index_1m.json', {
      signal,
    });
    if (!response.ok) return null;
    const data = (await response.json()) as Array<{
      time_tag?: string;
      kp_index?: number;
      estimated_kp?: number | string;
      kp?: number | string;
    }>;
    if (!Array.isArray(data)) return null;
    for (let i = data.length - 1; i >= 0; i -= 1) {
      const row = data[i];
      const raw = row.kp_index ?? row.estimated_kp ?? row.kp;
      const kp = typeof raw === 'string' ? Number.parseFloat(raw) : raw;
      if (typeof kp === 'number' && Number.isFinite(kp) && kp >= 0 && kp <= 9) {
        return {
          kp,
          time: row.time_tag ? Date.parse(row.time_tag.replace(' ', 'T') + 'Z') : Date.now(),
          live: true,
          source: KP_SOURCE,
        };
      }
    }
    return null;
  } catch {
    return null;
  }
}
