/**
 * 专题观测：月面/行星细节，以及星座巡礼。
 * 这些内容让"把目标调进视场"之后还有下一层目标：看清细节、集齐一个星座。
 */

export type ThemeId = 'moon' | 'planets';

export interface ObservationFeature {
  id: string;
  theme: ThemeId;
  /** 所属天体 id：moon / jupiter / saturn / mars */
  parentId: string;
  name: string;
  description: string;
  /** 需要的放大倍率 */
  minMagnification: number;
  /** 月面特征相对月心的赤经/赤纬偏移（度） */
  offsetRa?: number;
  offsetDec?: number;
  /** 允许的角距容差（度），不填按视场比例 */
  tolerance?: number;
  /** 月相要求：照亮比例范围 */
  phaseMin?: number;
  phaseMax?: number;
  /** 记录一次给多少赏金 */
  reward: number;
}

export const FEATURES: readonly ObservationFeature[] = [
  {
    id: 'moon-maria',
    theme: 'moon',
    parentId: 'moon',
    name: '月海',
    description: '静海、雨海这些大片暗色平原，低倍率下就能看出明暗分界。',
    minMagnification: 40,
    offsetRa: 0.05,
    offsetDec: 0.04,
    tolerance: 0.2,
    phaseMin: 0.12,
    reward: 160,
  },
  {
    id: 'moon-copernicus',
    theme: 'moon',
    parentId: 'moon',
    name: '哥白尼环形山',
    description: '月面西侧最醒目的环形山，周围放射纹在非满月时最清楚。',
    minMagnification: 90,
    offsetRa: -0.09,
    offsetDec: 0.09,
    tolerance: 0.12,
    phaseMin: 0.12,
    phaseMax: 0.88,
    reward: 220,
  },
  {
    id: 'moon-tycho',
    theme: 'moon',
    parentId: 'moon',
    name: '第谷环形山',
    description: '月面南部的年轻环形山，亮辐射纹能延伸上千公里。',
    minMagnification: 90,
    offsetRa: -0.02,
    offsetDec: -0.18,
    tolerance: 0.12,
    phaseMin: 0.12,
    phaseMax: 0.88,
    reward: 260,
  },
  {
    id: 'moon-plato',
    theme: 'moon',
    parentId: 'moon',
    name: '柏拉图环形山',
    description: '月面北部的暗底环形山，像一枚嵌在月海边缘的黑环。',
    minMagnification: 110,
    offsetRa: -0.12,
    offsetDec: 0.16,
    tolerance: 0.1,
    phaseMin: 0.12,
    phaseMax: 0.88,
    reward: 240,
  },
  {
    id: 'jupiter-belts',
    theme: 'planets',
    parentId: 'jupiter',
    name: '木星云带',
    description: '木星表面的红褐色条带，放大到 80 倍以上就能分辨出两条主带。',
    minMagnification: 80,
    reward: 240,
  },
  {
    id: 'jupiter-moons',
    theme: 'planets',
    parentId: 'jupiter',
    name: '伽利略卫星',
    description: '木星两侧排成一线的四颗大卫星，低倍率下像四颗小亮点。',
    minMagnification: 60,
    reward: 300,
  },
  {
    id: 'jupiter-grs',
    theme: 'planets',
    parentId: 'jupiter',
    name: '木星大红斑',
    description: '木星南半球的气旋风暴，需要 150 倍以上和稳定的视宁度。',
    minMagnification: 150,
    reward: 420,
  },
  {
    id: 'saturn-rings',
    theme: 'planets',
    parentId: 'saturn',
    name: '土星环',
    description: '土星最标志性的光环，70 倍以上就能看出橄榄形的轮廓。',
    minMagnification: 70,
    reward: 360,
  },
  {
    id: 'mars-cap',
    theme: 'planets',
    parentId: 'mars',
    name: '火星极冠',
    description: '火星两极的白色冰冠，需要 140 倍以上，冲日前后视直径最大。',
    minMagnification: 140,
    reward: 380,
  },
];

export interface ThemedTopic {
  id: ThemeId;
  name: string;
  description: string;
  /** 全部集齐的额外奖励 */
  reward: number;
}

export const THEMES: readonly ThemedTopic[] = [
  {
    id: 'moon',
    name: '月面专题',
    description: '把月球调到视场中心，用不同倍率找月海和环形山。满月时环形山阴影会消失，换个非满月的晚上再试。',
    reward: 600,
  },
  {
    id: 'planets',
    name: '行星专题',
    description: '换上 10 mm 目镜或接上巴洛镜提高倍率，记录行星细节。视宁度好的夜晚更容易看清。',
    reward: 1000,
  },
];

