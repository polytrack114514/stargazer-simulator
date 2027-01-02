import * as THREE from 'three';
import { DEG } from '../core/astro';
import { FIELD_RADIUS, type BoxObstacle, type Obstacle } from './player';
import { CAMP_SPOTS, type CampSpot } from './locations';
import { buildTelescopeModel, type TelescopeModelParts, type TelescopeSpec } from './telescopes';

/** 场地上的一台望远镜（含脚架、赤道仪、镜筒） */
export interface TelescopeRig {
  id: string;
  spec: TelescopeSpec;
  group: THREE.Group;
  parts: TelescopeModelParts;
  /** 0 只有脚架，1 赤道仪，2 配重，3 镜筒，4 寻星镜，5 目镜，6 激光 */
  stage: number;
  x: number;
  z: number;
  /** 正在播放装配动画 */
  assembling: boolean;
  /** 让镜筒指向天空（世界坐标的 yaw / pitch，单位度） */
  setAim(yawDeg: number, pitchDeg: number): void;
  /** 从脚架开始依次装上赤道仪、配重、镜筒、寻星镜 */
  startAssembly(): void;
}

export interface CasePlacement {
  x: number;
  z: number;
  rotation: number;
}

/** 相机三脚架的摆放点，买的相机按顺序各占一个，互不重叠 */
const CAMERA_SPOTS: ReadonlyArray<{ x: number; z: number; rotation: number }> = [
  { x: 6.4, z: -3.4, rotation: 0.6 },
  { x: -2.0, z: 5.4, rotation: -0.75 },
  { x: -4.8, z: -5.6, rotation: 2.3 },
  { x: 8.6, z: 2.4, rotation: -0.4 },
  { x: 4.8, z: 8.2, rotation: 1.9 },
  { x: -8.8, z: -4.6, rotation: 2.0 },
  { x: -7.4, z: 1.4, rotation: 1.2 },
  { x: 2.2, z: -7.2, rotation: -1.1 },
];

export interface CameraRigView {
  id: string;
  group: THREE.Group;
  x: number;
  z: number;
  rotation: number;
}

export type WorldTheme = 'lijiang' | 'greenland' | 'desert' | 'cherrysprings' | 'maunakea';

export interface World {
  group: THREE.Group;
  obstacles: Obstacle[];
  /** 房子这类矩形障碍 */
  boxes: BoxObstacle[];
  /** 红光头灯，跟随玩家，模拟观星时保护暗适应的照明 */
  headlamp: THREE.PointLight;
  /** 相机三脚架 */
  addCameraRig(id: string): CameraRigView;
  /** 在指定位置立起一台望远镜（脚架已经展开，部件还没装） */
  addTelescope(spec: TelescopeSpec, x: number, z: number, rotation: number): TelescopeRig;
  /** 把望远镜从场地上收走（拆回箱子） */
  removeTelescope(id: string): void;
  /** 把铝箱放在地上 / 收回 */
  showCase(at: CasePlacement): void;
  hideCase(): void;
  /** 相机上方的红色指示：关 / 曝光中（呼吸）/ 拍完（常亮） */
  setCameraAlert(id: string, mode: 'off' | 'busy' | 'ready'): void;
  setRigStage(id: string, stage: number): void;
  /** 把场地上的相机三脚架全部收走 */
  resetCameraRigs(): void;
  /** 白昼光照：强度 0–1，太阳高度与方位用于决定光的方向 */
  setDaylight(strength: number, sunAltitude: number, sunAzimuth: number): void;
  update(elapsed: number, dt: number): void;
}

const METAL = new THREE.MeshStandardMaterial({ color: 0x2b3444, roughness: 0.55, metalness: 0.7 });
const DARK_METAL = new THREE.MeshStandardMaterial({ color: 0x151b26, roughness: 0.7, metalness: 0.5 });
const WOOD = new THREE.MeshStandardMaterial({ color: 0x513a26, roughness: 0.9 });

/** 两点之间架一根圆柱，用来搭三脚架和支架。 */
function strut(from: THREE.Vector3, to: THREE.Vector3, radius: number, material: THREE.Material): THREE.Mesh {
  const direction = new THREE.Vector3().subVectors(to, from);
  const length = direction.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 10), material);
  mesh.position.copy(from).addScaledVector(direction, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return mesh;
}

function box(width: number, height: number, depth: number, material: THREE.Material): THREE.Mesh {
  return new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
}


/** 远处山脊剪影，让地平线不是一条死板的直线。 */
function buildRidge(radius: number, baseHeight: number, color: number): THREE.Mesh {
  const segments = 220;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2;
    const x = Math.sin(angle) * radius;
    const z = -Math.cos(angle) * radius;
    const jagged =
      0.55 * Math.abs(Math.sin(angle * 3.1 + 0.4)) +
      0.3 * Math.abs(Math.sin(angle * 7.7 + 1.3)) +
      0.15 * Math.abs(Math.sin(angle * 13.3 + 2.1));
    const height = baseHeight * (0.35 + jagged);
    positions.push(x, -0.5, z, x, height, z);
  }

  for (let i = 0; i < segments; i += 1) {
    const a = i * 2;
    const b = i * 2 + 1;
    const c = (i + 1) * 2;
    const d = (i + 1) * 2 + 1;
    indices.push(a, c, b, b, c, d);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
  );
  mesh.frustumCulled = false;
  return mesh;
}

