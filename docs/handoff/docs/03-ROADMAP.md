# 03 | Four-phase implementation roadmap
Phases are engineering milestones, NOT in-game levels. All gates require evidence. Default priority P0 blocking, P1 core, P2 polish. Use git branches/worktrees and one integration lead.

| Phase | Scope | Exit condition |
|---|---|---|
| 1. Feasibility | Device validation, pinned stack, test scene renderer, basic movement, GLB import, test deploy | Actual first-gen iPad passes Safari + standalone 10-minute performance and touch tests; engine ADR approved |
| 2. Playable vertical slice | Meadow, hero model/rig, story, controls, hints, camera, saves, no-fail recovery | Tenley can complete first clue without coaching; real-device budget passes; reliable reopen and reset |
| 3. Continuous world | Zone streaming, remaining areas, friendly NPCs, quest progression, ending, optional collectibles | Entire connected story completable, no softlocks, repeated streaming does not degrade, then user playtest |
| 4. Release | PWA/offline/update behavior, accessibility, art audit, regression, versioned build, Arcade Hub integration | Full physical-device checks, source/asset credit audit, owner approves public game and catalog change |

## Detailed work
### Phase 1: Feasibility first
1. Confirm device model/OS, desired landscape behavior, browser support, and define metrics.
2. Scaffold separate repo locally if approved; TypeScript/Vite project, locked dependencies, static test paths, tests, logs. No production or hub edits.
3. Implement capability detection and low-quality scene with deterministic demo foliage/props. Instrument frame time, draw calls, triangles, loaded zones, texture count, render buffer size, lost contexts, asset bytes.
4. Movement, camera and touch basics; load sample GLB from local asset manifest. Deploy a disposable test build only with James's approval; add a minimal web-app manifest and Apple standalone metadata for home-screen testing, but leave production offline caching to Phase 4. No embedded personal details.
5. Physical device: low graphics settings, 10 minutes continuous, repeated reload/resume. Record exact OS/device, build SHA, quality profile, median/p95 frame times, slow frames and observed issues. Fix or change engine as needed. Lead gate.
### Phase 2: Vertical slice
Parallel after gate: art agent creates original panda mesh/UV/rig with exported clips and source; gameplay agent implements character movement and camera; UI agent implements touch layout/pause/hints; narrative agent works on meadow and clue definitions. Integration agent owns shared contracts and versioned save reducer. Use proxy meshes so art and gameplay don't block each other. Player wakes at meadow, discovers scarf, sniffs and reaches woods entrance. Use simple visible clue chain, collision and safe checkpoint. Playtest and tune controls and performance.
### Phase 3: Connected world
Implement zone loader/refcounting, boundary triggers and prefetch. Build each zone against approved shared palette/assets and independently check seams and stable IDs. Add animal interaction state and optional collectibles, model reset behavior, ending with Continue exploring. Integrate zones one at a time. Run end-to-end story from new save and resume checkpoints in every area. Verify no optional item gates main story. Measure backtracking, zone changes, and background/resume.
### Phase 4: Release
Add manifest/icons/worker and offline pack behavior, optional export/import local save, accessibility, sound settings and input consistency. No external analytics or trackers. Versioned build and service worker update tests, low-end and desktop regression, asset license manifest, user approval and rollback plan. Deploy standalone first. Only after James approves, update Hub cover and catalog per repo guide and run its tests. Record known limits, initial release version, and issue list.

## Parallelization and review
Lead defines schemas and owns integration. Art exports GLB + source + preview + manifest records; gameplay handles simple proxy collision and clip names. Level builders use approved zone schema only. QA does not close a hardware gate on desktop emulation. Avoid changing shared contracts without lead agreement. Every bead states files affected, test evidence and dependencies. Small commits, no unapproved push, paid service, or production publication. Do not scaffold the entire world prematurely.
