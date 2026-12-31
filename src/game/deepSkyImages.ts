import type { SkyTarget } from './targets';
import { nasaQueryFor } from './nasaImages';
import { BUNDLED_DEEP_SKY_IMAGES } from './deepSkyManifest';

/** NASA 实拍深空图像：只请求 640px 缩略图，按需加载并持久缓存，失败静默回退。 */
export interface DeepSkyImage {
  url: string;
  pageUrl: string;
  title: string;
  credit: string;
}

interface SearchItem {
  data?: Array<{ nasa_id?: string; title?: string; center?: string; secondary_creator?: string }>;
  links?: Array<{ href?: string; width?: number; height?: number; rel?: string }>;
}

interface StoredImage {
  key: string;
  savedAt: number;
  image: DeepSkyImage;
  blob: Blob;
}

const DB_NAME = 'stargazer-deep-sky-images';
const STORE = 'images';
const MAX_IMAGES = 24;
const pending = new Map<string, Promise<DeepSkyImage | null>>();

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'key' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readStored(target: SkyTarget): Promise<StoredImage | null> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, 'readonly').objectStore(STORE).get(target.id);
    const tx = request.transaction!;
    request.onsuccess = () => resolve((request.result as StoredImage | undefined) ?? null);
    request.onerror = () => reject(request.error);
    tx.oncomplete = () => db.close();
  });
}

async function prune(db: IDBDatabase): Promise<void> {
  const tx = db.transaction(STORE, 'readwrite');
  const request = tx.objectStore(STORE).getAll();
  request.onsuccess = () => {
    const records = (request.result as StoredImage[]).sort((a, b) => a.savedAt - b.savedAt);
    for (const record of records.slice(0, Math.max(0, records.length - MAX_IMAGES + 1))) {
      tx.objectStore(STORE).delete(record.key);
    }
  };
  tx.oncomplete = () => db.close();
}

async function store(target: SkyTarget, image: DeepSkyImage, blob: Blob): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put({ key: target.id, savedAt: Date.now(), image, blob } satisfies StoredImage);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
  await prune(db).catch(() => undefined);
}

function searchQuery(target: SkyTarget): string {
  // Messier 目标使用图鉴模块维护的英文名称，NASA 对「M42」这类短编号经常返回空结果。
  const known = nasaQueryFor(target);
  if (!/^(M|NGC|IC)\s*\d+$/i.test(known)) return known;
  return known.replace(/\s+/g, '');
}

function pickImage(items: SearchItem[]): DeepSkyImage | null {
  for (const item of items) {
    const data = item.data?.[0];
    const links = item.links ?? [];
    const candidates = links
      .filter((link) => link.href && /\.(jpg|jpeg|png)$/i.test(link.href) && (link.width ?? 9999) <= 1280)
      .sort((a, b) => Math.abs((a.width ?? 640) - 640) - Math.abs((b.width ?? 640) - 640));
    const href = candidates[0]?.href;
    if (!data?.nasa_id || !href) continue;
    const title = data.title ?? 'NASA';
    if (/logo|insignia|emblem|poster|illustration|artist/i.test(title)) continue;
    // images-assets.nasa.gov 不返回 Access-Control-Allow-Origin，<img> 能显示，
    // 但浏览器禁止把像素上传成 WebGL 纹理。wsrv 仅转发图片并补充 CORS 头，
    // 页面来源仍指向 NASA 原图；请求失败时上层保留程序化贴图。
    const transportUrl = `https://images.weserv.nl/?url=${encodeURIComponent(href.replace(/^https?:\/\//, ''))}&w=640&output=jpg`;
    return {
      url: transportUrl,
      pageUrl: `https://images.nasa.gov/details/${data.nasa_id}`,
      title,
      credit: [data.center, data.secondary_creator].filter(Boolean).join(' · ') || 'NASA',
    };
  }
  return null;
}

async function searchNasa(target: SkyTarget): Promise<DeepSkyImage | null> {
  const query = searchQuery(target);
  const params = new URLSearchParams({ q: query, media_type: 'image', page_size: '8' });
  const response = await fetch(`https://images-api.nasa.gov/search?${params}`, {
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) return null;
  const payload = (await response.json()) as { collection?: { items?: SearchItem[] } };
  return pickImage(payload.collection?.items ?? []);
}

/** 常用目标优先使用随应用发布的内置实拍图，不依赖外网、API 或跨域代理。 */
export function fetchDeepSkyImage(target: SkyTarget): Promise<DeepSkyImage | null> {
  const bundled = BUNDLED_DEEP_SKY_IMAGES[target.id];
  if (bundled) return Promise.resolve({ ...bundled, url: bundled.file });
  const existing = pending.get(target.id);
  if (existing) return existing;
  const request = (async () => {
    try {
      const cached = await readStored(target);
      if (cached) return cached.image;
    } catch {
      // IndexedDB 不可用时仍允许当次在线查看
    }
    const image = await searchNasa(target).catch(() => null);
    if (!image) {
      pending.delete(target.id);
      return null;
    }
    try {
      const response = await fetch(image.url, { signal: AbortSignal.timeout(7000) });
      if (response.ok) {
        const blob = await response.blob();
        if (blob.size < 4 * 1024 * 1024) await store(target, image, blob).catch(() => undefined);
      }
    } catch {
      // 缓存失败不影响这次显示
    }
    return image;
  })();
  pending.set(target.id, request);
  return request;
}

/** 下载纹理：内置图从同源静态目录读取，其余目标再查 IndexedDB 缓存。 */
export async function loadDeepSkyBlob(target: SkyTarget): Promise<Blob | null> {
  const bundled = BUNDLED_DEEP_SKY_IMAGES[target.id];
  if (bundled) {
    try {
      const response = await fetch(bundled.file, { signal: AbortSignal.timeout(10_000) });
      if (response.ok) {
        const blob = await response.blob();
        if (blob.size > 0) return blob;
      }
    } catch {
      // 静态资源缺失时继续尝试旧缓存
    }
  }
  try {
    return (await readStored(target))?.blob ?? null;
  } catch {
    return null;
  }
}

export async function clearDeepSkyImageCache(): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}
