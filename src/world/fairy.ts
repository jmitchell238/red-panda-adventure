import * as THREE from 'three';
import type { Spot } from '../game/quest';

export class FairyGuide {
  readonly group: THREE.Group;
  private readonly leftWing: THREE.Mesh;
  private readonly rightWing: THREE.Mesh;
  private bob = 0;

  constructor() {
    this.group = new THREE.Group();

    const bodyMat = new THREE.MeshLambertMaterial({ color: 0xf6dfc0 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffe7a3 });
    const wingMat = new THREE.MeshBasicMaterial({
      color: 0xd7f3ff,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
    });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 6), bodyMat);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), bodyMat);
    head.position.y = 0.045;
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 5), glowMat);
    glow.position.set(0, 0.018, 0.028);

    this.leftWing = new THREE.Mesh(new THREE.CircleGeometry(0.05, 7), wingMat);
    this.rightWing = new THREE.Mesh(new THREE.CircleGeometry(0.05, 7), wingMat);
    this.leftWing.position.set(-0.045, 0.022, 0);
    this.rightWing.position.set(0.045, 0.022, 0);
    this.leftWing.rotation.y = 0.7;
    this.rightWing.rotation.y = -0.7;

    this.group.add(body, head, glow, this.leftWing, this.rightWing);
    this.group.position.set(0.45, 0.55, 4.4);
  }

  update(
    pandaX: number,
    pandaY: number,
    pandaZ: number,
    target: Spot,
    dt: number,
    reducedMotion: boolean,
    celebrating: boolean,
  ): void {
    this.bob += dt * (celebrating ? 8 : 4);
    const towardX = target.x - pandaX;
    const towardZ = target.z - pandaZ;
    const len = Math.hypot(towardX, towardZ) || 1;
    const lead = celebrating ? 0.22 : 0.7;
    const desiredX = pandaX + (towardX / len) * lead + 0.28;
    const desiredZ = pandaZ + (towardZ / len) * lead;
    const desiredY = pandaY + 0.34 + (reducedMotion ? 0 : Math.sin(this.bob) * 0.03);
    const follow = reducedMotion ? 1 : 1 - Math.exp(-dt * 3.2);
    this.group.position.x += (desiredX - this.group.position.x) * follow;
    this.group.position.y += (desiredY - this.group.position.y) * follow;
    this.group.position.z += (desiredZ - this.group.position.z) * follow;
    this.group.lookAt(target.x, this.group.position.y, target.z);

    const flap = reducedMotion ? 0.4 : 0.35 + Math.sin(this.bob * 3) * 0.35;
    this.leftWing.rotation.y = 0.55 + flap;
    this.rightWing.rotation.y = -0.55 - flap;
  }
}
