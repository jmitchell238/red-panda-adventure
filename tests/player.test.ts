import { describe, expect, it } from 'vitest';
import { emptyInputFrame } from '../src/input/types';
import { createPlayer, JUMP_SPEED, stepPlayer, TURN_SPEED, WALK_SPEED } from '../src/game/player';
import { MEADOW_BOUNDS } from '../src/world/meadow';

const world = { boxes: [], bounds: MEADOW_BOUNDS, groundY: 0 };

describe('player movement', () => {
  it('walks forward at walk speed', () => {
    const input = emptyInputFrame();
    input.moveY = 1;
    let player = createPlayer(0, 0, 0);
    player = stepPlayer(player, input, 1 / 60, world);
    expect(player.vz).toBeCloseTo(-WALK_SPEED);
    expect(player.z).toBeLessThan(0);
  });

  it('walks backward without turning around', () => {
    const input = emptyInputFrame();
    input.moveY = -1;
    let player = createPlayer(0, 0, 0);
    player = stepPlayer(player, input, 1 / 60, world);
    expect(player.vz).toBeCloseTo(WALK_SPEED);
    expect(player.facing).toBeCloseTo(Math.PI);
  });

  it('turns left when pressing left', () => {
    const input = emptyInputFrame();
    input.moveX = -1;
    let player = createPlayer(0, 0, 0);
    player = stepPlayer(player, input, 1 / 60, world);
    expect(player.facing).toBeGreaterThan(Math.PI);
    expect(player.facing - Math.PI).toBeCloseTo(TURN_SPEED / 60);
  });

  it('jumps and returns to the ground', () => {
    const jump = emptyInputFrame();
    jump.jumpPressed = true;
    let player = createPlayer(0, 0, 0);
    player = stepPlayer(player, jump, 1 / 60, world);
    expect(player.vy).toBeGreaterThan(0);
    expect(player.grounded).toBe(false);
    expect(player.vy).toBeLessThanOrEqual(JUMP_SPEED);

    const idle = emptyInputFrame();
    for (let i = 0; i < 90; i += 1) {
      player = stepPlayer(player, idle, 1 / 60, world);
    }
    expect(player.y).toBe(0);
    expect(player.grounded).toBe(true);
  });

  it('starts a sniff pulse', () => {
    const input = emptyInputFrame();
    input.sniffPressed = true;
    let player = createPlayer();
    player = stepPlayer(player, input, 1 / 60, world);
    expect(player.sniffing).toBe(true);
  });
});
