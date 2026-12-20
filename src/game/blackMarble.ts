import { LOCATIONS, type LocationId } from './locations';

/**
 * NASA GIBS / VIIRS Black Marble（Suomi NPP 夜光）。
 * 通过 WMTS 500m 瓦片读取观测点附近的真实夜光，作为光污染数据的补充。
 */

export interface BlackMarbleSample {
  location: LocationId;
  /** 覆盖观测点的 VIIRS 夜光瓦片 */
  tileUrl: string;
  /** 观测点 1° 范围内暖色人工灯光的平均值（0 表示几乎无灯光） */
  warmMean: number;
  /** 0–100 的相对夜光指数 */
  index: number;
  label: string;
  sampledAt: number;
}

interface TileInfo {
  url: string;
  x: number;
  y: number;
  tileLon: number;
  tileLat: number;
}

const COLS: Record<number, number> = { 5: 40, 6: 80, 7: 160 };
const ROWS: Record<number, number> = { 5: 20, 6: 40, 7: 80 };
const TILE_SIZE = 512;

function tileInfo(lat: number, lon: number, zoom: number): TileInfo {
  const cols = COLS[zoom] ?? COLS[5];
  const rows = ROWS[zoom] ?? ROWS[5];
  const tileLon = 360 / cols;
  const tileLat = 180 / rows;
  const normalizedLon = ((lon + 180) % 360 + 360) % 360;
  const col = Math.min(cols - 1, Math.max(0, Math.floor(normalizedLon / tileLon)));
  const row = Math.min(rows - 1, Math.max(0, Math.floor((90 - lat) / tileLat)));
  const x = ((normalizedLon - col * tileLon) / tileLon) * TILE_SIZE;
  const y = ((90 - lat - row * tileLat) / tileLat) * TILE_SIZE;
  return {
    url: `https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/VIIRS_Black_Marble/default/default/500m/${zoom}/${row}/${col}.png`,
    x,
    y,
    tileLon,
    tileLat,
  };
}

/** 观测点所在 VIIRS 夜光瓦片的 URL，可直接用于缩略图 */
export function blackMarbleTileUrl(location: LocationId, zoom = 5): string {
  const info = LOCATIONS[location];
  return tileInfo(info.latitude, info.longitude, zoom).url;
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      if (ok) resolve(image);
      else reject(new Error('Black Marble tile load failed'));
    };
    const timer = window.setTimeout(() => finish(false), 12_000);
    image.onload = () => finish(true);
    image.onerror = () => finish(false);
    image.src = url;
  });
}

function labelFor(warmMean: number): string {
  if (warmMean < 0.05) return '几乎无人工灯光';
  if (warmMean < 0.5) return '极微弱灯光';
  if (warmMean < 2) return '轻微灯光';
  if (warmMean < 6) return '中等灯光';
  return '明显灯光';
}

/** 读取观测点附近 1° 范围的 VIIRS 夜光并换算成相对指数。 */
export async function sampleBlackMarble(location: LocationId): Promise<BlackMarbleSample | null> {
  const info = LOCATIONS[location];
  const tile = tileInfo(info.latitude, info.longitude, 5);
  try {
    const image = await loadImage(tile.url);
    const canvas = document.createElement('canvas');
    canvas.width = TILE_SIZE;
    canvas.height = TILE_SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(image, 0, 0, TILE_SIZE, TILE_SIZE);
    const pixels = ctx.getImageData(0, 0, TILE_SIZE, TILE_SIZE).data;

    const radiusDeg = 1;
    const x0 = Math.max(0, Math.floor(tile.x - (radiusDeg / tile.tileLon) * TILE_SIZE));
    const x1 = Math.min(TILE_SIZE - 1, Math.ceil(tile.x + (radiusDeg / tile.tileLon) * TILE_SIZE));
    const y0 = Math.max(0, Math.floor(tile.y - (radiusDeg / tile.tileLat) * TILE_SIZE));
    const y1 = Math.min(TILE_SIZE - 1, Math.ceil(tile.y + (radiusDeg / tile.tileLat) * TILE_SIZE));

    let warmSum = 0;
    let count = 0;
    for (let y = y0; y <= y1; y += 1) {
      const dy = ((y - tile.y) * tile.tileLat) / TILE_SIZE;
      for (let x = x0; x <= x1; x += 1) {
        const dx = ((x - tile.x) * tile.tileLon) / TILE_SIZE;
        if (dx * dx + dy * dy > radiusDeg * radiusDeg) continue;
        const index = (y * TILE_SIZE + x) * 4;
        const r = pixels[index];
        const g = pixels[index + 1];
        const b = pixels[index + 2];
        // 背景是深蓝色，人工灯光偏暖色；只取 (R+G)/2 超过 B 的部分
        warmSum += Math.max(0, (r + g) / 2 - b);
        count += 1;
      }
    }
    const warmMean = count > 0 ? warmSum / count : 0;
    const index = Math.min(100, Math.max(0, Math.round(Math.log10(1 + warmMean * 10) * 45)));
    return {
      location,
      tileUrl: tile.url,
      warmMean,
      index,
      label: labelFor(warmMean),
      sampledAt: Date.now(),
    };
  } catch {
    return null;
  }
}
