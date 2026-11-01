# OrangeHRM AI-Powered QA Project

An AI-assisted QA workflow for the OrangeHRM open-source demo, covering requirements, exploration, test design, manual execution, Playwright automation with healing, and final reporting. It is delivered in milestones, and each one is gated by human review.

- **Application under test (AUT):** https://opensource-demo.orangehrmlive.com/ (a shared public demo)
- **API under test:** `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2` with session-cookie auth (D-021, verified in M2). The URL from the brief, `https://api.orangehrm.com/`, documents the commercial API and is **not suitable** (`docs/api-endpoint-inventory.md` §1.3).
- **Scope:** **Admin module only** (D-019). Other modules are explored only for their dependency on Admin.
- **Role:** Claude acts as a Senior QC Engineer. The user is the reviewer and makes the final decisions.

## Start of every session

1. Read `docs/progress.md` for the current milestone, open questions, and next step.
2. Read `docs/project-plan.md` for the milestone definitions and deliverables.
3. Check `docs/logs/decision-log.md` before changing any earlier decision.
4. Use the skill for the current milestone (see "Skills" below).

## Milestone approval process (mandatory)

- Work on **one milestone at a time**. Never start the next one without the user's **explicit approval** in chat, such as "M1 approved, proceed to M2".
- At the end of a milestone, report:
  1. a summary of the completed work
  2. files created or modified
  3. checks and evidence
  4. assumptions, risks, and unresolved issues
  5. a review checklist for the user
  6. the specific approval needed
- Then **stop**.
- Record each review outcome in `docs/logs/review-log.md`, and each approved decision in `docs/logs/decision-log.md`.
- When the user requests changes, update the deliverables, log the change, and report again. Never silently alter a decision the user made, such as a CSV review column.

## Quality rules

- **Don't invent anything.** That includes requirements, behavior, endpoints, expected results, and execution results. Everything must trace to the AUT, the official docs, or a user decision.
- **Label the epistemic status** of every claim: `Confirmed` (observed, with evidence), `Documented` (from official docs, with a link), `Assumption`, or `Needs confirmation`.
- **Statuses must reflect execution.** Only report `Passed`, `Failed`, `Blocked`, or `Not Executed` when they're backed by evidence. A test is never marked Passed without being run.
- **A failure is not a defect until it's investigated.** Rule out test data, environment, and wrong expectations first.
- **Don't weaken assertions** or change expected results just to make a test pass. Healing must follow `docs/healing-process.md` and the `qa-automation-healing` skill (M5).
- **Keep traceability:** Requirement ID → Test Case ID → Execution result → Defect ID → Automation spec. IDs are stable once published; deprecate them, never reuse them.
- **Self-review** each deliverable for gaps, duplicates, unsupported assumptions, and missing coverage before presenting it.

## Shared-demo safety rules

- Default to **read-only** exploration.
- Don't create, edit, or delete shared data (employees, users, leave, etc.), change passwords, or upload files without the user's approval for that specific action.
- Prefix any approved test data with `QA_AI_`, and clean it up afterwards when that's possible.
- The demo is reset periodically and other people use it concurrently, so data can change. Treat that as an environmental risk, not a defect.
- Don't load-test, brute-force, or run security scans against the demo.

## Git

- The repo was initialised on 2026-10-24.
- **Never commit, amend, rebase, reset, or otherwise change git history without the reviewer's explicit approval.** Staging for review is also only done on request.
- Before any approved commit, run `git status --ignored` and a secret scan.

## Secrets

- Credentials and tokens live only in `.env`, which is git-ignored. `.env.example` lists the variable names.
- Never print secrets in logs, evidence, reports, or chat. Redact `Authorization` headers, cookies, tokens, and passwords from saved requests and responses.
- The demo shows its credentials on the login page. Evidence must still redact them (`scripts/verify-mcp.mjs` does this automatically).

## Project structure

