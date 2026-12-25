import './style.css';
import * as THREE from 'three';
import { detectWebGL2 } from './app/capability';
import { loadPanda, PANDA_SCALE } from './assets/loadPanda';
import { FollowCamera, followBehind } from './game/camera';
import { advanceClock, createClock, FIXED_DT } from './game/clock';
import { createPlayer, stepPlayer, type PlayerState } from './game/player';
import { bufferSize, LOW_QUALITY } from './game/quality';
import {
  canHeal,
  clueVisible,
  createQuest,
  guideTarget,
  patchProgress,
  PATCHES,
  questHint,
  stepQuest,
  type QuestState,
} from './game/quest';
import { KeyboardInput } from './input/keyboard';
import { applyCameraYaw } from './input/look';
import { PointerLook } from './input/pointerLook';
import { mergeInput, TouchInput } from './input/touch';
import { PerfHud } from './ui/hud';
import { createOverlay } from './ui/overlay';
import { FairyGuide } from './world/fairy';
import { buildMeadow, GROUND_Y, MEADOW_BOUNDS } from './world/meadow';
import { RestoreSite } from './world/restore';
import { SniffTrail } from './world/trail';

const app = document.querySelector('#app') as HTMLDivElement;
const view = document.querySelector('#view') as HTMLDivElement;

const capability = detectWebGL2();
const touch = new TouchInput();
const keyboard = new KeyboardInput();
let pointerLook: PointerLook | null = null;
let started = false;
let paused = false;
let contextLosses = 0;
let failedLoads = 0;
let player: PlayerState = createPlayer(0, GROUND_Y, 4);
let pandaRoot: THREE.Group | null = null;
let sniffRing: THREE.Mesh | null = null;
let quest: QuestState = createQuest();

const beginPlay = () => {
  if (started) return;
  started = true;
  keyboard.reset();
  overlay.hideStart();
  overlay.setTouchVisible(shouldShowTouch());
};

const overlay = createOverlay(app, touch, beginPlay, () => hud.toggle());
const hud = new PerfHud(app);

if (!capability.webgl2) {
  overlay.showError(capability.reason ?? 'WebGL2 is not available.');
} else {
  startGame().catch((error: unknown) => {
    failedLoads += 1;
    const message = error instanceof Error ? error.message : 'The meadow could not load.';
    overlay.showError(message);
  });
}

