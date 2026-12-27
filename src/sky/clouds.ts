import * as THREE from 'three';

/**
 * 动态云层：贴在天穹内侧的一层程序化噪声云团。
 *
 * 云量来自实时天气预报（或离线模拟），但云不是均匀铺满的一块灰幕：
 * 低频噪声决定云团形状，风把整层云缓慢吹过天空，于是目标方向上会时而被遮、
 * 时而又从云隙里露出来。CPU 端用同一套噪声公式算出"当前指向上的局部遮挡"，
 * 让极限星等、银河、深空反差与目视视野里的云层基本对应
 * （GPU 是 float32、CPU 是 double，噪声细节会有细微差异）。
 */

const CLOUD_RADIUS = 92;

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vDirection;

  void main() {
    vDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uCover;
  uniform float uDaylight;
  uniform vec3 uWind;
  varying vec3 vDirection;

  float hash31(vec3 p) {
    return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash31(i);
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
    return mix(
      mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
      mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float total = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      total += amplitude * noise3(p);
      p *= 2.03;
      amplitude *= 0.5;
    }
    return total / 0.9375;
  }

  void main() {
    vec3 dir = normalize(vDirection);
    float altitude = asin(clamp(dir.y, -1.0, 1.0));
    vec3 p = dir * 2.6 + uWind;
    float field = fbm(p);

    // 云量决定噪声阈值：0 时几乎不会有云，1 时整片天空都被覆盖
    float threshold = 1.0 - uCover * 1.25;
    float cloud = smoothstep(threshold - 0.07, threshold + 0.13, field);
    cloud *= smoothstep(-0.05, 0.08, altitude);

    // 云被月光照亮时更显眼，白天则是偏白的层云
    vec3 nightColor = vec3(0.19, 0.22, 0.28);
    vec3 dayColor = vec3(0.78, 0.82, 0.86);
    vec3 color = mix(nightColor, dayColor, uDaylight * 0.85);
    color += vec3(0.06, 0.05, 0.04) * (1.0 - uDaylight) * uCover;

    float alpha = cloud * (0.34 + 0.5 * uCover) * (0.75 + 0.25 * uDaylight);
    gl_FragColor = vec4(color, alpha);
  }
`;

/** GLSL hash31 / noise3 / fbm 的 JS 版本，保证 CPU 与 GPU 看到同一片云。 */
function fract(value: number): number {
  return value - Math.floor(value);
}

function hash31(x: number, y: number, z: number): number {
  return fract(Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453);
}

function noise3(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  let fx = fract(x);
  let fy = fract(y);
  let fz = fract(z);
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  fz = fz * fz * (3 - 2 * fz);
  const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
  return mix(
    mix(
      mix(hash31(ix, iy, iz), hash31(ix + 1, iy, iz), fx),
      mix(hash31(ix, iy + 1, iz), hash31(ix + 1, iy + 1, iz), fx),
      fy,
    ),
    mix(
      mix(hash31(ix, iy, iz + 1), hash31(ix + 1, iy, iz + 1), fx),
      mix(hash31(ix, iy + 1, iz + 1), hash31(ix + 1, iy + 1, iz + 1), fx),
      fy,
    ),
    fz,
  );
}

function fbm(x: number, y: number, z: number): number {
  let total = 0;
  let amplitude = 0.5;
  for (let i = 0; i < 4; i += 1) {
    total += amplitude * noise3(x, y, z);
    x *= 2.03;
    y *= 2.03;
    z *= 2.03;
    amplitude *= 0.5;
  }
  return total / 0.9375;
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export type Direction3 = [number, number, number];

export class CloudRenderer {
  readonly group = new THREE.Group();
  private readonly shell: THREE.Mesh;
  private readonly material: THREE.ShaderMaterial;
  private cover = 0;
  private windKmh = 8;
  private windDirection = 0.7;
  private time = 0;
  private readonly windOffset = new THREE.Vector3();

  constructor() {
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uCover: { value: 0 },
        uDaylight: { value: 0 },
        uWind: { value: new THREE.Vector3() },
      },
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(CLOUD_RADIUS, 64, 40),
      this.material,
    );
    shell.frustumCulled = false;
    // 晚于星点、银河绘制，云团才能真正把天体挡住
    shell.renderOrder = 60;
    this.shell = shell;
    this.group.add(shell);
    // group.visible 交给场景切换（进屋 / 出门）控制，避免室内透出云层
    this.shell.visible = false;
    this.group.visible = false;
  }

  /** 云量 0–1，来自 Open-Meteo 逐小时预报或离线模拟 */
  setCover(cover: number): void {
    this.cover = Math.max(0, Math.min(1, cover));
    this.material.uniforms.uCover.value = this.cover;
    this.shell.visible = this.cover > 0.02;
  }

  setWind(kmh: number, directionRad = this.windDirection): void {
    this.windKmh = Math.max(0, Math.min(120, kmh));
    this.windDirection = directionRad;
  }

  setDaylight(daylight: number): void {
    this.material.uniforms.uDaylight.value = Math.max(0, Math.min(1, daylight));
  }

  update(dt: number): void {
    this.time += dt;
    // 风速换算成噪声空间的漂移速度：8 km/h 时云团约 2 分钟走过一个云隙
    const speed = 0.0009 * (0.4 + this.windKmh / 12);
    this.windOffset.set(
      Math.cos(this.windDirection) * this.time * speed,
      this.time * speed * 0.12,
      Math.sin(this.windDirection) * this.time * speed,
    );
    this.material.uniforms.uTime.value = this.time;
    (this.material.uniforms.uWind.value as THREE.Vector3).copy(this.windOffset);
  }

  /** 当前云量（全局平均） */
  coverAmount(): number {
    return this.cover;
  }

  /** 某个方向上的局部云遮挡 0–1，用于"等云隙"的观测判定 */
  occlusionAt(direction: Direction3): number {
    if (this.cover <= 0.02) return 0;
    const [x, y, z] = direction;
    const field = fbm(
      x * 2.6 + this.windOffset.x,
      y * 2.6 + this.windOffset.y,
      z * 2.6 + this.windOffset.z,
    );
    const threshold = 1 - this.cover * 1.25;
    const cloud = smoothstep(threshold - 0.07, threshold + 0.13, field);
    return cloud * smoothstep(-0.05, 0.08, Math.asin(Math.max(-1, Math.min(1, y))));
  }
}
