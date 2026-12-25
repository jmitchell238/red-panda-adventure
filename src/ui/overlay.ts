import type { TouchInput } from '../input/touch';

export interface OverlayHandles {
  root: HTMLDivElement;
  setTouchVisible: (visible: boolean) => void;
  setSniffing: (sniffing: boolean) => void;
  setHint: (hint: string) => void;
  setHelpVisible: (visible: boolean) => void;
  showError: (message: string) => void;
  hideStart: () => void;
}

export function createOverlay(
  parent: HTMLElement,
  touch: TouchInput,
  onStart: () => void,
  onToggleHud: () => void,
): OverlayHandles {
  const root = document.createElement('div');
  root.className = 'overlay';
  root.innerHTML = `
    <div class="start-card" id="start-card">
      <p class="title">Red Panda Adventure</p>
      <p class="hint">Follow the fairy. Heal the sick places. Find the clues.</p>
      <button type="button" class="start-btn" id="start-btn">Play</button>
      <p class="keys">W/S or up/down to walk · A/D or left/right to turn · Space jump · Q sniff · E help</p>
      <p class="keys">Enter or Space also starts</p>
    </div>
    <div class="error-card" id="error-card" hidden></div>
    <div class="touch-ui" id="touch-ui" hidden>
      <div class="stick" id="stick">
        <div class="knob" id="knob"></div>
      </div>
      <div class="actions">
        <button type="button" class="pad sniff" id="sniff-btn" aria-label="Sniff">Sniff</button>
        <button type="button" class="pad jump" id="jump-btn" aria-label="Jump">Jump</button>
      </div>
    </div>
    <button type="button" class="hud-toggle" id="hud-toggle" aria-label="Performance">i</button>
    <div class="quest-hint" id="quest-hint" hidden></div>
    <button type="button" class="pad help" id="help-btn" hidden>Help</button>
    <div class="sniff-pulse" id="sniff-pulse" hidden></div>
  `;
  parent.appendChild(root);

  const startCard = root.querySelector('#start-card') as HTMLDivElement;
  const startBtn = root.querySelector('#start-btn') as HTMLButtonElement;
  const errorCard = root.querySelector('#error-card') as HTMLDivElement;
  const touchUi = root.querySelector('#touch-ui') as HTMLDivElement;
  const stick = root.querySelector('#stick') as HTMLDivElement;
  const knob = root.querySelector('#knob') as HTMLDivElement;
  const jumpBtn = root.querySelector('#jump-btn') as HTMLButtonElement;
  const sniffBtn = root.querySelector('#sniff-btn') as HTMLButtonElement;
  const hudToggle = root.querySelector('#hud-toggle') as HTMLButtonElement;
  const sniffPulse = root.querySelector('#sniff-pulse') as HTMLDivElement;
  const questHint = root.querySelector('#quest-hint') as HTMLDivElement;
  const helpBtn = root.querySelector('#help-btn') as HTMLButtonElement;

  startBtn.addEventListener('click', () => onStart());
  hudToggle.addEventListener('click', () => onToggleHud());

  bindHold(jumpBtn, () => touch.pressJump(), () => touch.releaseJump());
  bindHold(sniffBtn, () => touch.pressSniff(), () => touch.releaseSniff());
  helpBtn.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    touch.pressInteract();
  });
  bindStick(stick, knob, touch);

  window.addEventListener('pointercancel', () => touch.reset());
  window.addEventListener('blur', () => touch.reset());

  return {
    root,
    setTouchVisible: (visible) => {
      touchUi.hidden = !visible;
    },
    setSniffing: (sniffing) => {
      sniffPulse.hidden = !sniffing;
    },
    setHint: (hint) => {
      questHint.hidden = hint.length === 0;
      questHint.textContent = hint;
    },
    setHelpVisible: (visible) => {
      helpBtn.hidden = !visible;
    },
    showError: (message) => {
      startCard.hidden = true;
      errorCard.hidden = false;
      errorCard.textContent = message;
    },
    hideStart: () => {
      startCard.hidden = true;
    },
  };
}

function bindHold(button: HTMLButtonElement, down: () => void, up: () => void): void {
  const release = (event: PointerEvent) => {
    button.releasePointerCapture(event.pointerId);
    up();
  };
  button.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    down();
  });
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
}

function bindStick(stick: HTMLDivElement, knob: HTMLDivElement, touch: TouchInput): void {
  let activeId: number | null = null;

  const update = (event: PointerEvent) => {
    const rect = stick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const max = rect.width * 0.38;
    const len = Math.hypot(dx, dy) || 1;
    const scale = Math.min(1, max / len);
    const kx = dx * scale;
    const ky = dy * scale;
    knob.style.transform = `translate(${kx}px, ${ky}px)`;
    touch.setMove(kx / max, -ky / max);
  };

  const end = () => {
    activeId = null;
    knob.style.transform = 'translate(0px, 0px)';
    touch.setMove(0, 0);
  };

  stick.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    activeId = event.pointerId;
    stick.setPointerCapture(event.pointerId);
    update(event);
  });
  stick.addEventListener('pointermove', (event) => {
    if (activeId !== event.pointerId) return;
    update(event);
  });
  stick.addEventListener('pointerup', end);
  stick.addEventListener('pointercancel', end);
}
