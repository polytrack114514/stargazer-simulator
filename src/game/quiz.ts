/** 观测员考核题库：覆盖基础天文、器材与游戏里的真实机制。 */

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  /** 正确选项索引 */
  answer: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 'limiting-mag',
    question: '极限星等的数值越大，说明什么？',
    options: ['能看到的星越暗', '能看到的星越亮', '望远镜口径越小', '天空越亮'],
    answer: 0,
    explanation: '星等数值越大代表越暗。极限星等 6.5 等表示能看到 6.5 等的暗星，数值越大观测条件越好。',
  },
  {
    id: 'magnitude-ratio',
    question: '星等相差 5 等，亮度大约相差多少倍？',
    options: ['5 倍', '32 倍', '100 倍', '1000 倍'],
    answer: 2,
    explanation: '星等每差 1 等亮度差约 2.512 倍，差 5 等正好是 2.512⁵ ≈ 100 倍。',
  },
  {
    id: 'magnification',
    question: '望远镜的放大倍率怎么计算？',
    options: ['物镜口径 ÷ 目镜焦距', '物镜焦距 ÷ 目镜焦距', '物镜焦距 × 目镜焦距', '口径 ÷ 2'],
    answer: 1,
    explanation: '倍率 = 物镜焦距 ÷ 目镜焦距。口径决定集光力和分辨率，不直接决定倍率。',
  },
  {
    id: 'fov-mag',
    question: '换上更高倍率的目镜后，视场会怎样变化？',
    options: ['视场变大', '视场变小', '视场不变', '与倍率无关'],
    answer: 1,
    explanation: '倍率越高，真实视场越小。观测大星系、大星云时要用低倍率大视场。',
  },
  {
    id: 'deep-sky-mag',
    question: '观测猎户座大星云这类深空天体，通常优先选择？',
    options: ['尽可能高的倍率', '低倍率、大视场', '关闭寻星镜', '只拍不看不记录'],
    answer: 1,
    explanation: '深空天体表面亮度低、视面积大，低倍率能把更多光收进视场，更容易看出结构。',
  },
  {
    id: 'full-moon-deepsky',
    question: '满月当空时，深空天体的观测效果为什么变差？',
    options: ['月光让天空背景变亮，反差下降', '月球挡住望远镜', '月亮改变了大气的折射率', '月亮让星星变远'],
    answer: 0,
    explanation: '月光把天空背景照亮，暗弱天体的反差被冲淡。满月时更适合看月球和行星。',
  },
  {
    id: 'bortle',
    question: 'Bortle 等级数字越小，代表什么？',
    options: ['光污染越严重', '夜空越暗、观测条件越好', '云量越少', '湿度越低'],
    answer: 1,
    explanation: 'Bortle 1 级是最暗的原始夜空，9 级是市中心。数字越小越适合看银河和深空。',
  },
  {
    id: 'seeing',
    question: '视宁度（seeing）主要描述什么？',
    options: ['大气湍流造成的星点抖动与模糊', '夜空的亮度', '望远镜的口径', '目镜的镀膜'],
    answer: 0,
    explanation: '视宁度好时星点收得紧、细节稳定；视宁度差时高倍率下星点会不停抖动。',
  },
  {
    id: 'aperture',
    question: '口径更大的望远镜，最直接的优势是什么？',
    options: ['倍率一定更高', '集光力和分辨率更强', '重量更轻', '不需要调焦'],
    answer: 1,
    explanation: '口径越大，集光面积越大，理论分辨率也越高，能看到更暗的星和更细的细节。',
  },
  {
    id: 'barlow',
    question: '接上 2× 巴洛镜后会发生什么？',
    options: ['倍率翻倍、视场减半', '倍率减半、视场翻倍', '只提高亮度', '口径变成两倍'],
    answer: 0,
    explanation: '巴洛镜延长了有效焦距，倍率翻倍，同时视场和亮度都会下降。',
  },
  {
    id: 'oiii',
    question: 'OIII 窄带滤镜主要让什么光通过？',
    options: ['全部可见光', '氧 III 的 500.7 nm 谱线', '红外线', '紫外线'],
    answer: 1,
    explanation: 'OIII 滤镜只放行双电离氧的 500.7 nm 谱线，星云对比度大幅提升，但恒星会明显变暗。',
  },
  {
    id: 'm42',
    question: 'M42 是哪个天体？',
    options: ['仙女座星系', '猎户座大星云', '蟹状星云', '昴星团'],
    answer: 1,
    explanation: 'M42 是猎户座大星云，位于猎户腰带下方的佩剑上，是北半球冬季最容易看到的发射星云。',
  },
  {
    id: 'm31',
    question: 'M31 是哪个天体？',
    options: ['仙女座星系', '三角座星系', '银河系中心', '武仙座球状星团'],
    answer: 0,
    explanation: 'M31 是仙女座星系，距离约 250 万光年，是肉眼可见的最远天体之一。',
  },
  {
    id: 'opposition',
    question: '行星"冲日"时，观测条件通常如何？',
    options: ['距离最近、整夜可见、亮度最高', '几乎与太阳同方向，看不见', '只在清晨可见', '视直径最小'],
    answer: 0,
    explanation: '冲日时行星与太阳分居地球两侧，日落时升起、整夜可见，距离和视直径都接近全年最佳。',
  },
  {
    id: 'radiant',
    question: '流星雨的"辐射点"指什么？',
    options: ['流星实际起源的恒星', '流星轨迹反向延长后汇聚的天区', '月亮的位置', '望远镜的指向'],
    answer: 1,
    explanation: '流星雨由平行运动的尘粒造成，透视效果让轨迹看起来从同一片天区射出，那片天区就是辐射点。',
  },
  {
    id: 'galactic-center',
    question: '银河系中心大致位于哪个星座方向？',
    options: ['人马座', '猎户座', '大熊座', '仙后座'],
    answer: 0,
    explanation: '银河系中心在人马座方向，那里恒星最密集，也是夏季银河最亮的部分。',
  },
  {
    id: 'planetary-nebula',
    question: '行星状星云本质上是什么？',
    options: ['正在形成的行星', '类太阳恒星末期抛出的气体壳层', '行星之间的小行星带', '超新星遗迹的一种'],
    answer: 1,
    explanation: '行星状星云是中小质量恒星演化末期抛出的外层气体，被中心白矮星的紫外光激发发光。',
  },
  {
    id: 'polaris',
    question: '北极星大致位于哪里？',
    options: ['天北极附近，属于小熊座', '天赤道上，属于猎户座', '黄道上，属于双子座', '南天极附近'],
    answer: 0,
    explanation: '北极星在小熊座，非常接近北天极，所以北半球看起来几乎不动，是找北和粗略定位的好帮手。',
  },
];

/** 用简单线性同余生成器做可复现的洗牌 */
function shuffle<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let state = seed || 1;
  const random = () => {
    state = (state * 1_103_515_245 + 12_345) & 0x7fff_ffff;
    return state / 0x7fff_ffff;
  };
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function drawQuizQuestions(count = 5, seed = Date.now()): QuizQuestion[] {
  return shuffle(QUIZ_QUESTIONS, seed).slice(0, Math.min(count, QUIZ_QUESTIONS.length));
}
