import { emptyInputFrame, normalizeMove, type InputFrame } from './types';

const MOVE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

export class KeyboardInput {
  private readonly down = new Set<string>();
  private jumpPressed = false;
  private sniffPressed = false;
  private interactPressed = false;

  constructor(target: Window = window) {
    target.addEventListener('keydown', this.onKeyDown);
    target.addEventListener('keyup', this.onKeyUp);
    target.addEventListener('blur', this.reset);
  }

  sample(): InputFrame {
    const frame = emptyInputFrame();
    let x = 0;
    let y = 0;
    if (this.down.has('KeyA') || this.down.has('ArrowLeft')) x -= 1;
    if (this.down.has('KeyD') || this.down.has('ArrowRight')) x += 1;
    if (this.down.has('KeyW') || this.down.has('ArrowUp')) y += 1;
    if (this.down.has('KeyS') || this.down.has('ArrowDown')) y -= 1;
    const move = normalizeMove(x, y);
    frame.moveX = move.x;
    frame.moveY = move.y;
    frame.jumpHeld = this.down.has('Space');
    frame.jumpPressed = this.jumpPressed;
    frame.sniffPressed = this.sniffPressed;
    frame.interactPressed = this.interactPressed;
    this.jumpPressed = false;
    this.sniffPressed = false;
    this.interactPressed = false;
    return frame;
  }

  reset = (): void => {
    this.down.clear();
    this.jumpPressed = false;
    this.sniffPressed = false;
    this.interactPressed = false;
  };

  private onKeyDown = (event: KeyboardEvent): void => {
    if (MOVE_KEYS.has(event.code) || event.code === 'Space' || event.code === 'KeyQ' || event.code === 'KeyE') {
      event.preventDefault();
    }
    if (event.repeat) return;
    this.down.add(event.code);
    if (event.code === 'Space') this.jumpPressed = true;
    if (event.code === 'KeyQ') this.sniffPressed = true;
    if (event.code === 'KeyE') this.interactPressed = true;
  };

  private onKeyUp = (event: KeyboardEvent): void => {
    this.down.delete(event.code);
  };
}
