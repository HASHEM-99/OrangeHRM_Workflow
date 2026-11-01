---
name: qa-final-reporting
description: Milestone 6 for this project. Consolidate the approved results of M0–M5 into the final deliverables (docs/final-summary.md, reports/final-qa-report.html, reports/implementation-summary.xlsx, reports/workflow-diagram.html) after a consistency check across the PRD, findings, test cases, execution results, defects and automation reports. Use only after M5 is approved and M6 is explicitly started. Never runs tests or changes results.
argument-hint: "[check | plan | build | verify]"
disable-model-invocation: true
---

# Final Reporting (Milestone 6)

## Purpose
Close the project with one consistent, evidence-backed account of what was done and what was found:
- a consistency check across every earlier deliverable
- a final QA summary (Markdown and HTML)
- a workbook describing how each milestone was implemented
- a diagram of the reusable workflow

This stage reports. It executes nothing on the application and changes no earlier result, classification or decision.

## Required inputs
| Input | Location | Required state |
|---|---|---|
| Status and approvals | `project/progress.md`, `project/logs/review-log.md`, `project/logs/decision-log.md` | M0–M5 approved; M6 explicitly started |
| Requirements | `m1-exploration-prd/docs/PRD.md`, `m2-deep-exploration/docs/rtm-scope.json`, `m1-exploration-prd/docs/requirements-traceability.md` | As approved (M2) |
| Exploration | `m2-deep-exploration/docs/exploration-findings.md`, `m2-deep-exploration/docs/api-endpoint-inventory.md`, `m2-deep-exploration/docs/admin-dependency-map.md` | As approved (M2) |
| Test design | `m3-test-design/test-data/test-cases.csv` (from `m3-test-design/scripts/test-cases-source.mjs`), `m3-test-design/docs/traceability-matrix.md` | As approved (M3) and corrected (D-041) |
| Manual execution | `m4-manual-execution/reports/manual-execution-results.csv`, `m4-manual-execution/reports/index.html`, `m4-manual-execution/docs/m4-execution-summary.md` | M4 approved |
| Automation | `m5-automation/reports/automation-results.csv`, `m5-automation/reports/automation-execution.html`, `m5-automation/reports/<runId>/`, `m5-automation/docs/m5-automation-summary.md`, `m5-automation/docs/healing-experiments.md` | M5 approved |
| Defects and open questions | `project/defects.md`, `m5-automation/docs/m5-open-questions.json`, the open-questions table in the decision log | Current |
| Approved M6 plan | `m6-final-reporting/docs/m6-final-reporting-plan.md` | Approved in the review log before `build` |

Stop and ask if an input is missing, unapproved, or contradicts another input.

## Expected outputs
| Output | Location | Format |
|---|---|---|
| Consistency check | `m6-final-reporting/evidence/consistency-check-<date>.txt` (`m6-final-reporting/scripts/consistency-check.mjs` plus the builders' `--check` modes) | Text, one OK/DIFF line per check |
| Final summary | `docs/final-summary.md` | Markdown |
| Final QA report | `reports/final-qa-report.html` | One self-contained HTML file: no external scripts, fonts or images |
| Implementation summary | `reports/implementation-summary.xlsx` | Excel workbook, one sheet per topic in the approved plan |
| Workflow diagram | `reports/workflow-diagram.html` | Self-contained HTML with an inline SVG flowchart |

## Instructions
1. Read `project/progress.md` and confirm that M5 is approved and M6 started. Read `CLAUDE.md` and the decision log.
2. **check:**
   - Run `node m2-deep-exploration/scripts/build-rtm.mjs --check`, `node m3-test-design/scripts/build-test-cases.mjs --check` and `node m6-final-reporting/scripts/consistency-check.mjs`. All three are read-only.
   - Save the output in `m6-final-reporting/evidence/`.
   - Explain every DIFF: is it a pending decision, a formatting difference, or a real inconsistency?
   - **Never fix a source to make a check pass.** Report the DIFF and ask.
3. **plan:**
   - Write or update `m6-final-reporting/docs/m6-final-reporting-plan.md`: content per deliverable, sources, how each is built, checks, and the decisions needed.
   - Stop for approval.
4. **build** (only after the plan is approved):
   - Generate every deliverable with a script in `m6-final-reporting/scripts/` from one data model collected from the records, so the outputs agree and can be regenerated.
   - Never type a figure by hand.
5. **Report statuses exactly as recorded:**
   - Open questions stay open and pending classifications stay pending.
   - Known limitations are listed as such.
   - Label every claim Confirmed, Documented, Assumption or Needs confirmation.
6. **verify:**
   - Re-run the consistency check.
   - Check that every link in the HTML deliverables resolves.
   - Check that the workbook opens, that its sheets and row counts match the data model, and that every figure in the deliverables matches its source.
   - Run a secret scan over the outputs: no credentials, cookies or personal paths.
7. Update `project/progress.md`, `project/README.md` and the logs. Report using the six-item milestone report, then STOP for final sign-off.

## Rules specific to this stage
- **No application interaction:** no test runs, no Playwright MCP, no API calls to the demo.
- **Results are never changed.** The final report quotes M4 and M5 results as recorded, including false passes, pending notes and open questions.
- **Historical records are not rewritten.** Logs are appended; superseded versions go to `project/history/`.
- **Dependencies:** none without approval. Prefer what is already installed.
- **Commits and pushes** only on explicit approval, after `git status --ignored` and a secret scan.

## Quality checklist (self-review before reporting)
- [ ] Every figure traces to a file (CSV, summary.json, log entry) and matches it
- [ ] M4 and M5 counts, defects and open items agree across all four deliverables
- [ ] Every DIFF in the consistency check is explained, never silently resolved
- [ ] Every milestone M0–M6 appears in the workbook and the diagram, with its inputs, activities, tools, outputs, review status and evidence
- [ ] Each workflow stage shows its inputs from the stage before it and its outputs to the next, plus the gates (milestone approvals, G1–G3, H1/H2)
- [ ] HTML files are self-contained and their links resolve
- [ ] No secrets or personal data in any output
- [ ] Claims labelled; assumptions listed
