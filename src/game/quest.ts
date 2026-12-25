export type QuestPhase = 'heal' | 'healing' | 'clue' | 'gate' | 'done';

export interface QuestState {
  phase: QuestPhase;
  patchIndex: number;
  clueIndex: number;
  healTime: number;
  healed: boolean[];
}

export interface Spot {
  x: number;
  z: number;
}

export const PATCHES: Spot[] = [
  { x: 0, z: 1.4 },
  { x: -6.6, z: -4.4 },
  { x: 6.8, z: -9.2 },
];
export const CLUES: Spot[] = [
  { x: 0, z: -7.6 },
  { x: 0, z: -15.4 },
];
export const WOODS_GATE: Spot = { x: 0, z: -18.2 };
export const INTERACT_RANGE = 2.8;
export const CLUE_RANGE = 1.45;
export const GATE_RANGE = 1.8;
export const HEAL_DURATION = 1.4;

export function createQuest(): QuestState {
  return {
    phase: 'heal',
    patchIndex: 0,
    clueIndex: 0,
    healTime: 0,
    healed: PATCHES.map(() => false),
  };
}

export function distanceTo(x: number, z: number, spot: Spot): number {
  return Math.hypot(x - spot.x, z - spot.z);
}

export function nearSpot(x: number, z: number, spot: Spot, range: number): boolean {
  return distanceTo(x, z, spot) <= range;
}

export function currentPatch(quest: QuestState): Spot {
  return PATCHES[Math.min(quest.patchIndex, PATCHES.length - 1)];
}

export function currentClue(quest: QuestState): Spot {
  return CLUES[Math.min(quest.clueIndex, CLUES.length - 1)];
}

export function guideTarget(quest: QuestState): Spot {
  if (quest.phase === 'clue') return currentClue(quest);
  if (quest.phase === 'gate' || quest.phase === 'done') return WOODS_GATE;
  return currentPatch(quest);
}

export function canHeal(quest: QuestState, x: number, z: number): boolean {
  return quest.phase === 'heal' && nearSpot(x, z, currentPatch(quest), INTERACT_RANGE);
}

export function stepQuest(
  quest: QuestState,
  x: number,
  z: number,
  interactPressed: boolean,
  dt: number,
): QuestState {
  const next: QuestState = { ...quest, healed: [...quest.healed] };
  const step = Math.min(Math.max(dt, 0), 0.05);

  if (next.phase === 'heal' && interactPressed && canHeal(next, x, z)) {
    next.phase = 'healing';
    next.healTime = HEAL_DURATION;
  }

  if (next.phase === 'healing') {
    next.healTime = Math.max(0, next.healTime - step);
    if (next.healTime <= 0) {
      next.healed[next.patchIndex] = true;
      if (next.patchIndex === 0) {
        next.phase = 'clue';
        next.clueIndex = 0;
      } else if (next.patchIndex < PATCHES.length - 1) {
        next.patchIndex += 1;
        next.phase = 'heal';
      } else {
        next.phase = 'clue';
        next.clueIndex = 1;
      }
    }
  }

  if (next.phase === 'clue' && nearSpot(x, z, currentClue(next), CLUE_RANGE)) {
    if (next.clueIndex === 0) {
      next.patchIndex = 1;
      next.phase = 'heal';
    } else {
      next.phase = 'gate';
    }
  }

  if (next.phase === 'gate' && nearSpot(x, z, WOODS_GATE, GATE_RANGE)) {
    next.phase = 'done';
  }

  return next;
}

export function patchProgress(quest: QuestState, index: number): number {
  if (quest.healed[index]) return 1;
  if (quest.phase === 'healing' && quest.patchIndex === index) {
    return 1 - quest.healTime / HEAL_DURATION;
  }
  return 0;
}

export function clueVisible(quest: QuestState, index: number): boolean {
  if (index === 0) return quest.healed[0];
  return quest.healed[2] === true;
}

export function questHint(quest: QuestState, x: number, z: number): string {
  if (quest.phase === 'heal') {
    if (canHeal(quest, x, z)) return 'Help the fairy heal this patch';
    if (quest.patchIndex === 0) return 'Follow the fairy to the sick patch';
    if (quest.patchIndex === 1) return 'A wilted clearing is off the left side';
    return 'The fairy is leading to another sick patch';
  }
  if (quest.phase === 'healing') return 'The land is healing';
  if (quest.phase === 'clue') {
    return quest.clueIndex === 0 ? 'A clue from your master appeared' : 'Another clue is waiting on the path';
  }
  if (quest.phase === 'gate') return 'The bamboo path is open';
  return 'You restored the meadow. The woods are waiting.';
}
