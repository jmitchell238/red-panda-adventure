# 05 | Browser deployment and Arcade Hub integration
## Verified repo pattern
James's [Arcade Hub](https://github.com/jmitchell238/arcade-hub) is a static PWA launcher. Each game has a separate repository and separate GitHub Pages URL. The hub links rather than embedding runtime. Follow the existing [development guide](https://github.com/jmitchell238/arcade-hub/blob/main/docs/DEVELOPMENT.md).

Game repo name is a placeholder until title approved. Avoid renaming deployed origin/path without save migration; maintain stable game ID independent of display title. Build via Vite with relative or explicit repo base path; avoid root-relative /assets references. GitHub Actions build on pinned compatible Node, npm ci, typecheck, unit tests, production build, upload Pages artifact. No custom server-required response headers. Maintain useful README and version file, credits and how to play.

## PWA
- Manifest with stable ID, relative start_url, scope limited to game path, standalone display, theme/background, 192/512 icons plus Apple touch icon. Use HTTPS. Tablet Safari Share > Add to Home Screen. Don't promise programmatic installation on iOS.
- Service worker under game path (not root); limited game scope and unique cache prefix. Version shell, hashed asset names, cache only this game's own resources. Use network-first navigation + offline shell, cache-first immutable assets. Use explicit opt-in offline download for full world if desired; display what is ready; handle quota/write failure. Avoid mandatory huge pre-cache.
- Plan upgrades: don't activate a new incompatible worker in middle of play. Offer restart at safe checkpoint; keep old active build usable until reload. Clean only cache names belonging to this game, never all origin storage.
- Data: user save persists separately from code cache, scoped unique key; no names, emails, cookies, or telemetry. On iOS storage may be evicted; don't claim guaranteed permanence. Optional import/export JSON with schema validation, explicit reset confirmation. Preserve version migration on reload.
- Audio optional. Start playback after explicit user gesture, respect device mute and app volume. No need for third-party media or music in prototype. Visual clues always sufficient.
- Browser lifecycle: handle pagehide/visibility change, context loss, interrupted downloads, network changes, touch reset, slow requests and storage unavailable. Offline fallback must explain what area remains downloadable.
- Content for children: no login, chat, public profiles, external tracking pixels, ads, purchases or user data collection. All dependencies/assets bundled from approved licenses. Parent-friendly privacy and terms consistent with Hub, no claims that don't match behavior.

## Release sequence (requires James's approval to publish)
1. Produce test build under independent path, measure target iPad and verify no asset 404s. Capture build SHA, logs, device test results, and credits.
2. Freeze version and promote to standalone Pages once approved. Verify direct URL over HTTPS; install home screen, play, uninstall/reinstall (avoid deleting user's actual saved progress without consent), existing game save isolation.
3. Add a 3:4 portrait cover under hub `art/covers/` (800–1200px tall), custom card copy, stable `id`, HTTPS URL, `repo` and version metadata in `games.json`. Tags e.g. Adventure, Kids, Cozy if consistent with existing catalog.
4. Add cover to hub `ASSETS` in `sw.js`; synchronize `HUB_VERSION` in `js/config.js`, service-worker CACHE and `hub.appVersion`; run `node tests/run.mjs`. Confirm one featured game maximum. Read live repository again before edits in case guide changed.
5. Verify production hub card→Play takes child to correct standalone game, all prior games unchanged; direct game still works. Keep rollback commit/tag and restore only game/catalog changes if issue; don't delete save. No repo changes or deployment have been made by this planning handoff.
