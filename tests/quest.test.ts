import { describe, expect, it } from 'vitest';
import {
  canHeal,
  createQuest,
  HEAL_DURATION,
  MASTER_CLUE,
  SICK_PATCH,
  stepQuest,
} from '../src/game/quest';

describe('meadow restore quest', () => {
  it('does not heal unless the panda is close and interacts', () => {
    let quest = createQuest();
    quest = stepQuest(quest, 0, 4, true, 1 / 60);
    expect(quest.phase).toBe('heal');
    expect(canHeal(quest, SICK_PATCH.x, SICK_PATCH.z)).toBe(true);
  });

  it('heals the sick patch, then accepts the master clue', () => {
    let quest = createQuest();
    quest = stepQuest(quest, SICK_PATCH.x, SICK_PATCH.z, true, 1 / 60);
    expect(quest.phase).toBe('healing');

    const steps = Math.ceil(HEAL_DURATION / (1 / 60)) + 2;
    for (let i = 0; i < steps; i += 1) {
      quest = stepQuest(quest, SICK_PATCH.x, SICK_PATCH.z, false, 1 / 60);
    }
    expect(quest.phase).toBe('clue');

    quest = stepQuest(quest, MASTER_CLUE.x, MASTER_CLUE.z, false, 1 / 60);
    expect(quest.phase).toBe('done');
  });
});
