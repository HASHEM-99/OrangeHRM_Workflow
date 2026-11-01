# OrangeHRM AI-Powered QA Project

An AI-assisted QA workflow for the OrangeHRM open-source demo, covering requirements, exploration, test design, manual execution, Playwright automation with healing, and final reporting. It is delivered in milestones, and each one is gated by human review.

- **Application under test (AUT):** https://opensource-demo.orangehrmlive.com/ (a shared public demo)
- **API under test:** `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2` with session-cookie auth (D-021, verified in M2). The URL from the brief, `https://api.orangehrm.com/`, documents the commercial API and is **not suitable** (`m2-deep-exploration/docs/api-endpoint-inventory.md` §1.3).
- **Scope:** **Admin module only** (D-019). Other modules are explored only for their dependency on Admin.
- **Role:** Claude acts as a Senior QC Engineer. The user is the reviewer and makes the final decisions.

## Start of every session

1. Read `project/progress.md` for the current milestone, open questions, and next step.
2. Read `project/project-plan.md` for the milestone definitions and deliverables.
3. Check `project/logs/decision-log.md` before changing any earlier decision.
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
- Record each review outcome in `project/logs/review-log.md`, and each approved decision in `project/logs/decision-log.md`.
- When the user requests changes, update the deliverables, log the change, and report again. Never silently alter a decision the user made, such as a CSV review column.

## Quality rules

- **Don't invent anything.** That includes requirements, behavior, endpoints, expected results, and execution results. Everything must trace to the AUT, the official docs, or a user decision.
- **Label the epistemic status** of every claim: `Confirmed` (observed, with evidence), `Documented` (from official docs, with a link), `Assumption`, or `Needs confirmation`.
- **Statuses must reflect execution.** Only report `Passed`, `Failed`, `Blocked`, or `Not Executed` when they're backed by evidence. A test is never marked Passed without being run.
- **A failure is not a defect until it's investigated.** Rule out test data, environment, and wrong expectations first.
- **Don't weaken assertions** or change expected results just to make a test pass. Healing must follow `m5-automation/docs/healing-process.md` and the `qa-automation-healing` skill (M5).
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
- The demo shows its credentials on the login page. Evidence must still redact them (`project/scripts/verify-mcp.mjs` does this automatically).

## Project structure

One folder per milestone holds that milestone's artifacts, and `project/` holds what spans milestones (D-073). Inside a milestone folder the subfolders are always named the same way: `docs/`, `evidence/`, `reports/`, `scripts/`, `plans/`, `prompts/`. The old-to-new path map is `project/history/path-map-2026-11-01.md`; logs, history and evidence keep the old paths as written.

