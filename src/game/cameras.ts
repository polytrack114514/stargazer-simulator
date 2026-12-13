export interface CameraSpec {
  id: string;
  name: string;
  price: number;
  /** 曝光时间倍率：越小越省时间 */
  exposureScale: number;
  /** 照片打赏倍率 */
  tipBonus: number;
  description: string;
}

export const CAMERAS: readonly CameraSpec[] = [
  {
    id: 'stock',
    name: '社团的入门微单',
    price: 0,
    exposureScale: 1,
    tipBonus: 1,
    description: '凑合能用，高感噪点明显，长曝光得多等一会儿。',
  },
  {
    id: 'aps',
    name: 'APS-C 星野相机',
    price: 1500,
    exposureScale: 0.7,
    tipBonus: 1.3,
    description: '高感更好，同样的曝光能省三成时间，出片也干净些。',
  },
  {
    id: 'full',
    name: '全画幅天文改机',
    price: 3600,
    exposureScale: 0.45,
    tipBonus: 1.7,
    description: '拆掉红外截止滤镜，Hα 星云一片红，社区最爱看这种。',
  },
];

export function findCamera(id: string): CameraSpec {
  return CAMERAS.find((item) => item.id === id) ?? CAMERAS[0];
}
