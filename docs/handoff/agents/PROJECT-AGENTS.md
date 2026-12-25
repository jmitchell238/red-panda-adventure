# Suggested project AGENTS.md content
Do not overwrite an existing AGENTS.md blindly. Merge with James's repo rules.

- Game is an original guided, continuous, child-friendly 3D adventure in a browser, starring a red panda who finds its owner. No numbered levels, combat, timers, loss or ads in MVP.
- Target first-gen iPad Pro, iPadOS 16/Safari WebGL2. Do not assume newer iPad/browser support. CI and desktop automation do not replace physical tablet playtests. No WebGPU or special host headers required.
- Start with lightweight Three.js + TypeScript/Vite, pinned versions; use GLB and Blender/Blockbench source, preserve original asset provenance. No paid tools/API by default.
- Use agreed Beads workflow; `bd ready` to find unblocked tasks, claim one, do work in scoped branch, provide tests/evidence, close when gate satisfied and accepted. Dependencies: blocked item first, prerequisite second. New discoveries file separate beads instead of hiding TODOs.
- Use small, data-driven components. Keep browser input and quest logic independent. Stable IDs for checkpoints/clues, validated namespaced saves, scoped service worker. Respect shared origin of existing games.
- Never change the Hub before standalone game works and James approves; never push or publish without the approval expected by project rules. Do not modify unrelated project files.
- Provide exact test command, results, affected files and known limitations. Do not claim verification that was not performed. Do not include private family records, child personal data, account keys or telemetry.
