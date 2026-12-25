# Agent task backlog

## device | Phase 1: Confirm target model and OS
**Role:** lead • **Priority:** P0 • **Blocked by:** None

Record exact iPad model identifier, iPadOS, installed mode and Windows browsers. Identify physical testing owner and availability.

**Acceptance:** Device log contains exact model/OS; no support claim before testing.

## adr | Phase 1: Define stack and compatibility ADR
**Role:** lead • **Priority:** P0 • **Blocked by:** device

Pin candidate Three.js/TypeScript/Vite/Node; document second choice PlayCanvas and conditions for Godot. Set Safari 16 explicit build target; no WebGPU/threads.

**Acceptance:** ADR links docs, loss/feature fallback, release path and benchmark targets.

## scaffold | Phase 1: Scaffold static game project
**Role:** lead • **Priority:** P1 • **Blocked by:** adr

With approved repo scope create Vite TS layout, lockfile, strict typecheck, lint and unit harness; relative asset URLs and test build.

**Acceptance:** Clean npm ci/typecheck/test/build; direct nested path loads; no hub mutation.

## boot | Phase 1: Build renderer and capability screen
**Role:** engine • **Priority:** P0 • **Blocked by:** scaffold

WebGL2 feature detection, scene/loop/lifecycle and low quality buffer sizing; user-readable error on initialization failure.

**Acceptance:** Renderer works in desktop browsers; no blank screen if context unavailable; pauses on hide.

## hud | Phase 1: Instrument performance HUD
**Role:** qa • **Priority:** P0 • **Blocked by:** boot

Capture frame intervals p50/p95, >100ms, renderer.info, resolution, texture/geometry counts, failed loads and context losses; local export only.

**Acceptance:** HUD produces repeatable metrics for 10-minute test; no analytics/network logging.

## proxy | Phase 1: Author representative lightweight GLB placeholder
**Role:** art • **Priority:** P1 • **Blocked by:** adr

Create original simple red panda proxy or use included optional static sample; save source and GLB with one simple animation if needed for spike.

**Acceptance:** GLB imports at expected scale/pivot and no runtime errors; provenance and triangle/texture count saved.

## input-spike | Phase 1: Prototype input, movement and camera
**Role:** gameplay • **Priority:** P0 • **Blocked by:** boot

Keyboard WASD plus touch joystick and jump/sniff; simple collision, camera follow and pointercancel reset.

**Acceptance:** Keyboard and simultaneous move/jump touch work; no stuck input after blur.

## benchmark | Phase 1: Build representative benchmark scene
**Role:** engine • **Priority:** P0 • **Blocked by:** hud, proxy, input-spike

Load proxy GLB, foliage instances and props, one natural path transition; exercise near production visual budget.

**Acceptance:** Renderer shows draw/triangle counts; fixed low profile; no reflection/postprocess; scene reproducible.

## test-host | Phase 1: Make standalone test build reachable by iPad
**Role:** lead • **Priority:** P1 • **Blocked by:** benchmark

Prepare nested-path static build and test HTTPS hosting only after owner approval; no Arcade Hub listing. Include a minimal manifest and standalone metadata for iPad home-screen smoke test; defer production service worker caching to phase 4.

**Acceptance:** Verified link and assets; exact build SHA; no unapproved external publication.

## gate1 | Phase 1: Gate 1: physical iPad feasibility
**Role:** qa • **Priority:** P0 • **Blocked by:** test-host

Run 10-min Safari and installed-mode checks per QA plan; improve bottlenecks or compare engines; present explicit go/no-go to James.

**Acceptance:** Physical target evidence, median <=33.3ms/p95 <=50ms goal, no repeated >100ms stalls or reload; James approves stack or revised targets.

## contracts | Phase 2: Freeze gameplay/data contracts
**Role:** lead • **Priority:** P0 • **Blocked by:** gate1

Define typed input, player, ZoneDefinition, QuestState, SaveV1, AssetManifest, QualityProfile and stable IDs; agree conventions between agents.

