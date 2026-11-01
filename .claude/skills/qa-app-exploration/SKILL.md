---
name: qa-app-exploration
description: High-level, read-only exploration of the application under test. It maps modules, navigation, menus, pages, roles, visible functionality, the API calls the UI makes, and limitations, and saves the evidence plus m1-exploration-prd/docs/application-inventory.md. Use it at the start of Milestone 1, or when the AUT version changes and the inventory must be refreshed.
argument-hint: "[module-filter]"
disable-model-invocation: true
---

# Application Exploration (Milestone 1, high level)

## Purpose
Build a verified map of what the application contains before any requirements are written. This is breadth, not depth: what exists, where it is, and what it calls. Form validation, workflows, and request/response contracts belong to `qa-deep-exploration` (M2).

## Required inputs
| Input | Location | Required state |
|---|---|---|
| Approval to start M1 | `project/logs/review-log.md` | Logged |
| AUT base URL | `CLAUDE.md`, `ORANGEHRM_BASE_URL` | Known |
| Playwright MCP config | `.mcp.json` | Verified (`m0-project-setup/evidence/mcp-verification.json`) |
| Runner and summariser | `project/scripts/mcp-run.mjs`, `project/scripts/summarize-snapshots.mjs` | Present |

## Expected outputs
| Output | Location |
|---|---|
| Run plans (reusable) | `m1-exploration-prd/plans/m1-*.json` |
| Raw, redacted step outputs, screenshots, API call lists | `m1-exploration-prd/evidence/<NN>-<run-name>/` |
| Condensed per-page summary | `m1-exploration-prd/evidence/<run>/module-summary.md` |
| Unauthenticated API probes | `m1-exploration-prd/evidence/api-probes.txt` |
| Inventory | `m1-exploration-prd/docs/application-inventory.md` |

## Instructions
1. **Read `project/progress.md`** and confirm M1 is approved.
2. **Choose the tool path.**
   - If the `playwright` MCP tools are loaded in the session, use them directly. Always call `browser_wait_for` on visible text before `browser_snapshot`.
   - Otherwise, write a plan and run `node project/scripts/mcp-run.mjs <plan> --out m1-exploration-prd/evidence/<NN>-<name>` (decision D-013).
3. **Run in this order, so each run informs the next:**
   1. Login + dashboard: capture the side menu, with link URLs.
   2. Module tour: visit every side-menu URL. Capture the snapshot, screenshot, and `/api/` network calls.
   3. Menus: at 1920×1080, open each top-menu dropdown and the user dropdown. Snapshot the menu only.
4. **Condense** each run with `node project/scripts/summarize-snapshots.mjs <run-dir> > <run-dir>/module-summary.md`. Read the raw snapshot when the summary looks incomplete. The summariser is heuristic.
5. **Probe the API without authentication**, GET only: a public version endpoint, one protected endpoint (expect 401), and the API host named in the brief. Save to `m1-exploration-prd/evidence/api-probes.txt`. Redact cookies.
6. **Check official documentation** for the API and the features. Record the URL for every documented fact. Mark unreachable sources as such.
7. **Write `m1-exploration-prd/docs/application-inventory.md`:**
   - environment and version
   - roles observed
   - a module → page → URL → visible controls → API calls table
   - the menu tree
   - limitations
   - data-volatility observations
   - open questions
   - Every row cites its evidence file.
8. **Self-review** against the checklist, then hand over to `qa-prd-generation`.

## Rules specific to this stage
- **Read-only.** Navigating, opening menus or dropdowns, and pressing Escape are allowed.
- **Never** click Save, Add-then-Save, Delete, Confirm, Post, Punch In/Out, Assign, Approve, or Upload, and never submit any form except login.
- Never submit the Maintenance "Administrator Access" form.
- A wait timeout is **not** a defect. Find out what the page actually shows (example: Maintenance shows a re-authentication screen).
- Record exactly what was seen. Data on the shared demo changes, so record the timestamp and treat counts and names as point-in-time.
- Use only the credentials shown on the demo login page, or those in `.env`. They are redacted in all evidence by the runner. Don't widen redaction so far that it corrupts evidence. Example: the username "Admin" is also a menu label.

## Quality checklist
- [ ] Every module in the side menu is visited, or its absence is explained
- [ ] Every claim in the inventory cites an evidence file or an official URL
- [ ] Observed vs. documented vs. inferred is labelled
- [ ] No state-changing action was performed (check the plans for click targets)
- [ ] Evidence contains no passwords, cookies, or tokens (`grep` check)
- [ ] Wait failures and tool errors are explained, not hidden
- [ ] Limitations and open questions are listed with IDs (`Q-NNN`)
