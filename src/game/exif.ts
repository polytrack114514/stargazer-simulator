/**
 * 轻量 EXIF 写入器。
 *
 * 不依赖第三方库：按 TIFF little-endian 格式构造 IFD0 / ExifIFD / GPSIFD，
 * 再作为 APP1 段插入 JPEG。标准字段供 Lightroom、Photos、文件管理器等读取，
 * UserComment 用 EXIF 的 UNICODE 编码保存完整中文观测记录。
 */

export interface PhotoExifData {
  capturedAt: number;
  targetName: string;
  camera: string;
  lens: string;
  focalLengthMm: number;
  iso: number;
  fNumber: number;
  /** 单帧曝光秒数 */
  exposureSeconds: number;
  /** 堆栈后的总曝光秒数 */
  totalExposureSeconds: number;
  frames: number;
  latitude?: number;
  longitude?: number;
  altitudeM?: number;
  site: string;
  grade?: string;
  event?: string;
  cloudCover?: number;
  seeing?: number;
  seeingLabel?: string;
  transparency?: number;
  temperatureC?: number;
  humidity?: number;
  windKmh?: number;
  dewPointC?: number;
  dewAmount?: number;
  kp?: number;
  kpLive?: boolean;
  kpSource?: string;
  bortle?: number;
  sqm?: number;
  moonPhase?: number;
  moonPhaseName?: string;
  software?: string;
  description?: string;
}

const TAG = {
  imageDescription: 0x010e,
  make: 0x010f,
  model: 0x0110,
  orientation: 0x0112,
  software: 0x0131,
  dateTime: 0x0132,
  exifPointer: 0x8769,
  gpsPointer: 0x8825,
  exposureTime: 0x829a,
  fNumber: 0x829d,
  exposureProgram: 0x8822,
  iso: 0x8827,
  focalLength: 0x920a,
  focalLength35mm: 0xa405,
  dateTimeOriginal: 0x9003,
  dateTimeDigitized: 0x9004,
  userComment: 0x9286,
  lensModel: 0xa434,
  gpsVersion: 0x0000,
  gpsLatitudeRef: 0x0001,
  gpsLatitude: 0x0002,
  gpsLongitudeRef: 0x0003,
  gpsLongitude: 0x0004,
  gpsAltitudeRef: 0x0005,
  gpsAltitude: 0x0006,
} as const;

const TYPE = {
  byte: 1,
  ascii: 2,
  short: 3,
  long: 4,
  rational: 5,
  undefined: 7,
} as const;

type EntryData =
  | { kind: 'byte'; values: number[] }
  | { kind: 'ascii'; text: string }
  | { kind: 'short'; values: number[] }
  | { kind: 'long'; values: number[] }
  | { kind: 'rational'; values: Array<[number, number]> }
  | { kind: 'undefined'; bytes: Uint8Array };

interface Entry {
  tag: number;
  data: EntryData;
}

const encoder = new TextEncoder();

function utf8(text: string): Uint8Array {
  return encoder.encode(text);
}

function asciiEntry(text: string): EntryData {
  return { kind: 'ascii', text };
}

function shortEntry(...values: number[]): EntryData {
  return { kind: 'short', values };
}

function longEntry(...values: number[]): EntryData {
  return { kind: 'long', values };
}

function rationalEntry(...values: Array<[number, number]>): EntryData {
  return { kind: 'rational', values };
}

function byteEntry(...values: number[]): EntryData {
  return { kind: 'byte', values };
}

function undefinedEntry(bytes: Uint8Array): EntryData {
  return { kind: 'undefined', bytes };
}

function entryType(data: EntryData): number {
  switch (data.kind) {
    case 'byte':
      return TYPE.byte;
    case 'ascii':
      return TYPE.ascii;
    case 'short':
      return TYPE.short;
    case 'long':
      return TYPE.long;
    case 'rational':
      return TYPE.rational;
    case 'undefined':
      return TYPE.undefined;
  }
}

function entryCount(data: EntryData): number {
  switch (data.kind) {
    case 'byte':
    case 'short':
    case 'long':
      return data.values.length;
    case 'ascii':
      return utf8(data.text).length + 1;
    case 'rational':
      return data.values.length;
    case 'undefined':
      return data.bytes.length;
  }
}

