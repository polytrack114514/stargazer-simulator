import * as THREE from 'three';

/**
 * 极光：一层贴着天穹的帘幕着色器。
 * 只在格陵兰这样的高纬地点、且天足够黑时出现，北天最亮，向下拖出绿色光帘，
 * 高处带一点洋红。纯着色器实现，不增加几何与纹理负担。
 */
const VERTEX_SHADER = /* glsl */ `
  varying vec3 vDirection;

  void main() {
    vDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec3 vDirection;

  void main() {
    vec3 dir = normalize(vDirection);
    float altitude = asin(clamp(dir.y, -1.0, 1.0));
    float azimuth = atan(dir.x, -dir.z);

    // 北侧最亮，南边只留一点余光
    float north = smoothstep(-0.4, 0.62, cos(azimuth));
    float band = smoothstep(0.03, 0.17, altitude) * (1.0 - smoothstep(0.72, 1.08, altitude));

    // 帘幕的竖向条纹，缓慢漂移
    float drift = uTime * 0.06;
    float longWave = sin(azimuth * 3.0 - drift * 1.4 + sin(azimuth * 1.7 + drift) * 1.2);
    float rays = 0.5 + 0.5 * sin(azimuth * 16.0 + drift * 3.0 + longWave * 2.4);
    rays = pow(rays, 1.7);
    float ripple = 0.72 + 0.28 * sin(altitude * 11.0 - uTime * 0.45 + azimuth * 5.0);

    float curtain = band * north * (0.35 + 0.85 * rays) * ripple;
    float horizonFade = smoothstep(0.02, 0.09, altitude);

    vec3 green = vec3(0.16, 0.95, 0.46);
    vec3 teal = vec3(0.32, 0.9, 0.72);
    vec3 magenta = vec3(0.82, 0.28, 0.72);
    vec3 color = mix(green, teal, 0.4);
    color = mix(color, magenta, smoothstep(0.55, 0.95, altitude) * 0.45);

    gl_FragColor = vec4(color, curtain * horizonFade * uIntensity);
  }
`;

export class AuroraRenderer {
  readonly group = new THREE.Group();
  private readonly material: THREE.ShaderMaterial;
  private enabled = false;
  /** 极光爆发倍率，1 为常态 */
  private storm = 1;

  constructor() {
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0 },
      },
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const curtain = new THREE.Mesh(new THREE.SphereGeometry(87, 96, 48), this.material);
    curtain.frustumCulled = false;
    curtain.renderOrder = -60;
    this.group.add(curtain);
    this.group.visible = false;
  }

  /** 只有高纬地点才允许出现极光 */
  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) this.group.visible = false;
  }

  /** 极光爆发时调亮 */
  setStorm(multiplier: number): void {
    this.storm = Math.max(0.5, Math.min(2.2, multiplier));
  }

  update(elapsed: number, daylight: number): void {
    if (!this.enabled) {
      this.group.visible = false;
      return;
    }

    // 天越黑越明显，并有一点缓慢的强弱起伏
    const night = Math.max(0, 1 - daylight * 1.15);
    const pulse = 0.72 + 0.28 * Math.sin(elapsed * 0.09);
    const intensity = Math.min(1, night * pulse * this.storm);
    this.material.uniforms.uIntensity.value = intensity;
    this.material.uniforms.uTime.value = elapsed;
    this.group.visible = intensity > 0.02;
  }
}