async function startGame(): Promise<void> {
  const quality = LOW_QUALITY;
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'low-power' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x9ec4c8, 1);
  renderer.shadowMap.enabled = false;
  view.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x9ec4c8, 18, 42);
  scene.add(new THREE.HemisphereLight(0xf6dfc0, 0x5d7a4c, 1.05));
  const sun = new THREE.DirectionalLight(0xfff1d6, 0.7);
  sun.position.set(6, 10, 4);
  scene.add(sun);

  const meadow = buildMeadow(quality);
  scene.add(meadow.group);
  const fairy = new FairyGuide();
  const restore = new RestoreSite();
  const trail = new SniffTrail();
  scene.add(fairy.group, restore.group, trail.group);

  const follow = new FollowCamera(1);
  const blob = new THREE.Mesh(
    new THREE.CircleGeometry(0.12, 16),
    new THREE.MeshBasicMaterial({ color: 0x392f35, transparent: true, opacity: 0.28 }),
  );
  blob.rotation.x = -Math.PI / 2;
  scene.add(blob);

  sniffRing = new THREE.Mesh(
    new THREE.RingGeometry(0.11, 0.16, 20),
    new THREE.MeshBasicMaterial({ color: 0xf6dfc0, transparent: true, opacity: 0.0, side: THREE.DoubleSide }),
  );
  sniffRing.rotation.x = -Math.PI / 2;
  scene.add(sniffRing);

  try {
    const panda = await loadPanda(`${import.meta.env.BASE_URL}models/panda-proxy.glb`);
    pandaRoot = panda.root;
    scene.add(pandaRoot);
  } catch (error) {
    failedLoads += 1;
    throw error;
  }

  const clock = createClock();
  let lastFrame = performance.now();
  let queuedJump = false;
  let queuedSniff = false;
  let queuedInteract = false;
  let lookHold = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const resize = () => {
    const cssWidth = view.clientWidth || window.innerWidth;
    const cssHeight = view.clientHeight || window.innerHeight;
    const size = bufferSize(cssWidth, cssHeight, quality);
    renderer.setPixelRatio(1);
    renderer.setSize(size.width, size.height, false);
    renderer.domElement.style.width = `${cssWidth}px`;
    renderer.domElement.style.height = `${cssHeight}px`;
    follow.resize(cssWidth / Math.max(1, cssHeight));
  };
  renderer.domElement.setAttribute('aria-label', 'Meadow');
  renderer.domElement.tabIndex = 0;
  pointerLook = new PointerLook(renderer.domElement);
  resize();
  window.addEventListener('resize', resize);

  renderer.domElement.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    contextLosses += 1;
    paused = true;
    overlay.showError('The 3D view was interrupted. Reload the page to keep exploring.');
  });

  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (paused) {
      keyboard.reset();
      touch.reset();
      pointerLook?.reset();
      queuedJump = false;
      queuedSniff = false;
      queuedInteract = false;
    }
  });
  window.addEventListener('blur', () => {
    keyboard.reset();
    touch.reset();
    pointerLook?.reset();
    queuedJump = false;
    queuedSniff = false;
    queuedInteract = false;
  });
  window.addEventListener('keydown', (event) => {
    if (event.code === 'F3') {
      event.preventDefault();
      hud.toggle();
    }
    if (!started && (event.code === 'Enter' || event.code === 'Space')) {
      event.preventDefault();
      beginPlay();
    }
  });
  window.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      overlay.setTouchVisible(true);
    }
  });

  const world = { boxes: meadow.boxes, bounds: MEADOW_BOUNDS, groundY: GROUND_Y };

  renderer.setAnimationLoop((now) => {
    const frameMs = now - lastFrame;
    lastFrame = now;
    hud.record(frameMs);

    const steps = advanceClock(clock, now, paused || !started);
    const input = mergeInput(keyboard.sample(), touch.sample());
    const look = pointerLook?.sample() ?? { cameraDeltaX: 0, cameraDeltaY: 0 };
    input.cameraDeltaX += look.cameraDeltaX;
    input.cameraDeltaY += look.cameraDeltaY;
    queuedJump = queuedJump || input.jumpPressed;
    queuedSniff = queuedSniff || input.sniffPressed;
    queuedInteract = queuedInteract || input.interactPressed;
    if (started && !paused) {
      if (Math.abs(input.cameraDeltaX) > 0.01) lookHold = 1.1;
      else lookHold = Math.max(0, lookHold - FIXED_DT);
      follow.yaw = applyCameraYaw(follow.yaw, input.cameraDeltaX);
      follow.yaw = followBehind(
        follow.yaw,
        player.facing,
        Math.hypot(player.vx, player.vz) > 0.15,
        lookHold > 0,
        FIXED_DT,
        reducedMotion,
      );
    }
    for (let i = 0; i < steps; i += 1) {
      input.jumpPressed = i === 0 && queuedJump;
      input.sniffPressed = i === 0 && queuedSniff;
      player = stepPlayer(player, input, FIXED_DT, world);
      quest = stepQuest(quest, player.x, player.z, i === 0 && queuedInteract, FIXED_DT);
    }
    if (steps > 0) {
      queuedJump = false;
      queuedSniff = false;
      queuedInteract = false;
    }

    if (pandaRoot) {
      pandaRoot.position.set(player.x, player.y, player.z);
      pandaRoot.rotation.y = player.facing;
      const sniffScale = player.sniffing && !reducedMotion ? 1 + Math.sin(player.sniffTime * 18) * 0.04 : 1;
      pandaRoot.scale.setScalar(PANDA_SCALE * sniffScale);
    }
    blob.position.set(player.x, 0.02, player.z);
    if (sniffRing) {
      sniffRing.position.set(player.x, 0.03, player.z);
      const material = sniffRing.material as THREE.MeshBasicMaterial;
      material.opacity = player.sniffing ? 0.55 : 0;
      const grow = player.sniffing ? 1.2 + (0.7 - player.sniffTime) * 1.8 : 1;
      sniffRing.scale.setScalar(grow);
    }
    overlay.setSniffing(player.sniffing);
    fairy.update(
      player.x,
      player.y,
      player.z,
      guideTarget(quest),
      FIXED_DT,
      reducedMotion,
      quest.phase === 'healing' || quest.phase === 'done',
    );
    restore.update(
      PATCHES.map((_, index) => patchProgress(quest, index)),
      [clueVisible(quest, 0), clueVisible(quest, 1)],
      quest.phase === 'gate' || quest.phase === 'done',
    );
    trail.update(player.x, player.z, guideTarget(quest), player.sniffing);
    overlay.setHint(started ? questHint(quest, player.x, player.z) : '');
    overlay.setHelpVisible(started && canHeal(quest, player.x, player.z));

    const camX = player.x - Math.sin(follow.yaw) * 2.55;
    const camZ = player.z + Math.cos(follow.yaw) * 2.55;
    const blocked = meadow.cameraBoxes.some((box) => camX > box.minX - 0.6 && camX < box.maxX + 0.6 && camZ > box.minZ - 0.6 && camZ < box.maxZ + 0.6);
    follow.update(player, FIXED_DT, reducedMotion, blocked ? 1.4 : 0);
    renderer.render(scene, follow.camera);

    const info = renderer.info;
    hud.render({
      drawCalls: info.render.calls,
      triangles: info.render.triangles,
      textures: info.memory.textures,
      geometries: info.memory.geometries,
      buffer: `${renderer.domElement.width}x${renderer.domElement.height}`,
      contextLosses,
      failedLoads,
    });
  });
}

function shouldShowTouch(): boolean {
  return window.matchMedia('(pointer: coarse)').matches || touch.usedTouch;
}
