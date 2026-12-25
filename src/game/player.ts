import type { InputFrame } from '../input/types';
import { resolveWorld, type Aabb } from '../world/collision';

export const PLAYER_RADIUS = 0.28;
export const PLAYER_HEIGHT = 0.92;
export const WALK_SPEED = 3.4;
export const JUMP_SPEED = 6.2;
export const GRAVITY = 18;
export const COYOTE_TIME = 0.12;
export const JUMP_BUFFER = 0.12;
export const SNIFF_DURATION = 0.7;

export interface PlayerState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  facing: number;
  grounded: boolean;
  coyote: number;
  jumpBuffer: number;
  sniffTime: number;
  sniffing: boolean;
}

export interface WorldCollision {
  boxes: readonly Aabb[];
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  groundY: number;
}

export function createPlayer(x = 0, y = 0, z = 0, facing = Math.PI): PlayerState {
  return {
    x,
    y,
    z,
    vx: 0,
    vy: 0,
    vz: 0,
    facing,
    grounded: true,
    coyote: COYOTE_TIME,
    jumpBuffer: 0,
    sniffTime: 0,
    sniffing: false,
  };
}

export function stepPlayer(
  player: PlayerState,
  input: InputFrame,
  dt: number,
  world: WorldCollision,
  cameraYaw: number,
): PlayerState {
  const next = { ...player };
  const step = Math.min(Math.max(dt, 0), 0.05);

  const sin = Math.sin(cameraYaw);
  const cos = Math.cos(cameraYaw);
  const wishX = input.moveX * cos - input.moveY * sin;
  const wishZ = -input.moveX * sin - input.moveY * cos;
  const wishLen = Math.hypot(wishX, wishZ);
  const dirX = wishLen > 0.001 ? wishX / wishLen : 0;
  const dirZ = wishLen > 0.001 ? wishZ / wishLen : 0;
  const speed = wishLen > 0.001 ? WALK_SPEED * Math.min(1, wishLen) : 0;

  next.vx = dirX * speed;
  next.vz = dirZ * speed;
  if (wishLen > 0.08) {
    next.facing = Math.atan2(dirX, dirZ);
  }

  if (input.jumpPressed) next.jumpBuffer = JUMP_BUFFER;
  else next.jumpBuffer = Math.max(0, next.jumpBuffer - step);

  if (next.grounded) next.coyote = COYOTE_TIME;
  else next.coyote = Math.max(0, next.coyote - step);

  if (next.jumpBuffer > 0 && next.coyote > 0) {
    next.vy = JUMP_SPEED;
    next.grounded = false;
    next.coyote = 0;
    next.jumpBuffer = 0;
  }

  if (input.sniffPressed && next.sniffTime <= 0) {
    next.sniffTime = SNIFF_DURATION;
  }
  next.sniffTime = Math.max(0, next.sniffTime - step);
  next.sniffing = next.sniffTime > 0;

  next.vy -= GRAVITY * step;
  next.x += next.vx * step;
  next.y += next.vy * step;
  next.z += next.vz * step;

  if (next.y <= world.groundY) {
    next.y = world.groundY;
    next.vy = 0;
    next.grounded = true;
  } else {
    next.grounded = false;
  }

  const resolved = resolveWorld(
    {
      x: next.x,
      y: next.y,
      z: next.z,
      radius: PLAYER_RADIUS,
      height: PLAYER_HEIGHT,
    },
    world.boxes,
    world.bounds,
  );
  next.x = resolved.x;
  next.z = resolved.z;

  return next;
}
