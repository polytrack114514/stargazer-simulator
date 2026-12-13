/**
 * 星表。数据来自 d3-celestial 的 stars.6.json（6 等以上亮星，J2000 赤道坐标），
 * 原始数据派生自 HYG 数据库。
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

interface GeoJsonStar {
  properties: { mag: number; bv?: string };
  geometry: { coordinates: [number, number] };
}

/** 加载星表并把 GeoJSON 的 [-180,180] 经度写法还原成 0–360 赤经。 */
export async function loadCatalog(url: string): Promise<Star[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`星表加载失败：${response.status} ${response.statusText}`);
  }
  const data = (await response.json()) as { features: GeoJsonStar[] };

  return data.features.map((feature) => {
    const [lon, lat] = feature.geometry.coordinates;
    return {
      ra: lon < 0 ? lon + 360 : lon,
      dec: lat,
      mag: feature.properties.mag,
      bv: Number(feature.properties.bv ?? 0.5) || 0.5,
    };
  });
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
