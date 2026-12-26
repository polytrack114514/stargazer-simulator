/**
 * 观测成就：全部从已有存档数据里推导进度，
 * 不需要额外记录每一次操作，老存档也能直接算出已完成的部分。
 */

export interface AchievementStats {
  observations: number;
  galaxies: number;
  nebulae: number;
  clusters: number;
  planets: number;
  moons: number;
  stars: number;
  /** 拍到的 A 级及以上照片数量 */
  goodPhotos: number;
  published: number;
  starHops: number;
  starHopS: number;
  commissions: number;
  bounties: number;
  quizPasses: number;
  quizBest: number;
  collimationPerfect: number;
  locations: number;
  meteors: number;
  fireballs: number;
}

export interface Achievement {
  id: string;
  title: string;
  detail: string;
  goal: number;
  /** 完成奖励，单位 ¥ */
  reward: number;
  progress(stats: AchievementStats): number;
}

export const ACHIEVEMENTS: readonly Achievement[] = [
  {
    id: 'first-light',
    title: '第一缕星光',
    detail: '完成第一次观测记录。',
    goal: 1,
    reward: 80,
    progress: (stats) => stats.observations,
  },
  {
    id: 'deep-sky-hunter',
    title: '深空猎手',
    detail: '观测 5 个星系或星云。',
    goal: 5,
    reward: 260,
    progress: (stats) => stats.galaxies + stats.nebulae,
  },
  {
    id: 'cluster-collector',
    title: '星团收藏家',
    detail: '观测 8 个星团。',
    goal: 8,
    reward: 240,
    progress: (stats) => stats.clusters,
  },
  {
    id: 'moon-mapper',
    title: '月面测绘员',
    detail: '累计记录 3 次月球。',
    goal: 3,
    reward: 180,
    progress: (stats) => stats.moons,
  },
  {
    id: 'planet-watcher',
    title: '行星观察者',
    detail: '观测 3 颗不同的行星。',
    goal: 3,
    reward: 200,
    progress: (stats) => stats.planets,
  },
  {
    id: 'hundred-nights',
    title: '百次观测',
    detail: '累计完成 100 条观测记录。',
    goal: 100,
    reward: 600,
    progress: (stats) => stats.observations,
  },
  {
    id: 'astrophotography-starter',
    title: '天文摄影入门',
    detail: '拍出一张 A 级或更好的星空照片。',
    goal: 1,
    reward: 300,
    progress: (stats) => stats.goodPhotos,
  },
  {
    id: 'community-star',
    title: '社区新星',
    detail: '向天文社区上传 5 张草图。',
    goal: 5,
    reward: 280,
    progress: (stats) => stats.published,
  },
  {
    id: 'star-hopper',
    title: '跳星高手',
    detail: '完成 3 个寻星挑战。',
    goal: 3,
    reward: 420,
    progress: (stats) => stats.starHops,
  },
  {
    id: 'perfect-centering',
    title: '完美对中',
    detail: '在寻星挑战里拿到一次 S 级。',
    goal: 1,
    reward: 360,
    progress: (stats) => stats.starHopS,
  },
  {
    id: 'commission-veteran',
    title: '委托常客',
    detail: '完成 10 个每日委托。',
    goal: 10,
    reward: 500,
    progress: (stats) => stats.commissions,
  },
  {
    id: 'bounty-hunter',
    title: '悬赏猎人',
    detail: '完成 6 个社区悬赏。',
    goal: 6,
    reward: 460,
    progress: (stats) => stats.bounties,
  },
  {
    id: 'globetrotter',
    title: '三地巡天',
    detail: '在全部 3 个观测地点各留下过记录。',
    goal: 3,
    reward: 380,
    progress: (stats) => stats.locations,
  },
  {
    id: 'certified-observer',
    title: '持证观测员',
    detail: '通过 3 次观测员考核。',
    goal: 3,
    reward: 400,
    progress: (stats) => stats.quizPasses,
  },
  {
    id: 'collimation-master',
    title: '光轴大师',
    detail: '完成 3 次完美光轴校准。',
    goal: 3,
    reward: 340,
    progress: (stats) => stats.collimationPerfect,
  },
  {
    id: 'meteor-catcher',
    title: '流星捕手',
    detail: '在照片里累计拍到 15 条流星。',
    goal: 15,
    reward: 320,
    progress: (stats) => stats.meteors,
  },
  {
    id: 'fireball-witness',
    title: '火流星目击者',
    detail: '拍到 1 颗火流星。',
    goal: 1,
    reward: 260,
    progress: (stats) => stats.fireballs,
  },
];