/** 地面贴图：深色泥土与草叶混杂，供手电筒照出细节。 */
function makeGroundTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    let seed = 12_345;
    const random = () => {
      seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
      return seed / 2_147_483_648;
    };

    ctx.fillStyle = '#25261c';
    ctx.fillRect(0, 0, size, size);

    // 大块土壤与枯草的色斑
    for (let i = 0; i < 240; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const radius = 10 + random() * 52;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      const tone = 0.05 + random() * 0.1;
      const r = 34 + random() * 34;
      const g = 38 + random() * 36;
      const b = 20 + random() * 22;
      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${tone})`);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 草叶细纹
    for (let i = 0; i < 5200; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const bright = random();
      ctx.strokeStyle =
        bright > 0.75
          ? `rgba(${96 + random() * 50}, ${104 + random() * 46}, ${58 + random() * 30}, ${0.16 + random() * 0.2})`
          : `rgba(${44 + random() * 30}, ${50 + random() * 30}, ${28 + random() * 18}, ${0.1 + random() * 0.14})`;
      ctx.lineWidth = 0.6 + random() * 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (random() - 0.5) * 4, y - 2 - random() * 5);
      ctx.stroke();
    }

    // 零星小石子
    for (let i = 0; i < 420; i += 1) {
      ctx.fillStyle = `rgba(${70 + random() * 50}, ${70 + random() * 46}, ${64 + random() * 40}, ${0.2 + random() * 0.3})`;
      ctx.beginPath();
      ctx.arc(random() * size, random() * size, 0.6 + random() * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(24, 24);
  return texture;
}

/** 格陵兰苔原：冻土、碎石和斑驳残雪，没有草。 */
function makeTundraTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    let seed = 24_681;
    const random = () => {
      seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
      return seed / 2_147_483_648;
    };

    ctx.fillStyle = '#4a4842';
    ctx.fillRect(0, 0, size, size);

    // 冻土色块
    for (let i = 0; i < 260; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const radius = 8 + random() * 46;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      const tone = 0.06 + random() * 0.12;
      const shade = 52 + random() * 44;
      gradient.addColorStop(0, `rgba(${shade}, ${shade - 3}, ${shade - 9}, ${tone})`);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 残雪
    for (let i = 0; i < 70; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const radius = 5 + random() * 22;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(232, 240, 245, ${0.5 + random() * 0.35})`);
      gradient.addColorStop(0.7, 'rgba(210, 222, 230, 0.2)');
      gradient.addColorStop(1, 'rgba(200, 215, 225, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 细碎砾石
    for (let i = 0; i < 900; i += 1) {
      const shade = 70 + random() * 60;
      ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade - 5}, ${0.25 + random() * 0.35})`;
      ctx.beginPath();
      ctx.arc(random() * size, random() * size, 0.5 + random() * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(20, 20);
  return texture;
}

/** 雪原上的残雪斑块 */
function buildSnowFields(count = 36): THREE.Group {
  const group = new THREE.Group();
  const geometry = new THREE.CircleGeometry(1, 18);
  const material = new THREE.MeshStandardMaterial({ color: 0xdde8ef, roughness: 0.95 });

  let seed = 3_919;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  for (let i = 0; i < count; i += 1) {
    const angle = random() * Math.PI * 2;
    const distance = 5 + Math.sqrt(random()) * 30;
    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;
    if (x > -12 && x < -5 && z > 5.5 && z < 11) continue;

    const mesh = new THREE.Mesh(geometry, material);
    const radius = 1.2 + random() * 3.6;
    mesh.position.set(x, 0.012, z);
    mesh.rotation.x = -Math.PI / 2;
    mesh.rotation.z = random() * Math.PI;
    mesh.scale.set(radius, radius * (0.45 + random() * 0.5), 1);
    group.add(mesh);
  }
  return group;
}

/** 荒漠：细沙、风蚀波纹和碎石，没有植被。 */
function makeDesertTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    let seed = 51_973;
    const random = () => {
      seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
      return seed / 2_147_483_648;
    };

    ctx.fillStyle = '#8a7250';
    ctx.fillRect(0, 0, size, size);

    // 沙地色斑
    for (let i = 0; i < 220; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const radius = 12 + random() * 52;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      const tone = 0.06 + random() * 0.12;
      const r = 128 + random() * 44;
      const g = 104 + random() * 36;
      const b = 70 + random() * 28;
      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${tone})`);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 风蚀沙纹：一组组平行弧线
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 90; i += 1) {
      const baseY = random() * size;
      const amp = 3 + random() * 6;
      const offset = random() * Math.PI * 2;
      ctx.strokeStyle = `rgba(${random() > 0.5 ? '196, 168, 122' : '92, 74, 48'}, ${0.1 + random() * 0.16})`;
      ctx.beginPath();
      for (let x = 0; x <= size; x += 16) {
        const y = baseY + Math.sin(x * 0.05 + offset) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // 碎石与粗砂
    for (let i = 0; i < 1500; i += 1) {
      const shade = 86 + random() * 80;
      ctx.fillStyle = `rgba(${shade}, ${shade - 14}, ${shade - 34}, ${0.22 + random() * 0.35})`;
      ctx.beginPath();
      ctx.arc(random() * size, random() * size, 0.5 + random() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(20, 20);
  return texture;
}

/** 火山顶：暗红褐色的火山渣、碎石与少量残雪，没有植被。 */
function makeVolcanicTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    let seed = 73_921;
    const random = () => {
      seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
      return seed / 2_147_483_648;
    };

    ctx.fillStyle = '#3d342d';
    ctx.fillRect(0, 0, size, size);

    // 火山渣色斑：暗褐、铁锈红与灰白
    for (let i = 0; i < 260; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const radius = 10 + random() * 54;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      const tone = 0.06 + random() * 0.14;
      const kind = random();
      const r = kind > 0.7 ? 118 + random() * 40 : 62 + random() * 34;
      const g = kind > 0.7 ? 76 + random() * 26 : 52 + random() * 26;
      const b = kind > 0.7 ? 48 + random() * 18 : 44 + random() * 22;
      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${tone})`);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 细碎火山砾
    for (let i = 0; i < 1900; i += 1) {
      const shade = 56 + random() * 80;
      ctx.fillStyle = `rgba(${shade}, ${shade - 10}, ${shade - 20}, ${0.22 + random() * 0.34})`;
      ctx.beginPath();
      ctx.arc(random() * size, random() * size, 0.5 + random() * 1.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // 零星浅色矿物与薄雪
    for (let i = 0; i < 90; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const radius = 2 + random() * 9;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(210, 214, 218, ${0.18 + random() * 0.24})`);
      gradient.addColorStop(1, 'rgba(210, 214, 218, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(20, 20);
  return texture;
}

/** 冒纳凯阿山脊上的天文台圆顶群：远处一排白色圆顶，控制室透出一点暖光 */
function buildObservatoryDomes(): THREE.Group {
  const group = new THREE.Group();
  const ridgeMaterial = new THREE.MeshStandardMaterial({ color: 0x2a211c, roughness: 1 });
  const hill = new THREE.Mesh(
    new THREE.SphereGeometry(62, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    ridgeMaterial,
  );
  hill.scale.y = 0.11;
  group.add(hill);

  const domeMaterial = new THREE.MeshStandardMaterial({
    color: 0xc8ccd2,
    roughness: 0.55,
    metalness: 0.15,
  });
  const slitMaterial = new THREE.MeshBasicMaterial({ color: 0x1a1d22 });
  const windowMaterial = new THREE.MeshBasicMaterial({ color: 0x8a5a30 });
  const domeGeometry = new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const baseGeometry = new THREE.CylinderGeometry(1, 1.04, 1, 20);
  const spots: Array<[number, number, number, number]> = [
    [-22, 5.6, 2, 3.1],
    [-7, 6.3, -3, 3.5],
    [9, 6.2, 1, 3.3],
    [24, 5.4, 4, 2.8],
  ];
  for (const [x, y, z, radius] of spots) {
    const base = new THREE.Mesh(baseGeometry, domeMaterial);
    base.position.set(x, y + 1.3, z);
    base.scale.set(radius, 2.6, radius);
    group.add(base);
    const dome = new THREE.Mesh(domeGeometry, domeMaterial);
    dome.position.set(x, y + 2.6, z);
    dome.scale.setScalar(radius);
    group.add(dome);
    const slit = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, radius * 1.3, radius * 1.1),
      slitMaterial,
    );
    slit.position.set(x, y + 2.6 + radius * 0.35, z);
    group.add(slit);
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, 0.1), windowMaterial);
    win.position.set(x, y + 1.2, z + radius * 0.98);
    group.add(win);
  }
  group.position.set(500, 0, -600);
  group.rotation.y = 0.35;
  group.scale.setScalar(1.9);
  return group;
}

