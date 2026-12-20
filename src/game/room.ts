import * as THREE from 'three';
import type { Obstacle } from './player';
import { loadSpacecraftModel } from './spacecraft';

export interface RoomBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

/** 室内几个可交互点的位置，和几何体保持一致 */
export const ROOM_POINTS = {
  case: { x: 0, z: 0.1 },
  door: { x: 0, z: -3.5 },
  board: { x: 3.0, z: 0.6 },
  notebook: { x: 1.8, z: 2.7 },
  spawn: { x: 0, z: -2.1 },
} as const;

export interface Room {
  group: THREE.Group;
  obstacles: Obstacle[];
  bounds: RoomBounds;
  isCaseOpen(): boolean;
  openCase(): void;
  update(elapsed: number, dt: number): void;
}

const WOOD = new THREE.MeshStandardMaterial({ color: 0x7c5636, roughness: 0.85 });
const WALL = new THREE.MeshStandardMaterial({ color: 0x46443f, roughness: 1 });
const CEILING = new THREE.MeshStandardMaterial({ color: 0x2c2a27, roughness: 1 });
const STEEL = new THREE.MeshStandardMaterial({ color: 0x8d9199, roughness: 0.5, metalness: 0.7 });
const CASE_ALLOY = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, roughness: 0.45, metalness: 0.8 });
const CASE_FOAM = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 1 });
const TUBE_WHITE = new THREE.MeshStandardMaterial({ color: 0xe6eaf2, roughness: 0.4, metalness: 0.2 });

