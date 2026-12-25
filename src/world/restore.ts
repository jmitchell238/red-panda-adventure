import * as THREE from 'three';
import { MASTER_CLUE, SICK_PATCH } from '../game/quest';

export class RestoreSite {
  readonly group: THREE.Group;
  private readonly sickGround: THREE.Mesh;
  private readonly healthyGround: THREE.Mesh;
  private readonly wilted: THREE.Group;
  private readonly blooms: THREE.Group;
  private readonly clue: THREE.Group;
  private readonly sickMat: THREE.MeshLambertMaterial;
  private readonly healthyMat: THREE.MeshLambertMaterial;

  constructor() {
    this.group = new THREE.Group();

    this.sickMat = new THREE.MeshLambertMaterial({ color: 0x6d6458 });
    this.healthyMat = new THREE.MeshLambertMaterial({ color: 0x7eae62, transparent: true, opacity: 0 });
    this.sickGround = new THREE.Mesh(new THREE.CircleGeometry(1.55, 18), this.sickMat);
    this.healthyGround = new THREE.Mesh(new THREE.CircleGeometry(1.55, 18), this.healthyMat);
    this.sickGround.rotation.x = -Math.PI / 2;
    this.healthyGround.rotation.x = -Math.PI / 2;
    this.sickGround.position.set(SICK_PATCH.x, 0.02, SICK_PATCH.z);
    this.healthyGround.position.set(SICK_PATCH.x, 0.03, SICK_PATCH.z);

    this.wilted = new THREE.Group();
    this.blooms = new THREE.Group();
    const wiltMat = new THREE.MeshLambertMaterial({ color: 0x8a7358 });
    const bloomMat = new THREE.MeshLambertMaterial({ color: 0xc9653a });
    const stemMat = new THREE.MeshLambertMaterial({ color: 0x5d7a4c });
    for (let i = 0; i < 7; i += 1) {
      const angle = (i / 7) * Math.PI * 2;
      const x = SICK_PATCH.x + Math.cos(angle) * 0.7;
      const z = SICK_PATCH.z + Math.sin(angle) * 0.7;
      const wilt = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 5), wiltMat);
      wilt.position.set(x, 0.06, z);
      wilt.rotation.z = 0.9;
      this.wilted.add(wilt);

      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.22, 5), stemMat);
      const bloom = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 5), bloomMat);
      stem.position.set(x, 0.12, z);
      bloom.position.set(x, 0.28, z);
      this.blooms.add(stem, bloom);
    }
    this.blooms.visible = false;

    this.clue = new THREE.Group();
    const cloth = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.06, 0.28),
      new THREE.MeshLambertMaterial({ color: 0xc9653a }),
    );
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.065, 0.08),
      new THREE.MeshLambertMaterial({ color: 0xf6dfc0 }),
    );
    cloth.position.set(MASTER_CLUE.x, 0.05, MASTER_CLUE.z);
    stripe.position.set(MASTER_CLUE.x, 0.055, MASTER_CLUE.z);
    this.clue.add(cloth, stripe);
    this.clue.visible = false;

    this.group.add(this.sickGround, this.healthyGround, this.wilted, this.blooms, this.clue);
  }

  update(progress: number, showClue: boolean): void {
    const t = Math.min(1, Math.max(0, progress));
    this.healthyMat.opacity = t;
    this.sickMat.color.setRGB(0.43 + t * 0.08, 0.39 + t * 0.22, 0.35 + t * 0.05);
    this.wilted.visible = t < 0.85;
    this.blooms.visible = t > 0.25;
    this.blooms.scale.setScalar(0.4 + t * 0.6);
    this.clue.visible = showClue;
  }
}
