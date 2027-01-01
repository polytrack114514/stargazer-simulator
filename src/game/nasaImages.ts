import type { SkyTarget } from './targets';

/**
 * NASA Image and Video Library API（images-api.nasa.gov）。
 * 免 API Key、支持 CORS；这里按目标 id 配置英文检索词，让图鉴能显示真实实拍照片。
 */

const NASA_QUERIES: Record<string, string> = {
  // 恒星
  vega: 'Vega star',
  sirius: 'Sirius B white dwarf',
  arcturus: 'Arcturus star',
  altair: 'Altair star',
  deneb: 'Deneb star',
  polaris: 'Polaris North Star',
  capella: 'Capella star',
  antares: 'Antares star',
  betelgeuse: 'Betelgeuse',
  rigel: 'Rigel star',
  procyon: 'Procyon star',
  aldebaran: 'Aldebaran star',
  spica: 'Spica star',
  regulus: 'Regulus star',
  pollux: 'Pollux star',
  fomalhaut: 'Fomalhaut',
  albireo: 'Albireo',
  alkaid: 'Alkaid star',
  dubhe: 'Dubhe star',
  alnilam: 'Alnilam star',
  sadr: 'Sadr star',
  rasalhague: 'Rasalhague star',
  // 深空天体
  m31: 'Andromeda Galaxy',
  m42: 'Orion Nebula',
  m45: 'Pleiades',
  m13: 'Hercules Cluster',
  m57: 'Ring Nebula',
  m51: 'Whirlpool Galaxy',
  m81: "Bode's Galaxy",
  m44: 'Beehive Cluster',
  m8: 'Lagoon Nebula',
  m20: 'Trifid Nebula',
  m16: 'Eagle Nebula',
  m17: 'Omega Nebula',
  m22: 'Sagittarius Cluster',
  m11: 'Wild Duck Cluster',
  m27: 'Dumbbell Nebula',
  m15: 'Pegasus Cluster',
  m2: 'M2 globular cluster',
  m3: 'M3 globular cluster',
  m5: 'M5 globular cluster',
  m92: 'M92 globular cluster',
  m6: 'Butterfly Cluster',
  m7: 'Ptolemy Cluster',
  m35: 'M35 open cluster',
  m82: 'Cigar Galaxy',
  m104: 'Sombrero Galaxy',
  m33: 'Triangulum Galaxy',
  m1: 'Crab Nebula',
  m97: 'Owl Nebula',
  m101: 'Pinwheel Galaxy',
  m4: 'M4 globular cluster',
  m10: 'M10 globular cluster',
  m12: 'M12 globular cluster',
  m23: 'M23 open cluster',
  m25: 'M25 open cluster',
  m55: 'M55 globular cluster',
  m56: 'M56 globular cluster',
  m71: 'M71 globular cluster',
  m76: 'Little Dumbbell Nebula',
  m34: 'M34 open cluster',
  m103: 'M103 open cluster',
  m39: 'M39 open cluster',
  m47: 'M47 open cluster',
  m46: 'M46 open cluster',
  m78: 'M78 nebula',
  m63: 'Sunflower Galaxy',
  m87: 'Messier 87',
  ngc891: 'NGC 891 edge-on galaxy',
  ngc7331: 'NGC 7331 galaxy',
  ngc2403: 'NGC 2403 galaxy',
  ngc3628: 'NGC 3628 Leo Triplet',
  ngc3115: 'NGC 3115 Spindle Galaxy',
  lmc: 'Large Magellanic Cloud',
  ngc6888: 'Crescent Nebula',
  ngc7789: 'NGC 7789 cluster',
  ngc752: 'NGC 752 cluster',
  ngc6633: 'NGC 6633 cluster',
  ic2602: 'IC 2602 Southern Pleiades',
  ngc2392: 'Eskimo Nebula',
  ngc6543: "Cat's Eye Nebula",
  ngc7662: 'Blue Snowball Nebula',
  // 太阳系
  mars: 'Mars Hubble',
  jupiter: 'Jupiter Hubble',
  saturn: 'Saturn Hubble',
  moon: 'Moon',
};

