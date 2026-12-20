import * as THREE from 'three';

export type TelescopeType = 'newton' | 'refractor' | 'sct' | 'dob';

export interface TelescopeSpec {
  id: string;
  name: string;
  subtitle: string;
  type: TelescopeType;
  apertureMm: number;
  focalLengthMm: number;
  /** 价格，单位 ¥；0 表示开局自带 */
  price: number;
  tubeColor: number;
  accentColor: number;
  /** 镜筒半径与长度，世界单位（米） */
  tubeRadius: number;
  tubeLength: number;
  description: string;
}

export const TELESCOPES: readonly TelescopeSpec[] = [
  {
    id: 'newton150',
    name: '150 mm 牛顿反射镜',
    subtitle: 'f/8 · 赤道仪',
    type: 'newton',
    apertureMm: 150,
    focalLengthMm: 1200,
    price: 0,
    tubeColor: 0xdfe6f2,
    accentColor: 0xc08a3e,
    tubeRadius: 0.115,
    tubeLength: 0.86,
    description: '社团传下来的老镜子，口径够用、焦距长，配 25 mm 目镜就是 48 倍。',
  },
  {
    id: 'travel80',
    name: '80 mm 折射旅行镜',
    subtitle: 'f/6.25 · 赤道仪',
    type: 'refractor',
    apertureMm: 80,
    focalLengthMm: 500,
    price: 1200,
    tubeColor: 0x39424f,
    accentColor: 0x9aa7b8,
    tubeRadius: 0.07,
    tubeLength: 0.46,
    description: '轻便好带，视场宽，拍大星座和银河段最顺手，但分辨行星细节就不行了。',
  },
  {
    id: 'apo102',
    name: '102 mm ED 折射镜',
    subtitle: 'f/7 · 赤道仪',
    type: 'refractor',
    apertureMm: 102,
    focalLengthMm: 714,
    price: 2600,
    tubeColor: 0xeef2f8,
    accentColor: 0xd0a04a,
    tubeRadius: 0.082,
    tubeLength: 0.62,
    description: 'ED 玻璃消色差，星点干净锐利，是目视和拍月面的甜点口径。',
  },
  {
    id: 'newton200',
    name: '200 mm 牛顿反射镜',
    subtitle: 'f/5 · 赤道仪',
    type: 'newton',
    apertureMm: 200,
    focalLengthMm: 1000,
    price: 4200,
    tubeColor: 0x1e242e,
    accentColor: 0x6f8bb5,
    tubeRadius: 0.14,
    tubeLength: 0.8,
    description: '八寸口径配 f/5，深空天体亮度明显上一个台阶，也是摄影党的主力镜。',
  },
  {
    id: 'sct203',
    name: '203 mm 施密特-卡塞格林',
    subtitle: 'f/10 · 折返',
    type: 'sct',
    apertureMm: 203,
    focalLengthMm: 2032,
    price: 6000,
    tubeColor: 0xd97b2a,
    accentColor: 0x15181d,
    tubeRadius: 0.145,
    tubeLength: 0.4,
    description: '短胖的折返镜，同口径下体积最小、焦距最长，天生适合打行星和小视场天体。',
  },
  {
    id: 'dob254',
    name: '254 mm 道布森',
    subtitle: 'f/4.9 · 地平式',
    type: 'dob',
    apertureMm: 254,
    focalLengthMm: 1250,
    price: 8400,
    tubeColor: 0x2c3a55,
    accentColor: 0xd9d2c0,
    tubeRadius: 0.17,
    tubeLength: 0.98,
    description: '十寸"光桶"，集光力最强，目视深空天体的终极答案，只是得自己手动推着找星。',
  },
];

export const STARTER_TELESCOPE = TELESCOPES[0];

export function findTelescope(id: string): TelescopeSpec {
  return TELESCOPES.find((item) => item.id === id) ?? STARTER_TELESCOPE;
}

export function typeLabel(type: TelescopeType): string {
  switch (type) {
    case 'newton':
      return '反射式';
    case 'refractor':
      return '折射式';
    case 'sct':
      return '折返式';
    case 'dob':
      return '道布森';
  }
}

