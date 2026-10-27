# Progress and Session Handoff

**Read this first in any new session.**

| | |
|---|---|
| Current milestone | **M1: Explore the application and generate the PRD**. Delivered and awaiting review (R1.1). |
| Last updated | 2026-10-24 |
| Next milestone | M2: Detailed UI and API exploration. **Do not start without explicit approval.** |

## Milestone tracker

| Milestone | Status | Approved on |
|---|---|---|
| M0 Project setup | **Closed** (D-012). Open items deferred to the milestones that need them. | 2026-10-24 |
| M1 Exploration and PRD | Delivered, awaiting review | — |
| M2 Detailed exploration | Not started | — |
| M3 Test design and review | Not started | — |
| M4 Manual execution | Not started | — |
| M5 Automation and healing | Not started | — |
| M6 Final reporting | Not started | — |

## M1: done

- **Skills:** `qa-app-exploration`, and `qa-prd-generation`, which carries the reviewer's writing rules in `references/writing-rules.md`.
- **Tooling:**
  - `scripts/mcp-run.mjs` drives the pinned Playwright MCP from JSON plans (D-013)
  - `scripts/summarize-snapshots.mjs`
  - `scripts/build-rtm.mjs`
  - plans in `scripts/plans/`
- **Exploration** (read-only, as Admin): 4 runs, with 12 modules, all menus, and 9 forms opened without saving. Evidence is in `evidence/m1/`.
- **API research:**
  - `api.orangehrm.com` returns 421.
  - The demo's real API is `/web/index.php/api/v2`, with session-cookie auth.
  - OAuth in 5.9 supports the authorization-code grant only.
  - The official v1 docs are for 4.x.
- **Deliverables:**
  - `docs/application-inventory.md`
  - `docs/PRD.md` (50 REQ, 12 BR, 5 NFR, every one with a source status)
  - `docs/requirements-traceability.md` (generated)
  - `docs/rtm-scope.json`
  - `docs/test-scope-proposal.md`

## Waiting on the reviewer (M1 review)

| ID | Decision |
|---|---|
| S-1 / Q-009 | Allow our own `QA_AI_` test data (create and clean up)? Unlocks 16 requirements, plus ESS/supervisor coverage. |
| S-2 / Q-008 | Is the API under test the demo's `/api/v2` rather than `api.orangehrm.com`? |
| S-3, S-4 | Smoke-only depth for Time, Recruitment, Performance, Claim, Buzz. Admin configuration out. |
| S-5 | Browsers: Chrome manual, three engines in automation |
| Q-010 | Fallback if S-1 is "no" |
| — | PRD content, priorities, out-of-scope list |

Deferred items and their trigger milestones are in `docs/logs/decision-log.md` → "Open questions and deferred actions". Before M2, M-2 (Postman login) is due.

## Session handoff notes (2026-10-28)

- Session history is in `docs/logs/session-log.md`.
- The first git commit is local only. **No remote is configured.** Pushing is waiting on the reviewer providing a remote URL (Q-014).
- At startup on 2026-10-28, Claude Code reported **Playwright MCP: connection timed out after 30000ms** (Q-015). See `session-log.md` for the likely cause and the options. `scripts/mcp-run.mjs` still works independently.

## Next steps (only after approval)

M2:
- create `qa-deep-exploration`
- read the demo's configuration pages (password policy, leave settings; Q-012, Q-013)
- capture real validation messages
- document the request/response shapes of the in-scope endpoints
- set up the Postman collection after M-2