| Path | Purpose |
|---|---|
| `CLAUDE.md` | These instructions |
| `.mcp.json` | Project MCP servers (Playwright, Postman); contains no secrets |
| `.claude/settings.json` | Project permissions (denies reading or editing `.env`) |
| `.claude/skills/<name>/SKILL.md` | One reusable skill per workflow stage |
| `docs/` | Plan, PRD, findings, standards, traceability, defects, and summaries. **Index: `docs/README.md`** |
| `docs/logs/` | Review, decision, session and experiment logs. Experiments EXP-001 to EXP-011 are in `docs/logs/experiment-log.md`; M5 healing experiments (EXP-012 onward, same numbering) are in `docs/healing-experiments.md`, which `scripts/m5/` reads |
| `docs/archive/` | Superseded versions of plans, checklists and skills, kept for the record |
| `docs/healing-patches/` | Healing changes as reviewable diff/patch files |
| `docs/templates/` | Templates, such as the skill template |
| `prompts/` | Saved prompts used for each milestone |
| `scripts/` | Utility scripts. **Index: `scripts/README.md`**. M0–M3 utilities at the top level (MCP verification, `mcp-run.mjs` plan runner, snapshot summariser, RTM and test-case builders); `scripts/plans/` holds exploration plans; `scripts/m3/test-cases-source.mjs` is the test-case catalogue (data); `scripts/m4/` the M4 harness and report wrapper; `scripts/m5/` the M5 report pipeline |
| `evidence/mN/` | Curated, sanitized evidence per milestone (`evidence/playwright-mcp/` is raw and git-ignored); M5 healing evidence in `evidence/m5/healing/` |
| `api/` | Postman collections and environments (no secrets), plus sanitized API examples |
| `test-data/` | Test case CSV (M3 deliverable) and its generated JSON. The automation's own data definitions are in `tests/data/` |
| `reports/` | Top-level deliverables (`automation-execution.html`, `automation-results.csv`, `manual-execution-results.csv`) plus one folder per run in `reports/m4/` and `reports/m5/<runId>/` (earlier renderings kept in `_superseded/`) |
| `tests/` | Playwright + TypeScript automation (M5): `specs/readonly/`, `specs/data/` (numbered, run in order), `setup/`, `pages/`, `fixtures/`, `support/`, `data/`. `tests/.auth/` holds the saved Admin session (git-ignored) |

## Conventions

- **IDs:**
  - Requirements: `REQ-<MODULE>-NNN` (e.g., `REQ-PIM-001`)
  - Non-functional requirements: `NFR-NNN`
  - Test cases: `TC-<MODULE>-NNN`
  - Defects: `DEF-NNN`
  - Decisions: `D-NNN`
  - Experiments: `EXP-NNN`
  - Questions: `Q-NNN`
- **Files:** kebab-case. Dates use ISO format (`YYYY-MM-DD`) in UTC where a timestamp is needed.
- **Automation (M5):**
  - Playwright Test + TypeScript with the Page Object Model and fixtures.
  - Locators in this order of preference: `getByRole`, then `getByLabel`, then `getByText`, then `getByTestId`, then CSS. No XPath unless it's justified in a comment.
  - No fixed sleeps. Use web-first assertions.
  - Each test title starts with its Test Case ID, e.g., `test('TC-LOGIN-001 ...')`.
- **Evidence:** name files as `<TC-or-topic>-<short-desc>.<ext>` inside `evidence/mN/`.

## Tools

- **Playwright MCP** (`@playwright/mcp`, pinned): use it for browser exploration and manual execution. Wait for SPA content (`browser_wait_for`) before taking a snapshot. Don't use `browser_run_code_unsafe` or `browser_evaluate` to change application state.
- **Postman MCP** (hosted US, browser/OAuth login, minimal toolset): use it to manage collections and environments in the user's Postman workspace. Only workspaces and collections the user approves may be created or modified. **If the account needs another region or auth method, stop and ask. Never assume.**
- **IntelliJ IDEA CE 2024.3 + the Claude Code [Beta] plugin:** this is the M5 execution environment. Use the Manual (default) permission mode there, as advised by the JetBrains integration docs.
- **OrangeHRM API:** discover it from the official docs first. Don't invent endpoints. Ask for credentials only if the approved scope needs them.
- Re-verify the MCPs with `node scripts/verify-mcp.mjs --smoke-url <login-url>`. Details are in `docs/tooling-and-mcp-setup.md`.

## Skills

| Milestone | Skill | Status |
|---|---|---|
| M0 | `qa-project-setup` | Created |
| M1 | `qa-app-exploration`, `qa-prd-generation` | Created |
| M2 | `qa-deep-exploration` | Created |
| M3 | `qa-test-design-review` (uses the generic `qa-test-design-standard`) | Created |
| M4 | `qa-manual-execution` + vendored `generate-qa-report` (D-039) | Created |
| M5 | `qa-playwright-automation` (selection, UI automation, execution, failure handoff, reporting) and `qa-automation-healing` (failure investigation, fixing, healing log) (D-050) | Created |
| M6 | `qa-final-reporting` | Planned |

**`generate-qa-report` is used only through the project's wrapper scripts:** `scripts/m4/render-report.mjs` (M4) and `scripts/m5/build-report.mjs` (M5). **Never invoke the skill directly.** It is vendored unchanged (D-039), and its own description refers to another project's paths (`NDC_Integration/Artifacts/Logs/`) and to an `execute-test-cases` skill that this project doesn't have. The wrappers supply the project's paths, redaction and metadata corrections (D-042).

New skills follow `docs/templates/skill-template.md`: purpose, inputs, outputs, instructions, and a quality checklist.
