/** 载具目录：目前在观测点能买到的只有一台纯电观星车。 */

export interface VehicleSpec {
  id: string;
  name: string;
  price: number;
  /** 满电续航（km） */
  rangeKm: number;
  batteryKwh: number;
  maxSpeedKph: number;
  seats: number;
  /** 出厂里程表读数（km） */
  odometerKm: number;
  description: string;
}

export const TRAM_SPEC: VehicleSpec = {
  id: 'tram',
  name: '星野 EV 纯电观测车',
  price: 128_000,
  rangeKm: 604,
  batteryKwh: 82,
  maxSpeedKph: 160,
  seats: 4,
  odometerKm: 606,
  description:
    '停在观测点小屋旁的灰色纯电小车：圆润车身、深蓝全景玻璃车顶，夜里自动亮起前灯。走近按 E 上车，仪表台显示速度、里程与续航，W / S 加速刹车，A / D 转向。价格不便宜，但比走路舒服多了。',
};

export const VEHICLES = [TRAM_SPEC] as const;
