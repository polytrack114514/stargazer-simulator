import * as THREE from 'three';
import { DEG, equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { colorFromBv, type Star } from '../core/catalog';

const SKY_RADIUS = 100;

/** 银河北极的 J2000 赤道坐标，用来把银河光带摆到正确的方向 */
const GALACTIC_POLE = { ra: 192.85948, dec: 27.12825 };
const UP = new THREE.Vector3(0, 1, 0);

/**
 * 程序化银河：一条沿球面赤道分布的光带，带明暗团块和暗尘带。
 * 生成一次贴图，之后只靠球体旋转跟随天球。
 */
function makeMilkyWayTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  if (!ctx) return texture;

  const image = ctx.createImageData(width, height);
  const data = image.data;
  const hash = (x: number, y: number): number => {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43_758.5453;
    return n - Math.floor(n);
  };

  for (let y = 0; y < height; y += 1) {
    const latitude = (0.5 - (y + 0.5) / height) * Math.PI;
    for (let x = 0; x < width; x += 1) {
      const longitude = (x / width) * Math.PI * 2;

      // 光带中心在银纬方向上缓慢起伏
      const center = 0.09 * Math.sin(longitude * 2 + 0.6) + 0.05 * Math.sin(longitude * 3.3 - 1.1);
      const offset = latitude - center;
      const widthScale = 0.085 + 0.035 * Math.sin(longitude * 1.7);
      let intensity = Math.exp(-(offset * offset) / (2 * widthScale * widthScale));

      // 沿银经分布的亮团与暗区
      const clumps = 0.5 + 0.5 * Math.sin(longitude * 2.3 + 1) * Math.sin(longitude * 5.1 + 2.2);
      intensity *= 0.42 + 0.58 * clumps;

      // 暗尘带：在银道面稍偏南的地方挖一道缝
      const rift = Math.exp(-Math.pow((offset - 0.035) / 0.022, 2)) * (0.4 + 0.3 * Math.sin(longitude * 2 + 2));
      intensity = Math.max(0, intensity - rift * 0.7);

      // 未分辨恒星带来的颗粒感
      intensity *= 0.5 + 0.8 * hash(x, y);

      const alpha = Math.min(1, intensity) * 0.6;
      const index = (y * width + x) * 4;
      data[index] = 212;
      data[index + 1] = 221;
      data[index + 2] = 245;
      data[index + 3] = alpha * 255;
    }
  }

  ctx.putImageData(image, 0, 0);
  return texture;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uPixelRatio;
  uniform float uLimitMagnitude;

  attribute float aMag;
  attribute float aSize;
  attribute float aVisible;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // 星星接近极限星等时变暗、变小，口径越大能看到的细节越多
    float headroom = clamp((uLimitMagnitude - aMag) / 2.5, 0.0, 1.0);
    vAlpha = headroom * aVisible;
    vColor = aColor;
    gl_PointSize = aSize * (0.25 + 0.75 * headroom) * uPixelRatio;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 offset = gl_PointCoord - 0.5;
    float dist = length(offset);
    if (dist > 0.5) discard;
    float falloff = smoothstep(0.5, 0.02, dist);
    float alpha = falloff * falloff * vAlpha;
    gl_FragColor = vec4(vColor * alpha, alpha);
  }
