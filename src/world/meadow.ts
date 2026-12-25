import * as THREE from 'three';
import { aabbFromCenter, type Aabb } from './collision';
import type { QualityProfile } from '../game/quality';

export const MEADOW_BOUNDS = { minX: -18, maxX: 18, minZ: -24, maxZ: 18 };
export const GROUND_Y = 0;

export interface MeadowWorld {
  group: THREE.Group;
  boxes: Aabb[];
  cameraBoxes: Aabb[];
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
  const cameraBoxes: Aabb[] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const groundGeo = new THREE.CircleGeometry(28, 32);
  const groundMat = new THREE.MeshLambertMaterial({ color: PALETTE.grass });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  group.add(ground);
  disposables.push(groundGeo, groundMat);

  const pathGeo = new THREE.PlaneGeometry(1.55, 30);
  const pathMat = new THREE.MeshLambertMaterial({ color: PALETTE.path });
  const path = new THREE.Mesh(pathGeo, pathMat);
  path.rotation.x = -Math.PI / 2;
  path.position.set(0, 0.01, -6);
  group.add(path);
  disposables.push(pathGeo, pathMat);

  const sidePathMat = new THREE.MeshLambertMaterial({ color: 0xd4c197 });
  const leftPathGeo = new THREE.PlaneGeometry(6.8, 1.15);
  const rightPathGeo = new THREE.PlaneGeometry(7.0, 1.15);
  const leftPath = new THREE.Mesh(leftPathGeo, sidePathMat);
  const rightPath = new THREE.Mesh(rightPathGeo, sidePathMat);
  leftPath.rotation.x = -Math.PI / 2;
  rightPath.rotation.x = -Math.PI / 2;
  leftPath.position.set(-3.3, 0.015, -4.4);
  rightPath.position.set(3.4, 0.015, -9.2);
  group.add(leftPath, rightPath);
  disposables.push(leftPathGeo, rightPathGeo, sidePathMat);

  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.24, 1.4, 6);
  const crownGeo = new THREE.IcosahedronGeometry(0.72, 0);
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
    cameraBoxes.push(aabbFromCenter(spot.x, 1.15, spot.z, 0.82 * spot.scale, 1.15, 0.82 * spot.scale));
  });
  trunks.instanceMatrix.needsUpdate = true;
  crowns.instanceMatrix.needsUpdate = true;
  group.add(trunks, crowns);

  const rockGeo = new THREE.DodecahedronGeometry(0.28, 0);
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
    mesh.position.set(rock.x, 0.18 * rock.s, rock.z);
    mesh.scale.setScalar(rock.s);
    mesh.rotation.set(0.2, rock.x, 0.1);
    group.add(mesh);
    const rockBox = aabbFromCenter(rock.x, 0.2, rock.z, 0.28 * rock.s, 0.22, 0.28 * rock.s);
    boxes.push(rockBox);
    cameraBoxes.push(rockBox);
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
  marker.position.set(1.55, 0.55, -12.4);
  group.add(marker);
  disposables.push(markerGeo, markerMat);
  const markerBox = aabbFromCenter(1.55, 0.55, -12.4, 0.18, 0.55, 0.18);
  boxes.push(markerBox);
  cameraBoxes.push(markerBox);

  const bambooGeo = new THREE.CylinderGeometry(0.07, 0.08, 2.4, 5);
  const bambooMat = new THREE.MeshLambertMaterial({ color: PALETTE.bamboo });
  disposables.push(bambooGeo, bambooMat);
  for (let i = 0; i < 16; i += 1) {
    const stalk = new THREE.Mesh(bambooGeo, bambooMat);
    const side = i < 8 ? -1.7 : 1.7;
    stalk.position.set(side + ((i % 3) - 1) * 0.22, 1.2, -16.4 - (i % 8) * 0.38);
    group.add(stalk);
  }

  const mushroomGeo = new THREE.CylinderGeometry(0.05, 0.06, 0.18, 6);
  const capGeo = new THREE.SphereGeometry(0.12, 7, 5);
  const stemMat = new THREE.MeshLambertMaterial({ color: PALETTE.cream });
  const capMat = new THREE.MeshLambertMaterial({ color: 0xd7a0c8 });
  disposables.push(mushroomGeo, capGeo, stemMat, capMat);
  const mushrooms = [
    { x: -5.4, z: -3.2 },
    { x: -7.4, z: -5.1 },
    { x: 5.6, z: -8.1 },
    { x: 7.6, z: -10.2 },
    { x: -2.2, z: -14.6 },
    { x: 2.4, z: -15.1 },
  ];
  for (const spot of mushrooms) {
    const stem = new THREE.Mesh(mushroomGeo, stemMat);
    const cap = new THREE.Mesh(capGeo, capMat);
    stem.position.set(spot.x, 0.1, spot.z);
    cap.position.set(spot.x, 0.22, spot.z);
    cap.scale.set(1, 0.55, 1);
    group.add(stem, cap);
  }

  return {
    group,
    boxes,
    cameraBoxes,
    dispose: () => {
      for (const item of disposables) item.dispose();
    },
  };
}

export function meadowTreeSpots(count: number): Array<{ x: number; z: number; rot: number; scale: number }> {
  const spots: Array<{ x: number; z: number; rot: number; scale: number }> = [];
  for (let i = 0; i < count; i += 1) {
    const ring = 8 + (i % 5) * 1.7;
    const angle = (i / count) * Math.PI * 2 + 0.35;
    const x = Math.cos(angle) * ring;
    const z = Math.sin(angle) * ring;
    if (inPlayClearing(x, z)) continue;
    spots.push({
      x,
      z,
      rot: angle,
      scale: 0.85 + (i % 4) * 0.08,
    });
  }
  return spots;
}

function treePositions(count: number): Array<{ x: number; z: number; rot: number; scale: number }> {
  return meadowTreeSpots(count);
}

function inPlayClearing(x: number, z: number): boolean {
  if (Math.hypot(x, z - 4) < 7) return true;
  if (Math.abs(x) < 2.6 && z < 6 && z > -20) return true;
  if (Math.hypot(x + 6.6, z + 4.4) < 3.2) return true;
  if (Math.hypot(x - 6.8, z + 9.2) < 3.2) return true;
  if (nearSegment(x, z, 0, -4.4, -6.6, -4.4, 2.1)) return true;
  if (nearSegment(x, z, 0, -9.2, 6.8, -9.2, 2.1)) return true;
  return false;
}

function nearSegment(
  x: number,
  z: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
  radius: number,
): boolean {
  const abx = bx - ax;
  const abz = bz - az;
  const lenSq = abx * abx + abz * abz || 1;
  const t = Math.max(0, Math.min(1, ((x - ax) * abx + (z - az) * abz) / lenSq));
  return Math.hypot(x - (ax + abx * t), z - (az + abz * t)) < radius;
}