function encodeEntryData(data: EntryData): Uint8Array {
  switch (data.kind) {
    case 'byte':
      return Uint8Array.from(data.values.map((value) => Math.max(0, Math.min(255, Math.round(value)))));
    case 'ascii': {
      const text = utf8(data.text);
      const out = new Uint8Array(text.length + 1);
      out.set(text);
      return out;
    }
    case 'short': {
      const out = new Uint8Array(data.values.length * 2);
      const view = new DataView(out.buffer);
      data.values.forEach((value, index) => view.setUint16(index * 2, value, true));
      return out;
    }
    case 'long': {
      const out = new Uint8Array(data.values.length * 4);
      const view = new DataView(out.buffer);
      data.values.forEach((value, index) => view.setUint32(index * 4, value, true));
      return out;
    }
    case 'rational': {
      const out = new Uint8Array(data.values.length * 8);
      const view = new DataView(out.buffer);
      data.values.forEach(([numerator, denominator], index) => {
        view.setUint32(index * 8, Math.max(0, Math.round(numerator)), true);
        view.setUint32(index * 8 + 4, Math.max(1, Math.round(denominator)), true);
      });
      return out;
    }
    case 'undefined':
      return data.bytes;
  }
}

/** EXIF UserComment：8 字节 UNICODE 标记 + UTF-16BE 文本。 */
function unicodeComment(text: string): Uint8Array {
  const prefix = encoder.encode('UNICODE\0');
  const out = new Uint8Array(prefix.length + text.length * 2);
  out.set(prefix);
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    out[prefix.length + index * 2] = code >> 8;
    out[prefix.length + index * 2 + 1] = code & 0xff;
  }
  return out;
}

