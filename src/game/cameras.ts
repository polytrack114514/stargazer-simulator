export interface CameraSpec {
  id: string;
  name: string;
  price: number;
  /** 曝光时间倍率：越小越省时间 */
  exposureScale: number;
  /** 照片打赏倍率 */
  tipBonus: number;
  /** 最多可叠加的曝光帧数 */
  maxFrames: number;
  description: string;
}

export const CAMERAS: readonly CameraSpec[] = [
  {
    id: 'stock',
    name: '社团的入门微单',
    price: 0,
    exposureScale: 1,
    tipBonus: 1,
    maxFrames: 4,
    description: '凑合能用，高感噪点明显，长曝光得多等一会儿。',
  },
  {
    id: 'aps',
    name: 'APS-C 星野相机',
    price: 1500,
    exposureScale: 0.7,
    tipBonus: 1.3,
    maxFrames: 4,
    description: '高感更好，同样的曝光能省三成时间，出片也干净些。',
  },
  {
    id: 'full',
    name: '全画幅天文改机',
    price: 3600,
    exposureScale: 0.45,
    tipBonus: 1.7,
    maxFrames: 5,
    description: '拆掉红外截止滤镜，Hα 星云一片红，社区最爱看这种。',
  },
  {
    id: 'cooled',
    name: '冷冻 CMOS 天文相机',
    price: 8800,
    exposureScale: 0.3,
    tipBonus: 2.2,
    maxFrames: 6,
    description: '半导体制冷把传感器压到零下，长曝光噪点极低；支持 6 帧堆栈，暗弱星云细节更干净。',
  },
  {
    id: 'pro',
    name: '旗舰全画幅冷冻相机',
    price: 18_800,
    exposureScale: 0.22,
    tipBonus: 2.8,
    maxFrames: 8,
    description: '大靶面全画幅加双级制冷，读出噪声极低；曝光只需两成时间，可叠 8 帧，是拍深空和流星雨的顶配。',
  },
];

export function findCamera(id: string): CameraSpec {
  return CAMERAS.find((item) => item.id === id) ?? CAMERAS[0];
}
