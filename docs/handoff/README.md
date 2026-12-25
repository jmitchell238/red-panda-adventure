# Red Panda Adventure — development handoff
**Working concept, v0.1 | 24 December 2026 | 238 Apps**

An original, cozy, guided 3D adventure for the browser, conceived by James and Tenley. A lost red panda explores a continuous world and reunites with its owner. The 2015 12.9-inch iPad Pro is the performance floor, not a stretch goal.

## Start here
1. Read [game design](docs/01-GAME-DESIGN.md) and [technical architecture](docs/02-TECHNICAL-ARCHITECTURE.md).
2. Follow [four-phase roadmap](docs/03-ROADMAP.md). Phase 1 ends with a real-device go/no-go gate. Do not build the full game before this passes.
3. Read [asset pipeline](docs/04-ASSET-PIPELINE.md), [asset inventory](assets/asset-inventory.csv), [art prompts](assets/ART-BRIEFS.md).
4. Give the lead agent [handoff](agents/LEAD-AGENT.md) and [project rules](agents/PROJECT-AGENTS.md). Import the [Beads graph](backlog/beads-plan.json) using [instructions](backlog/README.md), or work from the human-readable [backlog](backlog/TASKS.md).
5. Use [device test matrix](qa/DEVICE-TEST-PLAN.md) and [test log](qa/device-test-log.csv). Read [release and PWA](docs/05-PWA-RELEASE.md) before publication.
6. Try the optional [static prototype asset](assets/prototype/README.md) and its reproducible Blender generator. This is an original, unrigged example, not finished hero art.
7. The [sources](docs/06-SOURCES.md) document the technical facts and assumptions checked for this handoff.

## Decision in one sentence
Start with TypeScript + Three.js + Vite + Blender, publish a static standalone PWA on GitHub Pages, add it to Arcade Hub only after the release gate. Three.js is a recommendation contingent on a target-device spike, not an irrevocable choice. No native iOS build, Mac, account, backend, paid asset service, or hosting subscription is needed.

Everything in this archive is planning material and optional prototype tooling. Proposed details are not final creative decisions from Tenley. No repository has been created or changed, no dependency installed in the user's project, and no live game has been deployed. Target-device performance is not measured yet. The working project label is not a cleared commercial title.