export interface NasaImageResult {
  id: string;
  title: string;
  description: string;
  center: string;
  dateCreated: string;
  thumbnailUrl: string;
  pageUrl: string;
  credit: string;
}

interface NasaSearchResponse {
  collection?: {
    items?: Array<{
      data?: Array<{
        nasa_id?: string;
        title?: string;
        description?: string;
        center?: string;
        date_created?: string;
        secondary_creator?: string;
        photographer?: string;
      }>;
      links?: Array<{ href?: string }>;
    }>;
  };
}

const cache = new Map<string, Promise<NasaImageResult | null>>();

const GENERIC_WORDS = new Set([
  'star',
  'stars',
  'nebula',
  'galaxy',
  'cluster',
  'globular',
  'open',
  'the',
  'of',
  'a',
  'an',
  'and',
  'little',
  'north',
  'white',
  'dwarf',
  'black',
  'hole',
  'messier',
]);

/** 目标名里的关键词，用来过滤 NASA 图库返回的不相关图片（比如火箭发射） */
function requiredTokens(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length >= 2 && !GENERIC_WORDS.has(word));
}

const IRRELEVANT_WORDS = [
  'rocket',
  'launch',
  'rollout',
  'artemis',
  'astronaut',
  'space station',
  'aircraft',
  'observatory',
];

export function nasaQueryFor(target: SkyTarget): string {
  const configured = NASA_QUERIES[target.id];
  if (configured) return configured;
  const catalog = target.catalog.split('/')[0].trim();
  return catalog || target.name;
}

export function nasaSearchUrl(query: string): string {
  return `https://images.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`;
}

async function requestNasaImage(query: string): Promise<NasaImageResult | null> {
  try {
    const params = new URLSearchParams({
      q: query,
      media_type: 'image',
      page_size: '20',
    });
    const response = await fetch(`https://images-api.nasa.gov/search?${params.toString()}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as NasaSearchResponse;
    const items = payload.collection?.items ?? [];
    const tokens = requiredTokens(query);
    let best: { item: (typeof items)[number]; score: number } | null = null;
    for (const item of items) {
      const data = item.data?.[0];
      const href = item.links?.[0]?.href;
      if (!data?.nasa_id || !href) continue;
      const titleText = (data.title ?? '').toLowerCase();
      if (IRRELEVANT_WORDS.some((word) => titleText.includes(word))) continue;
      const text = `${titleText} ${(data.description ?? '').toLowerCase()}`;
      const score = tokens.filter((token) => text.includes(token)).length;
      if (score === 0) continue;
      if (!best || score > best.score) best = { item, score };
      if (tokens.length > 0 && score === tokens.length) break;
    }
    if (!best) return null;
    const data = best.item.data?.[0];
    const href = best.item.links?.[0]?.href;
    if (!data?.nasa_id || !href) return null;
    const creditParts = [data.center, data.secondary_creator, data.photographer].filter(Boolean);
    return {
      id: data.nasa_id,
      title: data.title ?? 'NASA Image',
      description: data.description ?? '',
      center: data.center ?? '',
      dateCreated: data.date_created ?? '',
      thumbnailUrl: href,
      pageUrl: `https://images.nasa.gov/details/${data.nasa_id}`,
      credit: creditParts.join(' · ') || 'NASA',
    };
  } catch {
    return null;
  }
}

/** 按目标查询 NASA 图库并缓存成功结果；失败返回 null 且不写入缓存，之后还能重试。 */
export function fetchNasaImage(target: SkyTarget): Promise<NasaImageResult | null> {
  const existing = cache.get(target.id);
  if (existing) return existing;
  const request = requestNasaImage(nasaQueryFor(target)).then((result) => {
    if (!result) cache.delete(target.id);
    return result;
  });
  cache.set(target.id, request);
  return request;
}
