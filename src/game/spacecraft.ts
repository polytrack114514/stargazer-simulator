import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

/** NASA 的 GLB 模型用 Draco 压缩网格，解码器随站点一起发布在 data/draco */
let dracoLoader: DRACOLoader | null = null;

function getGltfLoader(): GLTFLoader {
  if (!dracoLoader) {
    dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('./data/draco/');
    dracoLoader.setDecoderConfig({ type: 'wasm' });
  }
  const loader = new GLTFLoader();
  loader.setDRACOLoader(dracoLoader);
  return loader;
}

/**
 * 加载 NASA 3D Resources 的 GLB 航天器模型，
 * 归一化到指定尺寸并把包围盒中心移到原点，方便直接摆放和旋转。
 */
export function loadSpacecraftModel(
  url: string,
  targetSize: number,
  onReady: (model: THREE.Group) => void,
  options: { brighten?: boolean } = {},
): void {
  const loader = getGltfLoader();
  loader.load(
    url,
    (gltf) => {
      const root = gltf.scene;
      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = targetSize / maxDim;
      root.scale.setScalar(scale);
      root.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

      root.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const material = child.material;
        if (material instanceof THREE.MeshStandardMaterial) {
          material.metalness = Math.min(material.metalness, 0.65);
          material.roughness = Math.max(material.roughness, 0.42);
          if (options.brighten) {
            material.emissive = new THREE.Color(0x7f8fb5);
            material.emissiveIntensity = 0.85;
          }
          material.needsUpdate = true;
        }
      });

      const pivot = new THREE.Group();
      pivot.add(root);
      onReady(pivot);
    },
    undefined,
    () => {
      // 模型加载失败时保持游戏原样
    },
  );
}
