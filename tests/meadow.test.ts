import { describe, expect, it } from 'vitest';
import { PATCHES } from '../src/game/quest';
import { meadowTreeSpots } from '../src/world/meadow';

describe('meadow clearings', () => {
  it('keeps trees off the path and the sick patches', () => {
    const trees = meadowTreeSpots(48);
    expect(trees.length).toBeGreaterThan(10);
    for (const tree of trees) {
      expect(Math.abs(tree.x) >= 2.6 || tree.z >= 6 || tree.z <= -20).toBe(true);
      for (const patch of PATCHES) {
        expect(Math.hypot(tree.x - patch.x, tree.z - patch.z)).toBeGreaterThan(3.2);
      }
      expect(distanceToSegment(tree.x, tree.z, 0, -4.4, PATCHES[1].x, PATCHES[1].z)).toBeGreaterThan(2.1);
      expect(distanceToSegment(tree.x, tree.z, 0, -9.2, PATCHES[2].x, PATCHES[2].z)).toBeGreaterThan(2.1);
    }
  });
});

function distanceToSegment(x: number, z: number, ax: number, az: number, bx: number, bz: number): number {
  const abx = bx - ax;
  const abz = bz - az;
  const lenSq = abx * abx + abz * abz || 1;
  const t = Math.max(0, Math.min(1, ((x - ax) * abx + (z - az) * abz) / lenSq));
  return Math.hypot(x - (ax + abx * t), z - (az + abz * t));
}
