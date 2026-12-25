# Beads handoff

The graph plan uses the documented `bd create --graph` schema from the current gastownhall/beads repository. Symbolic keys are stable references in this planning handoff, not minted database IDs. The graph has prerequisite edges in blocked→blocker direction. All tasks start open; no database or remote updated.

## Use with existing Beads
1. Inspect existing repo state and James's conventions, then run `bd version`, `bd create --help` and `bd ready`. If this is a newly approved repo, initialize using its existing workflow. Do not initialize in Arcade Hub by mistake or rewrite AGENTS.md; let James approve.
2. If installed version supports graph plans, run from the intended game repo after copying this package into local docs or referencing its absolute path:
   `bd create --graph path/to/backlog/beads-plan.json --json`
   Run once only. Retain returned symbolic-key↔issue-ID mapping in local repo notes. Avoid duplicate import. Verify counts, dependencies, and that only appropriate phase 1 tasks are ready.
3. If installed version lacks --graph, use TASKS.md and the JSON file as data. Create each issue with acceptance text and record its real ID, then `bd dep add <blocked-id> <prerequisite-id>`. Test on a disposable repo first. Do not pretend IDs are actual beads or overwrite existing issues. `bd ready --json` must not list later tasks before their gates.
4. Validate with `bd ready`, `bd blocked`, `bd show <id>`, review one dependency chain per phase. Use project's existing Beads sync strategy; no push without approval. A newer bd may use Dolt, older versions JSONL; never write internal database files manually.
5. Agent workflow: read bead and dependencies, claim with installed version's supported syntax, implement scoped branch, run acceptance check, attach evidence and close only when done. Phase gates require James's real-device/creative approval, not agent assertion.

Plan is schema-aligned to upstream docs; CLI was not installed here so real import has not been executed. Graph structural checks in this ZIP are independent of actual bd acceptance.
