import * as THREE from 'three';
import type { BoxObstacle, Obstacle } from './player';
import { buildTelescopeModel, STARTER_TELESCOPE, type TelescopeModelParts, type TelescopeSpec } from './telescopes';

export interface World {
  group: THREE.Group;
  obstacles: Obstacle[];
  /** 房子这类矩形障碍 */
  boxes: BoxObstacle[];
  telescope: THREE.Group;
  /** 红光头灯，跟随玩家，模拟观星时保护暗适应的照明 */
  headlamp: THREE.PointLight;
  /** 三脚架上的相机，可以进入相机模式拍星野 */
  cameraRig: THREE.Group;
  /** 换成另一台望远镜 */
  setTelescope(spec: TelescopeSpec): void;
  /** 相机上方的红色指示：关 / 曝光中（呼吸）/ 拍完（常亮） */
  setCameraAlert(mode: 'off' | 'busy' | 'ready'): void;
  /** 按装配进度显示部件：0 只有脚架，1 装上赤道仪与镜筒，2 支配重，3 装寻星镜 */
  setAssemblyStage(stage: number): void;
  update(elapsed: number): void;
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

/** 观测点：地面、望远镜、星图桌、社团公告板、观测笔记本。 */
export function buildWorld(): World {
  const group = new THREE.Group();

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(60, 96),
    new THREE.MeshStandardMaterial({ color: 0x0a1017, roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  group.add(ground);

  // 两层山脊，远的更暗，形成剪影层次
  group.add(buildRidge(54, 4.6, 0x070b13));
  group.add(buildRidge(40, 2.2, 0x0a1018));

  // 站台，让玩家有个中心感和边界暗示
  const pad = new THREE.Mesh(
    new THREE.CircleGeometry(19, 72),
    new THREE.MeshStandardMaterial({ color: 0x111a24, roughness: 1 }),
  );
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = 0.002;
  group.add(pad);

  const telescope = new THREE.Group();
  const initialModel = buildTelescopeModel(STARTER_TELESCOPE);
  let parts: TelescopeModelParts = initialModel.parts;
  telescope.add(initialModel.group);
  group.add(telescope);

  let assemblyStage = 0;
  const applyStage = (): void => {
    parts.mount.visible = assemblyStage >= 1;
    parts.tube.visible = assemblyStage >= 1;
    parts.counterweight.visible = assemblyStage >= 2;
    parts.finder.visible = assemblyStage >= 3;
  };
  applyStage();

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

  // 几块石头，纯装饰，提供空间参照
  const rockMaterial = new THREE.MeshStandardMaterial({ color: 0x1b232e, roughness: 1 });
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

  // 三脚架上的相机
  const cameraRig = new THREE.Group();
  cameraRig.position.set(6.4, 0, -3.4);
  cameraRig.rotation.y = 0.6;
  for (let i = 0; i < 3; i += 1) {
    const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const foot = new THREE.Vector3(Math.cos(angle) * 0.42, 0, Math.sin(angle) * 0.42);
    cameraRig.add(strut(new THREE.Vector3(0, 1.04, 0), foot, 0.017, METAL));
  }
  const ballHead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), DARK_METAL);
  ballHead.position.y = 1.06;
  cameraRig.add(ballHead);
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
  cameraRig.add(cameraBody);
  group.add(cameraRig);

  // 相机上方的状态指示灯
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

  const alertMaterial = new THREE.SpriteMaterial({
    map: alertTexture,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const alertSprite = new THREE.Sprite(alertMaterial);
  alertSprite.position.set(6.4, 2.42, -3.4);
  alertSprite.scale.setScalar(0.24);
  alertSprite.visible = false;
  group.add(alertSprite);

  let alertMode: 'off' | 'busy' | 'ready' = 'off';
  const setCameraAlert = (value: 'off' | 'busy' | 'ready'): void => {
    alertMode = value;
    alertSprite.visible = value !== 'off';
  };

  const ambient = new THREE.AmbientLight(0x4a1c18, 0.7);
  group.add(ambient);
  const moonlight = new THREE.DirectionalLight(0x2e3c58, 0.35);
  moonlight.position.set(-30, 40, -20);
  group.add(moonlight);

  // 观星用的红光头灯，位置由主循环跟随相机更新
  const headlamp = new THREE.PointLight(0xff4136, 4.2, 9, 2);
  headlamp.position.set(0, 1.7, 5);
  group.add(headlamp);

  const obstacles: Obstacle[] = [
    { x: 0, z: 0, radius: 1.0 },
    { x: 3.1, z: 2.2, radius: 0.95 },
    { x: 6.4, z: -3.4, radius: 0.6 },
  ];

  const boxes: BoxObstacle[] = [{ minX: -11.2, maxX: -6.0, minZ: 6.0, maxZ: 10.4 }];

  const setAssemblyStage = (stage: number): void => {
    assemblyStage = stage;
    applyStage();
  };

  const setTelescope = (spec: TelescopeSpec): void => {
    for (const child of [...telescope.children]) {
      telescope.remove(child);
      child.traverse((node) => {
        const mesh = node as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
      });
    }
    const model = buildTelescopeModel(spec);
    parts = model.parts;
    telescope.add(model.group);
    applyStage();
  };

  return {
    group,
    obstacles,
    boxes,
    telescope,
    headlamp,
    cameraRig,
    setTelescope,
    setCameraAlert,
    setAssemblyStage,
    update(elapsed: number): void {
      // 灯火轻微摇曳，夜里看起来更真实
      lantern.intensity = 6.2 + Math.sin(elapsed * 7.3) * 0.35 + Math.sin(elapsed * 2.1) * 0.2;

      if (alertMode === 'busy') {
        alertMaterial.opacity = 0.22 + 0.2 * Math.sin(elapsed * 2.4);
        alertSprite.scale.setScalar(0.2);
      } else if (alertMode === 'ready') {
        alertMaterial.opacity = 0.72 + 0.28 * Math.sin(elapsed * 5.4);
        alertSprite.scale.setScalar(0.3);
      }
    },
  };
}