**Acceptance:** Schemas and fixtures compile and validate; agent roles unblocked with no ambiguous ownership.

## hero-design | Phase 2: Approve panda visual direction
**Role:** art • **Priority:** P1 • **Blocked by:** gate1

Original red panda turnaround sheet, colors and scale; optional name/accessory suggestions; invite Tenley's choices.

**Acceptance:** James approves silhouette/palette for production; original references retained.

## hero-mesh | Phase 2: Build panda mesh and UV atlas
**Role:** art • **Priority:** P1 • **Blocked by:** hero-design, contracts

Model low-poly quadruped with true red panda markings and tail; roughly 2–4k triangles, one 512px atlas or vertex colors, 1–2 materials.

**Acceptance:** Editable source, UVs/texture or vertex colors, tri/material count and preview; scale/origin correct.

## hero-rig | Phase 2: Rig and animate hero
**Role:** art • **Priority:** P1 • **Blocked by:** hero-mesh

Quadruped rig with limbs, head, spine, tail. Produce Idle, Walk, Jump, Sniff first; Run/Land optional at slice then expand later.

**Acceptance:** GlTF clip names exact; in-place animations, no gross deformation, transitions previewed.

## hero-export | Phase 2: Validate hero GLB and manifest
**Role:** art • **Priority:** P1 • **Blocked by:** hero-rig

Export GLB, validate, inspect, import in smoke scene, record source/license/size; preserve .blend.

**Acceptance:** All required clips load and play; target budget met or variance recorded; assets available without CDN.

## controller | Phase 2: Implement kinematic player movement
**Role:** gameplay • **Priority:** P0 • **Blocked by:** contracts

Fixed-step normalized inputs, capsule/boxes, gentle acceleration, buffered jump, coyote time, safe teleport checkpoint.

**Acceptance:** Tests for movement speed, jump/fall, corner collision, delta reset and recovery; proxy mesh sufficient.

## camera | Phase 2: Finish assisted third-person camera
**Role:** gameplay • **Priority:** P1 • **Blocked by:** controller

Damped following, obstacle avoidance, recenter, manual adjustment optional, reduced-motion setting.

**Acceptance:** No clipping on meadow obstacles or abrupt rotation; easy directional control with one joystick.

## touch-ui | Phase 2: Child-friendly input and pause UI
**Role:** ui • **Priority:** P0 • **Blocked by:** contracts

Responsive HTML overlay with left joystick, jump/interact/sniff, pause, reduced motion, graphics and optional sound toggle.

**Acceptance:** Portrait/landscape safe-area fit, 44px+ targets, pointercancel reset and simultaneous inputs.

## quests | Phase 2: Implement clue/quest state reducer
**Role:** story • **Priority:** P0 • **Blocked by:** contracts

Data-driven linear primary steps, idempotent triggers, safe recovery, optional collectible IDs independent of completion.

**Acceptance:** Pure unit tests cover repeated/invalid triggers and main path without collectibles.

## save | Phase 2: Implement versioned local saves
**Role:** engine • **Priority:** P0 • **Blocked by:** quests

Namespaced save keys, validation, last known-good backup, checkpoint save and visibility change; reset confirm and storage failure notice.

**Acceptance:** Resume each fixture and corrupt save recovery; unrelated origin keys unchanged.

## hints | Phase 2: Build sniff guidance and interactions
**Role:** gameplay • **Priority:** P1 • **Blocked by:** quests, controller

Context actions and a simple visually guided path hint toward current objective; no reading required.

**Acceptance:** Clue reachable and obvious; trail fades when solved; no mandatory timer.

## meadow-art | Phase 2: Build meadow kit and clue props
**Role:** art • **Priority:** P1 • **Blocked by:** hero-design, contracts

Modular terrain/flowers/tree/log/blanket/scarf; consistent palette, collision proxies and credits.

**Acceptance:** GLBs/imports pass; shared materials and instancing work within starting budgets.