`;

/** 星空渲染：把赤道坐标星表投影成随时间变化的天球点云。 */
export class SkyRenderer {
  readonly group = new THREE.Group();

  private readonly geometry = new THREE.BufferGeometry();
  private readonly material: THREE.ShaderMaterial;
  private readonly positions: Float32Array;
  private readonly visibility: Float32Array;
  private readonly stars: Star[];
  private readonly milkyWay: THREE.Mesh;
  private readonly poleDirection = new THREE.Vector3(0, 1, 0);

  constructor(stars: Star[]) {
    this.stars = stars;

    const count = stars.length;
    this.positions = new Float32Array(count * 3);
    this.visibility = new Float32Array(count);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const magnitudes = new Float32Array(count);

    stars.forEach((star, i) => {
      magnitudes[i] = star.mag;
      sizes[i] = Math.max(1.2, (6.5 - star.mag) * 1.15);
      const [r, g, b] = colorFromBv(star.bv);
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    });

    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setAttribute('aVisible', new THREE.BufferAttribute(this.visibility, 1));
    this.geometry.setAttribute('aMag', new THREE.BufferAttribute(magnitudes, 1));
    this.geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    this.geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: 1 },
        uLimitMagnitude: { value: 6 },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(this.geometry, this.material);
    points.frustumCulled = false;
    this.group.add(points);

    this.milkyWay = new THREE.Mesh(
      new THREE.SphereGeometry(SKY_RADIUS - 4, 64, 32),
      new THREE.MeshBasicMaterial({
        map: makeMilkyWayTexture(),
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
      }),
    );
    this.milkyWay.frustumCulled = false;
    this.group.add(this.milkyWay);

    this.group.add(createHorizon());
  }

  setPixelRatio(ratio: number): void {
    this.material.uniforms.uPixelRatio.value = ratio;
  }

  /** 当前观测设备能看到的极限星等。 */
  setLimitMagnitude(mag: number): void {
    this.material.uniforms.uLimitMagnitude.value = mag;
  }

  /** 银河的亮度，长曝光时逐渐显现。 */
  setMilkyWayOpacity(value: number): void {
    (this.milkyWay.material as THREE.MeshBasicMaterial).opacity = value;
  }

  /** 按观测时刻与地点重算每颗星的方位高度。 */
  update(jd: number, latitude: number, longitude: number): void {
    const lst = localSiderealTime(jd, longitude);
    const positionAttr = this.geometry.getAttribute('position') as THREE.BufferAttribute;
    const visibilityAttr = this.geometry.getAttribute('aVisible') as THREE.BufferAttribute;

    for (let i = 0; i < this.stars.length; i += 1) {
      const star = this.stars[i];
      const { altitude, azimuth } = equatorialToHorizontal(star.ra, star.dec, lst, latitude);
      const alt = altitude * DEG;
      const az = azimuth * DEG;
      const cosAlt = Math.cos(alt);
      const offset = i * 3;

      // +X 东，+Y 天顶，-Z 正北
      this.positions[offset] = cosAlt * Math.sin(az) * SKY_RADIUS;
      this.positions[offset + 1] = Math.sin(alt) * SKY_RADIUS;
      this.positions[offset + 2] = -cosAlt * Math.cos(az) * SKY_RADIUS;
      this.visibility[i] = altitude > -0.5 ? 1 : 0;
    }

    positionAttr.needsUpdate = true;
    visibilityAttr.needsUpdate = true;

    // 银河光带跟着天球一起转：把球体本地 +Y 轴对准银河北极
    const pole = equatorialToHorizontal(GALACTIC_POLE.ra, GALACTIC_POLE.dec, lst, latitude);
    const poleAlt = pole.altitude * DEG;
    const poleAz = pole.azimuth * DEG;
    this.poleDirection.set(
      Math.cos(poleAlt) * Math.sin(poleAz),
      Math.sin(poleAlt),
      -Math.cos(poleAlt) * Math.cos(poleAz),
    );
    this.milkyWay.quaternion.setFromUnitVectors(UP, this.poleDirection);
  }
}

/** 地平面与地平圈，用于建立"站在地面看天"的空间感。 */
function createHorizon(): THREE.Group {
  const group = new THREE.Group();

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(SKY_RADIUS, 96),
    new THREE.MeshBasicMaterial({ color: 0x05070d }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.15;
  group.add(ground);

  const ringGeometry = new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: 129 }, (_, i) => {
      const angle = (i / 128) * Math.PI * 2;
      return new THREE.Vector3(
        Math.sin(angle) * (SKY_RADIUS - 0.5),
        0,
        -Math.cos(angle) * (SKY_RADIUS - 0.5),
      );
    }),
  );
  group.add(
    new THREE.Line(
      ringGeometry,
      new THREE.LineBasicMaterial({ color: 0x3a4b6b, transparent: true, opacity: 0.85 }),
    ),
  );

  return group;
}
