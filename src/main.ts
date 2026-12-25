import './style.css';
import * as THREE from 'three';
import { detectWebGL2 } from './app/capability';
import { loadPanda } from './assets/loadPanda';
import { FollowCamera } from './game/camera';
import { advanceClock, createClock, FIXED_DT } from './game/clock';
import { createPlayer, stepPlayer, type PlayerState } from './game/player';
import { bufferSize, LOW_QUALITY } from './game/quality';
import { KeyboardInput } from './input/keyboard';
import { mergeInput, TouchInput } from './input/touch';
import { PerfHud } from './ui/hud';
import { createOverlay } from './ui/overlay';
import { buildMeadow, GROUND_Y, MEADOW_BOUNDS } from './world/meadow';

const app = document.querySelector('#app') as HTMLDivElement;
const view = document.querySelector('#view') as HTMLDivElement;

const capability = detectWebGL2();
const touch = new TouchInput();
const keyboard = new KeyboardInput();
let started = false;
let paused = false;
let contextLosses = 0;
let failedLoads = 0;
let player: PlayerState = createPlayer(0, GROUND_Y, 4);
let pandaRoot: THREE.Group | null = null;
let sniffRing: THREE.Mesh | null = null;

const overlay = createOverlay(
  app,
  touch,
  () => {
    started = true;
    overlay.hideStart();
    overlay.setTouchVisible(shouldShowTouch());
  },
  () => hud.toggle(),
);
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
  scene.fog = new THREE.Fog(0x9ec4c8, 16, 34);
  scene.add(new THREE.HemisphereLight(0xf6dfc0, 0x5d7a4c, 1.05));
  const sun = new THREE.DirectionalLight(0xfff1d6, 0.7);
  sun.position.set(6, 10, 4);
  scene.add(sun);

  const meadow = buildMeadow(quality);
  scene.add(meadow.group);

  const follow = new FollowCamera(1);
  const blob = new THREE.Mesh(
    new THREE.CircleGeometry(0.38, 16),
    new THREE.MeshBasicMaterial({ color: 0x392f35, transparent: true, opacity: 0.28 }),
  );
  blob.rotation.x = -Math.PI / 2;
  scene.add(blob);

  sniffRing = new THREE.Mesh(
    new THREE.RingGeometry(0.35, 0.5, 20),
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
    }
  });
  window.addEventListener('blur', () => {
    keyboard.reset();
    touch.reset();
  });
  window.addEventListener('keydown', (event) => {
    if (event.code === 'F3') {
      event.preventDefault();
      hud.toggle();
    }
  });
  window.addEventListener('pointerdown', () => {
    overlay.setTouchVisible(true);
  });

  const world = { boxes: meadow.boxes, bounds: MEADOW_BOUNDS, groundY: GROUND_Y };

  renderer.setAnimationLoop((now) => {
    const frameMs = now - lastFrame;
    lastFrame = now;
    hud.record(frameMs);

    const steps = advanceClock(clock, now, paused || !started);
    const input = mergeInput(keyboard.sample(), touch.sample());
    for (let i = 0; i < steps; i += 1) {
      player = stepPlayer(player, input, FIXED_DT, world, follow.yaw);
    }

    if (pandaRoot) {
      pandaRoot.position.set(player.x, player.y, player.z);
      pandaRoot.rotation.y = player.facing;
      const sniffScale = player.sniffing && !reducedMotion ? 1 + Math.sin(player.sniffTime * 18) * 0.04 : 1;
      pandaRoot.scale.setScalar(sniffScale);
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

    const camX = player.x - Math.sin(follow.yaw) * 5.1;
    const camZ = player.z + Math.cos(follow.yaw) * 5.1;
    const blocked = meadow.boxes.some((box) => camX > box.minX - 0.6 && camX < box.maxX + 0.6 && camZ > box.minZ - 0.6 && camZ < box.maxZ + 0.6);
    follow.update(player, FIXED_DT, reducedMotion, blocked ? 2.2 : 0);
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
