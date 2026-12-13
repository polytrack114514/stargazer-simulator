/**
 * 可观测目标表。恒星与深空天体使用 J2000 赤道坐标，
 * 月球不在此表中，由 core/moon.ts 按观测时刻实时计算。
 */

export type TargetKind = 'star' | 'moon' | 'galaxy' | 'nebula' | 'cluster' | 'planetary';

export interface SkyTarget {
  id: string;
  name: string;
  /** 英文/梅西耶编号，目镜信息条里用 */
  catalog: string;
  kind: TargetKind;
  /** 赤经，J2000，度 */
  ra: number;
  /** 赤纬，J2000，度 */
  dec: number;
  /** 视星等 */
  magnitude: number;
  /** 视大小，角分 */
  sizeArcmin: number;
  description: string;
}

export const TARGETS: readonly SkyTarget[] = [
  {
    id: 'vega',
    name: '织女星',
    catalog: 'α Lyr',
    kind: 'star',
    ra: 279.2347,
    dec: 38.7837,
    magnitude: 0.03,
    sizeArcmin: 0,
    description: '天琴座最亮星，夏季大三角的直角顶点，是校准寻星镜最方便的目标。',
  },
  {
    id: 'sirius',
    name: '天狼星',
    catalog: 'α CMa',
    kind: 'star',
    ra: 101.2872,
    dec: -16.7161,
    magnitude: -1.46,
    sizeArcmin: 0,
    description: '全天最亮的恒星，冬季夜空的主角，低空时闪烁得厉害。',
  },
  {
    id: 'arcturus',
    name: '大角星',
    catalog: 'α Boo',
    kind: 'star',
    ra: 213.9153,
    dec: 19.1824,
    magnitude: -0.05,
    sizeArcmin: 0,
    description: '橙色巨星，沿北斗七星斗柄的弧线延长即可找到。',
  },
  {
    id: 'altair',
    name: '牛郎星',
    catalog: 'α Aql',
    kind: 'star',
    ra: 297.6958,
    dec: 8.8683,
    magnitude: 0.76,
    sizeArcmin: 0,
    description: '夏季大三角的另一角，两侧各有一颗暗星相伴。',
  },
  {
    id: 'deneb',
    name: '天津四',
    catalog: 'α Cyg',
    kind: 'star',
    ra: 310.358,
    dec: 45.2803,
    magnitude: 1.25,
    sizeArcmin: 0,
    description: '天鹅座尾部的蓝白色超巨星，银河光带中的路标。',
  },
  {
    id: 'polaris',
    name: '北极星',
    catalog: 'α UMi',
    kind: 'star',
    ra: 37.9546,
    dec: 89.2641,
    magnitude: 1.98,
    sizeArcmin: 0,
    description: '几乎就在天球北极上，极轴对准就是把它放进取景器的十字中心。',
  },
  {
    id: 'capella',
    name: '五车二',
    catalog: 'α Aur',
    kind: 'star',
    ra: 79.1723,
    dec: 45.998,
    magnitude: 0.08,
    sizeArcmin: 0,
    description: '御夫座的黄色巨星，秋季傍晚从东北方升起。',
  },
  {
    id: 'antares',
    name: '心宿二',
    catalog: 'α Sco',
    kind: 'star',
    ra: 247.3519,
    dec: -26.432,
    magnitude: 1.06,
    sizeArcmin: 0,
    description: '天蝎座心脏，明显的橙红色，低空时颜色更容易看出。',
  },
  {
    id: 'm31',
    name: '仙女座星系',
    catalog: 'M31 / NGC 224',
    kind: 'galaxy',
    ra: 10.6847,
    dec: 41.2692,
    magnitude: 3.4,
    sizeArcmin: 178,
    description: '距离我们最近的大型旋涡星系。视直径比满月还大，但表面亮度低，必须用低倍率目镜。',
  },
  {
    id: 'm42',
    name: '猎户座大星云',
    catalog: 'M42 / NGC 1976',
    kind: 'nebula',
    ra: 83.8221,
    dec: -5.3911,
    magnitude: 4.0,
    sizeArcmin: 85,
    description: '猎户座腰带下方那团朦胧的光，是恒星正在诞生的地方。',
  },
  {
    id: 'm45',
    name: '昴星团',
    catalog: 'M45',
    kind: 'cluster',
    ra: 56.75,
    dec: 24.1167,
    magnitude: 1.6,
    sizeArcmin: 110,
    description: '七姊妹星团，裸眼就能看到六颗以上，望远镜里会挤满整个视场。',
  },
  {
    id: 'm13',
    name: '武仙座球状星团',
    catalog: 'M13 / NGC 6205',
    kind: 'cluster',
    ra: 250.4233,
    dec: 36.4613,
    magnitude: 5.8,
    sizeArcmin: 20,
    description: '北天最壮观的球状星团，约三十万颗恒星紧紧聚在一起。',
  },
  {
    id: 'm57',
    name: '环状星云',
    catalog: 'M57 / NGC 6720',
    kind: 'planetary',
    ra: 283.396,
    dec: 33.029,
    magnitude: 8.8,
    sizeArcmin: 1.4,
    description: '天琴座的小烟圈，需要高倍率才能看清环的形状，是考验视宁度的目标。',
  },
  {
    id: 'm51',
    name: '涡状星系',
    catalog: 'M51 / NGC 5194',
    kind: 'galaxy',
    ra: 202.4696,
    dec: 47.1952,
    magnitude: 8.4,
    sizeArcmin: 11,
    description: '正对着我们的旋涡星系，在暗夜里能看到两条旋臂的轮廓。',
  },
  {
    id: 'm81',
    name: '波德星系',
    catalog: 'M81 / NGC 3031',
    kind: 'galaxy',
    ra: 148.8882,
    dec: 69.0653,
    magnitude: 6.9,
    sizeArcmin: 27,
    description: '大熊座里的亮星系，与 M82 组成一对，适合练习星桥法寻星。',
  },
  {
    id: 'm44',
    name: '蜂巢星团',
    catalog: 'M44 / NGC 2632',
    kind: 'cluster',
    ra: 130.1,
    dec: 19.98,
    magnitude: 3.7,
    sizeArcmin: 95,
    description: '巨蟹座中心的疏散星团，肉眼看上去是一小片模糊的光斑。',
  },
  {
    id: 'moon',
    name: '月球',
    catalog: 'Luna',
    kind: 'moon',
    ra: 0,
    dec: 0,
    magnitude: -12.7,
    sizeArcmin: 31,
    description: '离我们最近的天体，也是唯一能用小望远镜看清地形的目标。',
  },
];

/** 深空天体：需要望远镜才能看见，用于判断任务完成。 */
export const DEEP_SKY_IDS = new Set(
  TARGETS.filter((t) => t.kind !== 'star' && t.kind !== 'moon').map((t) => t.id),
);

export function findTarget(id: string): SkyTarget | undefined {
  return TARGETS.find((t) => t.id === id);
}

/** 把目标按"今晚能不能看到"排序时用到的类型中文名。 */
export function kindLabel(kind: TargetKind): string {
  switch (kind) {
    case 'star':
      return '恒星';
    case 'moon':
      return '月球';
    case 'galaxy':
      return '星系';
    case 'nebula':
      return '星云';
    case 'cluster':
      return '星团';
    case 'planetary':
      return '行星状星云';
  }
}
