/** 可去的观测地点。机票价格与坐标都放在这里，界面和场景共用。 */

export type LocationId = 'lijiang' | 'greenland' | 'desert' | 'cherrysprings' | 'maunakea';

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
  /** 波特尔暗空等级 1–9，1 最暗（参考光污染图集） */
  bortle: number;
  /** 天顶天空亮度，mag/arcsec²，数值越大越暗（参考光污染图集） */
  sqm: number;
  description: string;
}

/** 光污染参考数据来源，界面里用于标注 */
export const LIGHT_POLLUTION_SOURCE =
  'Bortle / SQM 参考 World Atlas of Artificial Night Sky Brightness 与 Light Pollution Atlas 2020；夜光采样来自 NASA GIBS VIIRS Black Marble';

export const LOCATIONS: Record<LocationId, LocationInfo> = {
  lijiang: {
    id: 'lijiang',
    name: '丽江高美古',
    region: '云南',
    latitude: 26.7,
    longitude: 100.03,
    altitudeM: 3190,
    travelCost: 13_000,
    aurora: false,
    bortle: 2,
    sqm: 21.78,
    description:
      '海拔 3190 米的社团老站点，空气干透，银河核心从南天升起。你的主场，装备都在这儿。',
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
    bortle: 2,
    sqm: 21.88,
    description:
      '北极圈内、冰盖边缘的苔原小镇。没有树，没有光污染，冬天整夜都是天文夜；运气好时北天会挂起绿色极光。',
  },
  desert: {
    id: 'desert',
    name: '塔克拉玛干南缘',
    region: '新疆',
    latitude: 38.95,
    longitude: 83.2,
    altitudeM: 1180,
    travelCost: 15_000,
    aurora: false,
    bortle: 1,
    sqm: 22.0,
    description:
      '塔克拉玛干沙漠南缘的戈壁营地。终年干燥少云，方圆百公里没有城市灯光，肉眼就能看到 7 等星；白天风沙大，夜里冷得很快。',
  },
  cherrysprings: {
    id: 'cherrysprings',
    name: '樱桃泉',
    region: '美国 · 宾夕法尼亚',
    latitude: 41.663,
    longitude: -77.823,
    altitudeM: 720,
    travelCost: 26_000,
    aurora: false,
    bortle: 2,
    sqm: 21.9,
    description:
      '美国宾夕法尼亚州北部的暗夜公园：开阔的草甸被铁杉与阔叶林环绕，地平线上是低缓的阿巴拉契亚山脊。',
  },
  maunakea: {
    id: 'maunakea',
    name: '冒纳凯阿',
    region: '美国 · 夏威夷',
    latitude: 19.8207,
    longitude: -155.4681,
    altitudeM: 4205,
    travelCost: 32_000,
    aurora: false,
    bortle: 1,
    sqm: 22.0,
    description:
      '夏威夷大岛 4205 米的火山顶，云海压在脚下，远处山脊上立着一排天文台圆顶；空气极干、视宁度极稳，是北半球最好的观星地之一。',
  },
};

/** 家 / 起始地点 */
export const HOME_LOCATION: LocationId = 'lijiang';

/** 当前地点周边的露营地：开电车可以到达，能扎营、生篝火、煮茶守夜 */
export interface CampSpot {
  id: string;
  name: string;
  x: number;
  z: number;
  description: string;
}

export const CAMP_SPOTS: Record<LocationId, CampSpot[]> = {
  lijiang: [
    {
      id: 'ridge',
      name: '东侧山脊营地',
      x: 420,
      z: -220,
      description: '离营地约 470 米的草坡，视野开阔，银河从山脊后升起。',
    },
    {
      id: 'grove',
      name: '西侧松林空地',
      x: -360,
      z: 280,
      description: '松林边背风的小空地，地面平整，适合搭帐篷。',
    },
  ],
  greenland: [
    {
      id: 'ice',
      name: '冰原边缘营地',
      x: 440,
      z: 160,
      description: '苔原与残雪交界的平地，北天极光一览无余。',
    },
    {
      id: 'aurora',
      name: '极光观测坡',
      x: -410,
      z: -240,
      description: '朝向北方的小坡，风大但视野极好。',
    },
  ],
  desert: [
    {
      id: 'dune',
      name: '沙丘背风营地',
      x: -430,
      z: 230,
      description: '沙丘背后的避风处，夜里能听见细沙流动的声音。',
    },
    {
      id: 'gobi',
      name: '戈壁观星台',
      x: 380,
      z: -300,
      description: '一片平坦的砾石滩，四周没有任何遮挡。',
    },
  ],
  cherrysprings: [
    {
      id: 'meadow',
      name: '林间草甸营地',
      x: 400,
      z: 260,
      description: '被树林环绕的草甸空地，能听见远处的猫头鹰。',
    },
    {
      id: 'appalachian',
      name: '山脊营地',
      x: -420,
      z: -220,
      description: '低缓山脊上的开阔地，地平线是一整片树林剪影。',
    },
  ],
  maunakea: [
    {
      id: 'crater',
      name: '火山口观景台',
      x: 430,
      z: -230,
      description: '火山渣坡上的平台，远处天文台圆顶的灯光清晰可见。',
    },
    {
      id: 'cloud',
      name: '云海边缘营地',
      x: -390,
      z: 270,
      description: '面向云海一侧的缓坡，夜里安静得只剩风声。',
    },
  ],
};
