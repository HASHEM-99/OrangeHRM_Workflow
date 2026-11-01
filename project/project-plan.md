# Project Plan: OrangeHRM AI-Powered QA

| | |
|---|---|
| Status | M0 closed; M1–M5 approved (M5: R5.29, D-068); **M6 in progress** (R6.0, R6.1: plan awaiting gate F1). The live status is in `project/progress.md`. |
| Last updated | 2026-11-01 (R5.26: status, scope, API, outputs and records brought up to date; the plan itself is unchanged) |
| Live status | `project/progress.md` |
| Documentation index | `project/README.md` |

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
- **API:** Planned in M0 as "to be confirmed in M1". **Confirmed in M2 (D-021, D-025):** the demo's own API `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2` with session-cookie auth. The brief's `https://api.orangehrm.com/` is not suitable (`m2-deep-exploration/docs/api-endpoint-inventory.md` §1.3).
- **Not in scope at any stage:** performance or load testing, security scanning, and anything destructive on the shared demo without explicit approval.
- **Module scope:** planned to be proposed at the end of M1. **Decided: Admin module only (D-019, R1.2).** Other modules are explored only for their dependency on Admin.

## 3. Milestones

| # | Milestone | Key inputs | Key outputs | Skill(s) | Gate |
|---|---|---|---|---|---|
| M0 | Project setup | Brief, workspace, official tool docs | `CLAUDE.md`, `project/project-plan.md`, `m0-project-setup/docs/tooling-and-mcp-setup.md`, `.mcp.json`, `qa-project-setup` skill, `m0-project-setup/evidence/` | qa-project-setup | Reviewer approval |
| M1 | Explore and generate the PRD | M0 setup, AUT (high level), official OrangeHRM docs | `m1-exploration-prd/docs/application-inventory.md`, `m1-exploration-prd/docs/PRD.md`, initial traceability doc, proposed UI/API scope | qa-app-exploration, qa-prd-generation | Approval of PRD and scope |
| M2 | Detailed UI and API exploration | Approved PRD and scope | `m2-deep-exploration/docs/exploration-findings.md`, API endpoint inventory, sanitized request/response examples in `api/`, `m2-deep-exploration/evidence/`, open questions | qa-deep-exploration | Reviewer approval |
| M3 | Test design and review | PRD, findings, `m3-test-design/docs/test-design-standards.md` | `m3-test-design/test-data/test-cases.csv` (with `valid in scope` and `needs automation`), `m3-test-design/docs/traceability-matrix.md`, `m3-test-design/docs/test-case-review.md` | qa-test-design-review | Suite approval **before any execution** |
| M4 | Manual execution | Approved CSV (`valid in scope = Yes`), report example from the reviewer (ask at the start, D-011) | Planned as `reports/manual-execution.html`; **delivered as** one report per run in `m4-manual-execution/reports/` with the index `m4-manual-execution/reports/index.html` (not consolidated, D-043; corrected renderings in `m4-manual-execution/reports/rendered/`, D-042). Also `m4-manual-execution/reports/manual-execution-results.csv`, `project/defects.md`, `m4-manual-execution/docs/m4-execution-summary.md`, `m4-manual-execution/evidence/` | qa-manual-execution | Reviewer approval |
| M5 | Automation and healing | Approved CSV (`Yes`/`Yes`), M4 results | `m5-automation/automation/` (Playwright + TypeScript), `m5-automation/reports/automation-execution.html` (index of all runs), `m5-automation/reports/automation-results.csv` (latest run), one report per run in `m5-automation/reports/<runId>/`, `m5-automation/evidence/`, `m5-automation/docs/healing-process.md`, `m5-automation/docs/healing-experiments.md` | qa-playwright-automation + qa-automation-healing (D-050) | Reviewer approval; G1–G3 and H1/H2 gates inside the milestone |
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
| `project/progress.md` | Current milestone, done, next, open questions. **Read first in a new session.** |
| `project/logs/decision-log.md` | Approved decisions (`D-NNN`) |
| `project/logs/review-log.md` | Review rounds and outcomes per milestone |
| `project/logs/experiment-log.md` | Experiments and tool trials **EXP-001 to EXP-011** (M0–M4). Planned in M0 to also hold healing attempts; from M5 those are kept separately (next row). |
| `m5-automation/docs/healing-experiments.md` | M5 healing experiments **from EXP-012**, continuing the same `EXP-NNN` numbering. `m5-automation/scripts/` reads this file for the reports, so its location and format stay fixed. |
| `project/logs/session-log.md` | Curated record of session 1 (M0–M1). Later sessions are traced through `review-log.md` and `progress.md`. |
| `project/README.md` | Index of all documentation, by milestone folder |
| `mN-*/prompts/` | Prompts used in each milestone, verbatim, so they can be reused |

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