/** 营地充电桩：小屋旁给电车充电 */
function buildChargerPost(): THREE.Group {
  const group = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: 0.6, metalness: 0.5 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.12, 12), postMat);
  base.position.y = 0.06;
  group.add(base);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.15, 0.22), postMat);
  body.position.y = 0.68;
  group.add(body);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.16),
    new THREE.MeshBasicMaterial({ color: 0x8fe3b4 }),
  );
  screen.position.set(0, 1.0, 0.115);
  group.add(screen);
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.06, 0.02),
    new THREE.MeshBasicMaterial({ color: 0x7fb2ff }),
  );
  stripe.position.set(0, 0.78, 0.115);
  group.add(stripe);
  const cable = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.035, 6, 16, Math.PI * 1.4),
    new THREE.MeshStandardMaterial({ color: 0x14181e, roughness: 0.9 }),
  );
  cable.rotation.x = Math.PI / 2;
  cable.position.set(0.28, 0.55, 0);
  group.add(cable);
  const plug = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.08), postMat);
  plug.position.set(0.6, 0.85, 0);
  group.add(plug);
  return group;
}

/** 露营地标记：一块空地、石圈、原木长凳与木牌 */
function buildCampSpotMarker(spot: CampSpot): THREE.Group {
  const group = new THREE.Group();
  group.position.set(spot.x, 0, spot.z);
  const clearing = new THREE.Mesh(
    new THREE.CircleGeometry(3.6, 24),
    new THREE.MeshStandardMaterial({ color: 0x3a3328, roughness: 1 }),
  );
  clearing.rotation.x = -Math.PI / 2;
  clearing.position.y = 0.012;
  group.add(clearing);
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x4a4640, roughness: 1 });
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), stoneMat);
    stone.scale.set(1.2, 0.7, 1);
    stone.position.set(Math.cos(angle) * 0.55, 0.07, Math.sin(angle) * 0.55);
    group.add(stone);
  }
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4b3422, roughness: 0.95 });
  for (const [lx, lz, rot] of [
    [1.5, 0.6, 0.6],
    [-1.4, 0.9, -0.5],
  ] as const) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 1.25, 10), woodMat);
    log.rotation.z = Math.PI / 2;
    log.rotation.y = rot;
    log.position.set(lx, 0.16, lz);
    group.add(log);
  }
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.3, 8), woodMat);
  post.position.set(-2.1, 0.65, -1.5);
  group.add(post);
  const sign = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.32, 0.06), woodMat);
  sign.position.set(-2.1, 1.25, -1.5);
  sign.rotation.y = 0.5;
  group.add(sign);
  return group;
}

/** 小屋旁的木质瞭望塔：四脚支架、平台、护栏、梯子与尖顶，夜里挂一盏暖灯 */
function buildWatchtower(): THREE.Group {
  const group = new THREE.Group();
  const towerWood = new THREE.MeshStandardMaterial({ color: 0x5c4128, roughness: 0.9 });
  const towerDark = new THREE.MeshStandardMaterial({ color: 0x3d2c1c, roughness: 0.95 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.9 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x6b4d30, roughness: 0.88 });
  const platformY = 3.6;

  // 四根立柱
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, platformY, 0.2), towerWood);
      leg.position.set(sx * 1.05, platformY / 2, sz * 1.05);
      group.add(leg);
    }
  }

  // 四面交叉斜撑
  for (const [ax, az, bx, bz] of [
    [-1.05, -1.05, 1.05, 1.05],
    [1.05, -1.05, -1.05, 1.05],
    [-1.05, 1.05, 1.05, -1.05],
    [1.05, 1.05, -1.05, -1.05],
  ] as const) {
    const brace = strut(
      new THREE.Vector3(ax, 0.25, az),
      new THREE.Vector3(bx, platformY - 0.35, bz),
      0.06,
      towerDark,
    );
    group.add(brace);
  }
  // 中层横梁
  for (const [x, z, w, d] of [
    [0, 1.05, 2.3, 0.12],
    [0, -1.05, 2.3, 0.12],
    [1.05, 0, 0.12, 2.3],
    [-1.05, 0, 0.12, 2.3],
  ] as const) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), towerWood);
    beam.position.set(x, 1.9, z);
    group.add(beam);
  }

  // 平台与护栏
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.16, 2.8), deckMat);
  deck.position.y = platformY;
  group.add(deck);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const railPost = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.05, 0.11), towerWood);
      railPost.position.set(sx * 1.24, platformY + 0.55, sz * 1.24);
      group.add(railPost);
    }
  }
  for (const [x, z, w, d] of [
    [0, 1.24, 2.6, 0.08],
    [0, -1.24, 2.6, 0.08],
    [1.24, 0, 0.08, 2.6],
    [-1.24, 0, 0.08, 2.6],
  ] as const) {
    for (const h of [0.55, 0.98]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, d), towerWood);
      rail.position.set(x, platformY + h, z);
      group.add(rail);
    }
  }

  // 四坡尖顶
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.15, 1.25, 4), roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = platformY + 2.15;
  group.add(roof);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.8, 0.1), towerWood);
      post.position.set(sx * 1.24, platformY + 1.4, sz * 1.24);
      group.add(post);
    }
  }

  // 朝向营地的木梯
  const ladderX = 1.08;
  for (const lz of [-0.28, 0.28]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, platformY + 0.15, 0.08), towerDark);
    rail.position.set(ladderX, (platformY + 0.15) / 2, lz);
    group.add(rail);
  }
  for (let i = 0; i < 9; i += 1) {
    const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.56, 6), towerWood);
    rung.rotation.x = Math.PI / 2;
    rung.position.set(ladderX, 0.32 + i * 0.4, 0);
    group.add(rung);
  }

  // 平台下的暖色营灯
  const lantern = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffc98a }),
  );
  lantern.position.set(0, platformY - 0.45, 0);
  group.add(lantern);
  const lanternLight = new THREE.PointLight(0xffb066, 3.2, 11, 2);
  lanternLight.position.set(0, platformY - 0.35, 0);
  group.add(lanternLight);

  return group;
}

/** 沙丘：场地外围一圈低矮的沙丘轮廓 */
function buildDunes(count = 16): THREE.Group {
  const group = new THREE.Group();
  const geometry = new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  const material = new THREE.MeshStandardMaterial({ color: 0x9a805a, roughness: 1 });

  let seed = 66_217;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + random() * 0.25;
    const distance = 24 + random() * 16;
    const mesh = new THREE.Mesh(geometry, material);
    const width = 5 + random() * 7;
    mesh.position.set(Math.cos(angle) * distance, -0.15, Math.sin(angle) * distance);
    mesh.scale.set(width, 0.8 + random() * 1.3, width * (0.45 + random() * 0.3));
    mesh.rotation.y = angle + Math.PI / 2 + (random() - 0.5) * 0.6;
    group.add(mesh);
  }
  return group;
}

