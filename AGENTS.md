# AGENTS.md - read this first, every session

You are helping James build **Red Panda Adventure**, an original cozy 3D browser game for James and Tenley. A lost red panda journeys with a tiny fairy Guide, restores corrupted land, and finds its master.

## Read first

1. `docs/GAME-DESIGN.md`
2. `docs/handoff/README.md`
3. `docs/handoff/docs/01-GAME-DESIGN.md`
4. `docs/handoff/docs/02-TECHNICAL-ARCHITECTURE.md`
5. `docs/adr/0001-stack.md`
6. `docs/WHERE_WE_ARE.md`

Then run `bd ready` and `bd show <id>`.

## Hard rules

- Original game only. Do not copy another game's levels, IP, art, or story.
- Continuous third-person world. No numbered levels, combat, timers, lives, ads, accounts, or analytics.
- Target first-gen iPad Pro, iPadOS 16 / Safari WebGL2. Do not claim device support from desktop tests.
- Stack: TypeScript + Three.js WebGLRenderer + Vite. No WebGPU, no CDN, no paid services by default.
- Arcade Hub listing is already approved for discovery. Do not change Hub catalog details unless James asks.
- Do not push or publish without James asking.
- Saves, if added later, must use the namespaced key `red-panda-adventure.save.v1`.
- One bead at a time unless James asks for a larger slice.

## Environment

- Windows, PowerShell, npm, Node LTS.
- Remote: `origin` is `git@github.com:jmitchell238/red-panda-adventure.git`.
- Pages: https://jmitchell238.github.io/red-panda-adventure/
- Bump `GAME_VERSION` in `public/js/config.js` on every pushed commit. Commit messages start with that version. No co-author lines.
