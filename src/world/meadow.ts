import * as THREE from 'three';
import { aabbFromCenter, type Aabb } from './collision';
import type { QualityProfile } from '../game/quality';

export const MEADOW_BOUNDS = { minX: -18, maxX: 18, minZ: -18, maxZ: 18 };
export const GROUND_Y = 0;

export interface MeadowWorld {
  group: THREE.Group;
  boxes: Aabb[];
  dispose: () => void;
}

const PALETTE = {
  grass: 0x72935f,
  grassDark: 0x5d7a4c,
  bamboo: 0xa9c777,
  trunk: 0x6b4a32,
  rock: 0x8a8178,
  path: 0xc9b48a,
  flower: 0xc9653a,
  cream: 0xf6dfc0,
};

export function buildMeadow(profile: QualityProfile): MeadowWorld {
  const group = new THREE.Group();
  const boxes: Aabb[] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const groundGeo = new THREE.CircleGeometry(22, 32);
  const groundMat = new THREE.MeshLambertMaterial({ color: PALETTE.grass });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  group.add(ground);
  disposables.push(groundGeo, groundMat);

  const pathGeo = new THREE.PlaneGeometry(2.4, 22);
  const pathMat = new THREE.MeshLambertMaterial({ color: PALETTE.path });
  const path = new THREE.Mesh(pathGeo, pathMat);
  path.rotation.x = -Math.PI / 2;
  path.position.set(0, 0.01, -2);
  group.add(path);
  disposables.push(pathGeo, pathMat);

  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.24, 1.4, 6);
  const crownGeo = new THREE.IcosahedronGeometry(0.85, 0);
  const trunkMat = new THREE.MeshLambertMaterial({ color: PALETTE.trunk });
  const crownMat = new THREE.MeshLambertMaterial({ color: PALETTE.grassDark });
  disposables.push(trunkGeo, crownGeo, trunkMat, crownMat);

  const treeSpots = treePositions(profile.foliageCount);
  const treeCount = treeSpots.length;
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const crowns = new THREE.InstancedMesh(crownGeo, crownMat, treeCount);
  const dummy = new THREE.Object3D();
  treeSpots.forEach((spot, index) => {
    dummy.position.set(spot.x, 0.7, spot.z);
    dummy.rotation.set(0, spot.rot, 0);
    dummy.scale.setScalar(spot.scale);
    dummy.updateMatrix();
    trunks.setMatrixAt(index, dummy.matrix);
    dummy.position.set(spot.x, 1.55 * spot.scale, spot.z);
    dummy.updateMatrix();
    crowns.setMatrixAt(index, dummy.matrix);
    boxes.push(aabbFromCenter(spot.x, 0.7, spot.z, 0.28 * spot.scale, 0.7, 0.28 * spot.scale));
  });
  trunks.instanceMatrix.needsUpdate = true;
  crowns.instanceMatrix.needsUpdate = true;
  group.add(trunks, crowns);

  const rockGeo = new THREE.DodecahedronGeometry(0.45, 0);
  const rockMat = new THREE.MeshLambertMaterial({ color: PALETTE.rock });
  disposables.push(rockGeo, rockMat);
  const rocks = [
    { x: 3.2, z: 2.4, s: 1 },
    { x: -4.1, z: 1.6, s: 1.2 },
    { x: 2.6, z: -5.5, s: 0.8 },
    { x: -2.8, z: -7.2, s: 1.1 },
  ];
  for (const rock of rocks) {
    const mesh = new THREE.Mesh(rockGeo, rockMat);
    mesh.position.set(rock.x, 0.28 * rock.s, rock.z);
    mesh.scale.setScalar(rock.s);
    mesh.rotation.set(0.2, rock.x, 0.1);
    group.add(mesh);
    boxes.push(aabbFromCenter(rock.x, 0.3, rock.z, 0.45 * rock.s, 0.35, 0.45 * rock.s));
  }

  const flowerGeo = new THREE.ConeGeometry(0.08, 0.22, 5);
  const flowerMat = new THREE.MeshLambertMaterial({ color: PALETTE.flower });
  disposables.push(flowerGeo, flowerMat);
  for (let i = 0; i < 18; i += 1) {
    const flower = new THREE.Mesh(flowerGeo, flowerMat);
    const angle = (i / 18) * Math.PI * 2;
    flower.position.set(Math.cos(angle) * 5.5, 0.12, Math.sin(angle) * 5.5);
    group.add(flower);
  }

  const markerGeo = new THREE.CylinderGeometry(0.12, 0.16, 1.1, 6);
  const markerMat = new THREE.MeshLambertMaterial({ color: PALETTE.cream });
  const marker = new THREE.Mesh(markerGeo, markerMat);
  marker.position.set(0, 0.55, -10);
  group.add(marker);
  disposables.push(markerGeo, markerMat);
  boxes.push(aabbFromCenter(0, 0.55, -10, 0.18, 0.55, 0.18));

  const bambooGeo = new THREE.CylinderGeometry(0.07, 0.08, 2.4, 5);
  const bambooMat = new THREE.MeshLambertMaterial({ color: PALETTE.bamboo });
  disposables.push(bambooGeo, bambooMat);
  for (let i = 0; i < 10; i += 1) {
    const stalk = new THREE.Mesh(bambooGeo, bambooMat);
    stalk.position.set(-8 + (i % 5) * 0.35, 1.2, -12 - Math.floor(i / 5) * 0.4);
    group.add(stalk);
  }

  return {
    group,
    boxes,
    dispose: () => {
      for (const item of disposables) item.dispose();
    },
  };
}

function treePositions(count: number): Array<{ x: number; z: number; rot: number; scale: number }> {
  const spots: Array<{ x: number; z: number; rot: number; scale: number }> = [];
  for (let i = 0; i < count; i += 1) {
    const ring = 8 + (i % 5) * 1.7;
    const angle = (i / count) * Math.PI * 2 + 0.35;
    const x = Math.cos(angle) * ring;
    const z = Math.sin(angle) * ring;
    if (Math.hypot(x, z - 4) < 7) continue;
    if (Math.abs(x) < 2.4 && z < 6) continue;
    spots.push({
      x,
      z,
      rot: angle,
      scale: 0.85 + (i % 4) * 0.08,
    });
  }
  return spots;
}