/** 散落在苔原上的砾石堆 */
function buildBoulders(count = 70, color = 0x707478): THREE.InstancedMesh {
  const geometry = new THREE.DodecahedronGeometry(0.55, 0);
  geometry.scale(1, 0.62, 0.86);
  const material = new THREE.MeshStandardMaterial({ color, roughness: 0.95 });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.frustumCulled = false;

  let seed = 8_137;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3();

  let placed = 0;
  let guard = 0;
  while (placed < count && guard < count * 8) {
    guard += 1;
    const angle = random() * Math.PI * 2;
    const distance = 4 + Math.sqrt(random()) * 31;
    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;
    if (x > -12 && x < -5 && z > 5.5 && z < 11) continue;

    position.set(x, 0.12 + random() * 0.1, z);
    quaternion.setFromEuler(
      new THREE.Euler(random() * 0.6, random() * Math.PI * 2, random() * 0.6),
    );
    const size = 0.35 + random() * 1.1;
    scale.set(size, size * (0.6 + random() * 0.6), size);
    matrix.compose(position, quaternion, scale);
    mesh.setMatrixAt(placed, matrix);
    placed += 1;
  }
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

/** 草丛贴图：透明底上画几片草叶，用于实例化草丛。 */
function makeGrassTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    let seed = 7_711;
    const random = () => {
      seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
      return seed / 2_147_483_648;
    };
    for (let i = 0; i < 22; i += 1) {
      const x = 14 + random() * 100;
      const height = 40 + random() * 78;
      const lean = (random() - 0.5) * 30;
      const shade = 0.55 + random() * 0.45;
      ctx.strokeStyle = `rgba(${150 * shade}, ${168 * shade}, ${108 * shade}, 0.95)`;
      ctx.lineWidth = 1.6 + random() * 1.6;
      ctx.beginPath();
      ctx.moveTo(x, size);
      ctx.quadraticCurveTo(x + lean * 0.3, size - height * 0.6, x + lean, size - height);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** 撒在场地上的草，用实例化，一次 draw call。 */
function buildGrass(count = 25000): THREE.InstancedMesh {
  const geometry = new THREE.PlaneGeometry(0.26, 0.2);
  geometry.translate(0, 0.1, 0);
  const material = new THREE.MeshStandardMaterial({
    map: makeGrassTexture(),
    transparent: false,
    alphaTest: 0.4,
    side: THREE.DoubleSide,
    roughness: 1,
    color: 0xc8d2aa,
  });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.frustumCulled = false;

  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3();

  let seed = 4_231;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  let placed = 0;
  let guard = 0;
  while (placed < count && guard < count * 6) {
    guard += 1;
    const angle = random() * Math.PI * 2;
    // 越靠近营地草越密，远处逐渐稀疏，避免把实例全撒在看不见的地方
    const radius = 2.4 + random() * random() * 620;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    // 避开房子
    if (x > -11.6 && x < -5.4 && z > 5.4 && z < 11) continue;

    position.set(x, 0, z);
    quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), random() * Math.PI * 2);
    const size = 0.7 + random() * 0.9;
    scale.set(size, size * (0.8 + random() * 0.6), size);
    matrix.compose(position, quaternion, scale);
    mesh.setMatrixAt(placed, matrix);
    placed += 1;
  }
  mesh.count = placed;
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

/** 三层叠起来的针叶树剪影，比单个细锥更像远处成片的树林 */
function makeConiferGeometry(): THREE.BufferGeometry {
  const tiers = [
    { radius: 1.0, height: 2.9, y: 0 },
    { radius: 0.78, height: 2.5, y: 1.35 },
    { radius: 0.5, height: 2.2, y: 2.8 },
  ];
  const positions: number[] = [];
  for (const tier of tiers) {
    const cone = new THREE.ConeGeometry(tier.radius, tier.height, 7, 1, false);
    cone.translate(0, tier.y + tier.height / 2, 0);
    const attr = cone.getAttribute('position');
    for (let i = 0; i < attr.count; i += 1) {
      positions.push(attr.getX(i), attr.getY(i), attr.getZ(i));
    }
    cone.dispose();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
}

/** 地平线附近的针叶树剪影，让远山不只是空山。 */
function buildTreeLine(count = 160, radiusBase = 168, radiusSpread = 48): THREE.InstancedMesh {
  const geometry = makeConiferGeometry();
  const material = new THREE.MeshBasicMaterial({ color: 0x060a10 });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.frustumCulled = false;

  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3();

  let seed = 90_217;
  const random = () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };

  for (let i = 0; i < count; i += 1) {
    const angle = random() * Math.PI * 2;
    const radius = radiusBase + random() * radiusSpread;
    const size = 4.0 + random() * 4.0;
    const heightScale = size * (0.85 + random() * 0.75);
    position.set(
      Math.cos(angle) * radius,
      -0.15,
      Math.sin(angle) * radius,
    );
    quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), random() * Math.PI * 2);
    scale.set(size, heightScale, size);
    matrix.compose(position, quaternion, scale);
    mesh.setMatrixAt(i, matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

/** 第一人称手里的手电筒：模型 + 聚光灯，位置相对相机。 */
export function createFlashlight(): {
  group: THREE.Group;
  spot: THREE.SpotLight;
  lens: THREE.Mesh;
} {
  const group = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.03, 0.2, 14),
    new THREE.MeshStandardMaterial({ color: 0x23272e, roughness: 0.45, metalness: 0.75 }),
  );
  body.rotation.x = Math.PI / 2;
  group.add(body);

  const head = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.028, 0.055, 16),
    new THREE.MeshStandardMaterial({ color: 0x30363f, roughness: 0.35, metalness: 0.85 }),
  );
  head.rotation.x = Math.PI / 2;
  head.position.z = -0.115;
  group.add(head);

  const lens = new THREE.Mesh(
    new THREE.CircleGeometry(0.034, 16),
    new THREE.MeshBasicMaterial({ color: 0xfff2d6 }),
  );
  lens.position.z = -0.143;
  lens.rotation.y = Math.PI;
  group.add(lens);

  group.position.set(0.27, -0.25, -0.45);
  group.rotation.set(0.05, -0.1, 0);

  const spot = new THREE.SpotLight(0xffe8c8, 0, 38, 0.62, 0.6, 1.6);
  spot.position.set(0.27, -0.2, -0.44);
  spot.target.position.set(0, -1.1, -6);

  return { group, spot, lens };
}