| Path | Purpose |
|---|---|
| `CLAUDE.md` | These instructions |
| `.mcp.json` | Project MCP servers (Playwright, Postman); contains no secrets |
| `.claude/settings.json` | Project permissions (denies reading or editing `.env`) |
| `.claude/skills/<name>/SKILL.md` | One reusable skill per workflow stage |
| `playwright.config.ts`, `tsconfig.json`, `package.json` | Playwright and TypeScript configuration for the M5 suite (kept at the root so `npx playwright test` runs from here) |
| `project/` | Cross-milestone records. **Index: `project/README.md`.** `progress.md`, `project-plan.md`, `defects.md` (living defect register) |
| `project/logs/` | Review, decision, session and experiment logs. Experiments EXP-001 to EXP-011 are in `project/logs/experiment-log.md`; M5 healing experiments (EXP-012 onward, same numbering) are in `m5-automation/docs/healing-experiments.md`, which `m5-automation/scripts/` reads |
| `project/history/` | Superseded versions of plans, checklists and skills, kept for the record (was `docs/archive/`) |
| `project/templates/` | Templates, such as the skill template |
| `project/scripts/` | Shared utilities: MCP verification, `mcp-run.mjs` plan runner, snapshot summariser. **Index of all scripts: `project/scripts/README.md`** |
| `m0-project-setup/` | M0: tooling setup doc, evidence, master brief prompt |
| `m1-exploration-prd/` | M1: application inventory, PRD, requirements traceability, scope proposal; exploration plans and evidence; PRD writing rules prompt |
| `m2-deep-exploration/` | M2: findings, API inventory, dependency map, data proposal, `rtm-scope.json`; `api-examples/` (sanitized API examples); plans, scripts (RTM builder) and evidence |
| `m3-test-design/` | M3: standards, review, data plan, traceability matrix; `test-data/` (test case CSV and its generated JSON); `scripts/test-cases-source.mjs` (the test-case catalogue, data) and `build-test-cases.mjs`; plans and evidence |
| `m4-manual-execution/` | M4: execution summary; `reports/` (one report per run, `index.html`, `manual-execution-results.csv`); `scripts/` (harness and report wrapper); evidence |
| `m5-automation/` | M5: plan, selection, summary, checklists, healing process and log; `automation/` (Playwright + TypeScript: `specs/readonly/`, `specs/data/` numbered and run in order, `setup/`, `pages/`, `fixtures/`, `support/`, `data/`; `automation/.auth/` holds the saved Admin session, git-ignored); `reports/` (`automation-execution.html`, `automation-results.csv`, one folder per run, earlier renderings in `_superseded/`); `scripts/` (report pipeline); `healing-patches/`; evidence (healing evidence in `evidence/healing/`) |
| `m6-final-reporting/` | M6: plan; `deliverables/final-submission/` (the four final deliverables); `scripts/` (builders and verification); `reports/model.json`; evidence |
| `.playwright-mcp/` | Raw Playwright MCP output (git-ignored). Curated, redacted copies go to the milestone's `evidence/` |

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
- **Evidence:** name files as `<TC-or-topic>-<short-desc>.<ext>` inside the milestone's `evidence/` folder (`mN-<name>/evidence/`).

## Tools

- **Playwright MCP** (`@playwright/mcp`, pinned): use it for browser exploration and manual execution. Wait for SPA content (`browser_wait_for`) before taking a snapshot. Don't use `browser_run_code_unsafe` or `browser_evaluate` to change application state.
- **Postman MCP** (hosted US, browser/OAuth login, minimal toolset): use it to manage collections and environments in the user's Postman workspace. Only workspaces and collections the user approves may be created or modified. **If the account needs another region or auth method, stop and ask. Never assume.**
- **IntelliJ IDEA CE 2024.3 + the Claude Code [Beta] plugin:** this is the M5 execution environment. Use the Manual (default) permission mode there, as advised by the JetBrains integration docs.
- **OrangeHRM API:** discover it from the official docs first. Don't invent endpoints. Ask for credentials only if the approved scope needs them.
- Re-verify the MCPs with `node project/scripts/verify-mcp.mjs --smoke-url <login-url>`. Details are in `m0-project-setup/docs/tooling-and-mcp-setup.md`.

## Skills

| Milestone | Skill | Status |
|---|---|---|
| M0 | `qa-project-setup` | Created |
| M1 | `qa-app-exploration`, `qa-prd-generation` | Created |
| M2 | `qa-deep-exploration` | Created |
| M3 | `qa-test-design-review` (uses the generic `qa-test-design-standard`) | Created |
| M4 | `qa-manual-execution` + vendored `generate-qa-report` (D-039) | Created |
| M5 | `qa-playwright-automation` (selection, UI automation, execution, failure handoff, reporting) and `qa-automation-healing` (failure investigation, fixing, healing log) (D-050) | Created |
| M6 | `qa-final-reporting` (consistency check, final summary, final QA report, implementation workbook, workflow diagram) | Created |

**`generate-qa-report` is used only through the project's wrapper scripts:** `m4-manual-execution/scripts/render-report.mjs` (M4) and `m5-automation/scripts/build-report.mjs` (M5). **Never invoke the skill directly.** It is vendored unchanged (D-039), and its own description refers to another project's paths (`NDC_Integration/Artifacts/Logs/`) and to an `execute-test-cases` skill that this project doesn't have. The wrappers supply the project's paths, redaction and metadata corrections (D-042).

New skills follow `project/templates/skill-template.md`: purpose, inputs, outputs, instructions, and a quality checklist.
