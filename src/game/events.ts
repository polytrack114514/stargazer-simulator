import { toJulianDate } from '../core/astro';
import { angularSeparation, moonState } from '../core/moon';
import { planetEquatorial, type PlanetId } from '../core/planets';
import type { LocationId } from './locations';

export type SkyEventKind = 'meteor-shower' | 'planet-moon' | 'lunar-eclipse' | 'aurora-storm';

export interface SkyEvent {
  id: string;
  kind: SkyEventKind;
  title: string;
  detail: string;
  /** 观测记录与照片的打赏倍率 */
  bonus: number;
  /** 流星活动倍率，1 表示常态 */
  meteorRate: number;
}

interface ShowerInfo {
  id: string;
  name: string;
  month: number;
  day: number;
  peakRate: number;
  detail: string;
}

const METEOR_SHOWERS: readonly ShowerInfo[] = [
  {
    id: 'quadrantids',
    name: '象限仪座流星雨',
    month: 1,
    day: 3,
    peakRate: 8,
    detail: '北天短促而猛烈的流星雨，极大期每小时可达上百颗。',
  },
  {
    id: 'lyrids',
    name: '天琴座流星雨',
    month: 4,
    day: 22,
    peakRate: 5,
    detail: '春季的老牌流星雨，亮流星不少，辐射点在织女星附近。',
  },
  {
    id: 'eta-aquariids',
    name: '宝瓶座η流星雨',
    month: 5,
    day: 6,
    peakRate: 5,
    detail: '来自哈雷彗星的流星雨，后半夜辐射点升高后越来越活跃。',
  },
  {
    id: 'perseids',
    name: '英仙座流星雨',
    month: 8,
    day: 12,
    peakRate: 7,
    detail: '夏季最受欢迎的流星雨，流星速度快、亮流星多。',
  },
  {
    id: 'orionids',
    name: '猎户座流星雨',
    month: 10,
    day: 21,
    peakRate: 4,
    detail: '同样来自哈雷彗星，辐射点在猎户座附近。',
  },
  {
    id: 'leonids',
    name: '狮子座流星雨',
    month: 11,
    day: 17,
    peakRate: 3,
    detail: '以历史上的流星暴闻名，平时流量不大但偶有亮流星。',
  },
  {
    id: 'geminids',
    name: '双子座流星雨',
    month: 12,
    day: 14,
    peakRate: 9,
    detail: '全年最稳定的强流星雨，颜色偏白、速度较慢，适合长曝光。',
  },
  {
    id: 'ursids',
    name: '小熊座流星雨',
    month: 12,
    day: 22,
    peakRate: 4,
    detail: '冬至前后的小流星雨，辐射点终夜不落，后半夜更容易看到。',
  },
];

/** 已知月食日期（按当地日期判断） */
const LUNAR_ECLIPSES: Record<string, { title: string; detail: string; bonus: number }> = {
  '2026-03-03': { title: '月全食', detail: '月球整个钻进地球本影，会变成暗红色的"血月"。', bonus: 1.8 },
  '2026-08-28': { title: '月偏食', detail: '月球一部分进入本影，边缘会被地球的影子咬掉一块。', bonus: 1.6 },
  '2027-02-20': { title: '半影月食', detail: '月球从地球半影里穿过，亮度会缓慢变暗。', bonus: 1.4 },
  '2027-07-18': { title: '半影月食', detail: '月球从地球半影里穿过，亮度会缓慢变暗。', bonus: 1.4 },
  '2027-08-17': { title: '半影月食', detail: '月球从地球半影里穿过，亮度会缓慢变暗。', bonus: 1.4 },
  '2028-01-12': { title: '月偏食', detail: '月球一部分进入本影，边缘会被地球的影子咬掉一块。', bonus: 1.6 },
  '2028-07-06': { title: '月偏食', detail: '月球一部分进入本影，边缘会被地球的影子咬掉一块。', bonus: 1.6 },
  '2028-12-31': { title: '月全食', detail: '跨年夜的月全食，月球会变成暗红色的"血月"。', bonus: 1.8 },
};

const PLANET_NAMES: Record<PlanetId, string> = {
  mars: '火星',
  jupiter: '木星',
  saturn: '土星',
};

