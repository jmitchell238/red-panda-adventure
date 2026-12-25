export interface InputFrame {
  moveX: number;
  moveY: number;
  jumpPressed: boolean;
  jumpHeld: boolean;
  sniffPressed: boolean;
  interactPressed: boolean;
  cameraDeltaX: number;
  cameraDeltaY: number;
}

export function emptyInputFrame(): InputFrame {
  return {
    moveX: 0,
    moveY: 0,
    jumpPressed: false,
    jumpHeld: false,
    sniffPressed: false,
    interactPressed: false,
    cameraDeltaX: 0,
    cameraDeltaY: 0,
  };
}

export function clampAxis(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(-1, Math.min(1, value));
}

export function normalizeMove(x: number, y: number): { x: number; y: number } {
  const nx = clampAxis(x);
  const ny = clampAxis(y);
  const length = Math.hypot(nx, ny);
  if (length <= 1) return { x: nx, y: ny };
  return { x: nx / length, y: ny / length };
}
