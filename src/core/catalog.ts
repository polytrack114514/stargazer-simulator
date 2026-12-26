/**
 * 星表。数据来自 d3-celestial 的 stars.14.json（13.8 等以上，J2000 赤道坐标），
 * 原始数据派生自 HYG 数据库。为了控制首屏体积，已离线转成紧凑二进制：
 *   magic "SGR1" + uint32 数量 + 每颗星 4 个 float32（赤经、赤纬、视星等、B−V）
 */

export interface Star {
  /** 赤经，0–360 度 */
  ra: number;
  /** 赤纬，-90–90 度 */
  dec: number;
  /** 视星等 */
  mag: number;
  /** B−V 色指数 */
  bv: number;
}

const MAGIC = 0x3152_4753; // "SGR1" 的小端读法

/** 加载二进制星表。 */
export async function loadCatalog(url: string): Promise<Star[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`星表加载失败：${response.status} ${response.statusText}`);
  }
  const buffer = await response.arrayBuffer();
  if (buffer.byteLength < 8) throw new Error('星表文件不完整');

  const view = new DataView(buffer);
  if (view.getUint32(0, true) !== MAGIC) throw new Error('星表格式不正确');
  const count = view.getUint32(4, true);
  if (buffer.byteLength < 8 + count * 16) throw new Error('星表数据被截断');

  const stars: Star[] = new Array(count);
  for (let i = 0; i < count; i += 1) {
    const offset = 8 + i * 16;
    stars[i] = {
      ra: view.getFloat32(offset, true),
      dec: view.getFloat32(offset + 4, true),
      mag: view.getFloat32(offset + 8, true),
      bv: view.getFloat32(offset + 12, true),
    };
  }
  return stars;
}

/** 色指数到目视颜色的关键点：蓝白 → 纯白 → 暖黄 → 橙红，中间线性过渡避免明显分段 */
const COLOR_STOPS: ReadonlyArray<[number, [number, number, number]]> = [
  [-0.4, [0.55, 0.66, 1.0]],
  [-0.1, [0.66, 0.76, 1.0]],
  [0.3, [0.82, 0.88, 1.0]],
  [0.6, [0.96, 0.96, 1.0]],
  [0.9, [1.0, 0.93, 0.82]],
  [1.3, [1.0, 0.8, 0.6]],
  [1.8, [1.0, 0.68, 0.42]],
  [2.4, [1.0, 0.58, 0.32]],
];

/** B−V 色指数 → 近似目视颜色（0–1 线性 RGB）。 */
export function colorFromBv(bv: number): [number, number, number] {
  if (bv <= COLOR_STOPS[0][0]) return [...COLOR_STOPS[0][1]];
  for (let i = 1; i < COLOR_STOPS.length; i += 1) {
    const [stop, color] = COLOR_STOPS[i];
    if (bv <= stop) {
      const [prevStop, prevColor] = COLOR_STOPS[i - 1];
      const t = (bv - prevStop) / (stop - prevStop);
      return [
        prevColor[0] + (color[0] - prevColor[0]) * t,
        prevColor[1] + (color[1] - prevColor[1]) * t,
        prevColor[2] + (color[2] - prevColor[2]) * t,
      ];
    }
  }
  return [...COLOR_STOPS[COLOR_STOPS.length - 1][1]];
}
