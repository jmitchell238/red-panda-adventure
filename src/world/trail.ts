import * as THREE from 'three';
import type { Spot } from '../game/quest';

export class SniffTrail {
  readonly group: THREE.Group;
  private readonly dots: THREE.Mesh[] = [];

  constructor() {
    this.group = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0xf6dfc0, transparent: true, opacity: 0.85 });
    for (let i = 0; i < 8; i += 1) {
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.09, 8), mat);
      dot.rotation.x = -Math.PI / 2;
      dot.visible = false;
      this.dots.push(dot);
      this.group.add(dot);
    }
  }

  update(fromX: number, fromZ: number, target: Spot, visible: boolean): void {
    this.dots.forEach((dot, index) => {
      if (!visible) {
        dot.visible = false;
        return;
      }
      const t = (index + 1) / (this.dots.length + 1);
      dot.visible = true;
      dot.position.set(fromX + (target.x - fromX) * t, 0.05, fromZ + (target.z - fromZ) * t);
    });
  }
}
