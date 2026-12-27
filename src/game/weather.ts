import { LOCATIONS, type LocationId } from './locations';

export interface WeatherInfo {
  /** 云量 0–1 */
  cloud: number;
  /** 视宁度 1（很差）– 5（极佳） */
  seeing: number;
  /** 大气透明度 0–1 */
  transparency: number;
  cloudLabel: string;
  seeingLabel: string;
  /** 是否来自实时天气预报 */
  live?: boolean;
  temperatureC?: number;
  humidity?: number;
  /** 露点温度（℃），与气温之差决定镜面结露速度 */
  dewPointC?: number;
  windKmh?: number;
  visibilityKm?: number;
  /** 数据拉取时间（毫秒时间戳） */
  updatedAt?: number;
  source?: string;
}

export interface WeatherSample {
  /** 毫秒时间戳 */
  time: number;
  cloud: number;
  visibilityKm: number;
  temperatureC: number;
  humidity: number;
  windKmh: number;
  dewPointC: number;
}

export interface WeatherForecast {
  location: LocationId;
  fetchedAt: number;
  samples: WeatherSample[];
}

function hash(text: string): number {
  let value = 2_166_136_261;
  for (let i = 0; i < text.length; i += 1) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16_777_619);
  }
  return Math.abs(value);
}

function cloudText(cloud: number): string {
  if (cloud < 0.15) return '晴朗';
  if (cloud < 0.35) return '少云';
  if (cloud < 0.6) return '多云';
  if (cloud < 0.8) return '阴天';
  return '浓云';
}

const SEEING_LABELS = ['', '很差', '较差', '一般', '良好', '极佳'];

/** 离线回退用的天气：按地点和时刻稳定生成，保证没有网络时也能正常观测。 */
export function simulatedWeatherAt(location: LocationId, time: Date): WeatherInfo {
  const pad = (n: number) => String(n).padStart(2, '0');
  const dayKey = `${location}-${time.getFullYear()}-${pad(time.getMonth() + 1)}-${pad(time.getDate())}`;
  const hour = time.getHours() + time.getMinutes() / 60;
  const seed = hash(dayKey);

  // 平方后偏向低云量，晴朗夜晚更多一些；每小时再叠加一点变化
  const raw = (seed % 1000) / 1000;
  const hourSeed = (hash(`${dayKey}-${Math.floor(hour)}`) % 1000) / 1000;
  const wave = 0.5 + 0.5 * Math.sin(hour * 0.55 + (seed % 17));
  const rawCloud = 0.04 + 0.42 * raw * raw + 0.22 * (hourSeed - 0.5) + 0.08 * wave;
  // 荒漠终年干燥，云量明显更少
  const cloud = Math.max(0, Math.min(1, location === 'desert' ? rawCloud * 0.45 : rawCloud));

  const seeingSeed = hash(`${dayKey}-seeing`);
  const baseSeeing = 1 + ((seeingSeed + Math.floor(hour / 6) * 2) % 5);
  // 荒漠大气干燥稳定，视宁度至少是「一般」
  const seeing = location === 'desert' ? Math.min(5, Math.max(3, baseSeeing)) : baseSeeing;

  // 离线时也给出温湿度与露点，结露系统不需要实时数据就能工作
  const season = Math.cos(((time.getMonth() + 0.5) / 12) * Math.PI * 2);
  const temperatureC = (location === 'greenland' ? -6 : location === 'desert' ? 12 : 7) - season * 7;
  const humidity = Math.max(
    28,
    Math.min(96, (location === 'desert' ? 38 : 68) + (hourSeed - 0.5) * 26 + cloud * 12),
  );
  const dewPointC = temperatureC - (1 + (13 * (100 - humidity)) / 100);

  return {
    cloud,
    seeing,
    transparency: Math.max(0.1, 1 - cloud * 0.75),
    cloudLabel: cloudText(cloud),
    seeingLabel: SEEING_LABELS[seeing],
    live: false,
    temperatureC,
    humidity,
    dewPointC,
    windKmh: 6 + ((seed % 17) + Math.floor(hour)) % 11,
    visibilityKm: Math.max(4, 24 - cloud * 16),
    source: '离线模拟',
  };
}

/**
 * 从 Open-Meteo 拉取真实天气预报（免费、无需 API key）。
 * 取过去 1 天到未来 3 天的逐小时数据，覆盖游戏内的实时时刻。
 */
