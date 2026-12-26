import { toJulianDate } from '../core/astro';
import { angularSeparation, moonState, sunEquatorial } from '../core/moon';
import { planetEquatorial, type PlanetId } from '../core/planets';
import { LUNAR_ECLIPSES, SOLAR_ECLIPSES } from './eclipses';
import type { LocationId } from './locations';

export type SkyEventKind =
  | 'meteor-shower'
  | 'planet-moon'
  | 'lunar-eclipse'
  | 'solar-eclipse'
  | 'aurora-storm';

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

export interface ShowerInfo {
  id: string;
  name: string;
  month: number;
  day: number;
  peakRate: number;
  detail: string;
}

export const METEOR_SHOWERS: readonly ShowerInfo[] = [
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

  // 行星动态天象：冲日、方照（大距）与行星互合，全部按实时历表推算
  const sun = sunEquatorial(nightJd);
  const planetPositions = new Map<PlanetId, { ra: number; dec: number; elongation: number }>();
  for (const planet of Object.keys(PLANET_NAMES) as PlanetId[]) {
    const position = planetEquatorial(planet, nightJd);
    const elongation = angularSeparation(sun.ra, sun.dec, position.ra, position.dec);
    planetPositions.set(planet, { ...position, elongation });
    const name = PLANET_NAMES[planet];

    if (elongation > 177) {
      events.push({
        id: `opposition-${dateKey}-${planet}`,
        kind: 'planet-moon',
        title: `${name}冲日`,
        detail: `${name}与太阳几乎正相对，日落后从东方升起、整夜可见，亮度和视直径都接近全年最佳。`,
        bonus: 1.35,
        meteorRate: 1,
      });
    } else if (Math.abs(elongation - 90) < 1.2) {
      // 用赤经差判断行星在太阳东侧还是西侧
      const deltaRa = ((position.ra - sun.ra + 540) % 360) - 180;
      const side = deltaRa >= 0 ? '东方照' : '西方照';
      events.push({
        id: `quadrature-${dateKey}-${planet}`,
        kind: 'planet-moon',
        title: `${name}大距（${side}）`,
        detail: `${name}与太阳相距约 90°，${side === '东方照' ? '上半夜在南方天空可见' : '后半夜升起，适合下半夜观测'}。`,
        bonus: 1.25,
        meteorRate: 1,
      });
    }
  }

  // 行星互合：两颗行星角距小于 4°
  const planets = Object.keys(PLANET_NAMES) as PlanetId[];
  for (let i = 0; i < planets.length; i += 1) {
    for (let j = i + 1; j < planets.length; j += 1) {
      const a = planets[i];
      const b = planets[j];
      const pa = planetPositions.get(a);
      const pb = planetPositions.get(b);
      if (!pa || !pb) continue;
      const separation = angularSeparation(pa.ra, pa.dec, pb.ra, pb.dec);
      if (separation < 4) {
        events.push({
          id: `planet-conjunction-${dateKey}-${a}-${b}`,
          kind: 'planet-moon',
          title: `${PLANET_NAMES[a]}合${PLANET_NAMES[b]}`,
          detail: `两颗行星相距约 ${separation.toFixed(1)}°，同框观测或拍摄都很有价值。`,
          bonus: 1.4,
          meteorRate: 1,
        });
      }
    }
  }

  // NASA GSFC 日月食历表（2021–2040）
  const lunarEclipse = LUNAR_ECLIPSES.find((item) => item.date === dateKey);
  if (lunarEclipse) {
    const typeName =
      lunarEclipse.type === 'Total'
        ? '月全食'
        : lunarEclipse.type === 'Partial'
          ? '月偏食'
          : '半影月食';
    const parts: string[] = [typeName];
    if (lunarEclipse.magnitude !== null) {
      parts.push(`本影食分 ${lunarEclipse.magnitude.toFixed(3)}`);
    }
    if (lunarEclipse.duration) parts.push(`持续 ${lunarEclipse.duration}`);
    events.push({
      id: `eclipse-lunar-${dateKey}`,
      kind: 'lunar-eclipse',
      title: typeName,
      detail: `${parts.join(' · ')}。可见地区：${lunarEclipse.visibility}。数据来源：NASA GSFC Eclipse。`,
      bonus: lunarEclipse.type === 'Total' ? 1.8 : lunarEclipse.type === 'Partial' ? 1.6 : 1.35,
      meteorRate: 1,
    });
  }

  const solarEclipse = SOLAR_ECLIPSES.find((item) => item.date === dateKey);
  if (solarEclipse) {
    const typeName =
      solarEclipse.type === 'Total'
        ? '日全食'
        : solarEclipse.type === 'Annular'
          ? '日环食'
          : solarEclipse.type === 'Hybrid'
            ? '全环食'
            : '日偏食';
    const parts: string[] = [typeName];
    if (solarEclipse.magnitude !== null) {
      parts.push(`食分 ${solarEclipse.magnitude.toFixed(3)}`);
    }
    if (solarEclipse.duration) parts.push(`中心食 ${solarEclipse.duration}`);
    events.push({
      id: `eclipse-solar-${dateKey}`,
      kind: 'solar-eclipse',
      title: typeName,
      detail: `${parts.join(' · ')}。可见地区：${solarEclipse.visibility}。数据来源：NASA GSFC Eclipse。`,
      bonus: solarEclipse.type === 'Total' ? 1.5 : 1.25,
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
