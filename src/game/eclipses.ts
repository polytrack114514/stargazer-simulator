/**
 * NASA GSFC Eclipse 日月食历表（2021–2040）。
 * 数据来源：https://eclipse.gsfc.nasa.gov/LEdecade/ 与 /SEdecade/
 * 日期为 UTC 日期，时间为 TD of Greatest Eclipse。
 */

export type LunarEclipseType = 'Total' | 'Partial' | 'Penumbral';
export type SolarEclipseType = 'Total' | 'Annular' | 'Partial' | 'Hybrid';

export interface LunarEclipse {
  /** YYYY-MM-DD（UTC） */
  date: string;
  type: LunarEclipseType;
  /** 本影食分 */
  magnitude: number | null;
  /** 全程 / 全食持续时间 */
  duration: string | null;
  /** NASA 标注的可见地区 */
  visibility: string;
}

export interface SolarEclipse {
  /** YYYY-MM-DD（UTC） */
  date: string;
  type: SolarEclipseType;
  /** 食分 */
  magnitude: number | null;
  /** 中心食持续时间 */
  duration: string | null;
  /** NASA 标注的可见地区 */
  visibility: string;
}

export const LUNAR_ECLIPSES: readonly LunarEclipse[] = [
  {"date": "2021-05-26", "type": "Total", "magnitude": 1.009, "duration": "03h07m 00h15m", "visibility": "e Asia, Australia, Pacific, Americas"},
  {"date": "2021-11-19", "type": "Partial", "magnitude": 0.974, "duration": "03h28m", "visibility": "Americas, n Europe, e Asia, Australia, Pacific"},
  {"date": "2022-05-16", "type": "Total", "magnitude": 1.414, "duration": "03h27m 01h25m", "visibility": "Americas, Europe, Africa"},
  {"date": "2022-11-08", "type": "Total", "magnitude": 1.359, "duration": "03h40m 01h25m", "visibility": "Asia, Australia, Pacific, Americas"},
  {"date": "2023-05-05", "type": "Penumbral", "magnitude": -0.046, "duration": null, "visibility": "Africa, Asia, Australia"},
  {"date": "2023-10-28", "type": "Partial", "magnitude": 0.122, "duration": "01h17m", "visibility": "e Americas, Europe, Africa, Asia, Australia"},
  {"date": "2024-03-25", "type": "Penumbral", "magnitude": -0.132, "duration": null, "visibility": "Americas"},
  {"date": "2024-09-18", "type": "Partial", "magnitude": 0.085, "duration": "01h03m", "visibility": "Americas, Europe, Africa"},
  {"date": "2025-03-14", "type": "Total", "magnitude": 1.178, "duration": "03h38m 01h05m", "visibility": "Pacific, Americas, w Europe, w Africa"},
  {"date": "2025-09-07", "type": "Total", "magnitude": 1.362, "duration": "03h29m 01h22m", "visibility": "Europe, Africa, Asia, Australia"},
  {"date": "2026-03-03", "type": "Total", "magnitude": 1.151, "duration": "03h27m 00h58m", "visibility": "e Asia, Australia, Pacific, Americas"},
  {"date": "2026-08-28", "type": "Partial", "magnitude": 0.930, "duration": "03h18m", "visibility": "e Pacific, Americas, Europe, Africa"},
  {"date": "2027-02-20", "type": "Penumbral", "magnitude": -0.057, "duration": null, "visibility": "Americas, Europe, Africa, Asia"},
  {"date": "2027-07-18", "type": "Penumbral", "magnitude": -1.068, "duration": null, "visibility": "e Africa, Asia, Australia, Pacific"},
  {"date": "2027-08-17", "type": "Penumbral", "magnitude": -0.525, "duration": null, "visibility": "Pacific, Americas"},
  {"date": "2028-01-12", "type": "Partial", "magnitude": 0.066, "duration": "00h56m", "visibility": "Americas, Europe, Africa"},
  {"date": "2028-07-06", "type": "Partial", "magnitude": 0.389, "duration": "02h21m", "visibility": "Europe, Africa, Asia, Australia"},
  {"date": "2028-12-31", "type": "Total", "magnitude": 1.246, "duration": "03h29m 01h11m", "visibility": "Europe, Africa, Asia, Australia, Pacific"},
  {"date": "2029-06-26", "type": "Total", "magnitude": 1.844, "duration": "03h40m 01h42m", "visibility": "Americas, Europe, Africa, Mid East"},
  {"date": "2029-12-20", "type": "Total", "magnitude": 1.117, "duration": "03h33m 00h54m", "visibility": "Americas, Europe, Africa, Asia"},
  {"date": "2030-06-15", "type": "Partial", "magnitude": 0.502, "duration": "02h24m", "visibility": "Europe, Africa, Asia, Australia"},
  {"date": "2030-12-09", "type": "Penumbral", "magnitude": -0.163, "duration": null, "visibility": "Americas, Europe, Africa, Asia"},
  {"date": "2031-05-07", "type": "Penumbral", "magnitude": -0.09, "duration": null, "visibility": "Americas, Europe, Africa"},
  {"date": "2031-06-05", "type": "Penumbral", "magnitude": -0.82, "duration": null, "visibility": "East Indies, Australia, Pacific"},
  {"date": "2031-10-30", "type": "Penumbral", "magnitude": -0.32, "duration": null, "visibility": "Americas"},
  {"date": "2032-04-25", "type": "Total", "magnitude": 1.191, "duration": "03h31m 01h06m", "visibility": "e Africa, Asia, Australia, Pacific"},
  {"date": "2032-10-18", "type": "Total", "magnitude": 1.103, "duration": "03h16m 00h47m", "visibility": "Africa, Europe, Asia, Australia"},
  {"date": "2033-04-14", "type": "Total", "magnitude": 1.094, "duration": "03h35m 00h49m", "visibility": "Europe, Africa, Asia, Australia"},
  {"date": "2033-10-08", "type": "Total", "magnitude": 1.35, "duration": "03h22m 01h19m", "visibility": "Asia, Australia, Pacific, Americas"},
  {"date": "2034-04-03", "type": "Penumbral", "magnitude": -0.227, "duration": null, "visibility": "Europe, Africa, Asia, Australia"},
  {"date": "2034-09-28", "type": "Partial", "magnitude": 0.014, "duration": "00h27m", "visibility": "Americas, Europe, Africa"},
  {"date": "2035-02-22", "type": "Penumbral", "magnitude": -0.053, "duration": null, "visibility": "e Asia, Pacific, Americas"},
  {"date": "2035-08-19", "type": "Partial", "magnitude": 0.104, "duration": "01h17m", "visibility": "Americas, Europe, Africa, Mid East"},
  {"date": "2036-02-11", "type": "Total", "magnitude": 1.299, "duration": "03h22m 01h14m", "visibility": "Americas, Europe, Africa,, Asia, w Australia"},
  {"date": "2036-08-07", "type": "Total", "magnitude": 1.454, "duration": "03h51m 01h35m", "visibility": "Americas, Europe, Africa, w Asia"},
  {"date": "2037-01-31", "type": "Total", "magnitude": 1.207, "duration": "03h17m 01h04m", "visibility": "e Europe, e Africa, Asia, Australia, Pacific, N.A."},
  {"date": "2037-07-27", "type": "Partial", "magnitude": 0.809, "duration": "03h12m", "visibility": "Americas, Europe, Africa"},
  {"date": "2038-01-21", "type": "Penumbral", "magnitude": -0.114, "duration": null, "visibility": "Americas, Europe, Africa"},
  {"date": "2038-06-17", "type": "Penumbral", "magnitude": -0.527, "duration": null, "visibility": "e N. America, C. & S. America, Africa, w Europe"},
  {"date": "2038-07-16", "type": "Penumbral", "magnitude": -0.495, "duration": null, "visibility": "Australia, e Asia, Pacific, w Americas"},
  {"date": "2038-12-11", "type": "Penumbral", "magnitude": -0.289, "duration": null, "visibility": "Europe, Africa, Asia, Australia"},
  {"date": "2039-06-06", "type": "Partial", "magnitude": 0.885, "duration": "02h59m", "visibility": "Europe, Africa, Asia, Australia"},
  {"date": "2039-11-30", "type": "Partial", "magnitude": 0.943, "duration": "03h26m", "visibility": "Europe, Africa, Asia, Australia, Pacific"},
  {"date": "2040-05-26", "type": "Total", "magnitude": 1.535, "duration": "03h31m 01h32m", "visibility": "e Asia, Australia, Pacific, w Americas"},
  {"date": "2040-11-18", "type": "Total", "magnitude": 1.397, "duration": "03h40m 01h28m", "visibility": "e Americas, Europe, Africa, Asia, Australia"},
];