export async function fetchLiveWeather(
  location: LocationId,
  signal?: AbortSignal,
): Promise<WeatherForecast | null> {
  const info = LOCATIONS[location];
  const params = new URLSearchParams({
    latitude: info.latitude.toFixed(4),
    longitude: info.longitude.toFixed(4),
    hourly:
      'cloud_cover,visibility,temperature_2m,relative_humidity_2m,wind_speed_10m,dew_point_2m',
    timezone: 'GMT',
    timeformat: 'unixtime',
    past_days: '1',
    forecast_days: '3',
  });

  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
      signal,
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      hourly?: {
        time?: number[];
        cloud_cover?: number[];
        visibility?: number[];
        temperature_2m?: number[];
        relative_humidity_2m?: number[];
        wind_speed_10m?: number[];
        dew_point_2m?: number[];
      };
    };
    const hourly = data.hourly;
    if (!hourly?.time || !hourly.cloud_cover) return null;
    const samples: WeatherSample[] = [];
    for (let i = 0; i < hourly.time.length; i += 1) {
      const cloud = hourly.cloud_cover[i];
      const temperature = hourly.temperature_2m?.[i];
      const humidity = hourly.relative_humidity_2m?.[i];
      const wind = hourly.wind_speed_10m?.[i];
      const dew = hourly.dew_point_2m?.[i];
      if (
        typeof cloud !== 'number' ||
        typeof temperature !== 'number' ||
        typeof humidity !== 'number' ||
        typeof wind !== 'number' ||
        typeof dew !== 'number'
      ) {
        continue;
      }
      samples.push({
        time: hourly.time[i] * 1000,
        cloud: Math.max(0, Math.min(1, cloud / 100)),
        visibilityKm: Math.max(0, (hourly.visibility?.[i] ?? 24_000) / 1000),
        temperatureC: temperature,
        humidity,
        windKmh: wind,
        dewPointC: dew,
      });
    }
    if (samples.length === 0) return null;
    return { location, fetchedAt: Date.now(), samples };
  } catch {
    return null;
  }
}

/** 把实时预报里最接近目标时刻的一小时换算成游戏天气。超出预报范围返回 null。 */
export function weatherFromForecast(
  forecast: WeatherForecast | null,
  time: Date,
): WeatherInfo | null {
  if (!forecast || forecast.samples.length === 0) return null;
  const target = time.getTime();
  let best = forecast.samples[0];
  for (const sample of forecast.samples) {
    if (Math.abs(sample.time - target) < Math.abs(best.time - target)) best = sample;
  }
  if (Math.abs(best.time - target) > 2 * 3_600_000) return null;

  const cloud = best.cloud;
  const visibilityFactor = Math.max(0, Math.min(1, best.visibilityKm / 24));
  const transparency = Math.max(
    0.1,
    Math.min(1, (1 - cloud * 0.75) * (0.55 + 0.45 * visibilityFactor)),
  );

  // 视宁度没有免费的逐小时预报，这里用风速、湿度、露点差和云量做经验估算
  let score = 4.1;
  if (best.windKmh > 35) score -= 2;
  else if (best.windKmh > 22) score -= 1.3;
  else if (best.windKmh > 12) score -= 0.7;
  else if (best.windKmh < 5) score += 0.3;

  if (best.humidity > 90) score -= 1.2;
  else if (best.humidity > 78) score -= 0.7;
  else if (best.humidity < 45) score += 0.3;

  const dewSpread = best.temperatureC - best.dewPointC;
  if (dewSpread < 1.5) score -= 1;
  else if (dewSpread < 4) score -= 0.4;
  else if (dewSpread > 12) score += 0.3;

  if (cloud > 0.85) score -= 1.2;
  else if (cloud > 0.6) score -= 0.6;
  else if (cloud < 0.15) score += 0.2;

  const seeing = Math.max(1, Math.min(5, Math.round(score)));

  return {
    cloud,
    seeing,
    transparency,
    cloudLabel: cloudText(cloud),
    seeingLabel: SEEING_LABELS[seeing],
    live: true,
    temperatureC: best.temperatureC,
    humidity: best.humidity,
    dewPointC: best.dewPointC,
    windKmh: best.windKmh,
    visibilityKm: best.visibilityKm,
    updatedAt: forecast.fetchedAt,
    source: 'Open-Meteo',
  };
}
