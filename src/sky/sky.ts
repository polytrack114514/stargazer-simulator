import * as THREE from 'three';
import { DEG, equatorialToHorizontal, localSiderealTime } from '../core/astro';
import { colorFromBv, type Star } from '../core/catalog';

const SKY_RADIUS = 100;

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
    this.group.add(createHorizon());
  }

  setPixelRatio(ratio: number): void {
    this.material.uniforms.uPixelRatio.value = ratio;
  }

  /** 当前观测设备能看到的极限星等。 */
  setLimitMagnitude(mag: number): void {
    this.material.uniforms.uLimitMagnitude.value = mag;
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
