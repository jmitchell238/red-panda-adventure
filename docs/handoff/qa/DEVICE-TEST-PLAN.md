# Target-device and regression test plan
## Equipment
Primary acceptance device: actual iPad Pro 12.9-inch 1st gen. Record model identifier, OS and Safari version if available, installed home-screen mode, build SHA and test date. Secondary: James's Windows PC Chrome/Edge, one newer iPad if available. Desktop viewport emulation is useful but cannot simulate A9X GPU, iOS memory limits, installed PWA quirks or touch ergonomics. Do not exploit outdated OS or require OS changes not approved.

## Phase 1 test (mandatory)
1. Verify feature detection (WebGL2), launch over HTTPS and home-screen. Record cold/warm load time and transferred bytes. Don't generate an online telemetry service; HUD/local copy of metrics.
2. Ten-minute representative scene: move, jump, sniff, rotate camera, cross transition marker, idle. Sample actual frame intervals after warmup, median/p95, >100ms count, draw calls, visible triangles, texture/geometry count, internal resolution. Record renderer context loss, stutter, heat or battery concerns. Keep quality profile identical between comparisons. Aim median <=33.3ms, p95 <=50ms, no repeated >100ms stutters or reload. Measured target not a promise.
3. Background app for 30 seconds, resume, rotate portrait/landscape, touch-cancel via gesture and release. Verify no stuck controls, invalid camera, high delta physics or blank canvas.
4. Evaluate if the control layout is usable with only one thumb stick and tappable interactions. Test left and right thumb simultaneously. No required keyboard/gamepad.
5. If blocked, isolate resolution vs geometry vs textures/CPU and retry. Record evidence; user decides proceed/alternate engine. Do not close gate until physical test.

## Phase 2–3 story/interaction
- New game: watch opening, follow first clue, jump and recover, sniff after wandering, approach NPC, trigger same clue twice (idempotent).
- Safe movement: repeatedly hit boundaries/fall/land; no death, reset only to nearest checkpoint, no lost primary clue. Verify collision geometry independent of quality.
- Story path: clear each zone in order, optional collectibles skipped, backtracking enabled if designed, no quest softlock. Each step has visual hint. Confirm final reunion and continue/explore path.
- Close/reopen at every checkpoint; migrate old fixture save, corrupted save fallback, reset confirmation; other Arcade Hub game keys unaffected.
- Stream back/forth through every adjacent zone 5 times, then replay route for 20 minutes; watch counts and stutters. Force request failure/offline transition; no falling through unloaded terrain, clear retry.
- Test reduced motion, color contrast, camera auto re-center and large controls. Tenley playtest without explaining; record observed obstacles, no recording or personal data.

## Phase 4 PWA and release
- Fresh browser, cached browser, installed mode, first launch offline (friendly notice), previously cached offline shell, already cached complete world. Interrupted caching and storage quota failure show useful recovery. No reliance on undocumented persistence.
- Upgrade v1 to v2 during play: old instance remains usable, safe prompt/reload after saving; preserve saves. Clear only own cache prefix. Repeat in installed mode.
- Test direct game URL nested Pages base path; every asset request resolves, no root-path 404s. Screen sizing safe areas and input cancel. Desktop keyboard mouse optional; no stereo/audio autostart requirement.
- Test Chrome/Edge desktop at low/high settings. Check browser console errors, production build, unit tests (quest reducer, input, save/migration, zone schema, quality policy), Playwright smoke (WebKit desktop emulation only as supplemental).
- Audit asset manifest license/credits, no private info, no tracking, no externally loaded scripts/music, no unauthorized paid service. Verify approved build SHA/version with user.
- Verify Arcade Hub cover/catalog version sync and old cards, `node tests/run.mjs`. Standalone game remains accessible from direct URL. Record rollback commit and release decision.
