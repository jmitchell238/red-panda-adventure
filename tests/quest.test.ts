import { describe, expect, it } from 'vitest';
import {
  canHeal,
  CLUES,
  createQuest,
  HEAL_DURATION,
  PATCHES,
  stepQuest,
  WOODS_GATE,
} from '../src/game/quest';

function finishHeal(quest: ReturnType<typeof createQuest>, x: number, z: number) {
  let next = stepQuest(quest, x, z, true, 1 / 60);
  const steps = Math.ceil(HEAL_DURATION / (1 / 60)) + 2;
  for (let i = 0; i < steps; i += 1) {
    next = stepQuest(next, x, z, false, 1 / 60);
  }
  return next;
}

describe('meadow restore quest', () => {
  it('does not heal unless the panda is close and interacts', () => {
    let quest = createQuest();
    quest = stepQuest(quest, 0, 8, true, 1 / 60);
    expect(quest.phase).toBe('heal');
    expect(canHeal(quest, PATCHES[0].x, PATCHES[0].z)).toBe(true);
  });

  it('runs the three-patch meadow loop through the woods gate', () => {
    let quest = createQuest();
    quest = finishHeal(quest, PATCHES[0].x, PATCHES[0].z);
    expect(quest.phase).toBe('clue');

    quest = stepQuest(quest, CLUES[0].x, CLUES[0].z, false, 1 / 60);
    expect(quest.phase).toBe('heal');
    expect(quest.patchIndex).toBe(1);

    quest = finishHeal(quest, PATCHES[1].x, PATCHES[1].z);
    expect(quest.patchIndex).toBe(2);
    quest = finishHeal(quest, PATCHES[2].x, PATCHES[2].z);
    expect(quest.phase).toBe('clue');
    expect(quest.clueIndex).toBe(1);

    quest = stepQuest(quest, CLUES[1].x, CLUES[1].z, false, 1 / 60);
    expect(quest.phase).toBe('gate');

    quest = stepQuest(quest, WOODS_GATE.x, WOODS_GATE.z, false, 1 / 60);
    expect(quest.phase).toBe('done');
  });
});
