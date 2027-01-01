import { DEG, RAD } from './astro';

/**
 * 月面主要特征的真实月面坐标（东经、北纬为正，单位度）。
 * 坐标取自 IAU / NASA 月球命名数据，用于目镜里的月面坐标读数与地名提示。
 */
export interface LunarFeature {
  id: string;
  name: string;
  en: string;
  kind: 'mare' | 'crater' | 'site';
  lon: number;
  lat: number;
}

export const LUNAR_FEATURES: readonly LunarFeature[] = [
  // 月海与风暴洋
  { id: 'procellarum', name: '风暴洋', en: 'Oceanus Procellarum', kind: 'mare', lon: -57.4, lat: 18.4 },
  { id: 'imbrium', name: '雨海', en: 'Mare Imbrium', kind: 'mare', lon: -15.6, lat: 32.8 },
  { id: 'serenitatis', name: '澄海', en: 'Mare Serenitatis', kind: 'mare', lon: 17.5, lat: 28.0 },
  { id: 'tranquillitatis', name: '静海', en: 'Mare Tranquillitatis', kind: 'mare', lon: 31.4, lat: 8.5 },
  { id: 'crisium', name: '危海', en: 'Mare Crisium', kind: 'mare', lon: 59.1, lat: 17.0 },
  { id: 'fecunditatis', name: '丰富海', en: 'Mare Fecunditatis', kind: 'mare', lon: 51.3, lat: -7.8 },
  { id: 'nectaris', name: '酒海', en: 'Mare Nectaris', kind: 'mare', lon: 34.6, lat: -15.2 },
  { id: 'nubium', name: '云海', en: 'Mare Nubium', kind: 'mare', lon: -16.6, lat: -21.3 },
  { id: 'humorum', name: '湿海', en: 'Mare Humorum', kind: 'mare', lon: -38.6, lat: -24.4 },
  { id: 'frigoris', name: '冷海', en: 'Mare Frigoris', kind: 'mare', lon: 0.0, lat: 56.0 },
  // 环形山
  { id: 'tycho', name: '第谷环形山', en: 'Tycho', kind: 'crater', lon: -11.2, lat: -43.3 },
  { id: 'copernicus', name: '哥白尼环形山', en: 'Copernicus', kind: 'crater', lon: -20.1, lat: 9.6 },
  { id: 'plato', name: '柏拉图环形山', en: 'Plato', kind: 'crater', lon: -9.3, lat: 51.6 },
  { id: 'aristarchus', name: '阿利斯塔克斯环形山', en: 'Aristarchus', kind: 'crater', lon: -47.4, lat: 23.7 },
  { id: 'kepler', name: '开普勒环形山', en: 'Kepler', kind: 'crater', lon: -38.0, lat: 8.1 },
  { id: 'clavius', name: '克拉维乌斯环形山', en: 'Clavius', kind: 'crater', lon: -14.4, lat: -58.4 },
  { id: 'grimaldi', name: '格里马尔迪环形山', en: 'Grimaldi', kind: 'crater', lon: -68.6, lat: -5.2 },
  { id: 'langrenus', name: '朗格勒努斯环形山', en: 'Langrenus', kind: 'crater', lon: 61.0, lat: -8.9 },
  { id: 'ptolemaeus', name: '托勒密环形山', en: 'Ptolemaeus', kind: 'crater', lon: -1.6, lat: -9.2 },
  { id: 'archimedes', name: '阿基米德环形山', en: 'Archimedes', kind: 'crater', lon: -4.0, lat: 29.7 },
  { id: 'eratosthenes', name: '厄拉多塞环形山', en: 'Eratosthenes', kind: 'crater', lon: -11.3, lat: 14.5 },
  { id: 'gassendi', name: '伽桑狄环形山', en: 'Gassendi', kind: 'crater', lon: -39.9, lat: -17.5 },
  // 真实月面着陆点（彩蛋）
  { id: 'apollo11', name: '静海基地（阿波罗 11 号着陆点）', en: 'Tranquility Base', kind: 'site', lon: 23.47, lat: 0.67 },
  { id: 'apollo15', name: '哈德利月溪（阿波罗 15 号着陆点）', en: 'Hadley Rille', kind: 'site', lon: 3.63, lat: 26.13 },
  { id: 'apollo17', name: '陶拉斯-利特罗（阿波罗 17 号着陆点）', en: 'Taurus-Littrow', kind: 'site', lon: 30.77, lat: 20.19 },
  { id: 'change3', name: '雨海虹湾（嫦娥三号着陆点）', en: 'Sinus Iridum', kind: 'site', lon: -19.51, lat: 44.12 },
  { id: 'change5', name: '吕姆克山（嫦娥五号着陆点）', en: 'Mons Rümker', kind: 'site', lon: -51.84, lat: 43.06 },
];

/** 月面经纬度之间的大圆角距，度 */
export function lunarAngularDistance(lon1: number, lat1: number, lon2: number, lat2: number): number {
  const p1 = lat1 * DEG;
  const p2 = lat2 * DEG;
  const dLon = (lon2 - lon1) * DEG;
  const cosDist = Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dLon);
  return Math.acos(Math.max(-1, Math.min(1, cosDist))) * RAD;
}

/** 找到离给定月面坐标最近的地名，超出 maxDistanceDeg 返回 null。 */
export function lunarFeatureAt(
  lon: number,
  lat: number,
  maxDistanceDeg = 4.5,
): LunarFeature | null {
  let best: LunarFeature | null = null;
  let bestDistance = maxDistanceDeg;
  for (const feature of LUNAR_FEATURES) {
    const distance = lunarAngularDistance(lon, lat, feature.lon, feature.lat);
    if (distance <= bestDistance) {
      bestDistance = distance;
      best = feature;
    }
  }
  return best;
}

/** 把月面坐标格式化成「12.3°E 4.5°N」 */
export function formatLunarCoordinates(lon: number, lat: number): string {
  const lonText = `${Math.abs(lon).toFixed(1)}°${lon >= 0 ? 'E' : 'W'}`;
  const latText = `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'}`;
  return `${lonText} ${latText}`;
}