function dayOfYear(month: number, day: number): number {
  const start = Date.UTC(2001, 0, 1);
  const date = Date.UTC(2001, month - 1, day);
  return Math.round((date - start) / 86_400_000) + 1;
}

function hash(text: string): number {
  let value = 2_166_136_261;
  for (let i = 0; i < text.length; i += 1) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16_777_619);
  }
  return Math.abs(value);
}

/** 计算指定日期当地的天象事件。 */
export function getTonightEvents(time: Date, locationId: LocationId): SkyEvent[] {
  const events: SkyEvent[] = [];
  const year = time.getFullYear();
  const month = time.getMonth() + 1;
  const day = time.getDate();
  const pad = (n: number) => String(n).padStart(2, '0');
  const dateKey = `${year}-${pad(month)}-${pad(day)}`;

  // 流星雨：极大日前后两天内都算活跃
  const today = dayOfYear(month, day);
  let bestShower: { shower: ShowerInfo; strength: number } | null = null;
  for (const shower of METEOR_SHOWERS) {
    const peak = dayOfYear(shower.month, shower.day);
    const raw = Math.abs(today - peak);
    const diff = Math.min(raw, 365 - raw);
    if (diff > 2) continue;
    const strength = 1 - diff / 3;
    if (!bestShower || strength > bestShower.strength) bestShower = { shower, strength };
  }
  if (bestShower) {
    const { shower, strength } = bestShower;
    const isPeak = strength >= 0.99;
    events.push({
      id: `shower-${dateKey}-${shower.id}`,
      kind: 'meteor-shower',
      title: `${shower.name}${isPeak ? '极大' : '活跃期'}`,
      detail: `${shower.detail} 今晚流星活动约为平时的 ${(1 + shower.peakRate * strength).toFixed(0)} 倍，长曝光更容易叠到轨迹。`,
      bonus: Math.round((1 + 0.6 * strength) * 100) / 100,
      meteorRate: 1 + shower.peakRate * strength,
    });
  }

  // 行星合月：当地晚上 10 点月球与行星角距小于 5°
  const nightJd = toJulianDate(new Date(year, month - 1, day, 22, 0, 0));
  const lunar = moonState(nightJd);
  let closest: { planet: PlanetId; separation: number } | null = null;
  for (const planet of Object.keys(PLANET_NAMES) as PlanetId[]) {
    const position = planetEquatorial(planet, nightJd);
    const separation = angularSeparation(lunar.ra, lunar.dec, position.ra, position.dec);
    if (separation < 5 && (!closest || separation < closest.separation)) {
      closest = { planet, separation };
    }
  }
  if (closest) {
    const name = PLANET_NAMES[closest.planet];
    events.push({
      id: `conjunction-${dateKey}-${closest.planet}`,
      kind: 'planet-moon',
      title: `${name}合月`,
      detail: `月球与${name}相距约 ${closest.separation.toFixed(1)}°，同框观测或拍摄都有额外价值。`,
      bonus: 1.3,
      meteorRate: 1,
    });
  }

  // 月食
  const eclipse = LUNAR_ECLIPSES[dateKey];
  if (eclipse) {
    events.push({
      id: `eclipse-${dateKey}`,
      kind: 'lunar-eclipse',
      title: eclipse.title,
      detail: eclipse.detail,
      bonus: eclipse.bonus,
      meteorRate: 1,
    });
  }

  // 格陵兰极光爆发
  if (locationId === 'greenland' && hash(`${dateKey}-aurora`) % 4 === 0) {
    events.push({
      id: `aurora-${dateKey}`,
      kind: 'aurora-storm',
      title: '极光爆发',
      detail: '地磁活动偏强，今晚格陵兰的极光会比平时更亮、帘幕更高。',
      bonus: 1.25,
      meteorRate: 1,
    });
  }

  return events;
}

/** 当前生效的最高打赏倍率 */
export function eventBonusOf(events: readonly SkyEvent[]): number {
  return events.reduce((best, event) => Math.max(best, event.bonus), 1);
}

/** 当前流星活动倍率 */
export function meteorRateOf(events: readonly SkyEvent[]): number {
  return events.reduce((best, event) => Math.max(best, event.meteorRate), 1);
}
