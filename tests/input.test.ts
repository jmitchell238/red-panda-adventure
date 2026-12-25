import { describe, expect, it } from 'vitest';
import { applyCameraYaw } from '../src/input/look';
import { clampAxis, normalizeMove } from '../src/input/types';
import { mergeInput, TouchInput } from '../src/input/touch';
import { emptyInputFrame } from '../src/input/types';

describe('input normalization', () => {
  it('clamps axes to [-1, 1]', () => {
    expect(clampAxis(2)).toBe(1);
    expect(clampAxis(-4)).toBe(-1);
    expect(clampAxis(Number.NaN)).toBe(0);
  });

  it('normalizes diagonal movement', () => {
    const move = normalizeMove(1, 1);
    expect(move.x).toBeCloseTo(Math.SQRT1_2);
    expect(move.y).toBeCloseTo(Math.SQRT1_2);
  });

  it('merges keyboard and touch without exceeding unit length', () => {
    const keyboard = emptyInputFrame();
    keyboard.moveX = 1;
    const touch = emptyInputFrame();
    touch.moveY = 1;
    touch.jumpPressed = true;
    const merged = mergeInput(keyboard, touch);
    expect(Math.hypot(merged.moveX, merged.moveY)).toBeCloseTo(1);
    expect(merged.jumpPressed).toBe(true);
    const helper = new TouchInput();
    helper.pressInteract();
    expect(mergeInput(keyboard, helper.sample()).interactPressed).toBe(true);
  });

  it('turns mouse drag into camera yaw', () => {
    expect(applyCameraYaw(0, 100)).toBeCloseTo(-0.5);
    expect(applyCameraYaw(1, Number.NaN)).toBe(1);
  });

  it('clears touch state on reset', () => {
    const touch = new TouchInput();
    touch.setMove(0.5, -0.25);
    touch.pressJump();
    touch.reset();
    const frame = touch.sample();
    expect(frame.moveX).toBe(0);
    expect(frame.moveY).toBe(0);
    expect(frame.jumpHeld).toBe(false);
    expect(frame.jumpPressed).toBe(false);
  });
});