export function featuresOfTheme(theme: ThemeId): ObservationFeature[] {
  return FEATURES.filter((feature) => feature.theme === theme);
}

/** 星座巡礼：每个星座关联若干可观测目标 */
export interface ConstellationTour {
  /** 与 core/constellations.ts 里的英文名一致 */
  name: string;
  cn: string;
  story: string;
  targetIds: string[];
  reward: number;
}

export const CONSTELLATION_TOURS: readonly ConstellationTour[] = [
  {
    name: 'ORION',
    cn: '猎户座',
    story: '猎人俄里翁被天蝎蜇倒后升上天空，冬季夜里腰带三星最显眼，腰挂的猎户座大星云是恒星诞生的摇篮。',
    targetIds: ['betelgeuse', 'rigel', 'alnilam', 'm42', 'm78'],
    reward: 450,
  },
  {
    name: 'TAURUS',
    cn: '金牛座',
    story: '宙斯化作白牛驮着欧罗巴渡海，留下毕宿五这只橙色牛眼，背上还驮着昴星团和蟹状星云。',
    targetIds: ['aldebaran', 'm45', 'm1'],
    reward: 310,
  },
  {
    name: 'GEMINI',
    cn: '双子座',
    story: '双胞胎兄弟卡斯托耳与波吕丢刻斯情谊深厚，宙斯让他们共享永生，化作北河二与北河三。',
    targetIds: ['pollux', 'm35'],
    reward: 240,
  },
  {
    name: 'CANIS MAJOR',
    cn: '大犬座',
    story: '猎人的大犬，口中衔着全天最亮的天狼星，古人把它当作夏季炎热日子的预告。',
    targetIds: ['sirius'],
    reward: 170,
  },
  {
    name: 'AURIGA',
    cn: '御夫座',
    story: '驾驭战车的御夫，肩上站着明亮的五车二，冬天从东北方升起。',
    targetIds: ['capella'],
    reward: 170,
  },
  {
    name: 'PERSEUS',
    cn: '英仙座',
    story: '斩杀美杜莎的英雄珀尔修斯，手边提着美杜莎的头，每年英仙座流星雨就从这里射出。',
    targetIds: ['m34', 'm76'],
    reward: 250,
  },
  {
    name: 'ANDROMEDA',
    cn: '仙女座',
    story: '被锁在海边的公主安德洛墨达，她的星系是肉眼可见的最远天体，旁边还挨着三角座星系。',
    targetIds: ['m31', 'm33'],
    reward: 320,
  },
  {
    name: 'CASSIOPEIA',
    cn: '仙后座',
    story: '爱炫耀美貌的王后卡西奥佩娅被罚坐在椅子上绕北极旋转，W 形的五颗星终年不落。',
    targetIds: ['m103'],
    reward: 180,
  },
  {
    name: 'URSA MAJOR',
    cn: '大熊座',
    story: '被赫拉变成母熊的卡利斯托，北斗七星是它最亮的尾巴，顺着斗口能找到北极星。',
    targetIds: ['dubhe', 'alkaid', 'm81', 'm82', 'm97', 'm101'],
    reward: 560,
  },
  {
    name: 'CYGNUS',
    cn: '天鹅座',
    story: '宙斯化作天鹅飞过夜空，十字架横卧在银河里，辇道增七是一对金蓝双星。',
    targetIds: ['deneb', 'albireo', 'sadr', 'm39'],
    reward: 420,
  },
  {
    name: 'LYRA',
    cn: '天琴座',
    story: '乐师俄耳甫斯的竖琴，织女星是天琴上最亮的弦，旁边藏着环状星云。',
    targetIds: ['vega', 'm57', 'm56'],
    reward: 340,
  },
  {
    name: 'AQUILA',
    cn: '天鹰座',
    story: '宙斯的雄鹰，牛郎星两侧各有一颗暗星，像挑着扁担去会织女。',
    targetIds: ['altair'],
    reward: 170,
  },
  {
    name: 'BOOTES',
    cn: '牧夫座',
    story: '追赶大熊的牧人，橙色的大角星是春季夜空最亮的星之一。',
    targetIds: ['arcturus'],
    reward: 170,
  },
  {
    name: 'SCORPIUS',
    cn: '天蝎座',
    story: '蜇倒猎人的蝎子，心宿二红得像蝎子的心脏，尾巴上挂着 M4、M6、M7 一串深空天体。',
    targetIds: ['antares', 'm4', 'm6', 'm7'],
    reward: 420,
  },
];

/** 全部星座巡礼完成的额外奖励 */
export const TOUR_FINALE = { id: 'tour-all', reward: 1500 };
