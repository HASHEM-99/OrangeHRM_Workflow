# Project Plan: OrangeHRM AI-Powered QA

| | |
|---|---|
| Status | M0 closed; M1 delivered, awaiting review |
| Last updated | 2026-10-24 |
| Live status | `docs/progress.md` |

## 1. Objective

Build a reusable, evidence-based QA workflow for OrangeHRM (the public demo) using Claude Code, Skills, and MCP. The workflow moves through these stages, each gated by human review:
- requirements (PRD)
- exploration
- test design
- manual execution
- Playwright automation with healing
- final reporting

## 2. Scope boundaries (pre-PRD, provisional)

- **AUT:** https://opensource-demo.orangehrmlive.com/. This is a shared demo that's reset periodically, so data isn't stable.
- **API:** The base URL and authentication are **to be confirmed in M1** (see `tooling-and-mcp-setup.md` §6).
- **Not in scope at any stage:** performance or load testing, security scanning, and anything destructive on the shared demo without explicit approval.
- Module-level scope will be proposed at the end of M1 and approved by the reviewer.

## 3. Milestones

| # | Milestone | Key inputs | Key outputs | Skill(s) | Gate |
|---|---|---|---|---|---|
| M0 | Project setup | Brief, workspace, official tool docs | `CLAUDE.md`, `docs/project-plan.md`, `docs/tooling-and-mcp-setup.md`, `.mcp.json`, `qa-project-setup` skill, `evidence/m0/` | qa-project-setup | Reviewer approval |
| M1 | Explore and generate the PRD | M0 setup, AUT (high level), official OrangeHRM docs | `docs/application-inventory.md`, `docs/PRD.md`, initial traceability doc, proposed UI/API scope | qa-app-exploration, qa-prd-generation | Approval of PRD and scope |
| M2 | Detailed UI and API exploration | Approved PRD and scope | `docs/exploration-findings.md`, API endpoint inventory, sanitized request/response examples in `api/`, `evidence/m2/`, open questions | qa-deep-exploration | Reviewer approval |
| M3 | Test design and review | PRD, findings, `docs/test-design-standards.md` | `test-data/test-cases.csv` (with `valid in scope` and `needs automation`), `docs/traceability-matrix.md`, `docs/test-case-review.md` | qa-test-design-review | Suite approval **before any execution** |
| M4 | Manual execution | Approved CSV (`valid in scope = Yes`), report example from the reviewer (ask at the start, D-011) | `reports/manual-execution.html`, `reports/manual-execution-results.csv`, `docs/defects.md`, `evidence/m4/` | qa-manual-execution | Reviewer approval |
| M5 | Automation and healing | Approved CSV (`Yes`/`Yes`), M4 results | `tests/` (Playwright + TypeScript), `reports/automation-execution.html`, `reports/automation-results.csv`, `docs/healing-process.md`, `docs/healing-experiments.md` | qa-automation-healing | Reviewer approval |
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
| `docs/logs/experiment-log.md` | Experiments, tool trials, and healing attempts (`EXP-NNN`) |
| `prompts/` | Prompts used, so they can be reused |

## 6. Key risks

| ID | Risk | Mitigation |
|---|---|---|
| R-01 | The shared demo is reset or changed by others, so data and results drift | Timestamp all evidence. Create independent test data with the `QA_AI_` prefix only when approved. Classify data drift as environmental. |
| R-02 | The API URL from the brief (`api.orangehrm.com`) returns 421, so the usable API is unclear | Investigate the official docs in M1. Don't assume endpoints. Ask the reviewer if it's still unclear. |
| R-03 | The demo may restrict some functions or permissions | Record these as limitations or Blocked, not as defects. |
| R-04 | The Postman MCP manages Postman artifacts but may not execute HTTP calls | Confirm after OAuth. Fallback is Newman or Playwright `APIRequestContext`. |
| R-05 | AI-generated content contains unsupported claims | Use epistemic-status labels, the self-review checklist, and human gates. |
| R-06 | Running in IntelliJ is required for M5 | IntelliJ CE 2024.3 is present, and the Claude Code plugin 0.1.14-beta is installed and loaded (EXP-002). The IDE ↔ CLI connection is still to be confirmed by the reviewer (M-3). |
| R-08 | IntelliJ's marketplace connectivity failed (connection reset), at least from the agent session | Plugin installed from disk. Re-check plugin updates outside the agent session (Q-006). |
| R-07 | Public demo credentials leak into evidence or source control | `.env`, plus redaction in scripts and reports |