/** 观测点：地面、望远镜、星图桌、社团公告板、观测笔记本。 */
export function buildWorld(theme: WorldTheme = 'lijiang'): World {
  const group = new THREE.Group();
  const greenland = theme === 'greenland';
  const desert = theme === 'desert';
  const meadow = theme === 'cherrysprings';
  const volcanic = theme === 'maunakea';

  const groundTexture = desert
    ? makeDesertTexture()
    : greenland
      ? makeTundraTexture()
      : volcanic
        ? makeVolcanicTexture()
        : makeGroundTexture();
  groundTexture.wrapS = THREE.RepeatWrapping;
  groundTexture.wrapT = THREE.RepeatWrapping;
  const groundRepeat = desert || greenland || volcanic ? 1560 : 1900;
  groundTexture.repeat.set(groundRepeat, groundRepeat);
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(2400, 128),
    new THREE.MeshStandardMaterial({
      color: desert
        ? 0xd9c29e
        : greenland
          ? 0xc3c8c5
          : volcanic
            ? 0x9a8c80
            : meadow
              ? 0x9fb08c
              : 0xbfc4b0,
      map: groundTexture,
      bumpMap: groundTexture,
      bumpScale: 0.05,
      roughness: 1,
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  group.add(ground);

  // 边界暗示：一圈很淡的踩踏痕迹，而不是一块色块
  const boundary = new THREE.Mesh(
    new THREE.RingGeometry(FIELD_RADIUS - 0.15, FIELD_RADIUS + 0.1, 160),
    new THREE.MeshBasicMaterial({
      color: desert ? 0x7a6646 : volcanic ? 0x6e6258 : 0x3a4038,
      transparent: true,
      opacity: 0.22,
    }),
  );
  boundary.rotation.x = -Math.PI / 2;
  boundary.position.y = 0.006;
  group.add(boundary);

  // 两层山脊，远的更暗，形成剪影层次；观测范围扩大后山脊也推到远处
  const farRidge = desert
    ? buildRidge(2200, 124, 0x2c2419)
    : greenland
      ? buildRidge(2200, 268, 0x1b2733)
      : volcanic
        ? buildRidge(2200, 107, 0x15110f)
        : meadow
          ? buildRidge(2200, 76, 0x0b1420)
          : buildRidge(2200, 169, 0x070b13);
  const nearRidge = desert
    ? buildRidge(1500, 57, 0x3c3021)
    : greenland
      ? buildRidge(1500, 117, 0x273543)
      : volcanic
        ? buildRidge(1500, 47, 0x1e1714)
        : meadow
          ? buildRidge(1500, 33, 0x101a22)
          : buildRidge(1500, 70, 0x0a1018);
  group.add(farRidge, nearRidge);

  if (greenland) {
    // 北极苔原：没有草和树，只有残雪与砾石
    group.add(buildSnowFields(), buildBoulders());
  } else if (desert) {
    // 荒漠：沙丘、砾石，没有草也没有树
    group.add(buildDunes(), buildBoulders(90, 0x8a7258));
  } else if (volcanic) {
    // 冒纳凯阿火山顶：火山渣、砾石、零星残雪与远处天文台圆顶
    group.add(buildSnowFields(22), buildBoulders(90, 0x3a3029), buildObservatoryDomes());
  } else {
    group.add(buildGrass(meadow ? 28000 : 25000));
    if (meadow) {
      // 缓坡草丘：让开阔草甸的轮廓像乡间牧场
      const hillMaterial = new THREE.MeshStandardMaterial({ color: 0x26361f, roughness: 1 });
      const hill = new THREE.Mesh(
        new THREE.SphereGeometry(200, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2),
        hillMaterial,
      );
      hill.position.set(880, -5, -280);
      hill.scale.y = 0.13;
      group.add(hill);
    }
  }
  const treeLine =
    greenland || desert || volcanic
      ? null
      : meadow
        ? buildTreeLine(1050, 640, 130)
        : buildTreeLine(900, 650, 120);
  if (treeLine) group.add(treeLine);

  const obstacles: Obstacle[] = [];
  const rigs = new Map<string, TelescopeRig>();
  const rigObstacles = new Map<string, Obstacle>();
  const assemblyTimers = new Map<string, number>();

  const applyRigStage = (rig: TelescopeRig): void => {
    // 道布森的底座就是“脚架”，一开始就立在地上
    rig.parts.mount.visible = rig.spec.type === 'dob' || rig.stage >= 1;
    rig.parts.counterweight.visible = rig.stage >= 2;
    rig.parts.weights.visible = rig.stage >= 2;
    rig.parts.tube.visible = rig.stage >= 3;
    rig.parts.finder.visible = rig.stage >= 4;
    rig.parts.eyepiece.visible = rig.stage >= 5;
    rig.parts.laser.visible = rig.stage >= 6;
  };

  /** 装配动画的节奏：赤道仪 → 配重杆 → 配重块 → 镜筒 → 寻星镜 → 目镜 → 激光 */
  const assemblyStarts = [0.15, 0.85, 1.25, 1.75, 2.7, 3.15, 3.6];
  const stepDuration = 0.55;
  const assemblyTotal = assemblyStarts[assemblyStarts.length - 1] + stepDuration + 0.4;

  /** 在玩家放下的位置立起一台望远镜（三脚架展开，其余部件随后装） */
  const addTelescope = (
    spec: TelescopeSpec,
    x: number,
    z: number,
    rotation: number,
  ): TelescopeRig => {
    const model = buildTelescopeModel(spec);
    const rigGroup = new THREE.Group();
    rigGroup.position.set(x, 0, z);
    rigGroup.rotation.y = rotation;
    rigGroup.add(model.group);
    group.add(rigGroup);

    const rig: TelescopeRig = {
      id: spec.id,
      spec,
      group: rigGroup,
      parts: model.parts,
      stage: 0,
      x,
      z,
      assembling: false,
      setAim(yawDeg: number, pitchDeg: number): void {
        // 镜筒绕赤道仪头部转，位置补偿保证支点不挪
        const localYaw = THREE.MathUtils.degToRad(yawDeg) - this.group.rotation.y;
        const pitch = THREE.MathUtils.degToRad(pitchDeg);
        const pivot = new THREE.Vector3(0, this.parts.pivotY, 0);
        for (const part of [this.parts.tube, this.parts.finder]) {
          part.rotation.order = 'YXZ';
          part.rotation.set(pitch, localYaw, 0);
          const swing = pivot.clone().applyEuler(part.rotation);
          part.position.set(pivot.x - swing.x, pivot.y - swing.y, pivot.z - swing.z);
        }
      },
      startAssembly(): void {
        this.assembling = true;
        this.stage = 0;
        applyRigStage(this);
        for (const part of [
          this.parts.mount,
          this.parts.counterweight,
          this.parts.weights,
          this.parts.tube,
          this.parts.finder,
          this.parts.eyepiece,
          this.parts.laser,
        ]) {
          part.scale.setScalar(1);
          part.position.set(
            Number(part.userData.baseX ?? 0),
            Number(part.userData.baseY ?? 0),
            Number(part.userData.baseZ ?? 0),
          );
          part.rotation.y = Number(part.userData.baseRotY ?? 0);
        }
        assemblyTimers.set(this.id, 0);
      },
    };
    rigs.set(spec.id, rig);
    const obstacle: Obstacle = { x, z, radius: 0.9 };
    obstacles.push(obstacle);
    rigObstacles.set(spec.id, obstacle);
    applyRigStage(rig);
    return rig;
  };

  const removeTelescope = (id: string): void => {
    const rig = rigs.get(id);
    if (!rig) return;
    group.remove(rig.group);
    rig.group.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.geometry.dispose();
      const material = child.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else material.dispose();
    });
    rigs.delete(id);
    assemblyTimers.delete(id);
    const obstacle = rigObstacles.get(id);
    if (obstacle) {
      const index = obstacles.indexOf(obstacle);
      if (index >= 0) obstacles.splice(index, 1);
      rigObstacles.delete(id);
    }
  };

  // 星图桌
  const table = new THREE.Group();
  table.position.set(3.1, 0, 2.2);
  const tabletop = box(1.35, 0.07, 0.95, WOOD);
  tabletop.position.y = 0.76;
  table.add(tabletop);
  for (const sx of [-0.55, 0.55]) {
    for (const sz of [-0.35, 0.35]) {
      const leg = box(0.07, 0.76, 0.07, WOOD);
      leg.position.set(sx, 0.38, sz);
      table.add(leg);
    }
  }
  const chart = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 0.72),
    new THREE.MeshBasicMaterial({ color: 0x6a5a50, transparent: true, opacity: 0.9 }),
  );
  chart.rotation.x = -Math.PI / 2;
  chart.position.set(0, 0.805, 0);
  table.add(chart);
  const lantern = new THREE.PointLight(0xff3b2f, 6.5, 8, 2);
  lantern.position.set(0.35, 1.05, -0.2);
  table.add(lantern);
  const lanternBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xff5a48 }),
  );
  lanternBody.position.copy(lantern.position);
  table.add(lanternBody);
  group.add(table);

  // 小屋：野外能看见房子，推门可以回到室内
  const house = new THREE.Group();
  house.position.set(-8.6, 0, 8.2);
  const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x33373f, roughness: 0.95 });
  const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x1d2026, roughness: 0.9 });
  const halfW = 2.6;
  const halfD = 2.2;
  const wallH = 2.9;

  // 左右两面长墙
  for (const z of [-halfD, halfD]) {
    const panel = box(halfW * 2, wallH, 0.12, wallMaterial);
    panel.position.set(0, wallH / 2, z);
    house.add(panel);
  }
  // 后墙
  const backWall = box(0.12, wallH, halfD * 2, wallMaterial);
  backWall.position.set(-halfW, wallH / 2, 0);
  house.add(backWall);
  // 前墙：留出门洞
  const doorHalf = 0.55;
  const sideLength = halfD - doorHalf;
  for (const sign of [-1, 1]) {
    const panel = box(0.12, wallH, sideLength, wallMaterial);
    panel.position.set(halfW, wallH / 2, sign * (halfD - sideLength / 2));
    house.add(panel);
  }
  const header = box(0.12, wallH - 2.1, 1.1, wallMaterial);
  header.position.set(halfW, 2.1 + (wallH - 2.1) / 2, 0);
  house.add(header);

  // 门
  const doorPanel = box(0.08, 2.06, 1.04, WOOD);
  doorPanel.position.set(halfW + 0.02, 1.03, 0);
  house.add(doorPanel);
  const doorFrame = box(0.1, 0.1, 1.24, WOOD);
  doorFrame.position.set(halfW + 0.04, 2.12, 0);
  house.add(doorFrame);

  // 屋顶
  const roofAngle = THREE.MathUtils.degToRad(34);
  for (const side of [-1, 1]) {
    const slope = box(halfW * 2 + 0.5, 0.12, halfD / Math.cos(roofAngle) + 0.3, roofMaterial);
    slope.position.set(0, wallH + 0.62, (side * halfD) / 2);
    slope.rotation.x = side * roofAngle;
    house.add(slope);
  }

  // 门里透出来的暖光，夜里远远就能看见
  const porchLight = new THREE.PointLight(0xffb066, 6, 9, 2);
  porchLight.position.set(halfW - 0.1, 1.7, 0);
  house.add(porchLight);
  const porchLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffc98a }),
  );
  porchLamp.position.set(halfW - 0.1, 2.2, 0);
  house.add(porchLamp);

  // 一扇透着灯的窗
  const windowGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9, 0.7),
    new THREE.MeshBasicMaterial({ color: 0x8a5a34 }),
  );
  windowGlow.position.set(0.9, 1.75, halfD + 0.03);
  house.add(windowGlow);
  group.add(house);

  // 小屋旁的木质瞭望塔
  const watchtower = buildWatchtower();
  watchtower.position.set(-3.6, 0, 12.4);
  watchtower.rotation.y = -0.35;
  group.add(watchtower);

  // 几块石头，纯装饰，提供空间参照
  const rockMaterial = new THREE.MeshStandardMaterial({
    color: desert ? 0x5a4634 : 0x1b232e,
    roughness: 1,
  });
  const rockPositions: Array<[number, number, number, number]> = [
    [7.5, 0.25, -4.5, 0.5],
    [-8.2, 0.3, -2.4, 0.62],
    [5.4, 0.2, 8.4, 0.4],
    [-4.6, 0.22, 7.8, 0.46],
    [10.4, 0.35, 3.2, 0.7],
  ];
  for (const [x, y, z, scale] of rockPositions) {
    const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(scale, 0), rockMaterial);
    rock.position.set(x, y * 0.6, z);
    rock.rotation.set(x, z, y);
    rock.scale.y = 0.65;
    group.add(rock);
  }

  // 铝箱：按 3 放在脚边，打开盖子露出里面的泡棉与镜筒槽
  const caseGroup = new THREE.Group();
  const caseAlloy = new THREE.MeshStandardMaterial({ color: 0xb6bcc4, roughness: 0.34, metalness: 0.7 });
  const caseEdge = new THREE.MeshStandardMaterial({ color: 0x6f767f, roughness: 0.45, metalness: 0.8 });
  const caseFoam = new THREE.MeshStandardMaterial({ color: 0x1a1d23, roughness: 1 });
  const caseCut = new THREE.MeshStandardMaterial({ color: 0x080a0d, roughness: 1 });

  const shell = box(0.92, 0.28, 0.58, caseAlloy);
  shell.position.y = 0.14;
  caseGroup.add(shell);
  const rim = box(0.95, 0.04, 0.61, caseEdge);
  rim.position.y = 0.29;
  caseGroup.add(rim);
  const inner = box(0.86, 0.05, 0.52, caseFoam);
  inner.position.y = 0.275;
  caseGroup.add(inner);

  // 泡棉里的镜筒、赤道仪与目镜槽
  const slots: Array<[number, number, number, number]> = [
    [0.62, 0.14, -0.1, 0.01],
    [0.26, 0.2, 0.17, 0.015],
    [0.1, 0.1, -0.2, 0.16],
  ];
  for (const [w, d, x, z] of slots) {
    const cut = box(w, 0.035, d, caseCut);
    cut.position.set(x, 0.287, z);
    caseGroup.add(cut);
  }
  for (const z of [-0.29, 0.29]) {
    const foot = box(0.8, 0.035, 0.05, caseEdge);
    foot.position.set(0, 0.018, z);
    caseGroup.add(foot);
  }
  for (const x of [-0.28, 0.28]) {
    const latch = box(0.1, 0.075, 0.03, caseEdge);
    latch.position.set(x, 0.255, 0.3);
    caseGroup.add(latch);
  }

  // 向上翻开的盖子，内侧也贴泡棉
  const lid = new THREE.Group();
  lid.position.set(0, 0.3, -0.29);
  const lidPanel = box(0.92, 0.055, 0.58, caseAlloy);
  lidPanel.position.z = 0.29;
  lid.add(lidPanel);
  const lidFoam = box(0.84, 0.03, 0.5, caseFoam);
  lidFoam.position.set(0, 0.04, 0.29);
  lid.add(lidFoam);
  lid.rotation.x = -1.62;
  caseGroup.add(lid);

  caseGroup.visible = false;
  group.add(caseGroup);

  const showCase = (at: CasePlacement): void => {
    caseGroup.position.set(at.x, 0, at.z);
    caseGroup.rotation.y = at.rotation;
    caseGroup.visible = true;
  };
  const hideCase = (): void => {
    caseGroup.visible = false;
  };


  // 三脚架上的相机：每台买回来的相机都单独架一个三脚架
  const cameraRigGroup = (spot: { x: number; z: number; rotation: number }): THREE.Group => {
    const rigGroup = new THREE.Group();
    rigGroup.position.set(spot.x, 0, spot.z);
    rigGroup.rotation.y = spot.rotation;
    for (let i = 0; i < 3; i += 1) {
      const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const foot = new THREE.Vector3(Math.cos(angle) * 0.42, 0, Math.sin(angle) * 0.42);
      rigGroup.add(strut(new THREE.Vector3(0, 1.04, 0), foot, 0.017, METAL));
    }
    const ballHead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), DARK_METAL);
    ballHead.position.y = 1.06;
    rigGroup.add(ballHead);
    const cameraBody = new THREE.Group();
    cameraBody.position.set(0, 1.14, 0);
    cameraBody.rotation.x = -0.75;
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.13, 0.1), DARK_METAL);
    cameraBody.add(body);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.052, 0.17, 16), DARK_METAL);
    lens.rotation.x = Math.PI / 2;
    lens.position.z = -0.13;
    cameraBody.add(lens);
    const lensGlass = new THREE.Mesh(
      new THREE.CircleGeometry(0.042, 16),
      new THREE.MeshBasicMaterial({ color: 0x2a4a6a }),
    );
    lensGlass.position.set(0, 0, -0.216);
    lensGlass.rotation.y = Math.PI;
    cameraBody.add(lensGlass);
    rigGroup.add(cameraBody);
    return rigGroup;
  };

  // 相机上方的状态指示灯（多台相机共用一张贴图）
  const alertCanvas = document.createElement('canvas');
  alertCanvas.width = 64;
  alertCanvas.height = 64;
  const alertCtx = alertCanvas.getContext('2d');
  if (alertCtx) {
    const gradient = alertCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 90, 70, 1)');
    gradient.addColorStop(0.35, 'rgba(255, 60, 45, 0.8)');
    gradient.addColorStop(0.7, 'rgba(220, 30, 20, 0.22)');
    gradient.addColorStop(1, 'rgba(200, 20, 10, 0)');
    alertCtx.fillStyle = gradient;
    alertCtx.fillRect(0, 0, 64, 64);
  }
  const alertTexture = new THREE.CanvasTexture(alertCanvas);
  alertTexture.colorSpace = THREE.SRGBColorSpace;

  const cameraUnits = new Map<
    string,
    CameraRigView & {
      sprite: THREE.Sprite;
      material: THREE.SpriteMaterial;
      obstacle: { x: number; z: number; radius: number };
      mode: 'off' | 'busy' | 'ready';
    }
  >();
  const usedCameraSpots = new Set<number>();

  const addCameraRig = (id: string): CameraRigView => {
    let index = CAMERA_SPOTS.findIndex((_, i) => !usedCameraSpots.has(i));
    if (index < 0) index = 0;
    usedCameraSpots.add(index);
    const spot = CAMERA_SPOTS[index];
    const rigGroup = cameraRigGroup(spot);
    group.add(rigGroup);

    const material = new THREE.SpriteMaterial({
      map: alertTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sprite = new THREE.Sprite(material);
    sprite.position.set(spot.x, 2.42, spot.z);
    sprite.scale.setScalar(0.24);
    sprite.visible = false;
    group.add(sprite);

    const obstacle = { x: spot.x, z: spot.z, radius: 0.6 };
    obstacles.push(obstacle);

    const unit = {
      id,
      group: rigGroup,
      x: spot.x,
      z: spot.z,
      rotation: spot.rotation,
      sprite,
      material,
      obstacle,
      mode: 'off' as const,
    };
    cameraUnits.set(id, unit);
    return unit;
  };

  /** 旅行前把场地上所有相机三脚架收走，并释放它们独有的显存资源 */
  const resetCameraRigs = (): void => {
    const sharedMaterials = new Set<THREE.Material>([METAL, DARK_METAL]);
    for (const unit of cameraUnits.values()) {
      unit.group.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        child.geometry.dispose();
        const materials = Array.isArray(child.material) ? child.material : [child.material];
        for (const material of materials) {
          if (!sharedMaterials.has(material)) material.dispose();
        }
      });
      group.remove(unit.group);
      group.remove(unit.sprite);
      // 状态灯贴图是各相机共用的，只释放各自的 SpriteMaterial
      unit.material.dispose();
      const index = obstacles.indexOf(unit.obstacle);
      if (index >= 0) obstacles.splice(index, 1);
    }
    cameraUnits.clear();
    usedCameraSpots.clear();
  };

  const setCameraAlert = (id: string, value: 'off' | 'busy' | 'ready'): void => {
    const unit = cameraUnits.get(id);
    if (!unit) return;
    unit.mode = value;
    unit.sprite.visible = value !== 'off';
  };

  const ambient = new THREE.AmbientLight(0x4a1c18, 0.7);
  group.add(ambient);
  const moonlight = new THREE.DirectionalLight(0x2e3c58, 0.35);
  moonlight.position.set(-30, 40, -20);
  group.add(moonlight);

  // 白昼的太阳光，方向跟着真实太阳走
  const daylightLight = new THREE.DirectionalLight(0xfff2de, 0);
  group.add(daylightLight);

  const ambientNight = new THREE.Color(0x4a1c18);
  const ambientDay = new THREE.Color(0xdfe8f2);
  const farNight = new THREE.Color(
    desert ? 0x2c2419 : greenland ? 0x1b2733 : volcanic ? 0x15110f : 0x070b13,
  );
  const farDay = new THREE.Color(
    desert ? 0x9a8468 : greenland ? 0xa7bccd : volcanic ? 0x7a6a5c : 0x63768c,
  );
  const nearNight = new THREE.Color(
    desert ? 0x3c3021 : greenland ? 0x273543 : volcanic ? 0x1e1714 : 0x0a1018,
  );
  const nearDay = new THREE.Color(
    desert ? 0xb59a78 : greenland ? 0xbfd0dc : volcanic ? 0x8c7a68 : 0x77858f,
  );
  const treeNight = new THREE.Color(0x060a10);
  const treeDay = new THREE.Color(0x33452f);

  const farMaterial = farRidge.material as THREE.MeshBasicMaterial;
  const nearMaterial = nearRidge.material as THREE.MeshBasicMaterial;
  const treeMaterial = treeLine ? (treeLine.material as THREE.MeshBasicMaterial) : null;

  const setDaylight = (strength: number, sunAltitude: number, sunAzimuth: number): void => {
    const clamped = Math.max(0, Math.min(1, strength));
    const altitude = sunAltitude * DEG;
    const azimuth = sunAzimuth * DEG;
    const cosAltitude = Math.max(0.1, Math.cos(altitude));
    daylightLight.position.set(
      Math.sin(azimuth) * cosAltitude * 70,
      Math.max(0.12, Math.sin(altitude)) * 70 + 8,
      -Math.cos(azimuth) * cosAltitude * 70,
    );
    daylightLight.intensity = clamped * 2.8;

    // 夜里靠月光和红灯，白天让太阳接管
    moonlight.intensity = 0.35 * (1 - clamped);
    ambient.intensity = 0.7 + clamped * 0.75;
    ambient.color.copy(ambientNight).lerp(ambientDay, clamped);
    farMaterial.color.copy(farNight).lerp(farDay, clamped);
    nearMaterial.color.copy(nearNight).lerp(nearDay, clamped);
    if (treeMaterial) treeMaterial.color.copy(treeNight).lerp(treeDay, clamped);
  };

  // 观星用的红光头灯，位置由主循环跟随相机更新
  const headlamp = new THREE.PointLight(0xff4136, 4.2, 9, 2);
  headlamp.position.set(0, 1.7, 5);
  group.add(headlamp);

  obstacles.push({ x: 3.1, z: 2.2, radius: 0.95 });

  // 充电桩与周边露营地标记
  const chargerPost = buildChargerPost();
  chargerPost.position.set(4.2, 0, 13.5);
  group.add(chargerPost);
  obstacles.push({ x: 4.2, z: 13.5, radius: 0.5 });
  for (const spot of CAMP_SPOTS[theme] ?? []) {
    group.add(buildCampSpotMarker(spot));
    obstacles.push({ x: spot.x, z: spot.z, radius: 0.85 });
  }

  const boxes: BoxObstacle[] = [
    { minX: -11.2, maxX: -6.0, minZ: 6.0, maxZ: 10.4 },
    { minX: -4.9, maxX: -2.3, minZ: 11.1, maxZ: 13.7 },
  ];

  const setRigStage = (id: string, stage: number): void => {
    const rig = rigs.get(id);
    if (!rig) return;
    rig.stage = stage;
    applyRigStage(rig);
  };

  return {
    group,
    obstacles,
    boxes,
    headlamp,
    addCameraRig,
    addTelescope,
    removeTelescope,
    showCase,
    hideCase,
    setRigStage,
    setCameraAlert,
    resetCameraRigs,
    setDaylight,
    update(elapsed: number, dt: number): void {
      // 灯火轻微摇曳，夜里看起来更真实
      lantern.intensity = 6.2 + Math.sin(elapsed * 7.3) * 0.35 + Math.sin(elapsed * 2.1) * 0.2;

      for (const unit of cameraUnits.values()) {
        if (unit.mode === 'busy') {
          unit.material.opacity = 0.22 + 0.2 * Math.sin(elapsed * 2.4);
          unit.sprite.scale.setScalar(0.2);
        } else if (unit.mode === 'ready') {
          unit.material.opacity = 0.72 + 0.28 * Math.sin(elapsed * 5.4);
          unit.sprite.scale.setScalar(0.3);
        }
      }

      // 自动装配动画：部件依次落位，配重滑入、目镜拧上、激光点亮
      for (const rig of rigs.values()) {
        if (!rig.assembling) continue;
        const time = (assemblyTimers.get(rig.id) ?? 0) + dt;
        assemblyTimers.set(rig.id, time);
        const parts = [
          rig.parts.mount,
          rig.parts.counterweight,
          rig.parts.weights,
          rig.parts.tube,
          rig.parts.finder,
          rig.parts.eyepiece,
          rig.parts.laser,
        ];

        parts.forEach((part, index) => {
          const start = assemblyStarts[index];
          const dobBase = index === 0 && rig.spec.type === 'dob';
          const baseX = Number(part.userData.baseX ?? 0);
          const baseY = Number(part.userData.baseY ?? 0);
          const baseZ = Number(part.userData.baseZ ?? 0);
          const baseRotY = Number(part.userData.baseRotY ?? 0);
          if (time < start) {
            // 道布森底座本来就立在地上，不用藏起来
            part.visible = dobBase;
            part.position.set(baseX, baseY, baseZ);
            part.scale.setScalar(1);
            part.rotation.y = baseRotY;
            return;
          }
          const progress = Math.min(1, (time - start) / stepDuration);
          const eased = 1 - Math.pow(1 - progress, 3);
          part.visible = true;

          if (index === 0) {
            // 赤道仪：从上方落下并旋正（道布森底座原地不动）
            if (!dobBase) {
              part.position.y = baseY + (1 - eased) * 0.32;
              part.rotation.y = baseRotY + (1 - eased) * 0.8;
            }
          } else if (index === 1) {
            // 配重杆
            part.position.y = baseY + (1 - eased) * 0.28;
            part.scale.setScalar(0.7 + 0.3 * eased);
          } else if (index === 2) {
            // 配重块
            part.scale.setScalar(0.05 + 0.95 * eased);
          } else if (index === 3) {
            // 镜筒
            part.position.y = baseY + (1 - eased) * 0.36;
            part.scale.setScalar(0.8 + 0.2 * eased);
          } else if (index === 4) {
            // 寻星镜从侧面滑入
            part.position.x = baseX + (1 - eased) * 0.2;
            part.scale.setScalar(0.6 + 0.4 * eased);
          } else {
            // 目镜、激光：原地弹出
            part.scale.setScalar(Math.max(0.02, eased));
          }
        });

        if (time >= assemblyTotal) {
          for (const part of parts) {
            part.position.set(
              Number(part.userData.baseX ?? 0),
              Number(part.userData.baseY ?? 0),
              Number(part.userData.baseZ ?? 0),
            );
            part.rotation.y = Number(part.userData.baseRotY ?? 0);
            part.scale.setScalar(1);
          }
          rig.assembling = false;
          rig.stage = 6;
          applyRigStage(rig);
          assemblyTimers.delete(rig.id);
        }
      }
    },
  };
}
