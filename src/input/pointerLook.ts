export class PointerLook {
  private pointerId: number | null = null;
  private lastX = 0;
  private lastY = 0;
  private deltaX = 0;
  private deltaY = 0;

  constructor(private readonly target: HTMLElement) {
    target.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onUp);
  }

  sample(): { cameraDeltaX: number; cameraDeltaY: number } {
    const sample = { cameraDeltaX: this.deltaX, cameraDeltaY: this.deltaY };
    this.deltaX = 0;
    this.deltaY = 0;
    return sample;
  }

  reset = (): void => {
    this.pointerId = null;
    this.deltaX = 0;
    this.deltaY = 0;
    this.target.classList.remove('looking');
  };

  private onDown = (event: PointerEvent): void => {
    if (this.pointerId !== null) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    this.pointerId = event.pointerId;
    this.lastX = event.clientX;
    this.lastY = event.clientY;
    this.target.classList.add('looking');
    this.target.setPointerCapture(event.pointerId);
  };

  private onMove = (event: PointerEvent): void => {
    if (this.pointerId !== event.pointerId) return;
    this.addDelta(event.clientX, event.clientY);
  };

  private onUp = (event: PointerEvent): void => {
    if (this.pointerId !== event.pointerId) return;
    this.addDelta(event.clientX, event.clientY);
    this.pointerId = null;
    this.target.classList.remove('looking');
    if (this.target.hasPointerCapture(event.pointerId)) {
      this.target.releasePointerCapture(event.pointerId);
    }
  };

  private addDelta(x: number, y: number): void {
    this.deltaX += x - this.lastX;
    this.deltaY += y - this.lastY;
    this.lastX = x;
    this.lastY = y;
  }
}
