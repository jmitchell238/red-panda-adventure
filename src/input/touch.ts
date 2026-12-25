import { emptyInputFrame, normalizeMove, type InputFrame } from './types';

export class TouchInput {
  moveX = 0;
  moveY = 0;
  jumpHeld = false;
  sniffHeld = false;
  private jumpPressed = false;
  private sniffPressed = false;
  private interactPressed = false;
  usedTouch = false;

  setMove(x: number, y: number): void {
    const move = normalizeMove(x, y);
    this.moveX = move.x;
    this.moveY = move.y;
    this.usedTouch = true;
  }

  pressJump(): void {
    this.jumpHeld = true;
    this.jumpPressed = true;
    this.usedTouch = true;
  }

  releaseJump(): void {
    this.jumpHeld = false;
  }

  pressSniff(): void {
    this.sniffHeld = true;
    this.sniffPressed = true;
    this.usedTouch = true;
  }

  releaseSniff(): void {
    this.sniffHeld = false;
  }

  pressInteract(): void {
    this.interactPressed = true;
    this.usedTouch = true;
  }

  sample(): InputFrame {
    const frame = emptyInputFrame();
    frame.moveX = this.moveX;
    frame.moveY = this.moveY;
    frame.jumpHeld = this.jumpHeld;
    frame.jumpPressed = this.jumpPressed;
    frame.sniffPressed = this.sniffPressed;
    frame.interactPressed = this.interactPressed;
    this.jumpPressed = false;
    this.sniffPressed = false;
    this.interactPressed = false;
    return frame;
  }

  reset = (): void => {
    this.moveX = 0;
    this.moveY = 0;
    this.jumpHeld = false;
    this.sniffHeld = false;
    this.jumpPressed = false;
    this.sniffPressed = false;
    this.interactPressed = false;
  };
}

export function mergeInput(keyboard: InputFrame, touch: InputFrame): InputFrame {
  const move = normalizeMove(keyboard.moveX + touch.moveX, keyboard.moveY + touch.moveY);
  return {
    moveX: move.x,
    moveY: move.y,
    jumpPressed: keyboard.jumpPressed || touch.jumpPressed,
    jumpHeld: keyboard.jumpHeld || touch.jumpHeld,
    sniffPressed: keyboard.sniffPressed || touch.sniffPressed,
    interactPressed: keyboard.interactPressed || touch.interactPressed,
    cameraDeltaX: keyboard.cameraDeltaX + touch.cameraDeltaX,
    cameraDeltaY: keyboard.cameraDeltaY + touch.cameraDeltaY,
  };
}
