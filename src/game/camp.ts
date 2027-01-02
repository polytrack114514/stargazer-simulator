import * as THREE from 'three';

export interface CampView {
  group: THREE.Group;
  place(x: number, z: number): void;
  setCamped(visible: boolean): void;
  setTea(boiled: boolean): void;
  update(elapsed: number): void;
}

function makeFlameTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 36, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 248, 214, 1)');
    gradient.addColorStop(0.3, 'rgba(255, 190, 90, 0.9)');
    gradient.addColorStop(0.65, 'rgba(255, 110, 40, 0.35)');
    gradient.addColorStop(1, 'rgba(255, 80, 20, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeSoftTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.3)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** 露营地：帐篷、篝火、茶壶、折叠椅与营灯 */
export function buildCamp(): CampView {
  const group = new THREE.Group();
  group.visible = false;

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4b3422, roughness: 0.95 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x4a4640, roughness: 1 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x8a929c, roughness: 0.45, metalness: 0.65 });
  const tentMat = new THREE.MeshStandardMaterial({ color: 0xc8743a, roughness: 0.85 });
  const tentDark = new THREE.MeshStandardMaterial({ color: 0x6b3a1c, roughness: 0.9 });
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x2c3b4a, roughness: 0.85 });

  // 帐篷（四角锥形，门朝向篝火）
  const tent = new THREE.Mesh(new THREE.ConeGeometry(1.45, 1.85, 4), tentMat);
  tent.rotation.y = Math.PI / 4;
  tent.scale.set(1, 1, 1.12);
  tent.position.set(0, 0.925, -2.8);
  group.add(tent);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.95), tentDark);
  door.position.set(0, 0.52, -1.88);
  group.add(door);
  const doorFlap = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.95), tentMat);
  doorFlap.position.set(-0.28, 0.52, -1.86);
  doorFlap.rotation.y = 0.35;
  group.add(doorFlap);

  // 篝火：石圈、木柴、火苗与暖光
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), stoneMat);
    stone.scale.set(1.2, 0.7, 1);
    stone.position.set(Math.cos(angle) * 0.52, 0.07, Math.sin(angle) * 0.52);
    group.add(stone);
  }
  for (let i = 0; i < 3; i += 1) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.7, 8), woodMat);
    log.rotation.z = Math.PI / 2;
    log.rotation.y = (i / 3) * Math.PI;
    log.position.set(0, 0.14, 0);
    group.add(log);
  }
  const flameMaterial = new THREE.SpriteMaterial({
    map: makeFlameTexture(),
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const flame = new THREE.Sprite(flameMaterial);
  flame.position.set(0, 0.52, 0);
  flame.scale.setScalar(0.78);
  group.add(flame);
  const fireLight = new THREE.PointLight(0xff9a4a, 6.5, 18, 2);
  fireLight.position.set(0, 0.7, 0);
  group.add(fireLight);

  // 茶壶三脚架与吊壶
  for (let i = 0; i < 3; i += 1) {
    const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 1.3, 6), metalMat);
    leg.position.set(Math.cos(angle) * 0.28, 0.65, Math.sin(angle) * 0.28);
    leg.rotation.z = Math.cos(angle) * 0.22;
    leg.rotation.x = -Math.sin(angle) * 0.22;
    group.add(leg);
  }
  const kettle = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), metalMat);
  kettle.scale.set(1.15, 0.85, 1.15);
  kettle.position.set(0, 0.86, 0);
  group.add(kettle);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.22, 8), metalMat);
  spout.rotation.z = -0.9;
  spout.position.set(0.22, 0.92, 0);
  group.add(spout);
  const steamMaterial = new THREE.SpriteMaterial({
    map: makeSoftTexture(),
    color: 0xdfe6ee,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const steam = new THREE.Sprite(steamMaterial);
  steam.position.set(0, 1.25, 0);
  steam.scale.setScalar(0.5);
  steam.visible = false;
  group.add(steam);

  // 两把折叠椅
  for (const [cx, cz, rot] of [
    [1.5, 0.7, -0.7],
    [-1.4, 0.9, 0.75],
  ] as const) {
    const chair = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.46), chairMat);
    seat.position.y = 0.45;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.48, 0.06), chairMat);
    back.position.set(0, 0.7, -0.21);
    back.rotation.x = -0.16;
    chair.add(seat, back);
    for (const lx of [-0.21, 0.21]) {
      for (const lz of [-0.18, 0.18]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.45, 6), metalMat);
        leg.position.set(lx, 0.225, lz);
        chair.add(leg);
      }
    }
    chair.position.set(cx, 0, cz);
    chair.rotation.y = rot;
    group.add(chair);
  }

  // 营灯与木箱
  const lantern = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffd28a }),
  );
  lantern.position.set(1.15, 0.35, -1.9);
  group.add(lantern);
  const lanternLight = new THREE.PointLight(0xffc27a, 2.2, 8, 2);
  lanternLight.position.set(1.15, 0.55, -1.9);
  group.add(lanternLight);
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.38, 0.4), woodMat);
  crate.position.set(-1.5, 0.19, -1.7);
  group.add(crate);

  let teaBoiled = false;
  return {
    group,
    place(x: number, z: number): void {
      group.position.set(x, 0, z);
    },
    setCamped(visible: boolean): void {
      group.visible = visible;
      if (!visible) {
        teaBoiled = false;
        steam.visible = false;
        steamMaterial.opacity = 0;
      }
    },
    setTea(boiled: boolean): void {
      teaBoiled = boiled;
      steam.visible = boiled;
    },
    update(elapsed: number): void {
      const flicker = 0.78 + 0.22 * Math.sin(elapsed * 9.1) * Math.sin(elapsed * 5.6 + 1.1);
      fireLight.intensity = 6.2 * flicker;
      flameMaterial.opacity = 0.78 * flicker;
      flame.scale.setScalar(0.68 + 0.14 * flicker);
      lanternLight.intensity = 2.0 + 0.25 * Math.sin(elapsed * 3.1);
      if (teaBoiled) {
        steamMaterial.opacity = 0.34 + 0.16 * Math.sin(elapsed * 2.3);
        steam.position.y = 1.22 + 0.08 * Math.sin(elapsed * 1.4);
        steam.scale.setScalar(0.42 + 0.08 * Math.sin(elapsed * 1.9));
      }
    },
  };
}
