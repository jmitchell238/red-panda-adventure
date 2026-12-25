import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export interface LoadedPanda {
  root: THREE.Group;
  triangles: number;
}

export async function loadPanda(url: string): Promise<LoadedPanda> {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(url);
  const root = gltf.scene;
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;
    const material = mesh.material;
    if (Array.isArray(material)) {
      mesh.material = material.map(toLambert);
    } else if (material) {
      mesh.material = toLambert(material);
    }
    mesh.castShadow = false;
    mesh.receiveShadow = false;
  });

  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  root.position.x -= center.x;
  root.position.z -= center.z;
  root.position.y -= box.min.y;

  // Blender proxy faces -Y in source; glTF export is Y-up. Rotate so the nose points +Z in play space.
  root.rotation.y = Math.PI;

  let triangles = 0;
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    const index = mesh.geometry.getIndex();
    triangles += index ? index.count / 3 : mesh.geometry.getAttribute('position').count / 3;
  });

  if (size.y < 0.2 || size.y > 4) {
    console.warn('Panda proxy scale looks unexpected', size);
  }

  return { root, triangles };
}

function toLambert(material: THREE.Material): THREE.Material {
  const source = material as THREE.MeshStandardMaterial;
  const lambert = new THREE.MeshLambertMaterial({
    color: source.color ? source.color.clone() : new THREE.Color(0xffffff),
    vertexColors: Boolean(source.vertexColors),
  });
  material.dispose();
  return lambert;
}