export const SOLAR_ECLIPSES: readonly SolarEclipse[] = [
  {"date": "2021-06-10", "type": "Annular", "magnitude": 0.943, "duration": "03m51s", "visibility": "n N. America, Europe, Asia [Annular: n Canada, Greenland, Russia]"},
  {"date": "2021-12-04", "type": "Total", "magnitude": 1.037, "duration": "01m54s", "visibility": "Antarctica, S. Africa, s Atlantic [Total: Antarctica]"},
  {"date": "2022-04-30", "type": "Partial", "magnitude": 0.64, "duration": null, "visibility": "se Pacific, s S. America"},
  {"date": "2022-10-25", "type": "Partial", "magnitude": 0.862, "duration": null, "visibility": "Europe, ne Africa, Mid East, w Asia"},
  {"date": "2023-04-20", "type": "Hybrid", "magnitude": 1.013, "duration": "01m16s", "visibility": "se Asia, E. Indies, Australia, Philippines. N.Z. [Hybrid: Indonesia, Australia, Papua New Guinea]"},
  {"date": "2023-10-14", "type": "Annular", "magnitude": 0.952, "duration": "05m17s", "visibility": "N. America, C. America, S. America [Annular: w US, C. America, Colombia, Brazil]"},
  {"date": "2024-04-08", "type": "Total", "magnitude": 1.057, "duration": "04m28s", "visibility": "N. America, C. America [Total: Mexico, c US, e Canada]"},
  {"date": "2024-10-02", "type": "Annular", "magnitude": 0.933, "duration": "07m25s", "visibility": "Pacific, s S. America [Annular: s Chile, s Argentina]"},
  {"date": "2025-03-29", "type": "Partial", "magnitude": 0.938, "duration": null, "visibility": "nw Africa, Europe, n Russia"},
  {"date": "2025-09-21", "type": "Partial", "magnitude": 0.855, "duration": null, "visibility": "s Pacific, N.Z., Antarctica"},
  {"date": "2026-02-17", "type": "Annular", "magnitude": 0.963, "duration": "02m20s", "visibility": "s Argentina & Chile, s Africa, Antarctica [Annular: Antarctica]"},
  {"date": "2026-08-12", "type": "Total", "magnitude": 1.039, "duration": "02m18s", "visibility": "n N. America, w Africa, Europe [Total: Arctic, Greenland, Iceland, Spain]"},
  {"date": "2027-02-06", "type": "Annular", "magnitude": 0.928, "duration": "07m51s", "visibility": "S. America, Antarctica, w & s Africa [Annular: Chile, Argentina, Atlantic]"},
  {"date": "2027-08-02", "type": "Total", "magnitude": 1.079, "duration": "06m23s", "visibility": "Africa, Europe, Mid East, w & s Asia [Total:Morocco, Spain, Algeria, Libya, Egypt, Saudi Arabia, Yemen, Somalia]"},
  {"date": "2028-01-26", "type": "Annular", "magnitude": 0.921, "duration": "10m27s", "visibility": "e N. America, C. & S. America, w Europe, nw Africa [Annular: Ecuador, Peru, Brazil, Suriname, Spain, Portugal]"},
  {"date": "2028-07-22", "type": "Total", "magnitude": 1.056, "duration": "05m10s", "visibility": "SE Asia, E. Indies, Australia, N.Z. [Total: Australia, N. Z.]"},
  {"date": "2029-01-14", "type": "Partial", "magnitude": 0.871, "duration": null, "visibility": "N. America, C. America"},
  {"date": "2029-06-12", "type": "Partial", "magnitude": 0.458, "duration": null, "visibility": "Arctic, Scandanavia, Alaska, n Asia, n Canada"},
  {"date": "2029-07-11", "type": "Partial", "magnitude": 0.23, "duration": null, "visibility": "s Chile, s Argentina"},
  {"date": "2029-12-05", "type": "Partial", "magnitude": 0.891, "duration": null, "visibility": "s Argentina, s Chile, Antarctica"},
  {"date": "2030-06-01", "type": "Annular", "magnitude": 0.944, "duration": "05m21s", "visibility": "Europe, n Africa, Mid East, Asia, Arctic, Alaska [Annular: Algeria, Tunisia, Greece, Turkey, Russia, n. China, Japan]"},
  {"date": "2030-11-25", "type": "Total", "magnitude": 1.047, "duration": "03m44s", "visibility": "s Africa, s Indian Oc., E. Indies, Australia, Antarctica [Total: Botswana, S. Africa, Australia]"},
  {"date": "2031-05-21", "type": "Annular", "magnitude": 0.959, "duration": "05m26s", "visibility": "Africa, s Asia, E. Indies, Australia [Annular: Angola, Congo, Zambia, Tanzania, s. India, Malaysia, Indonesia]"},
  {"date": "2031-11-14", "type": "Hybrid", "magnitude": 1.011, "duration": "01m08s", "visibility": "Pacific, s US, C. America, nw S. America [Hybrid: Pacific, Panama]"},
  {"date": "2032-05-09", "type": "Annular", "magnitude": 0.996, "duration": "00m22s", "visibility": "s S. America, s Africa [Annular: s Atlantic]"},
  {"date": "2032-11-03", "type": "Partial", "magnitude": 0.855, "duration": null, "visibility": "Asia"},
  {"date": "2033-03-30", "type": "Total", "magnitude": 1.046, "duration": "02m37s", "visibility": "N. America [Total: e Russia, Alaska]"},
  {"date": "2033-09-23", "type": "Partial", "magnitude": 0.689, "duration": null, "visibility": "s S. America, Antarctica"},
  {"date": "2034-03-20", "type": "Total", "magnitude": 1.046, "duration": "04m09s", "visibility": "Africa, Europe, w Asia [Total: Nigeria, Cameroon, Chad, Sudan, Egypt, Saudi Arabia, Iran, Afghanistan, Pakistan, India, China]"},
  {"date": "2034-09-12", "type": "Annular", "magnitude": 0.974, "duration": "02m58s", "visibility": "C. America, S. America [Annular: Chile, Bolivia, Argentina, Paraguay, Brazil]"},
  {"date": "2035-03-09", "type": "Annular", "magnitude": 0.992, "duration": "00m48s", "visibility": "Australia, New Zealand, s Pacific, Mexico, Antarctica [Annular: New Zealand, Pacific]"},
  {"date": "2035-09-02", "type": "Total", "magnitude": 1.032, "duration": "02m54s", "visibility": "e Asia, Pacific [Total: China, Korea, Japan, Pacific]"},
  {"date": "2036-02-27", "type": "Partial", "magnitude": 0.629, "duration": null, "visibility": "Antarctica, s Australia, New Zealand"},
  {"date": "2036-07-23", "type": "Partial", "magnitude": 0.199, "duration": null, "visibility": "s Atlantic"},
  {"date": "2036-08-21", "type": "Partial", "magnitude": 0.862, "duration": null, "visibility": "Alaska, Canada, Arctic, w Europe, nw Africa"},
  {"date": "2037-01-16", "type": "Partial", "magnitude": 0.705, "duration": null, "visibility": "n Africa, Europe, Mid East, w Asia"},
  {"date": "2037-07-13", "type": "Total", "magnitude": 1.041, "duration": "03m58s", "visibility": "E. Indies, Australia, Pacific [Total: Australia, New Zealand]"},
  {"date": "2038-01-05", "type": "Annular", "magnitude": 0.973, "duration": "03m18s", "visibility": "e N. America, n S. America, Atlantic, Africa, Europe [Annular: Cuba, Dom.Rep., Cote d'Ivoire, Ghana, Niger, Chad, Egypt]"},
  {"date": "2038-07-02", "type": "Annular", "magnitude": 0.991, "duration": "01m00s", "visibility": "N. & C. America, S. America, Africa, Europe, Mid East [Annular: Colombia, Venezuela, Mauritania, Morocco, Mali, Niger, Chad, Sudan, Ethiopia, Kenya]"},
  {"date": "2038-12-26", "type": "Total", "magnitude": 1.027, "duration": "02m18s", "visibility": "se Asia, E. Indies, Australia, New Zealand, s Pacific, Antarctica [Total: Australia, New Zealand, s Pacific]"},
  {"date": "2039-06-21", "type": "Annular", "magnitude": 0.945, "duration": "04m05s", "visibility": "N. America, w Europe [Annular: Alaska, n Canada, Norway, Sweden, Finland, Estonia, Russia]"},
  {"date": "2039-12-15", "type": "Total", "magnitude": 1.036, "duration": "01m51s", "visibility": "s S. America, Antarctica [Total: Antarctica]"},
  {"date": "2040-05-11", "type": "Partial", "magnitude": 0.531, "duration": null, "visibility": "Australia, N.Z., Antarctica"},
  {"date": "2040-11-04", "type": "Partial", "magnitude": 0.807, "duration": null, "visibility": "N. & C. America"},
];