## meadow-level | Phase 2: Author opening and first clue in meadow
**Role:** world • **Priority:** P1 • **Blocked by:** meadow-art, hints, quests

Connected meadow with opening in-engine moment, guided first scarf clue and natural tutorial route. No level screen.

**Acceptance:** First clue can complete, optional exploration remains safe, boundary to woods ready.

## hero-integrate | Phase 2: Bind animations to player state
**Role:** gameplay • **Priority:** P1 • **Blocked by:** hero-export, controller

Use AnimationMixer and clear state transitions; capsule independent from rig and visual scale.

**Acceptance:** Walk/jump/sniff/idle transition and recovery work; no root-motion drift.

## slice-integrate | Phase 2: Integrate vertical slice
**Role:** lead • **Priority:** P0 • **Blocked by:** camera, touch-ui, save, meadow-level, hero-integrate

Run end-to-end from opening to woods path, combine QA build with real hero and low settings.

**Acceptance:** Playable direct test build, no console errors, first checkpoint saves/resumes.

## gate2 | Phase 2: Gate 2: Tenley playtest and device check
**Role:** qa • **Priority:** P0 • **Blocked by:** slice-integrate

Observe first clue without coaching; repeat target-device performance, touch and save checks. Tune if needed.

**Acceptance:** Tenley can discover clue and path; save recovery and perf pass; James approves continuation.

## stream | Phase 3: Implement streaming and asset lifecycle
**Role:** engine • **Priority:** P0 • **Blocked by:** gate2

Current/adjacent zone preloads, validated IDs, refcount dispose, stale load guards, retry and safe spawn.

**Acceptance:** Repeated test-zone crossings release resources; offline/slow load never strands player.

## climb | Phase 3: Add authored climbing and contextual movement
**Role:** gameplay • **Priority:** P1 • **Blocked by:** gate2

Climb defined surfaces/paths, recover safely; extend rig clips, optional contextual auto-hop.

**Acceptance:** Climb hint and animation clear, no arbitrary wall climb/camera break.

## npc-art | Phase 3: Produce supporting animal assets
**Role:** art • **Priority:** P1 • **Blocked by:** gate2

Bird, duck/duckling and squirrel under 0.5–1.5k triangles each, simple rig/gesture.

**Acceptance:** GLB clips verified, source/license manifest complete, style matches hero.

## world-art | Phase 3: Produce reusable world modular kit
**Role:** art • **Priority:** P1 • **Blocked by:** gate2

Bamboo woods, rocks, creek, orchard, cottages, fences, bridge, lanterns; shared palette and props, no fur/complex water.

**Acceptance:** Source, GLBs and validation/credits; target budget; modules snap to zone schema.

## npc-system | Phase 3: Implement friendly creature interaction
**Role:** story • **Priority:** P1 • **Blocked by:** gate2, npc-art

Simple scripted states and gestures, context action and approachable visual cues.

**Acceptance:** Idempotent help interaction and next route cue; no dialogue required.

## woods | Phase 3: Build bamboo woods route
**Role:** world • **Priority:** P1 • **Blocked by:** stream, climb, world-art, npc-system

Tree/log and bird interaction; clue and optional lookout; connect meadow and creek.

**Acceptance:** Seam and safe spawn work both directions; no numbered screen; performance checked.

## creek | Phase 3: Build Pebble Creek route
**Role:** world • **Priority:** P1 • **Blocked by:** stream, world-art, npc-system

Stepping stones/bridge and duckling interaction, shallow-water recovery and main clue.

**Acceptance:** No fail state, softlock, or invisible boundary; next path evident.

## village | Phase 3: Build orchard village
**Role:** world • **Priority:** P1 • **Blocked by:** stream, world-art, npc-system

Modular gardens and cottages, squirrel fruit task, clue toward lantern hill.

**Acceptance:** Quest optional collectibles not blockers; safe backtracking and low-resource scene.

## owner-art | Phase 3: Build owner and reunion animation
**Role:** art • **Priority:** P1 • **Blocked by:** gate2

