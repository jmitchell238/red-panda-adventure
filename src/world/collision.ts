export interface Aabb {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

export interface Capsule {
  x: number;
  y: number;
  z: number;
  radius: number;
  height: number;
}

export function aabbFromCenter(
  x: number,
  y: number,
  z: number,
  halfX: number,
  halfY: number,
  halfZ: number,
): Aabb {
  return {
    minX: x - halfX,
    maxX: x + halfX,
    minY: y - halfY,
    maxY: y + halfY,
    minZ: z - halfZ,
    maxZ: z + halfZ,
  };
}

export function resolveCapsuleAabb(capsule: Capsule, box: Aabb): Capsule {
  const closestX = clamp(capsule.x, box.minX, box.maxX);
  const closestZ = clamp(capsule.z, box.minZ, box.maxZ);
  const dx = capsule.x - closestX;
  const dz = capsule.z - closestZ;
  const distSq = dx * dx + dz * dz;
  const feet = capsule.y;
  const head = capsule.y + capsule.height;

  if (head < box.minY || feet > box.maxY) {
    return capsule;
  }

  if (distSq >= capsule.radius * capsule.radius) {
    return capsule;
  }

  if (distSq < 1e-8) {
    const left = capsule.x - box.minX;
    const right = box.maxX - capsule.x;
    const back = capsule.z - box.minZ;
    const front = box.maxZ - capsule.z;
    const smallest = Math.min(left, right, back, front);
    if (smallest === left) return { ...capsule, x: box.minX - capsule.radius };
    if (smallest === right) return { ...capsule, x: box.maxX + capsule.radius };
    if (smallest === back) return { ...capsule, z: box.minZ - capsule.radius };
    return { ...capsule, z: box.maxZ + capsule.radius };
  }

  const dist = Math.sqrt(distSq);
  const push = capsule.radius - dist;
  return {
    ...capsule,
    x: capsule.x + (dx / dist) * push,
    z: capsule.z + (dz / dist) * push,
  };
}

export function resolveWorld(
  capsule: Capsule,
  boxes: readonly Aabb[],
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number },
): Capsule {
  let next = { ...capsule };
  for (const box of boxes) {
    next = resolveCapsuleAabb(next, box);
  }
  next.x = clamp(next.x, bounds.minX + next.radius, bounds.maxX - next.radius);
  next.z = clamp(next.z, bounds.minZ + next.radius, bounds.maxZ - next.radius);
  return next;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
