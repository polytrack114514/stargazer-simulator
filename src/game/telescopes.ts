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
  finder: THREE.Object3D;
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
  const wood = new THREE.MeshStandardMaterial({ color: 0x513a26, roughness: 0.9 });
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

  const radius = spec.tubeRadius;
  const length = spec.tubeLength;

  if (spec.type === 'dob') {
    // 道布森：木质底座 + 侧板，镜筒架在高度轴上
    const base = box(0.78, 0.42, 0.78, wood);
    base.position.y = 0.21;
    group.add(base);
    for (const sx of [-0.44, 0.44]) {
      const side = box(0.05, 0.62, 0.74, wood);
      side.position.set(sx, 0.66, 0);
      group.add(side);
    }

    const tubeY = 1.0;
    const tube = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 28), tubeMaterial);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, tubeY, 0);
    tube.add(barrel);
    const front = new THREE.Mesh(new THREE.CylinderGeometry(radius + 0.006, radius + 0.006, 0.05, 28), darkMetal);
    front.rotation.x = Math.PI / 2;
    front.position.set(0, tubeY, -length / 2);
    tube.add(front);
    for (const z of [-length * 0.2, length * 0.2]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.004, 0.014, 8, 24), darkMetal);
      ring.position.set(0, tubeY, z);
      tube.add(ring);
    }
    // 牛顿式调焦座，从镜筒侧上方伸出
    const focuser = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.14, 12), darkMetal);
    focuser.position.set(0, tubeY + radius + 0.05, -length * 0.16);
    tube.add(focuser);
    const eyepiece = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12), accent);
    eyepiece.position.set(0, tubeY + radius + 0.15, -length * 0.16);
    tube.add(eyepiece);
    group.add(tube);

    const counterweight = new THREE.Group();
    for (const sx of [-(radius + 0.05), radius + 0.05]) {
      const bearing = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 20), darkMetal);
      bearing.rotation.z = Math.PI / 2;
      bearing.position.set(sx, tubeY - 0.08, 0);
      counterweight.add(bearing);
    }
    group.add(counterweight);

    const finder = new THREE.Group();
    const finderBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.26, 12), darkMetal);
    finderBarrel.rotation.x = Math.PI / 2;
    finderBarrel.position.set(0.12, tubeY + radius + 0.05, length * 0.2);
    finder.add(finderBarrel);
    group.add(finder);

    return { group, parts: { mount: tube, tube, counterweight, finder, pivotY: tubeY } };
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

  const mount = new THREE.Group();
  const body = box(0.16, 0.2, 0.14, metal);
  body.position.set(0, 1.16, 0);
  mount.add(body);
  const polarAxis = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.26, 12), metal);
  polarAxis.position.set(0, 1.22, -0.02);
  polarAxis.rotation.x = THREE.MathUtils.degToRad(32);
  mount.add(polarAxis);
  const saddle = box(0.13, 0.07, 0.2, darkMetal);
  saddle.position.set(0, 1.28, 0);
  mount.add(saddle);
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

  for (const z of [-length * 0.2, length * 0.2]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.004, 0.014, 8, 24), darkMetal);
    ring.position.set(0, tubeY, z);
    tube.add(ring);
  }

  if (spec.type === 'newton') {
    // 牛顿式：调焦座从镜筒侧上方伸出
    const focuser = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.13, 12), darkMetal);
    focuser.position.set(0, tubeY + radius + 0.045, -length * 0.16);
    tube.add(focuser);
    const eyepiece = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.08, 12), accent);
    eyepiece.position.set(0, tubeY + radius + 0.14, -length * 0.16);
    tube.add(eyepiece);
  } else {
    // 折射 / 折返：调焦座在镜筒后端
    const focuser = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 12), darkMetal);
    focuser.rotation.x = Math.PI / 2;
    focuser.position.set(0, tubeY, length / 2 + 0.06);
    tube.add(focuser);
    const eyepiece = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.08, 12), accent);
    eyepiece.rotation.x = Math.PI / 2;
    eyepiece.position.set(0, tubeY, length / 2 + 0.16);
    tube.add(eyepiece);
  }
  group.add(tube);

  const counterweight = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.34, 8), metal);
  bar.position.set(0, 1.05, 0);
  bar.rotation.x = THREE.MathUtils.degToRad(32);
  counterweight.add(bar);
  const weight = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075 + radius * 0.25, 0.075 + radius * 0.25, 0.07, 16),
    darkMetal,
  );
  weight.position.set(0, 0.9, 0.14);
  weight.rotation.x = THREE.MathUtils.degToRad(32);
  counterweight.add(weight);
  group.add(counterweight);

  const finder = new THREE.Group();
  const finderBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.26, 12), darkMetal);
  finderBarrel.rotation.x = Math.PI / 2;
  finderBarrel.position.set(radius * 0.8, tubeY + radius + 0.12, -length * 0.1);
  finder.add(finderBarrel);
  for (const z of [-0.15, 0.05]) {
    const bracket = box(0.05, 0.14, 0.02, metal);
    bracket.position.set(radius * 0.8, tubeY + radius + 0.06, z - length * 0.1);
    finder.add(bracket);
  }
  group.add(finder);

  return { group, parts: { mount, tube, counterweight, finder, pivotY: tubeY } };
}
