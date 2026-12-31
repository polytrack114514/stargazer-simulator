import { DEG, clamp } from '../core/astro';

/** 温度、气压对折射量的修正系数（气压取 1010 hPa）。 */
export function refractionFactor(temperatureC = 10): number {
  return 0.98 * (283 / (273 + clamp(temperatureC, -40, 45)));
}

/** Bennett 大气折射公式：地平附近约 34′，天顶附近趋近 0。 */
export function refractionArcmin(altitudeDeg: number, temperatureC = 10): number {
  if (altitudeDeg < -1.2) return 0;
  const h = Math.max(0.2, altitudeDeg + 10.3 / (altitudeDeg + 5.11));
  return clamp((1.02 / Math.tan(h * DEG)) * refractionFactor(temperatureC), 0, 35);
}

/** Kasten–Young 大气质量；低空迅速增大。 */
export function airmass(altitudeDeg: number): number {
  if (altitudeDeg <= 0) return 40;
  return 1 / (Math.sin(altitudeDeg * DEG) + 0.50572 * Math.pow(altitudeDeg + 6.07995, -1.6364));
}

/** 消光系数（星等/大气质量）：透明度越好、云越少，消光越弱。 */
export function extinctionCoefficient(transparency: number, cloud: number): number {
  return 0.15 + (1 - clamp(transparency, 0, 1)) * 0.22 + clamp(cloud, 0, 1) * 0.18;
}

/** 目标在当前高度的消光星等；地平线附近可达 1–2 等以上。 */
export function extinctionMagnitudes(
  altitudeDeg: number,
  transparency: number,
  cloud: number,
): number {
  if (altitudeDeg <= 0) return 6;
  return clamp(extinctionCoefficient(transparency, cloud) * (airmass(altitudeDeg) - 1), 0, 2.2);
}

/** 低空大气变红程度，0 为天顶，1 为贴近地平线。 */
export function horizonReddening(altitudeDeg: number): number {
  const t = clamp(altitudeDeg / 24, 0, 1);
  return 1 - t * t * (3 - 2 * t);
}
