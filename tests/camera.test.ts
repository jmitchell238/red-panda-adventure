import { describe, expect, it } from 'vitest';
import { followBehind, lerpAngle, yawBehind } from '../src/game/camera';

describe('follow camera', () => {
  it('places the camera behind the panda facing', () => {
    expect(yawBehind(Math.PI)).toBeCloseTo(0);
    expect(yawBehind(-Math.PI / 2)).toBeCloseTo((3 * Math.PI) / 2);
    expect(yawBehind(Math.PI / 2)).toBeCloseTo(Math.PI / 2);
  });

  it('turns toward the panda instead of staying at a fixed yaw', () => {
    const next = followBehind(0, -Math.PI / 2, true, false, 1 / 60, false);
    expect(next).not.toBeCloseTo(0);
    expect(Math.abs(lerpAngle(next, yawBehind(-Math.PI / 2), 0) - next)).toBeLessThan(0.001);
  });

  it('keeps a manual look until the hold ends', () => {
    expect(followBehind(0.4, Math.PI, true, true, 1 / 60, false)).toBe(0.4);
  });

  it('settles behind the panda after walking stops', () => {
    const next = followBehind(0.8, Math.PI, false, false, 1 / 60, false);
    expect(next).toBeLessThan(0.8);
  });
});
