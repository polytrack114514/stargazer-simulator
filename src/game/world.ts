import * as THREE from 'three';
import type { BoxObstacle, Obstacle } from './player';

export interface TelescopeParts {
  mount: THREE.Object3D;
  tube: THREE.Object3D;
  counterweight: THREE.Object3D;
  finder: THREE.Object3D;
}

export interface World {
  group: THREE.Group;
  obstacles: Obstacle[];
  /** 房子这类矩形障碍 */
  boxes: BoxObstacle[];
  telescope: THREE.Group;
  parts: TelescopeParts;
  /** 红光头灯，跟随玩家，模拟观星时保护暗适应的照明 */
  headlamp: THREE.PointLight;
  /** 三脚架上的相机，可以进入相机模式拍星野 */
  cameraRig: THREE.Group;
  /** 按装配进度显示部件：0 只有脚架，1 装上赤道仪与镜筒，2 支配重，3 装寻星镜 */
  setAssemblyStage(stage: number): void;
  update(elapsed: number): void;
}

const METAL = new THREE.MeshStandardMaterial({ color: 0x2b3444, roughness: 0.55, metalness: 0.7 });
const DARK_METAL = new THREE.MeshStandardMaterial({ color: 0x151b26, roughness: 0.7, metalness: 0.5 });
const TUBE_PAINT = new THREE.MeshStandardMaterial({ color: 0xdfe6f2, roughness: 0.35, metalness: 0.25 });
const BRASS = new THREE.MeshStandardMaterial({ color: 0xc08a3e, roughness: 0.4, metalness: 0.85 });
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

function buildTelescope(): { group: THREE.Group; parts: TelescopeParts } {
  const group = new THREE.Group();

  // 三脚架：三条腿从顶部圆盘张开到地面
  const apex = new THREE.Vector3(0, 1.02, 0);
  for (let i = 0; i < 3; i += 1) {
    const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const foot = new THREE.Vector3(Math.cos(angle) * 0.66, 0, Math.sin(angle) * 0.66);
    group.add(strut(apex, foot, 0.028, METAL));
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.04, 10), DARK_METAL);
    pad.position.copy(foot).setY(0.02);
    group.add(pad);
  }
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.05, 16), DARK_METAL);
  head.position.set(0, 1.02, 0);
  group.add(head);

  // 赤道仪本体
  const mount = new THREE.Group();
  const body = box(0.16, 0.2, 0.14, METAL);
  body.position.set(0, 1.16, 0);
  mount.add(body);
  const polarAxis = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.26, 12), METAL);
  polarAxis.position.set(0, 1.22, -0.02);
  polarAxis.rotation.x = THREE.MathUtils.degToRad(32);
  mount.add(polarAxis);
  const saddle = box(0.13, 0.07, 0.2, DARK_METAL);
  saddle.position.set(0, 1.28, 0);
  mount.add(saddle);
  group.add(mount);

  // 主镜筒
  const tube = new THREE.Group();
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.86, 24), TUBE_PAINT);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 1.34, 0.02);
  tube.add(barrel);
  const dewShield = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 0.06, 24), DARK_METAL);
  dewShield.rotation.x = Math.PI / 2;
  dewShield.position.set(0, 1.34, -0.44);
  tube.add(dewShield);
  // 镜筒中段的两只抱箍
  for (const z of [-0.16, 0.18]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.014, 8, 24), DARK_METAL);
    ring.position.set(0, 1.34, z);
    tube.add(ring);
  }
  // 调焦座与目镜
  const focuser = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 12), DARK_METAL);
  focuser.rotation.x = Math.PI / 2;
  focuser.position.set(0, 1.34, 0.5);
  tube.add(focuser);
  const eyepiece = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.08, 12), BRASS);
  eyepiece.rotation.x = Math.PI / 2;
  eyepiece.position.set(0, 1.34, 0.6);
  tube.add(eyepiece);
  group.add(tube);

  // 配重
  const counterweight = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.34, 8), METAL);
  bar.position.set(0, 1.05, 0.0);
  bar.rotation.x = THREE.MathUtils.degToRad(32);
  counterweight.add(bar);
  const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.07, 16), DARK_METAL);
  weight.position.set(0, 0.9, 0.14);
  weight.rotation.x = THREE.MathUtils.degToRad(32);
  counterweight.add(weight);
  group.add(counterweight);

  // 寻星镜
  const finder = new THREE.Group();
  const finderBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.26, 12), DARK_METAL);
  finderBarrel.rotation.x = Math.PI / 2;
  finderBarrel.position.set(0.1, 1.46, -0.05);
  finder.add(finderBarrel);
  for (const z of [-0.16, 0.06]) {
    const bracket = box(0.05, 0.12, 0.02, METAL);
    bracket.position.set(0.1, 1.4, z);
    finder.add(bracket);
  }
  group.add(finder);

  return { group, parts: { mount, tube, counterweight, finder } };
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

  const { group: telescope, parts } = buildTelescope();
  group.add(telescope);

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
    parts.mount.visible = stage >= 1;
    parts.tube.visible = stage >= 1;
    parts.counterweight.visible = stage >= 2;
    parts.finder.visible = stage >= 3;
  };
  setAssemblyStage(0);

  return {
    group,
    obstacles,
    boxes,
    telescope,
    parts,
    headlamp,
    cameraRig,
    setAssemblyStage,
    update(elapsed: number): void {
      // 灯火轻微摇曳，夜里看起来更真实
      lantern.intensity = 6.2 + Math.sin(elapsed * 7.3) * 0.35 + Math.sin(elapsed * 2.1) * 0.2;
    },
  };
}
