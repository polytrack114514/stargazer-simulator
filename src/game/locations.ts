/** 可去的观测地点。机票价格与坐标都放在这里，界面和场景共用。 */

export type LocationId = 'sichuan' | 'greenland';

export interface LocationInfo {
  id: LocationId;
  /** 观测点名字 */
  name: string;
  /** 所属地区，用在按钮和提示里 */
  region: string;
  latitude: number;
  longitude: number;
  /** 海拔，只用于展示 */
  altitudeM: number;
  /** 从别处飞过来的机票价格 */
  travelCost: number;
  /** 是否能看到极光 */
  aurora: boolean;
  description: string;
}

export const LOCATIONS: Record<LocationId, LocationInfo> = {
  sichuan: {
    id: 'sichuan',
    name: '稻城亚丁',
    region: '四川',
    latitude: 28.44,
    longitude: 100.33,
    altitudeM: 4411,
    travelCost: 13_000,
    aurora: false,
    description:
      '海拔 4411 米的高原暗夜，空气干透，银河核心从南天升起。你的主场，装备都在这儿。',
  },
  greenland: {
    id: 'greenland',
    name: '康克鲁斯瓦格',
    region: '格陵兰',
    latitude: 67.0087,
    longitude: -50.7093,
    altitudeM: 50,
    travelCost: 17_000,
    aurora: true,
    description:
      '北极圈内、冰盖边缘的苔原小镇。没有树，没有光污染，冬天整夜都是天文夜；运气好时北天会挂起绿色极光。',
  },
};

/** 家 / 起始地点 */
export const HOME_LOCATION: LocationId = 'sichuan';

export function locationLabel(id: LocationId): string {
  const info = LOCATIONS[id];
  return `${info.region} · ${info.name}`;
}
