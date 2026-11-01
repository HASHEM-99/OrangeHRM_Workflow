# Project Plan: OrangeHRM AI-Powered QA

| | |
|---|---|
| Status | M0 closed; M1–M4 approved; **M5 in progress**; M6 not started. The live status is in `docs/progress.md`. |
| Last updated | 2026-11-01 (R5.26: status, scope, API, outputs and records brought up to date; the plan itself is unchanged) |
| Live status | `docs/progress.md` |
| Documentation index | `docs/README.md` |

## 1. Objective

Build a reusable, evidence-based QA workflow for OrangeHRM (the public demo) using Claude Code, Skills, and MCP. The workflow moves through these stages, each gated by human review:
- requirements (PRD)
- exploration
- test design
- manual execution
- Playwright automation with healing
- final reporting

## 2. Scope boundaries (set in M0, updated with later decisions)

- **AUT:** https://opensource-demo.orangehrmlive.com/. This is a shared demo that's reset periodically, so data isn't stable.
- **API:** Planned in M0 as "to be confirmed in M1". **Confirmed in M2 (D-021, D-025):** the demo's own API `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2` with session-cookie auth. The brief's `https://api.orangehrm.com/` is not suitable (`docs/api-endpoint-inventory.md` §1.3).
- **Not in scope at any stage:** performance or load testing, security scanning, and anything destructive on the shared demo without explicit approval.
- **Module scope:** planned to be proposed at the end of M1. **Decided: Admin module only (D-019, R1.2).** Other modules are explored only for their dependency on Admin.

## 3. Milestones

| # | Milestone | Key inputs | Key outputs | Skill(s) | Gate |
|---|---|---|---|---|---|
| M0 | Project setup | Brief, workspace, official tool docs | `CLAUDE.md`, `docs/project-plan.md`, `docs/tooling-and-mcp-setup.md`, `.mcp.json`, `qa-project-setup` skill, `evidence/m0/` | qa-project-setup | Reviewer approval |
| M1 | Explore and generate the PRD | M0 setup, AUT (high level), official OrangeHRM docs | `docs/application-inventory.md`, `docs/PRD.md`, initial traceability doc, proposed UI/API scope | qa-app-exploration, qa-prd-generation | Approval of PRD and scope |
| M2 | Detailed UI and API exploration | Approved PRD and scope | `docs/exploration-findings.md`, API endpoint inventory, sanitized request/response examples in `api/`, `evidence/m2/`, open questions | qa-deep-exploration | Reviewer approval |
| M3 | Test design and review | PRD, findings, `docs/test-design-standards.md` | `test-data/test-cases.csv` (with `valid in scope` and `needs automation`), `docs/traceability-matrix.md`, `docs/test-case-review.md` | qa-test-design-review | Suite approval **before any execution** |
| M4 | Manual execution | Approved CSV (`valid in scope = Yes`), report example from the reviewer (ask at the start, D-011) | Planned as `reports/manual-execution.html`; **delivered as** one report per run in `reports/m4/` with the index `reports/m4/index.html` (not consolidated, D-043; corrected renderings in `reports/m4/rendered/`, D-042). Also `reports/manual-execution-results.csv`, `docs/defects.md`, `docs/m4-execution-summary.md`, `evidence/m4/` | qa-manual-execution | Reviewer approval |
| M5 | Automation and healing | Approved CSV (`Yes`/`Yes`), M4 results | `tests/` (Playwright + TypeScript), `reports/automation-execution.html` (index of all runs), `reports/automation-results.csv` (latest run), one report per run in `reports/m5/<runId>/`, `evidence/m5/`, `docs/healing-process.md`, `docs/healing-experiments.md` | qa-playwright-automation + qa-automation-healing (D-050) | Reviewer approval; G1–G3 and H1/H2 gates inside the milestone |
| M6 | Final reporting | All prior deliverables | `reports/implementation-summary.xlsx`, `reports/workflow-diagram.html`, `reports/final-qa-report.html`, `docs/final-summary.md` | qa-final-reporting | Final sign-off |

The output of each stage is the input to the next. Traceability IDs (`REQ-`, `TC-`, `DEF-`) flow through every stage.

## 4. Review process

1. Claude completes the milestone, self-reviews it against the skill's quality checklist, and saves the evidence.
2. Claude reports the six required items: summary, files, checks and evidence, risks and assumptions, review checklist, and the approval needed. Then Claude stops.
3. The reviewer responds in one of three ways:
   - **Approve**: logged in `review-log.md`, and the next milestone may start.
   - **Request changes**: Claude updates the deliverables, records each change in `review-log.md`, and reports again.
   - **Decide or clarify**: logged as `D-NNN` in `decision-log.md`.
4. Reviewer decisions inside deliverables, such as the CSV review columns, are preserved and never silently overwritten.

## 5. Records for session continuity

| File | Purpose |
|---|---|
| `docs/progress.md` | Current milestone, done, next, open questions. **Read first in a new session.** |
| `docs/logs/decision-log.md` | Approved decisions (`D-NNN`) |
| `docs/logs/review-log.md` | Review rounds and outcomes per milestone |
| `docs/logs/experiment-log.md` | Experiments and tool trials **EXP-001 to EXP-011** (M0–M4). Planned in M0 to also hold healing attempts; from M5 those are kept separately (next row). |
| `docs/healing-experiments.md` | M5 healing experiments **from EXP-012**, continuing the same `EXP-NNN` numbering. `scripts/m5/` reads this file for the reports, so its location and format stay fixed. |
| `docs/logs/session-log.md` | Curated record of session 1 (M0–M1). Later sessions are traced through `review-log.md` and `progress.md`. |
| `docs/README.md` | Index of all documentation |
| `prompts/` | Prompts used, so they can be reused |

## 6. Key risks

| ID | Risk | Mitigation |
|---|---|---|
| R-01 | The shared demo is reset or changed by others, so data and results drift | Timestamp all evidence. Create independent test data with the `QA_AI_` prefix only when approved. Classify data drift as environmental. |
| R-02 | The API URL from the brief (`api.orangehrm.com`) returns 421, so the usable API is unclear | Investigate the official docs in M1. Don't assume endpoints. Ask the reviewer if it's still unclear. **Resolved** (D-021, D-025): see §2. |
| R-03 | The demo may restrict some functions or permissions | Record these as limitations or Blocked, not as defects. |
| R-04 | The Postman MCP manages Postman artifacts but may not execute HTTP calls | Confirm after OAuth. Fallback is Newman or Playwright `APIRequestContext`. |
| R-05 | AI-generated content contains unsupported claims | Use epistemic-status labels, the self-review checklist, and human gates. |
| R-06 | Running in IntelliJ is required for M5 | IntelliJ CE 2024.3 is present, and the Claude Code plugin 0.1.14-beta is installed and loaded (EXP-002). The IDE ↔ CLI connection is still to be confirmed by the reviewer (M-3). **Resolved:** M-3 evidence submitted and G3 approved in R5.3; IntelliJ is the only execution environment (D-053), and every M5 run records `executedInIntelliJ: true`. |
| R-08 | IntelliJ's marketplace connectivity failed (connection reset), at least from the agent session | Plugin installed from disk. Re-check plugin updates outside the agent session (Q-006). |
| R-07 | Public demo credentials leak into evidence or source control | `.env`, plus redaction in scripts and reports |