export interface TelescopeModelParts {
  mount: THREE.Object3D;
  tube: THREE.Object3D;
  counterweight: THREE.Object3D;
  /** 配重块，装配时沿配重杆滑入 */
  weights: THREE.Object3D;
  finder: THREE.Object3D;
  /** 目镜，装配到最后才拧上 */
  eyepiece: THREE.Object3D;
  /** 绿色激光指示器（含指向镜筒前方的光束） */
  laser: THREE.Object3D;
  /** 镜筒的俯仰/回旋中心高度，用来让镜筒指向天空 */
  pivotY: number;
}

function makeStrut(
  from: THREE.Vector3,
  to: THREE.Vector3,
  radius: number,
  material: THREE.Material,
): THREE.Mesh {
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

/** 按参数生成一台望远镜：三脚架赤道仪或道布森底座两种形态。 */
export function buildTelescopeModel(spec: TelescopeSpec): {
  group: THREE.Group;
  parts: TelescopeModelParts;
} {
  const group = new THREE.Group();

  const metal = new THREE.MeshStandardMaterial({ color: 0x2b3444, roughness: 0.55, metalness: 0.7 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x151b26, roughness: 0.7, metalness: 0.5 });
  const tubeMaterial = new THREE.MeshStandardMaterial({
    color: spec.tubeColor,
    roughness: spec.type === 'refractor' ? 0.32 : 0.45,
    metalness: 0.3,
  });
  const accent = new THREE.MeshStandardMaterial({
    color: spec.accentColor,
    roughness: 0.4,
    metalness: 0.8,
  });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x0a1a2e,
    roughness: 0.08,
    metalness: 0.9,
    emissive: 0x0a2038,
    emissiveIntensity: 0.3,
  });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x0b0d11, roughness: 0.95 });

  const radius = spec.tubeRadius;
  const length = spec.tubeLength;

  // 装配动画需要知道每个部件的初始位置，结束时好精确复位
  const markBase = (part: THREE.Object3D): void => {
    part.userData.baseX = part.position.x;
    part.userData.baseY = part.position.y;
    part.userData.baseZ = part.position.z;
    part.userData.baseRotY = part.rotation.y;
  };

  /** 镜筒上的绿色激光指示器：本体 + 沿局部 -Z 射向天空的光束 */
  const addLaser = (parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group => {
    const laser = new THREE.Group();
    laser.position.set(x, y, z);

    const body = box(0.06, 0.05, 0.14, darkMetal);
    body.position.z = 0.06;
    laser.add(body);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.025, 12), accent);
    ring.rotation.x = Math.PI / 2;
    ring.position.z = -0.02;
    laser.add(ring);

    const beamLength = 58;
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.018, beamLength, 8),
      new THREE.MeshBasicMaterial({
        color: 0x38ff6a,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    beam.rotation.x = -Math.PI / 2;
    beam.position.z = -0.03 - beamLength / 2;
    laser.add(beam);

    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 10, 8),
      new THREE.MeshBasicMaterial({
        color: 0xa8ffbc,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    dot.position.z = -0.03 - beamLength;
    laser.add(dot);

    parent.add(laser);
    return laser;
  };

  if (spec.type === 'dob') {
    // 道布森：方形底盘 + 转盘 + 摇架箱；摇架两侧板顶部有半圆缺口，托住镜筒两侧的高度轴承
    const mount = new THREE.Group();
    const boardWood = new THREE.MeshStandardMaterial({ color: 0x6b4a2e, roughness: 0.86 });
    const edgeWood = new THREE.MeshStandardMaterial({ color: 0x48301c, roughness: 0.9 });

    // 四个橡胶脚垫
    for (const sx of [-0.26, 0.26]) {
      for (const sz of [-0.26, 0.26]) {
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.04, 12), rubber);
        foot.position.set(sx, 0.02, sz);
        mount.add(foot);
      }
    }
    // 方形底盘
    const groundBoard = box(0.66, 0.05, 0.66, boardWood);
    groundBoard.position.y = 0.065;
    mount.add(groundBoard);
    const groundTrim = box(0.68, 0.015, 0.68, edgeWood);
    groundTrim.position.y = 0.045;
    mount.add(groundTrim);
    // 转盘
    const turntable = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.03, 40), edgeWood);
    turntable.position.y = 0.105;
    mount.add(turntable);

    // 摇架底板
    const rockerBottom = box(0.58, 0.035, 0.62, boardWood);
    rockerBottom.position.y = 0.1375;
    mount.add(rockerBottom);
    const centerBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.02, 16), accent);
    centerBolt.position.y = 0.165;
    mount.add(centerBolt);

    // 两侧摇架板：顶部挖出半径 0.22 的半圆缺口，正好托住高度轴承
    const panelShape = new THREE.Shape();
    const panelHalf = 0.3;
    const panelHeight = 0.42;
    const notchRadius = 0.22;
    panelShape.moveTo(-panelHalf, 0);
    panelShape.lineTo(panelHalf, 0);
    panelShape.lineTo(panelHalf, panelHeight);
    panelShape.lineTo(notchRadius, panelHeight);
    panelShape.absarc(0, panelHeight, notchRadius, 0, Math.PI, true);
    panelShape.lineTo(-panelHalf, panelHeight);
    panelShape.closePath();

    const panelGeometry = new THREE.ExtrudeGeometry(panelShape, {
      depth: 0.045,
      bevelEnabled: false,
      curveSegments: 28,
    });
    panelGeometry.rotateY(Math.PI / 2);
    panelGeometry.translate(-0.0225, 0, 0);

    for (const sx of [-0.29, 0.29]) {
      const side = new THREE.Mesh(panelGeometry, boardWood);
      side.position.set(sx, 0.155, 0);
      mount.add(side);
      // 侧板外侧的提手与高度轴锁紧旋钮
      const handle = box(0.02, 0.035, 0.16, metal);
      handle.position.set(sx + Math.sign(sx) * 0.045, 0.42, 0);
      mount.add(handle);
      const tension = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 16), darkMetal);
      tension.rotation.z = Math.PI / 2;
      tension.position.set(sx + Math.sign(sx) * 0.04, 0.575, 0);
      mount.add(tension);
      const tensionCap = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.02, 12), accent);
      tensionCap.rotation.z = Math.PI / 2;
      tensionCap.position.set(sx + Math.sign(sx) * 0.065, 0.575, 0);
      mount.add(tensionCap);
    }
    // 前后连接板（比侧板矮，镜筒悬在摇架上方）
    for (const sz of [-0.29, 0.29]) {
      const panel = box(0.535, 0.2, 0.04, boardWood);
      panel.position.set(0, 0.255, sz);
      mount.add(panel);
    }
    group.add(mount);

    // 镜筒中心正好落在摇架缺口圆心
    const tubeY = 0.575;
    const tube = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 32), tubeMaterial);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, tubeY, 0);
    tube.add(barrel);

    // 镜筒两侧的高度轴承：木质大圆盘，正好嵌进摇架的半圆缺口
    for (const sx of [-(radius + 0.075), radius + 0.075]) {
      const bearing = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.045, 32), boardWood);
      bearing.rotation.z = Math.PI / 2;
      bearing.position.set(sx, tubeY, 0);
      tube.add(bearing);
      const bearingRing = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.01, 8, 32), edgeWood);
      bearingRing.rotation.y = Math.PI / 2;
      bearingRing.position.set(sx + Math.sign(sx) * 0.0225, tubeY, 0);
      tube.add(bearingRing);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 16), accent);
      hub.rotation.z = Math.PI / 2;
      hub.position.set(sx + Math.sign(sx) * 0.0225, tubeY, 0);
      tube.add(hub);
    }

    // 镜筒前端包边
    const front = new THREE.Mesh(new THREE.CylinderGeometry(radius + 0.007, radius + 0.007, 0.055, 28), darkMetal);
    front.rotation.x = Math.PI / 2;
    front.position.set(0, tubeY, -length / 2);
    tube.add(front);

    // 主镜座与三颗准直螺丝
    const cell = new THREE.Mesh(new THREE.CylinderGeometry(radius + 0.004, radius + 0.004, 0.07, 24), darkMetal);
    cell.rotation.x = Math.PI / 2;
    cell.position.set(0, tubeY, length / 2 + 0.02);
    tube.add(cell);
    for (let i = 0; i < 3; i += 1) {
      const angle = (i / 3) * Math.PI * 2;
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 10), accent);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(
        Math.cos(angle) * radius * 0.7,
        tubeY + Math.sin(angle) * radius * 0.7,
        length / 2 + 0.06,
      );
      tube.add(knob);
    }
    for (const z of [-length * 0.2, length * 0.2]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.004, 0.014, 8, 24), darkMetal);
      ring.position.set(0, tubeY, z);
      tube.add(ring);
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.045, 8), accent);
      bolt.position.set(0, tubeY + radius + 0.02, z);
      tube.add(bolt);
    }

    // 调焦座、双速旋钮与目镜
    const focuserBase = box(0.09, 0.045, 0.14, darkMetal);
    focuserBase.position.set(0, tubeY + radius + 0.01, -length * 0.16);
    tube.add(focuserBase);
    const focuser = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.12, 12), darkMetal);
    focuser.position.set(0, tubeY + radius + 0.06, -length * 0.16);
    tube.add(focuser);
    for (const sx of [-0.05, 0.05]) {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.025, 12), accent);
      knob.rotation.z = Math.PI / 2;
      knob.position.set(sx, tubeY + radius + 0.03, -length * 0.16);
      tube.add(knob);
    }

    const eyepiece = new THREE.Group();
    eyepiece.position.set(0, tubeY + radius + 0.16, -length * 0.16);
    const epBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.1, 14), accent);
    eyepiece.add(epBarrel);
    const epCup = new THREE.Mesh(new THREE.TorusGeometry(0.043, 0.009, 8, 16), rubber);
    epCup.rotation.x = Math.PI / 2;
    epCup.position.y = 0.055;
    eyepiece.add(epCup);
    tube.add(eyepiece);

    // 提手
    const handle = box(0.2, 0.025, 0.05, metal);
    handle.position.set(0, tubeY + radius + 0.03, length * 0.33);
    tube.add(handle);

    const laser = addLaser(tube, 0, tubeY + radius + 0.05, -length / 2 - 0.01);
    group.add(tube);

    // 道布森没有独立配重，保留空组以统一装配流程
    const counterweight = new THREE.Group();
    group.add(counterweight);
    const weights = new THREE.Group();
    group.add(weights);

    const finder = new THREE.Group();
    const finderBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.26, 12), darkMetal);
    finderBarrel.rotation.x = Math.PI / 2;
    finderBarrel.position.set(0.12, tubeY + radius + 0.05, length * 0.2);
    finder.add(finderBarrel);
    const finderLens = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.008, 16), glass);
    finderLens.rotation.x = Math.PI / 2;
    finderLens.position.set(0.12, tubeY + radius + 0.05, length * 0.2 - 0.135);
    finder.add(finderLens);
    for (const dx of [-0.03, 0.03]) {
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 8), accent);
      screw.position.set(0.12 + dx, tubeY + radius + 0.08, length * 0.2);
      finder.add(screw);
    }
    const bracket = box(0.05, 0.08, 0.03, metal);
    bracket.position.set(0.12, tubeY + radius - 0.02, length * 0.18);
    finder.add(bracket);
    group.add(finder);

    for (const part of [mount, tube, counterweight, weights, finder, eyepiece, laser]) markBase(part);
    return {
      group,
      parts: { mount, tube, counterweight, weights, finder, eyepiece, laser, pivotY: tubeY },
    };
  }

  // 三脚架 + 赤道仪
  const apex = new THREE.Vector3(0, 1.02, 0);
  for (let i = 0; i < 3; i += 1) {
    const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const foot = new THREE.Vector3(Math.cos(angle) * 0.66, 0, Math.sin(angle) * 0.66);
    group.add(makeStrut(apex, foot, 0.028, metal));
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.04, 10), darkMetal);
    pad.position.copy(foot).setY(0.02);
    group.add(pad);
  }
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.05, 16), darkMetal);
  head.position.set(0, 1.02, 0);
  group.add(head);

  // 附件托盘与锁紧旋钮
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.3, 0.018, 3), darkMetal);
  tray.position.y = 0.5;
  group.add(tray);
  for (let i = 0; i < 3; i += 1) {
    const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 8), accent);
    knob.position.set(Math.cos(angle) * 0.18, 0.52, Math.sin(angle) * 0.18);
    group.add(knob);
  }

  const mount = new THREE.Group();
  const body = box(0.16, 0.2, 0.14, metal);
  body.position.set(0, 1.16, 0);
  mount.add(body);

  // 纬度调节螺栓与两侧锁紧手柄
  const latitudeBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.11, 8), accent);
  latitudeBolt.rotation.x = Math.PI / 2;
  latitudeBolt.position.set(0, 1.08, 0.1);
  mount.add(latitudeBolt);
  for (const sx of [-0.095, 0.095]) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.03, 10), darkMetal);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(sx, 1.16, 0.02);
    mount.add(knob);
  }

  const polarAxis = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.26, 12), metal);
  polarAxis.position.set(0, 1.22, -0.02);
  polarAxis.rotation.x = THREE.MathUtils.degToRad(32);
  mount.add(polarAxis);
  // 极轴镜
  const polarScope = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.1, 10), darkMetal);
  polarScope.rotation.x = THREE.MathUtils.degToRad(32);
  polarScope.position.set(0, 1.32, 0.03);
  mount.add(polarScope);

  const saddle = box(0.13, 0.07, 0.2, darkMetal);
  saddle.position.set(0, 1.28, 0);
  mount.add(saddle);
  const saddleKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.04, 8), accent);
  saddleKnob.rotation.z = Math.PI / 2;
  saddleKnob.position.set(0.075, 1.29, 0.05);
  mount.add(saddleKnob);
  group.add(mount);

  const tubeY = 1.34;
  const tube = new THREE.Group();
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 26), tubeMaterial);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, tubeY, 0.02);
  tube.add(barrel);

  // 前端：折射镜是遮光罩，反射镜是开口的镜筒前缘
  const front = new THREE.Mesh(
    new THREE.CylinderGeometry(radius + 0.006, radius + 0.006, spec.type === 'refractor' ? 0.1 : 0.05, 26),
    darkMetal,
  );
  front.rotation.x = Math.PI / 2;
  front.position.set(0, tubeY, -length / 2 - (spec.type === 'refractor' ? 0.04 : 0));
  tube.add(front);

  // 折射镜物镜 / 折返镜改正镜
  if (spec.type !== 'newton') {
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius * 0.92, 0.008, 24), glass);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, tubeY, -length / 2 + 0.005);
    tube.add(lens);
  } else {
    // 反射镜主镜座与三颗准直螺丝
    const cell = new THREE.Mesh(new THREE.CylinderGeometry(radius + 0.004, radius + 0.004, 0.06, 24), darkMetal);
    cell.rotation.x = Math.PI / 2;
    cell.position.set(0, tubeY, length / 2 + 0.015);
    tube.add(cell);
    for (let i = 0; i < 3; i += 1) {
      const angle = (i / 3) * Math.PI * 2;
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.028, 8), accent);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(
        Math.cos(angle) * radius * 0.7,
        tubeY + Math.sin(angle) * radius * 0.7,
        length / 2 + 0.055,
      );
      tube.add(knob);
    }
  }

  // 抱箍与锁紧螺栓
  for (const z of [-length * 0.22, length * 0.22]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.004, 0.014, 8, 24), darkMetal);
    ring.position.set(0, tubeY, z);
    tube.add(ring);
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.045, 8), accent);
    bolt.position.set(0, tubeY + radius + 0.02, z);
    tube.add(bolt);
  }

  // 鸠尾板
  const dovetail = box(0.1, 0.024, Math.min(0.36, length * 0.6), metal);
  dovetail.position.set(0, tubeY - radius - 0.028, 0.02);
  tube.add(dovetail);

  let eyepiece: THREE.Group;
  if (spec.type === 'newton') {
    // 牛顿式：调焦座从镜筒侧上方伸出
    const basePlate = box(0.1, 0.03, 0.15, darkMetal);
    basePlate.position.set(0, tubeY + radius + 0.005, -length * 0.16);
    tube.add(basePlate);
    const focuser = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.14, 12), darkMetal);
    focuser.position.set(0, tubeY + radius + 0.07, -length * 0.16);
    tube.add(focuser);
    const drawtube = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 12), metal);
    drawtube.position.set(0, tubeY + radius + 0.16, -length * 0.16);
    tube.add(drawtube);
    for (const sx of [-0.052, 0.052]) {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.022, 12), accent);
      knob.rotation.z = Math.PI / 2;
      knob.position.set(sx, tubeY + radius + 0.07, -length * 0.16);
      tube.add(knob);
    }

    eyepiece = new THREE.Group();
    eyepiece.position.set(0, tubeY + radius + 0.21, -length * 0.16);
    const epBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.1, 14), accent);
    eyepiece.add(epBarrel);
    const epCup = new THREE.Mesh(new THREE.TorusGeometry(0.043, 0.009, 8, 16), rubber);
    epCup.rotation.x = Math.PI / 2;
    epCup.position.y = 0.055;
    eyepiece.add(epCup);
    tube.add(eyepiece);
  } else {
    // 折射 / 折返：调焦座在镜筒后端
    const backPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(radius + 0.012, radius + 0.012, 0.04, 24),
      darkMetal,
    );
    backPlate.rotation.x = Math.PI / 2;
    backPlate.position.set(0, tubeY, length / 2 + 0.02);
    tube.add(backPlate);
    const focuser = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 12), darkMetal);
    focuser.rotation.x = Math.PI / 2;
    focuser.position.set(0, tubeY, length / 2 + 0.1);
    tube.add(focuser);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.022, 12), accent);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(0.05, tubeY, length / 2 + 0.09);
    tube.add(knob);

    eyepiece = new THREE.Group();
    eyepiece.position.set(0, tubeY, length / 2 + 0.2);
    const epBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.1, 14), accent);
    epBarrel.rotation.x = Math.PI / 2;
    eyepiece.add(epBarrel);
    const epCup = new THREE.Mesh(new THREE.TorusGeometry(0.043, 0.009, 8, 16), rubber);
    epCup.position.z = 0.055;
    eyepiece.add(epCup);
    tube.add(eyepiece);
  }

  const laser = addLaser(tube, 0, tubeY + radius + 0.03, -length / 2 - 0.01);
  group.add(tube);

  const counterweight = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.34, 8), metal);
  bar.position.set(0, 1.05, 0);
  bar.rotation.x = THREE.MathUtils.degToRad(32);
  counterweight.add(bar);

  // 配重块沿配重杆排列，装配时一起滑入
  const weights = new THREE.Group();
  weights.position.set(0, 1.05, 0);
  const weightGeometry = new THREE.CylinderGeometry(0.075 + radius * 0.25, 0.075 + radius * 0.25, 0.07, 16);
  for (const offset of [0.09, 0.17]) {
    const weight = new THREE.Mesh(weightGeometry, darkMetal);
    weight.rotation.x = THREE.MathUtils.degToRad(32);
    weight.position.set(
      0,
      -Math.cos(THREE.MathUtils.degToRad(32)) * offset,
      Math.sin(THREE.MathUtils.degToRad(32)) * offset,
    );
    weights.add(weight);
  }
  counterweight.add(weights);

  const weightCap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.03, 10), accent);
  weightCap.rotation.x = THREE.MathUtils.degToRad(32);
  weightCap.position.set(
    0,
    1.05 - Math.cos(THREE.MathUtils.degToRad(32)) * 0.2,
    Math.sin(THREE.MathUtils.degToRad(32)) * 0.2,
  );
  counterweight.add(weightCap);
  group.add(counterweight);

  const finder = new THREE.Group();
  const finderBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.26, 12), darkMetal);
  finderBarrel.rotation.x = Math.PI / 2;
  finderBarrel.position.set(radius * 0.8, tubeY + radius + 0.12, -length * 0.1);
  finder.add(finderBarrel);
  const finderLens = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.008, 16), glass);
  finderLens.rotation.x = Math.PI / 2;
  finderLens.position.set(radius * 0.8, tubeY + radius + 0.12, -length * 0.1 - 0.135);
  finder.add(finderLens);
  for (const dx of [-0.03, 0.03]) {
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 8), accent);
    screw.position.set(radius * 0.8 + dx, tubeY + radius + 0.15, -length * 0.1);
    finder.add(screw);
  }
  for (const z of [-0.15, 0.05]) {
    const bracket = box(0.05, 0.14, 0.02, metal);
    bracket.position.set(radius * 0.8, tubeY + radius + 0.06, z - length * 0.1);
    finder.add(bracket);
  }
  group.add(finder);

  for (const part of [mount, tube, counterweight, weights, finder, eyepiece, laser]) markBase(part);
  return {
    group,
    parts: { mount, tube, counterweight, weights, finder, eyepiece, laser, pivotY: tubeY },
  };
}