Original stylized human, consistent scarf, opening search pose and final kneel/embrace. No real likeness.

**Acceptance:** GLB and source, clear readable animation, no distress or clipping.

## hill | Phase 3: Build hill and reunion route
**Role:** world • **Priority:** P1 • **Blocked by:** stream, world-art, owner-art

Warm path to reunion, simple non-camera-intensive in-engine ending.

**Acceptance:** Final trigger closes main story; option to keep exploring.

## collectibles | Phase 3: Add optional collectible journal
**Role:** story • **Priority:** P2 • **Blocked by:** gate2

Small visual memories/flowers, no mandatory collect-all, avoid text reliance.

**Acceptance:** All can be skipped; duplicate collection safe; persisted state and reset.

## full-world | Phase 3: Integrate connected world and complete story
**Role:** lead • **Priority:** P0 • **Blocked by:** woods, creek, village, hill, collectibles

Seam all zones, validate spawn IDs, main clue chain and continue exploring; end-to-end tests.

**Acceptance:** New save to ending succeeds; checkpoint resume at all areas and backtrack passes.

## gate3 | Phase 3: Gate 3: complete journey and performance
**Role:** qa • **Priority:** P0 • **Blocked by:** full-world

Real-device full playthrough, 20-min streaming/backtracking and Tenley feedback; fix regressions.

**Acceptance:** No softlocks/context loss/unbounded resource growth; James approves release prep.

## pwa | Phase 4: Add scoped PWA install and versioned caching
**Role:** engine • **Priority:** P0 • **Blocked by:** gate3

Manifest/icons, service worker scoped and namespaced, offline shell/explicit zone packs, safe update prompt.

**Acceptance:** iPad home-screen installs, cache isolation, interrupted loads and upgrade tests pass.

## access | Phase 4: Accessibility and responsive polish
**Role:** ui • **Priority:** P1 • **Blocked by:** gate3

Reduced motion, big touch controls, contrast, visual clues, pause and volume/mute, retry messages.

**Acceptance:** Usability checks pass on 4:3 old iPad and desktop; sound optional.

## credits | Phase 4: Audit asset licenses and privacy
**Role:** lead • **Priority:** P0 • **Blocked by:** gate3

Complete asset provenance, dependency license records, no analytics/child data, explicit source permissions.

**Acceptance:** Every shipped asset accounted for; no unsupported claims, source retained locally.

## cover | Phase 4: Create approved title art and Hub cover
**Role:** art • **Priority:** P2 • **Blocked by:** gate3

James confirms title (separate name research if desired). Create portrait 3:4 cover and thumbnail, UI icon files.

**Acceptance:** Original art supplied 800–1200px cover, display name/stable slug approved; no trademark clearance assumed.

## regression | Phase 4: Run release regression and QA matrix
**Role:** qa • **Priority:** P0 • **Blocked by:** pwa, access, credits, cover

Full device matrix including offline, update, storage quota, save migration, browser recovery, direct Pages nested URL.

**Acceptance:** All critical tests pass with device logs or explicit accepted risk; no fake physical test.

## publish | Phase 4: Approve and deploy standalone game
**Role:** lead • **Priority:** P0 • **Blocked by:** regression

Obtain James's explicit release approval, publish versioned static build independently; record SHA/rollback.

**Acceptance:** Production URL verified and real iPad home-screen works. No hub edit yet.

## hub | Phase 4: Integrate Arcade Hub catalog
**Role:** lead • **Priority:** P1 • **Blocked by:** publish

After James approves Hub edit, add cover/games.json entry/version fields, sw cache and synchronized hub version. Tests and production smoke.

**Acceptance:** Existing hub tests pass; card launches correct direct URL; other games unaffected.

## gate4 | Phase 4: Gate 4: release handoff
**Role:** lead • **Priority:** P0 • **Blocked by:** hub

Provide verified game URL, device QA, known limits, license/credits, rollback and follow-on beads.

**Acceptance:** James can install/play; handoff complete, no unsupported claims.
