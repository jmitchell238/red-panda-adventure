import { describe, expect, it } from 'vitest';
import { aabbFromCenter, resolveCapsuleAabb, resolveWorld } from '../src/world/collision';

describe('collision', () => {
  it('pushes a capsule out of a box', () => {
    const box = aabbFromCenter(0, 0.5, 0, 0.5, 0.5, 0.5);
    const resolved = resolveCapsuleAabb({ x: 0.4, y: 0, z: 0, radius: 0.3, height: 0.9 }, box);
    expect(resolved.x).toBeGreaterThan(0.4);
  });

  it('keeps the player inside meadow bounds', () => {
    const resolved = resolveWorld(
      { x: 50, y: 0, z: 0, radius: 0.28, height: 0.9 },
      [],
      { minX: -18, maxX: 18, minZ: -18, maxZ: 18 },
    );
    expect(resolved.x).toBeLessThanOrEqual(18 - 0.28);
  });
});
