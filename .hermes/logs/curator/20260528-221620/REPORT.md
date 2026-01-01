# Curator run — 2026-05-28T22:16:20.018473+00:00

Model: `mistralai/mistral-small-2603` via `openrouter`  ·  Duration: 46s  ·  Agent-created skills: 1 → 1 (+0)

## Auto-transitions (pure, no LLM)

- checked: 1
- marked stale: 0
- archived (no LLM, pure time-based staleness): 0
- reactivated: 0

## LLM consolidation pass

- tool calls: **7** (by name: skill_view=6, skills_list=1)
- consolidated into umbrellas: **0**
- pruned (archived for staleness): **0**
- new skills this run: **0**
- state transitions (active ↔ stale ↔ archived): **0**

## LLM final summary

API call failed after 3 retries: HTTP 429: Provider returned error

## Recovery

- Restore an archived skill: `hermes curator restore <name>`
- All archives live under `~/.hermes/skills/.archive/` and are recoverable by `mv`
- See `run.json` in this directory for the full machine-readable record.
