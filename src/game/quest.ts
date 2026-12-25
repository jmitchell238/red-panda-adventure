export type QuestPhase = 'heal' | 'healing' | 'clue' | 'done';

export interface QuestState {
  phase: QuestPhase;
  healTime: number;
}

export interface Spot {
  x: number;
  z: number;
}

export const SICK_PATCH: Spot = { x: 0, z: 1.4 };
export const MASTER_CLUE: Spot = { x: 0, z: -7.6 };
export const INTERACT_RANGE = 3.0;
export const CLUE_RANGE = 1.35;
export const HEAL_DURATION = 1.4;

export function createQuest(): QuestState {
  return { phase: 'heal', healTime: 0 };
}

export function distanceTo(x: number, z: number, spot: Spot): number {
  return Math.hypot(x - spot.x, z - spot.z);
}

export function nearSpot(x: number, z: number, spot: Spot, range: number): boolean {
  return distanceTo(x, z, spot) <= range;
}

export function guideTarget(quest: QuestState): Spot {
  if (quest.phase === 'clue' || quest.phase === 'done') return MASTER_CLUE;
  return SICK_PATCH;
}

export function canHeal(quest: QuestState, x: number, z: number): boolean {
  return quest.phase === 'heal' && nearSpot(x, z, SICK_PATCH, INTERACT_RANGE);
}

export function stepQuest(
  quest: QuestState,
  x: number,
  z: number,
  interactPressed: boolean,
  dt: number,
): QuestState {
  const next = { ...quest };
  const step = Math.min(Math.max(dt, 0), 0.05);

  if (next.phase === 'heal' && interactPressed && canHeal(next, x, z)) {
    next.phase = 'healing';
    next.healTime = HEAL_DURATION;
  }

  if (next.phase === 'healing') {
    next.healTime = Math.max(0, next.healTime - step);
    if (next.healTime <= 0) next.phase = 'clue';
  }

  if (next.phase === 'clue' && nearSpot(x, z, MASTER_CLUE, CLUE_RANGE)) {
    next.phase = 'done';
  }

  return next;
}

export function healProgress(quest: QuestState): number {
  if (quest.phase === 'heal') return 0;
  if (quest.phase === 'healing') return 1 - quest.healTime / HEAL_DURATION;
  return 1;
}

export function questHint(quest: QuestState, x: number, z: number): string {
  if (quest.phase === 'heal') {
    return canHeal(quest, x, z) ? 'Help the fairy heal this patch' : 'Follow the fairy to the sick patch';
  }
  if (quest.phase === 'healing') return 'The land is healing';
  if (quest.phase === 'clue') return 'A clue from your master appeared';
  return 'You found a clue. The path ahead is open.';
}
