/**
 * 观测相册：把快门结束时截下的真实画面存进 IndexedDB，
 * 并在 2D 画布上做曝光增益、噪点、暗角与信息水印。
 */

import { jpegWithExif, type PhotoExifData } from './exif';

export interface AlbumPhoto {
  id: string;
  entryId: string;
  createdAt: number;
  targetName: string;
  lensMm: number;
  seconds: number;
  frames: number;
  grade: string;
  site: string;
  event?: string;
  /** 拍摄时的完整设备、天气、位置与天象元数据 */
  exif?: PhotoExifData;
  dataUrl: string;
}

export interface PhotoMeta {
  targetName: string;
  lensMm: number;
  iso: string;
  seconds: number;
  frames: number;
  grade: string;
  site: string;
  event?: string;
  capturedAt: number;
  exif?: PhotoExifData;
}

const DB_NAME = 'stargazer-album';
const STORE = 'photos';

function openAlbumDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(null);
  });
}

export async function saveAlbumPhoto(photo: AlbumPhoto): Promise<boolean> {
  const db = await openAlbumDb();
  if (!db) return false;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(photo);
    tx.oncomplete = () => {
      db.close();
      resolve(true);
    };
    tx.onerror = () => {
      db.close();
      resolve(false);
    };
  });
}

export async function listAlbumPhotos(): Promise<AlbumPhoto[]> {
  const db = await openAlbumDb();
  if (!db) return [];
  return new Promise((resolve) => {
    const tx = db.transaction(STORE, 'readonly');
    const request = tx.objectStore(STORE).getAll();
    request.onsuccess = () => {
      db.close();
      const photos = (request.result as AlbumPhoto[]).sort((a, b) => b.createdAt - a.createdAt);
      resolve(photos);
    };
    request.onerror = () => {
      db.close();
      resolve([]);
    };
  });
}

export async function deleteAlbumPhoto(id: string): Promise<void> {
  const db = await openAlbumDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      resolve();
    };
  });
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('图片加载失败'));
    image.src = src;
  });
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
): void {
  const scale = Math.max(width / image.width, height / image.height);
  const w = image.width * scale;
  const h = image.height * scale;
  ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
}

