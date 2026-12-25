import * as THREE from 'three';
import type { PlayerState } from './player';

export class FollowCamera {
  readonly camera: THREE.PerspectiveCamera;
  yaw = 0;
  private readonly desired = new THREE.Vector3();
  private readonly look = new THREE.Vector3();

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(50, aspect, 0.1, 80);
    this.camera.position.set(0, 2.4, 5.2);
  }

  resize(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  update(player: PlayerState, dt: number, reducedMotion: boolean, pullIn = 0): void {
    const distance = Math.max(1.5, 2.55 - pullIn);
    const height = pullIn > 0 ? 1.85 : 1.18;
    this.desired.set(
      player.x - Math.sin(this.yaw) * distance,
      player.y + height,
      player.z + Math.cos(this.yaw) * distance,
    );
    const follow = reducedMotion ? 1 : 1 - Math.exp(-dt * 6);
    this.camera.position.lerp(this.desired, follow);
    this.look.set(player.x, player.y + 0.16, player.z);
    this.camera.lookAt(this.look);
  }
}

export function yawBehind(facing: number): number {
  return Math.PI - facing;
}

export function lerpAngle(current: number, target: number, t: number): number {
  let delta = target - current;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return current + delta * Math.min(1, Math.max(0, t));
}

export function followBehind(
  yaw: number,
  facing: number,
  moving: boolean,
  lookHeld: boolean,
  dt: number,
  reducedMotion: boolean,
): number {
  if (lookHeld) return yaw;
  const speed = moving ? 5.4 : 2.2;
  const follow = reducedMotion ? 1 : 1 - Math.exp(-dt * speed);
  return lerpAngle(yaw, yawBehind(facing), follow);
}