/** 装备间：木地板、货架、一只打开的铝箱。开局就在这里。 */
export function buildRoom(): Room {
  const group = new THREE.Group();
  const half = 3.6;
  const height = 3.1;

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, half * 2), WOOD);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  // 地板缝
  const plank = new THREE.LineBasicMaterial({ color: 0x4a3018, transparent: true, opacity: 0.55 });
  for (let i = -3; i <= 3; i += 1) {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-half, 0.004, i),
      new THREE.Vector3(half, 0.004, i),
    ]);
    group.add(new THREE.Line(geometry, plank));
  }

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, half * 2), CEILING);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = height;
  group.add(ceiling);

  const wall = (x: number, z: number, rotationY: number) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, height), WALL);
    mesh.position.set(x, height / 2, z);
    mesh.rotation.y = rotationY;
    group.add(mesh);
  };
  wall(0, -half, 0);
  wall(0, half, Math.PI);
  wall(-half, 0, Math.PI / 2);
  wall(half, 0, -Math.PI / 2);

  // 门（在 -Z 墙上）
  const door = new THREE.Mesh(
    new THREE.PlaneGeometry(1.08, 2.16),
    new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.8 }),
  );
  door.position.set(0, 1.08, -half + 0.02);
  group.add(door);
  for (const [x, y, w, h] of [
    [0, 2.2, 1.28, 0.1],
    [-0.59, 1.08, 0.1, 2.3],
    [0.59, 1.08, 0.1, 2.3],
  ] as const) {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), WOOD);
    trim.position.set(x, y, -half + 0.06);
    group.add(trim);
  }
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshStandardMaterial({
    color: 0xc9a35a,
    roughness: 0.35,
    metalness: 0.85,
  }));
  knob.position.set(0.42, 1.05, -half + 0.08);
  group.add(knob);

  // 靠墙的货架
  const shelfAt = (x: number, z: number, rotationY: number) => {
    const shelf = new THREE.Group();
    shelf.position.set(x, 0, z);
    shelf.rotation.y = rotationY;

    for (const sx of [-0.9, 0.9]) {
      for (const sz of [-0.22, 0.22]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.3, 0.05), STEEL);
        post.position.set(sx, 1.15, sz);
        shelf.add(post);
      }
    }
    for (let i = 0; i < 4; i += 1) {
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.04, 0.5), STEEL);
      board.position.set(0, 0.35 + i * 0.65, 0);
      shelf.add(board);
    }
    // 架子上几只器材箱
    let seed = 31;
    const random = () => {
      seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
      return seed / 2_147_483_648;
    };
    for (let i = 0; i < 5; i += 1) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.34 + random() * 0.2, 0.16 + random() * 0.1, 0.34),
        new THREE.MeshStandardMaterial({ color: 0xb9bec6, roughness: 0.7 }),
      );
      box.position.set(-0.7 + random() * 1.4, 0.46 + Math.floor(random() * 3) * 0.65, 0);
      shelf.add(box);
    }
    group.add(shelf);
  };
  shelfAt(-2.6, -half + 0.32, 0);
  shelfAt(2.6, -half + 0.32, 0);
  shelfAt(-half + 0.32, 0.8, Math.PI / 2);

  // 中央的铝箱
  const caseGroup = new THREE.Group();
  caseGroup.position.set(0, 0, 0.1);
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.34, 0.76), CASE_ALLOY);
  base.position.y = 0.17;
  caseGroup.add(base);
  const foam = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.05, 0.64), CASE_FOAM);
  foam.position.y = 0.31;
  caseGroup.add(foam);

  // 箱内的镜筒与目镜
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.86, 16), TUBE_WHITE);
  tube.rotation.z = Math.PI / 2;
  tube.position.set(-0.05, 0.36, 0.02);
  caseGroup.add(tube);
  for (let i = 0; i < 3; i += 1) {
    const eyepiece = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.1, 12), STEEL);
    eyepiece.position.set(0.34 + i * 0.1, 0.36, -0.2 + i * 0.06);
    caseGroup.add(eyepiece);
  }

  // 箱盖，绕后缘翻转
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.34, -0.38);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.76), CASE_ALLOY);
  lid.position.set(0, 0.06, 0.38);
  lidPivot.add(lid);
  caseGroup.add(lidPivot);

  let lidAngle = 0;
  let lidTarget = 0;

  // 锁扣
  for (const x of [-0.42, 0, 0.42]) {
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.04), STEEL);
    latch.position.set(x, 0.2, 0.39);
    caseGroup.add(latch);
  }
  group.add(caseGroup);

  // 社团公告板（软木板），挂在右墙上
  const board = new THREE.Group();
  board.position.set(half - 0.06, 0, 0.6);
  board.rotation.y = -Math.PI / 2;
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.2, 0.07), WOOD);
  boardFrame.position.y = 1.6;
  board.add(boardFrame);
  const cork = new THREE.Mesh(
    new THREE.PlaneGeometry(1.52, 1.02),
    new THREE.MeshStandardMaterial({ color: 0x6d4026, roughness: 1 }),
  );
  cork.position.set(0, 1.6, 0.045);
  board.add(cork);
  for (let i = 0; i < 6; i += 1) {
    const note = new THREE.Mesh(
      new THREE.PlaneGeometry(0.3, 0.22),
      new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0xd9cfae : 0xe4dcc4,
        roughness: 1,
      }),
    );
    note.position.set(-0.5 + (i % 3) * 0.5, 1.82 - Math.floor(i / 3) * 0.42, 0.055);
    note.rotation.z = ((i % 5) - 2) * 0.04;
    board.add(note);
  }
  group.add(board);

  // 观测笔记本，摆在靠窗的小桌上
  const desk = new THREE.Group();
  desk.position.set(1.8, 0, 2.95);
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.06, 0.55), WOOD);
  deskTop.position.y = 0.74;
  desk.add(deskTop);
  for (const sx of [-0.42, 0.42]) {
    for (const sz of [-0.2, 0.2]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.06), WOOD);
      leg.position.set(sx, 0.37, sz);
      desk.add(leg);
    }
  }
  const bookCover = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.04, 0.28),
    new THREE.MeshStandardMaterial({ color: 0x4a3a2c, roughness: 0.9 }),
  );
  bookCover.position.set(0, 0.79, 0);
  desk.add(bookCover);
  const bookPages = new THREE.Mesh(
    new THREE.PlaneGeometry(0.3, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xded7c2, roughness: 1 }),
  );
  bookPages.rotation.x = -Math.PI / 2;
  bookPages.position.set(0, 0.812, 0);
  desk.add(bookPages);
  group.add(desk);

  // NASA 3D Resources 哈勃空间望远镜模型：摆在观测角的展示台上缓慢旋转
  const pedestal = new THREE.Group();
  pedestal.position.set(2.95, 0, 1.45);
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.9, 20), STEEL);
  column.position.y = 0.45;
  pedestal.add(column);
  const topPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 20), WOOD);
  topPlate.position.y = 0.925;
  pedestal.add(topPlate);
  const modelLight = new THREE.PointLight(0xbcd4ff, 2.4, 3.2, 2);
  modelLight.position.set(-0.15, 1.35, -0.25);
  pedestal.add(modelLight);
  group.add(pedestal);

  const hubbleDisplay = new THREE.Group();
  hubbleDisplay.position.set(2.95, 1.3, 1.45);
  hubbleDisplay.rotation.z = 0.18;
  group.add(hubbleDisplay);
  let hubbleLoaded = false;
  loadSpacecraftModel('./data/hubble.glb', 0.56, (model) => {
    hubbleDisplay.add(model);
    hubbleLoaded = true;
  });

  const ambient = new THREE.AmbientLight(0xffdcb0, 0.55);
  group.add(ambient);
  const lamp = new THREE.PointLight(0xffc27a, 14, 14, 2);
  lamp.position.set(0, 2.85, 0.6);
  group.add(lamp);
  const lampBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xffd9a8 }),
  );
  lampBody.position.copy(lamp.position);
  group.add(lampBody);

  return {
    group,
    obstacles: [
      { x: 0, z: 0.1, radius: 0.82 },
      { x: 1.8, z: 2.95, radius: 0.42 },
      { x: 2.95, z: 1.45, radius: 0.3 },
    ],
    bounds: { minX: -3.1, maxX: 3.1, minZ: -3.1, maxZ: 3.1 },
    isCaseOpen: () => lidAngle < -1,
    openCase(): void {
      lidTarget = -1.95;
    },
    update(elapsed: number, dt: number): void {
      lamp.intensity = 13 + Math.sin(elapsed * 3.1) * 0.35;
      lidAngle += (lidTarget - lidAngle) * Math.min(1, dt * 5);
      lidPivot.rotation.x = lidAngle;
      if (hubbleLoaded) hubbleDisplay.rotation.y += dt * 0.28;
    },
  };
}
