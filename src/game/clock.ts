export const FIXED_DT = 1 / 60;
export const MAX_CATCH_UP_STEPS = 5;

export interface ClockState {
  accumulator: number;
  lastTime: number | null;
}

export function createClock(): ClockState {
  return { accumulator: 0, lastTime: null };
}

export function advanceClock(clock: ClockState, nowMs: number, paused: boolean): number {
  if (clock.lastTime === null) {
    clock.lastTime = nowMs;
    return 0;
  }
  const raw = (nowMs - clock.lastTime) / 1000;
  clock.lastTime = nowMs;
  if (paused) {
    clock.accumulator = 0;
    return 0;
  }
  const dt = Math.min(Math.max(raw, 0), 0.1);
  clock.accumulator += dt;
  let steps = 0;
  while (clock.accumulator >= FIXED_DT && steps < MAX_CATCH_UP_STEPS) {
    clock.accumulator -= FIXED_DT;
    steps += 1;
  }
  if (steps === MAX_CATCH_UP_STEPS) clock.accumulator = 0;
  return steps;
}