function formatExifDate(timestamp: number): string {
  const date = new Date(timestamp);
  const pad = (value: number): string => String(value).padStart(2, '0');
  return `${date.getFullYear()}:${pad(date.getMonth() + 1)}:${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function formatIsoDate(timestamp: number): string {
  return new Date(timestamp).toISOString();
}

function roundedRational(value: number, denominator = 1_000_000): [number, number] {
  return [Math.max(0, Math.round(value * denominator)), denominator];
}

function gpsDms(value: number): Array<[number, number]> {
  let absolute = Math.abs(value);
  let degrees = Math.floor(absolute);
  let minutesFloat = (absolute - degrees) * 60;
  let minutes = Math.floor(minutesFloat);
  let seconds = Math.round((minutesFloat - minutes) * 60 * 1_000_000);
  if (seconds >= 60_000_000) {
    seconds = 0;
    minutes += 1;
  }
  if (minutes >= 60) {
    minutes = 0;
    degrees += 1;
  }
  return [[degrees, 1], [minutes, 1], [seconds, 1_000_000]];
}

function align2(value: number): number {
  return value + (value % 2);
}

function ifdSize(entries: Entry[]): number {
  return 2 + entries.length * 12 + 4;
}

function writeIfd(
  out: Uint8Array,
  offset: number,
  entries: Entry[],
  dataOffsets: Map<Entry, number>,
): void {
  const view = new DataView(out.buffer);
  out[offset] = entries.length & 0xff;
  out[offset + 1] = entries.length >> 8;
  entries.forEach((entry, index) => {
    const entryOffset = offset + 2 + index * 12;
    view.setUint16(entryOffset, entry.tag, true);
    view.setUint16(entryOffset + 2, entryType(entry.data), true);
    view.setUint32(entryOffset + 4, entryCount(entry.data), true);
    const encoded = encodeEntryData(entry.data);
    if (encoded.length <= 4) {
      out.set(encoded, entryOffset + 8);
    } else {
      const dataOffset = dataOffsets.get(entry);
      if (dataOffset === undefined) throw new Error(`EXIF 数据偏移缺失：0x${entry.tag.toString(16)}`);
      view.setUint32(entryOffset + 8, dataOffset, true);
    }
  });
  // next IFD = 0；三个 IFD 通过指针互联
  view.setUint32(offset + 2 + entries.length * 12, 0, true);
}

function buildTiff(ifd0: Entry[], exif: Entry[], gps: Entry[]): Uint8Array {
  const sortEntries = (entries: Entry[]): Entry[] => [...entries].sort((a, b) => a.tag - b.tag);
  const sortedIfd0 = sortEntries(ifd0);
  const sortedExif = sortEntries(exif);
  const sortedGps = sortEntries(gps);

  const ifd0Offset = 8;
  const exifOffset = ifd0Offset + ifdSize(sortedIfd0);
  const gpsOffset = exifOffset + ifdSize(sortedExif);
  let dataOffset = gpsOffset + ifdSize(sortedGps);

  for (const entry of sortedIfd0) {
    if (entry.tag === TAG.exifPointer) entry.data = longEntry(exifOffset);
    if (entry.tag === TAG.gpsPointer) entry.data = longEntry(gpsOffset);
  }

  const allEntries = [...sortedIfd0, ...sortedExif, ...sortedGps];
  const dataOffsets = new Map<Entry, number>();
  for (const entry of allEntries) {
    const encoded = encodeEntryData(entry.data);
    if (encoded.length > 4) {
      dataOffset = align2(dataOffset);
      dataOffsets.set(entry, dataOffset);
      dataOffset += encoded.length;
    }
  }

  const out = new Uint8Array(dataOffset);
  const view = new DataView(out.buffer);
  out.set(utf8('II'), 0);
  view.setUint16(2, 42, true);
  view.setUint32(4, ifd0Offset, true);
  writeIfd(out, ifd0Offset, sortedIfd0, dataOffsets);
  writeIfd(out, exifOffset, sortedExif, dataOffsets);
  writeIfd(out, gpsOffset, sortedGps, dataOffsets);
  for (const [entry, offset] of dataOffsets) {
    out.set(encodeEntryData(entry.data), offset);
  }
  return out;
}

function optionalNumber(value: number | undefined, digits = 2): string {
  return value === undefined ? '未知' : value.toFixed(digits);
}

/** 生成便于其他软件阅读的完整观测描述。 */
export function describePhotoExif(data: PhotoExifData): string {
  const parts = [
    `时间 ${formatIsoDate(data.capturedAt)}`,
    `目标 ${data.targetName}`,
    `地点 ${data.site}`,
    `设备 ${data.camera} + ${data.lens}`,
    `ISO ${data.iso} f/${data.fNumber}`,
    `单帧 ${data.exposureSeconds}s × ${data.frames} 帧 = ${data.totalExposureSeconds}s`,
  ];
  if (data.latitude !== undefined && data.longitude !== undefined) {
    parts.push(`GPS ${data.latitude.toFixed(5)}, ${data.longitude.toFixed(5)}`);
  }
  if (data.cloudCover !== undefined) parts.push(`云量 ${Math.round(data.cloudCover * 100)}%`);
  if (data.seeingLabel) parts.push(`视宁度 ${data.seeingLabel}`);
  if (data.temperatureC !== undefined) parts.push(`气温 ${optionalNumber(data.temperatureC, 1)}℃`);
  if (data.humidity !== undefined) parts.push(`湿度 ${optionalNumber(data.humidity, 0)}%`);
  if (data.kp !== undefined) parts.push(`Kp ${data.kp.toFixed(1)}${data.kpLive ? '' : '（离线估计）'}`);
  if (data.moonPhaseName) parts.push(`月相 ${data.moonPhaseName}`);
  if (data.dewAmount !== undefined && data.dewAmount > 0.02) {
    parts.push(`结露 ${Math.round(data.dewAmount * 100)}%`);
  }
  if (data.grade) parts.push(`评级 ${data.grade}`);
  if (data.event) parts.push(`天象 ${data.event}`);
  return parts.join(' · ');
}

/** 构造 EXIF APP1 的负载（Exif\0\0 + TIFF）。 */
export function buildExifApp1(data: PhotoExifData): Uint8Array {
  const dateTime = formatExifDate(data.capturedAt);
  const description = data.description ?? describePhotoExif(data);
  const software = data.software ?? 'Stargazer Simulator';
  const ifd0: Entry[] = [
    { tag: TAG.imageDescription, data: asciiEntry(description) },
    { tag: TAG.make, data: asciiEntry('Stargazer Simulator') },
    { tag: TAG.model, data: asciiEntry(data.camera) },
    { tag: TAG.orientation, data: shortEntry(1) },
    { tag: TAG.software, data: asciiEntry(software) },
    { tag: TAG.dateTime, data: asciiEntry(dateTime) },
    { tag: TAG.exifPointer, data: longEntry(0) },
  ];
  if (data.latitude !== undefined && data.longitude !== undefined) {
    ifd0.push({ tag: TAG.gpsPointer, data: longEntry(0) });
  }
  const exif: Entry[] = [
    { tag: TAG.exposureTime, data: rationalEntry(roundedRational(data.exposureSeconds)) },
    { tag: TAG.fNumber, data: rationalEntry(roundedRational(data.fNumber, 100)) },
    { tag: TAG.exposureProgram, data: shortEntry(3) },
    { tag: TAG.iso, data: shortEntry(Math.max(0, Math.round(data.iso))) },
    { tag: TAG.focalLength, data: rationalEntry(roundedRational(data.focalLengthMm, 100)) },
    { tag: TAG.focalLength35mm, data: shortEntry(Math.max(1, Math.round(data.focalLengthMm))) },
    { tag: TAG.dateTimeOriginal, data: asciiEntry(dateTime) },
    { tag: TAG.dateTimeDigitized, data: asciiEntry(dateTime) },
    { tag: TAG.userComment, data: undefinedEntry(unicodeComment(description)) },
    { tag: TAG.lensModel, data: asciiEntry(data.lens) },
  ];
  const gps: Entry[] = [];
  if (data.latitude !== undefined && data.longitude !== undefined) {
    gps.push(
      { tag: TAG.gpsVersion, data: byteEntry(2, 3, 0, 0) },
      { tag: TAG.gpsLatitudeRef, data: asciiEntry(data.latitude >= 0 ? 'N' : 'S') },
      { tag: TAG.gpsLatitude, data: rationalEntry(...gpsDms(data.latitude)) },
      { tag: TAG.gpsLongitudeRef, data: asciiEntry(data.longitude >= 0 ? 'E' : 'W') },
      { tag: TAG.gpsLongitude, data: rationalEntry(...gpsDms(data.longitude)) },
      { tag: TAG.gpsAltitudeRef, data: byteEntry(0) },
      { tag: TAG.gpsAltitude, data: rationalEntry(roundedRational(data.altitudeM ?? 0, 100)) },
    );
  }

  const prefix = utf8('Exif\0\0');
  const tiff = buildTiff(ifd0, exif, gps);
  const payload = new Uint8Array(prefix.length + tiff.length);
  payload.set(prefix);
  payload.set(tiff, prefix.length);
  return payload;
}

/** 把 EXIF APP1 插到 JPEG SOI 后，返回新的 JPEG 字节。 */
export function injectExifJpeg(jpeg: Uint8Array, data: PhotoExifData): Uint8Array {
  if (jpeg.length < 4 || jpeg[0] !== 0xff || jpeg[1] !== 0xd8) {
    throw new Error('不是有效的 JPEG 文件');
  }
  const payload = buildExifApp1(data);
  if (payload.length + 2 > 0xffff) throw new Error('EXIF 数据超过 JPEG APP1 上限');
  const out = new Uint8Array(jpeg.length + 4 + payload.length);
  const view = new DataView(out.buffer);
  out[0] = 0xff;
  out[1] = 0xd8;
  out[2] = 0xff;
  out[3] = 0xe1;
  // JPEG marker length 使用大端序
  view.setUint16(4, payload.length + 2, false);
  out.set(payload, 6);
  out.set(jpeg.subarray(2), 6 + payload.length);
  return out;
}

/** 读取 data URL 中的 JPEG，写入 EXIF 后返回可下载的 Blob。 */
export async function jpegWithExif(dataUrl: string, data: PhotoExifData): Promise<Blob> {
  const response = await fetch(dataUrl);
  if (!response.ok) throw new Error('照片数据读取失败');
  const jpeg = new Uint8Array(await response.arrayBuffer());
  const out = injectExifJpeg(jpeg, data);
  return new Blob([out.buffer as ArrayBuffer], { type: 'image/jpeg' });
}

/** 供相册详情展示的 EXIF 摘要。 */
export function exifSummary(data: PhotoExifData): Array<[string, string]> {
  const rows: Array<[string, string]> = [
    ['拍摄时间', new Date(data.capturedAt).toLocaleString('zh-CN', { hour12: false })],
    ['设备', `${data.camera} · ${data.lens}`],
    ['曝光', `ISO ${data.iso} · f/${data.fNumber} · ${data.exposureSeconds}s × ${data.frames} 帧`],
    ['总曝光', `${data.totalExposureSeconds}s`],
    [
      '地点',
      data.latitude !== undefined && data.longitude !== undefined
        ? `${data.site} · ${data.latitude.toFixed(5)}, ${data.longitude.toFixed(5)}`
        : data.site,
    ],
  ];
  if (data.cloudCover !== undefined) rows.push(['云量', `${Math.round(data.cloudCover * 100)}%`]);
  if (data.seeingLabel) rows.push(['视宁度', data.seeingLabel]);
  if (data.temperatureC !== undefined) rows.push(['气温', `${data.temperatureC.toFixed(1)}℃`]);
  if (data.humidity !== undefined) rows.push(['湿度', `${Math.round(data.humidity)}%`]);
  if (data.kp !== undefined) rows.push(['Kp', `${data.kp.toFixed(1)} · ${data.kpLive ? '实时' : '离线估计'}`]);
  if (data.moonPhaseName) rows.push(['月相', data.moonPhaseName]);
  if (data.dewAmount !== undefined) rows.push(['结露', `${Math.round(data.dewAmount * 100)}%`]);
  if (data.grade) rows.push(['评级', data.grade]);
  return rows;
}