/** 把截帧裁成 3:2、按曝光参数提亮，并叠加堆栈的历史帧 */
export async function decoratePhoto(
  source: HTMLCanvasElement,
  meta: PhotoMeta,
  previousDataUrl?: string,
): Promise<string> {
  const width = 1200;
  const height = 800;
  const out = document.createElement('canvas');
  out.width = width;
  out.height = height;
  const ctx = out.getContext('2d');
  if (!ctx) return source.toDataURL('image/jpeg', 0.86);

  const previous = previousDataUrl
    ? await loadImage(previousDataUrl).catch(() => null)
    : null;
  const frames = Math.max(1, meta.frames);

  ctx.fillStyle = '#04060a';
  ctx.fillRect(0, 0, width, height);
  if (previous) {
    // 已有帧按 (n-1)/n 的权重参与叠加，近似多帧平均
    ctx.globalAlpha = (frames - 1) / frames;
    drawCover(ctx, previous, width, height);
  }
  const srcW = source.width;
  const srcH = source.height;
  let cropW = srcW;
  let cropH = Math.round(srcW / 1.5);
  if (cropH > srcH) {
    cropH = srcH;
    cropW = Math.round(srcH * 1.5);
  }
  ctx.globalAlpha = 1 / frames;
  ctx.drawImage(
    source,
    (srcW - cropW) / 2,
    (srcH - cropH) / 2,
    cropW,
    cropH,
    0,
    0,
    width,
    height,
  );
  ctx.globalAlpha = 1;

  // 曝光增益：曝光越久、堆栈越多，暗部稍微提亮，但保留夜空的黑位与反差
  const gain = Math.min(1.14, 0.84 + Math.log2(1 + meta.seconds / 45) * 0.08 + (frames - 1) * 0.025);
  // ISO 越高，画面里的传感器噪点越明显
  const isoValue = Number((meta.iso.match(/\d+/) ?? ['1600'])[0]) || 1600;
  const noiseScale = 0.55 + (isoValue / 1600) * 0.45;
  const data = ctx.getImageData(0, 0, width, height);
  const pixels = data.data;
  for (let i = 0; i < pixels.length; i += 4) {
    // 亮度和色度分开加噪，比单色噪点更接近真实传感器
    const luma = (Math.random() - 0.5) * (3.2 + frames * 0.35) * noiseScale;
    const chroma = (Math.random() - 0.5) * 1.8 * noiseScale;
    pixels[i] = Math.min(255, Math.max(0, (pixels[i] - 4) * gain + luma + chroma));
    pixels[i + 1] = Math.min(255, Math.max(0, (pixels[i + 1] - 4) * gain + luma - chroma * 0.35));
    pixels[i + 2] = Math.min(255, Math.max(0, (pixels[i + 2] - 4) * gain + luma - chroma * 0.75));
  }
  ctx.putImageData(data, 0, 0);

  // 暗角
  const vignette = ctx.createRadialGradient(
    width / 2,
    height / 2,
    width * 0.28,
    width / 2,
    height / 2,
    width * 0.72,
  );
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.42)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // 底部信息条
  const footer = ctx.createLinearGradient(0, height - 150, 0, height);
  footer.addColorStop(0, 'rgba(4, 6, 10, 0)');
  footer.addColorStop(1, 'rgba(4, 6, 10, 0.92)');
  ctx.fillStyle = footer;
  ctx.fillRect(0, height - 150, width, 150);

  ctx.fillStyle = '#f2f5fb';
  ctx.font = '600 26px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(meta.targetName, 36, height - 92);
  ctx.fillStyle = 'rgba(214, 226, 246, 0.82)';
  ctx.font = '400 16px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(
    `${meta.lensMm} mm · ${meta.iso} · ${meta.seconds} s × ${meta.frames} 帧`,
    36,
    height - 62,
  );
  ctx.fillStyle = 'rgba(158, 176, 202, 0.9)';
  ctx.font = '400 14px "PingFang SC", "Microsoft YaHei", sans-serif';
  const date = new Date(meta.capturedAt);
  const stamp = `${meta.site} · ${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  ctx.fillText(meta.event ? `${stamp} · ${meta.event}` : stamp, 36, height - 38);

  // 评级徽标
  ctx.beginPath();
  ctx.arc(width - 62, 62, 30, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(8, 12, 20, 0.7)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(127, 178, 255, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffd27a';
  ctx.font = '600 26px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(meta.grade, width - 62, 71);
  ctx.textAlign = 'left';

  ctx.fillStyle = 'rgba(127, 178, 255, 0.5)';
  ctx.font = '500 12px "PingFang SC", sans-serif';
  ctx.fillText('STARGAZER SIMULATOR', 36, 40);

  return out.toDataURL('image/jpeg', 0.86);
}

/** 用相册里的照片拼一段 1.1 秒一张的 WebM 延时回放 */
export async function exportTimelapse(photos: AlbumPhoto[]): Promise<Blob | null> {
  if (photos.length === 0 || typeof MediaRecorder === 'undefined') return null;
  const width = 960;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const stream = canvas.captureStream(30);
  const mimeTypes = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  const mime = mimeTypes.find((type) => MediaRecorder.isTypeSupported(type));
  const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 4_000_000 } : undefined);
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };
  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });
  recorder.start();

  const images = await Promise.all(photos.map((photo) => loadImage(photo.dataUrl).catch(() => null)));
  for (let index = 0; index < photos.length; index += 1) {
    const image = images[index];
    if (!image) continue;
    await drawTimelapseFrame(ctx, image, photos[index], index, photos.length, width, height);
  }

  recorder.stop();
  await stopped;
  stream.getTracks().forEach((track) => track.stop());
  return chunks.length > 0 ? new Blob(chunks, { type: recorder.mimeType || 'video/webm' }) : null;
}

function drawTimelapseFrame(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  photo: AlbumPhoto,
  index: number,
  total: number,
  width: number,
  height: number,
): Promise<void> {
  const holdMs = 1100;
  return new Promise((resolve) => {
    const start = performance.now();
    const step = (): void => {
      const t = Math.min(1, (performance.now() - start) / holdMs);
      ctx.fillStyle = '#04060a';
      ctx.fillRect(0, 0, width, height);
      drawCover(ctx, image, width, height);

      // 首尾各淡入淡出 18%
      const fade = t < 0.18 ? 1 - t / 0.18 : t > 0.82 ? (t - 0.82) / 0.18 : 0;
      if (fade > 0) {
        ctx.fillStyle = `rgba(4, 6, 10, ${fade})`;
        ctx.fillRect(0, 0, width, height);
      }

      const footer = ctx.createLinearGradient(0, height - 110, 0, height);
      footer.addColorStop(0, 'rgba(4, 6, 10, 0)');
      footer.addColorStop(1, 'rgba(4, 6, 10, 0.9)');
      ctx.fillStyle = footer;
      ctx.fillRect(0, height - 110, width, 110);

      ctx.fillStyle = '#f2f5fb';
      ctx.font = '600 22px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(photo.targetName, 28, height - 62);
      ctx.fillStyle = 'rgba(200, 214, 236, 0.8)';
      ctx.font = '400 14px "PingFang SC", "Microsoft YaHei", sans-serif';
      const date = new Date(photo.createdAt);
      const clock = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
      ctx.fillText(
        `${clock} · ${photo.lensMm} mm · ${photo.seconds} s · ${photo.frames} 帧 · 评级 ${photo.grade}`,
        28,
        height - 34,
      );
      ctx.fillStyle = 'rgba(127, 178, 255, 0.7)';
      ctx.font = '500 12px "PingFang SC", sans-serif';
      ctx.fillText(`${index + 1} / ${total}`, width - 68, height - 34);

      if (t < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  link.click();
}

/** 旧版本照片没有 EXIF 时，用相册里已有字段补一份基础元数据。 */
export function albumPhotoExif(photo: AlbumPhoto): PhotoExifData {
  return photo.exif ?? basicPhotoExif(photo);
}

function basicPhotoExif(photo: AlbumPhoto): PhotoExifData {
  return {
    capturedAt: photo.createdAt,
    targetName: photo.targetName,
    camera: '未知相机',
    lens: `${photo.lensMm} mm`,
    focalLengthMm: photo.lensMm,
    iso: 1600,
    fNumber: 2.8,
    exposureSeconds: photo.frames > 0 ? photo.seconds / photo.frames : photo.seconds,
    totalExposureSeconds: photo.seconds,
    frames: photo.frames,
    site: photo.site,
    grade: photo.grade,
    event: photo.event,
    software: 'Stargazer Simulator',
  };
}

/**
 * 下载带 EXIF 的 JPG。浏览器或图片格式异常时退回原始 data URL，
 * 保证旧照片与 Safari 等环境仍能下载。
 */
export async function downloadAlbumPhoto(photo: AlbumPhoto, filename: string): Promise<boolean> {
  try {
    const blob = await jpegWithExif(photo.dataUrl, albumPhotoExif(photo));
    downloadBlob(blob, filename);
    return true;
  } catch {
    downloadDataUrl(photo.dataUrl, filename);
    return false;
  }
}
