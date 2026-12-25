# 02 | Technical architecture & engine decision
## Platform baseline
2015 iPad Pro 12.9-inch first generation: Apple A9X; supports iPadOS 16, which is a materially older browser environment than current iPads. Safari 15 added WebGL 2. Confirm actual Settings > General > About model/OS and the browser GPU context on device. Do not assume current Chrome on iPad bypasses the device's Safari-era WebKit limitations. No Mac necessary to develop or deploy a browser app from Windows. The home-screen web app is installed through Safari share menu.

## Candidate stack
| Option | Why | Risk/decision |
|---|---|---|
| Three.js, TypeScript, Vite | Browser-native rendering, per-feature control, compact build, easy static hosted URL, loaders/animation support, existing web engineering skills | Custom controller, collision, camera, zone and quest systems. First choice, time-boxed device spike. |
| PlayCanvas standalone engine or editor | Web-native with scene/component tools, WebGL 2, GLB assets; selectively include systems | More engine conventions; confirm version/build target and editor/export/workflow cost before adopting. Fallback if scene tooling becomes decisive. |
| Godot 4.3+ | Editor and complete game engine, Compatibility rendering, single-thread Web export | Godot 4 C# cannot export to web in current docs, use GDScript; WASM size/memory and Safari caveats. Try only if web-native approach fails for tooling reasons. |
| Unity 6 | C# and existing game development familiarity, mobile Safari support with WebGL2 | WASM boot footprint and memory, larger editor workflow; verify engine licensing and actual device before committing, not the default. |
| Native iOS | Higher performance ceiling | Not required, not feasible from user's Mac-less setup without additional build/signing infrastructure. Do not propose buying hardware or a service for MVP. |

**Decision:** choose a pinned Three.js version and Vite compatible with installed device. Build target explicitly `safari16` (or exact tested iOS minor if needed); bundle locally, don't assume transpilation polyfills browser APIs. Do not require WebGPU, SharedArrayBuffer, pthreads, custom isolation headers or remote CDN dependencies. CI includes lockfile and browser integration. Record exact versions in ADR after testing.

## Runtime layers
```
src/
  app/      boot, feature detection, lifecycle, settings, error screens
  game/     clock, rendering, quality, scene, camera, player, animation
  input/    normalized input actions, keyboard and pointer/touch adapters
  world/    zone schema, streaming, spawn points, colliders, interactions
  story/    quest definitions, state reducer, clues, progression
  save/     versioned local persistence, migrations, validation, recovery
  ui/       HTML overlays, hints, controls, menus and debug HUD
  assets/   asset manifest, GLTF loading, GPU cache/refcounts
public/     manifest, icons, scoped service worker, models/texture packs
tests/      unit, browser smoke, end-to-end fixtures
```
Use small modules, deterministic pure logic to test. Keep simulation independent from render rate. Avoid global mutable scene state. Initial movement at fixed simulation step (e.g. 1/60), capped catch-up steps; interpolate visuals. Clamp delta after document hidden, pause and reset input on blur. Resolve capsule/box collision against simple authored collision volumes; no arbitrary climbing/rigid-body simulation at MVP. Introduce a physics dependency only if shown necessary.

### Contracts to implement early
- `InputFrame`: moveX, moveY normalized [-1,1], jumpPressed, interactPressed, sniffPressed, cameraDelta; touch pointer cancellation clears state. No keyboard event checks in quest or movement logic.
- `PlayerState`: position, velocity, facing, grounded, locomotion action; single stable capsule/ground radius not based on mesh.
- `ZoneDefinition`: stable ID, origin, bounds, assets, collision primitives, named spawn IDs, trigger volumes, next zone, optional props. Use data-only JSON validated at load.
- `QuestState`: current story step, discovered clue IDs, optional collectible IDs, checkpoint ID. Idempotent triggers; reject unknown IDs safely. Keep one clear primary objective.
- `SaveV1`: schemaVersion, contentVersion, checkpoint ID, quest state, collectibles, settings; read/validate before writing and retain last known-good save. Save on checkpoints, interactions, visibilitychange. Namespaced key (e.g. red-panda-adventure.save.v1), because other GitHub Pages games share the same origin. Don't put personal details in saves.
- `AssetManifest`: logical asset ID, versioned URL, zone usage, GLB file size, texture sizes, approximate triangles, license/credit and source reference. Keep source .blend files separate from deployed payload.
- `QualityProfile`: pixel count cap, shadow mode, foliage density, max particles and LOD policy. Consistent gameplay/collision independent of profile.

