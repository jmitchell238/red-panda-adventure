import * as THREE from 'three';
import { CLUES, PATCHES, WOODS_GATE } from '../game/quest';

interface PatchView {
  sickMat: THREE.MeshLambertMaterial;
  healthyMat: THREE.MeshLambertMaterial;
  wilted: THREE.Group;
  blooms: THREE.Group;
  lights: THREE.MeshBasicMaterial[];
}

export class RestoreSite {
  readonly group: THREE.Group;
  private readonly patches: PatchView[] = [];
  private readonly clues: THREE.Group[] = [];
  private readonly gateGlow: THREE.Mesh;

  constructor() {
    this.group = new THREE.Group();
    PATCHES.forEach((patch, index) => {
      this.patches.push(this.makePatch(patch.x, patch.z, index));
    });
    this.clues.push(this.makeScarf(CLUES[0].x, CLUES[0].z, 0xc9653a));
    this.clues.push(this.makeScarf(CLUES[1].x, CLUES[1].z, 0x5f8f86));
    this.gateGlow = new THREE.Mesh(
      new THREE.RingGeometry(0.7, 1.05, 18),
      new THREE.MeshBasicMaterial({ color: 0xffe7a3, transparent: true, opacity: 0 }),
    );
    this.gateGlow.rotation.x = -Math.PI / 2;
    this.gateGlow.position.set(WOODS_GATE.x, 0.04, WOODS_GATE.z);
    this.group.add(this.gateGlow);
  }

  update(progress: number[], showClues: boolean[], gateOpen: boolean): void {
    this.patches.forEach((patch, index) => {
      const t = Math.min(1, Math.max(0, progress[index] ?? 0));
      patch.healthyMat.opacity = t;
      patch.sickMat.color.setRGB(0.43 + t * 0.08, 0.39 + t * 0.22, 0.35 + t * 0.05);
      patch.wilted.visible = t < 0.85;
      patch.blooms.visible = t > 0.25;
      patch.blooms.scale.setScalar(0.4 + t * 0.6);
      for (const light of patch.lights) {
        light.opacity = 0.18 + t * 0.75;
        light.color.setRGB(0.55 + t * 0.45, 0.42 + t * 0.48, 0.28 + t * 0.36);
      }
    });
    this.clues.forEach((clue, index) => {
      clue.visible = showClues[index] === true;
    });
    (this.gateGlow.material as THREE.MeshBasicMaterial).opacity = gateOpen ? 0.7 : 0;
  }

  private makePatch(x: number, z: number, style: number): PatchView {
    const sickMat = new THREE.MeshLambertMaterial({ color: 0x6d6458 });
    const healthyMat = new THREE.MeshLambertMaterial({ color: 0x7eae62, transparent: true, opacity: 0 });
    const sickGround = new THREE.Mesh(new THREE.CircleGeometry(1.05, 18), sickMat);
    const healthyGround = new THREE.Mesh(new THREE.CircleGeometry(1.05, 18), healthyMat);
    sickGround.rotation.x = -Math.PI / 2;
    healthyGround.rotation.x = -Math.PI / 2;
    sickGround.position.set(x, 0.02, z);
    healthyGround.position.set(x, 0.03, z);

    const wilted = new THREE.Group();
    const blooms = new THREE.Group();
    const lights: THREE.MeshBasicMaterial[] = [];
    const wiltMat = new THREE.MeshLambertMaterial({ color: 0x8a7358 });
    const bloomMat = new THREE.MeshLambertMaterial({ color: style === 1 ? 0xd7a0c8 : 0xc9653a });
    const stemMat = new THREE.MeshLambertMaterial({ color: 0x5d7a4c });
    const plantCount = style === 2 ? 5 : 7;
    for (let i = 0; i < plantCount; i += 1) {
      const angle = (i / plantCount) * Math.PI * 2;
      const px = x + Math.cos(angle) * 0.48;
      const pz = z + Math.sin(angle) * 0.48;
      const wilt = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 5), wiltMat);
      wilt.position.set(px, 0.06, pz);
      wilt.rotation.z = 0.9;
      wilted.add(wilt);

      if (style === 1) {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.18, 5), stemMat);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 5), bloomMat);
        stem.position.set(px, 0.1, pz);
        cap.position.set(px, 0.22, pz);
        cap.scale.set(1, 0.55, 1);
        blooms.add(stem, cap);
      } else {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.22, 5), stemMat);
        const bloom = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 5), bloomMat);
        stem.position.set(px, 0.12, pz);
        bloom.position.set(px, 0.28, pz);
        blooms.add(stem, bloom);
      }
    }

    if (style === 2) {
      for (let i = 0; i < 4; i += 1) {
        const angle = (i / 4) * Math.PI * 2 + 0.4;
        const lightMat = new THREE.MeshBasicMaterial({
          color: 0x8a7048,
          transparent: true,
          opacity: 0.18,
        });
        const light = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 5), lightMat);
        light.position.set(x + Math.cos(angle) * 1.15, 0.55, z + Math.sin(angle) * 1.15);
        this.group.add(light);
        lights.push(lightMat);
      }
    }

    blooms.visible = false;
    this.group.add(sickGround, healthyGround, wilted, blooms);
    return { sickMat, healthyMat, wilted, blooms, lights };
  }

  private makeScarf(x: number, z: number, color: number): THREE.Group {
    const clue = new THREE.Group();
    const cloth = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.06, 0.28),
      new THREE.MeshLambertMaterial({ color }),
    );
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.065, 0.08),
      new THREE.MeshLambertMaterial({ color: 0xf6dfc0 }),
    );
    cloth.position.set(x, 0.05, z);
    stripe.position.set(x, 0.055, z);
    clue.add(cloth, stripe);
    clue.visible = false;
    this.group.add(clue);
    return clue;
  }
}
