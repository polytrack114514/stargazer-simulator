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

/** B−V 色指数 → 近似目视颜色（0–1 线性 RGB）。 */
export function colorFromBv(bv: number): [number, number, number] {
  if (bv <= -0.2) return [0.64, 0.73, 1.0];
  if (bv <= 0.3) return [0.74, 0.81, 1.0];
  if (bv <= 0.6) return [0.96, 0.97, 1.0];
  if (bv <= 0.9) return [1.0, 0.96, 0.9];
  if (bv <= 1.3) return [1.0, 0.82, 0.64];
  return [1.0, 0.72, 0.44];
}