## Camera and rendering
Perspective camera trailing at comfortable distance, gentle damping, obstacle handling via simple ray cast against camera colliders. Prevent geometry clipping, auto-recenter on travel. Do not tie camera to individual animation bone. When camera collides, smooth inward and resume slowly. Reduced motion removes shake and dramatically lowers bob. Default low profile: baked colors/vertex colors, ambient+one simple directional light or unlit as appropriate, textured blob shadow under player, no real-time shadows, SSAO, bloom, DOF, motion blur, reflection probes or complex water shaders. Use fog for distance and conceal zone boundaries.

### Prototype budgets (not hardware promises)
- 30 FPS minimum practical target in representative normal play, 60 optional on newer device. Aim median frame interval <=33.3ms, 95th percentile <=50ms in 10-minute test; no repeated >100ms visible stutters, tab reload or context loss. Record thermal behavior. Test high density and zone transitions.
- Canvas internal 960×720 to 1280×960 initial tiers on 4:3 display, scale down as necessary independently of CSS/UI device pixel ratio. Use explicit buffer sizing; don't default to full Retina or apply devicePixelRatio blindly. Quality hysteresis prevents rapid toggling; stop raising quality when stable.
- Starting scene budget 50–100 draw calls, 40k–80k visible triangles (measure with renderer.info; count real scene). Panda ~2–4k tris, lower LOD 1–1.5k; NPCs 0.5–1.5k; props 20–300. Use InstancedMesh/shared material where sensible, reuse textures, static mesh batching; cull vegetation and distant zones.
- Initial playable transfer <=5–10 MB, subsequent zones <=3–5 MB as a planning budget; measure actual payload vs cached load. Texture goal 256–512px typical, hero one 512px or 1024px base color if needed. PNG/JPEG most compatible starting point. Estimate uncompressed RGBA texture bytes including mipmaps (~4/3 * width*height*4); keep conservative texture residency budget under ~64MB initially, not claim device total memory. Report model, texture and renderer counts; iOS may not expose usable JS heap metrics.
- Limit skinned characters visible together; avoid per-frame allocations and repeating raycasts over every mesh. Use coarse spatial buckets. Keep animations baked to modest keyframe rate; blend idle/walk/run. No hair simulation.

### World streaming
Authored modest contiguous zones, shared palette and assets; preload next area when approaching transition, maintain current plus small previous/next cache, release unneeded refs (geometry/material/texture.dispose only when final ref gone). Natural bends/archways occlude loading, not mandatory level screens. If fetch slow, allow safe roaming near transition, show subtle visual loading then retry; don't drop player into void. Cancel orphaned async loads, guard against stale loads, reserve fallback safe spawn. Test backtracking and five repeated zone crossings for resource growth.

### Reliability
Feature-detect WebGL2 and show friendly readable fallback if unavailable. Context loss listener prevents default, pauses and shows restore/reload; preserve checkpoint before restart. Handle async asset failure with placeholder or retry, no blank screen. Confirm no leakage of another game save through shared domain. Suspend render while backgrounded; resume after input reset. No unsupported APIs without capability guards. Avoid access to child data, analytics, ads, external fonts.

## Acceptance for engine choice
Compare WebGL-only blank scene and playable spike on the old iPad, Safari and installed mode. If it fails, profile fill rate, draw calls, textures and JS; lower resolution/foliage before changing engines. If still failing, build the same scene in PlayCanvas or Godot Compatibility (single thread) and compare equivalent visuals/dependencies. Select the fastest acceptable stack based on real measurements. Only once proven proceed to world production.
