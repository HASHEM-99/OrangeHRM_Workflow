# M6 Final Reporting Plan

| | |
|---|---|
| Version | **0.2 (2026-11-01, R6.2).** v0.1 is in `project/history/m6-final-reporting-plan-v0.1.md`. |
| Status | **Awaiting final F1 approval.** D1 approved conditionally: the direction is approved, and this content is up for review. **No deliverable has been built.** |
| Brief | Milestone 6 (`m0-project-setup/prompts/00-master-project-brief.md`): a final QA summary; a consistency check of the PRD, findings, test cases, execution results, defects and automation reports; an Excel workbook of how each milestone was implemented; an HTML flowchart or sequence diagram of the reusable workflow. |
| Added by the reviewer (R6.2) | The workbook is a summary of how each milestone was implemented (D2). The HTML diagram also shows how the reusable solution of **each milestone** works. |
| Skill | `qa-final-reporting` (`.claude/skills/qa-final-reporting/SKILL.md`) |
| Gates | **F1:** this plan. **F2:** final sign-off of the built deliverables (the M6 milestone review). |

## 1. Deliverables and exact filenames

| # | File | What it is |
|---|---|---|
| 1 | `docs/final-summary.md` | The final QA summary as a document: scope, approach, results, defects, open items, consistency, workflow, lessons, index |
| 2 | `reports/final-qa-report.html` | The same content as one self-contained page, with per-case tables and links to every milestone report |
| 3 | `reports/implementation-summary.xlsx` | **The milestone implementation summary (D2):** one row per milestone saying how it was implemented, plus supporting sheets (§4.3) |
| 4 | `reports/workflow-diagram.html` | **Part A:** the end-to-end workflow M0 → M6 (flowchart). **Part B:** one flowchart per milestone showing how its reusable solution works: skill → steps → scripts and tools → outputs → gate (the R6.2 requirement). |

Supporting files (not deliverables): `m6-final-reporting/reports/model.json`, the data model all four are built from, and `m6-final-reporting/evidence/verification-<date>.txt`, the verification result.

## 2. Sources (records only; no figure typed by hand)

| Source | Used for | Deliverables |
|---|---|---|
| `project/progress.md`, `project/project-plan.md` | Milestone list, current status | 1–4 |
| `project/logs/review-log.md` (R0.1 to R6.x) | Review rounds, the reviewer's words, outcomes; **who did what** (§6) | 1–4 |
| `project/logs/decision-log.md` (D-001 to D-07x, Q-NNN) | Decisions, open questions, approval status | 1–3 |
| `project/logs/experiment-log.md`, `m5-automation/docs/healing-experiments.md` | EXP-001 to EXP-037, healing outcomes | 1–3 |
| `m1-exploration-prd/docs/PRD.md`, `m2-deep-exploration/docs/rtm-scope.json`, `m1-exploration-prd/docs/requirements-traceability.md` | Requirement counts and coverage (96 REQ, 62 in scope) | 1–3 |
| `m2-deep-exploration/docs/exploration-findings.md`, `m2-deep-exploration/docs/api-endpoint-inventory.md`, `m2-deep-exploration/docs/admin-dependency-map.md` | M2 findings, endpoint and dependency counts | 1–3 |
| `m3-test-design/test-data/test-cases.csv` (from `m3-test-design/scripts/test-cases-source.mjs`), `m3-test-design/docs/traceability-matrix.md` | 149 cases, classification columns, traceability | 1–3 |
| `m4-manual-execution/reports/manual-execution-results.csv`, `m4-manual-execution/docs/m4-execution-summary.md`, `m4-manual-execution/reports/index.html` | M4 results and notes (D7) | 1–3 |
| `m5-automation/reports/automation-results.csv`, `m5-automation/reports/<runId>/summary.json`, `m5-automation/docs/m5-automation-summary.md` | M5 latest results, classifications, the 14 runs | 1–3 |
| `project/defects.md`, `m5-automation/docs/m5-open-questions.json` | DEF-001, Q-031, Q-032 | 1–3 |
| `.claude/skills/*/SKILL.md`, `project/scripts/README.md`, `CLAUDE.md` | The reusable solution per milestone: skill steps, scripts, tools, gates | 3, 4 |
| `m6-final-reporting/evidence/consistency-check-*.txt` | Consistency result | 1, 2 |
| `git log` | Commit history and authorship (attribution, §6) | 1, 3 |

## 3. Generation scripts (`m6-final-reporting/scripts/`)

| Script | Responsibility |
|---|---|
| `consistency-check.mjs` | **Exists.** Read-only cross-check; **must report 0 DIFF before a build** |
| `collect.mjs` | Reads the sources above and writes **one** data model `m6-final-reporting/reports/model.json`: milestones, counts, per-case results, defects, open items, decisions, reviews, skills, runs, attribution. Every value carries its source (file and ID). Stops on a parse problem rather than guessing. |
| `build-final-summary.mjs` | `model.json` → `docs/final-summary.md` |
| `build-final-report.mjs` | `model.json` → `reports/final-qa-report.html` (self-contained, light and dark themes, no external resources) |
| `build-workbook.mjs` | `model.json` → `reports/implementation-summary.xlsx`, using a small writer in `m6-final-reporting/scripts/xlsx.mjs`: Office Open XML written directly, zipped with Node's built-in `zlib` (no new dependency; confirm in F1-2) |
| `build-diagram.mjs` | `model.json` → `reports/workflow-diagram.html` (inline SVG, generated from the model, so stages, skills and gates match the other deliverables) |
| `verify.mjs` | Checks after the build (§5) and writes `m6-final-reporting/evidence/verification-<date>.txt` |
| `build-all.mjs` | Runs, in order: consistency check (stop on DIFF) → collect → the four builders → verify |

## 4. Content

### 4.1 `docs/final-summary.md` and 4.2 `reports/final-qa-report.html`
1. **Project:** AUT, scope (Admin only, D-019), period (2026-10-24 to M6), roles, approach
2. **Requirements:** 96 REQ, 62 in scope, all 62 covered; the 4 covered only by non-Yes cases
3. **Test design:** 149 cases by phase, Valid in Scope and Needs Automation
4. **M4 results:** 113 executed, 107 Passed / 5 Failed / 1 Blocked; the D-041 corrections; the D7 notes (the TC-ADM-023 false pass; TC-ADM-110 Needs confirmation)
5. **M5 results:** 28 automated, 25 Passed / 3 Failed in the latest run; 14 runs
6. **Failures by classification:**
   - TC-ADM-144: application defect DEF-001 (EXP-036)
   - TC-ADM-148: environment, demo reset (EXP-037); **stays Failed**
   - TC-ADM-023: **open question Q-031**. Observed: "Passwords do not match" under Confirm Password on an empty form. Expected: "Required" per the test case. Whether the expected behaviour is right **still needs confirmation**. Not a confirmed defect, and the expected result is unchanged (D5).
7. **Defects:** DEF-001 with its source analysis (D6), reproductions and status (open)
8. **Healing:** methodology summary and 26 experiments by outcome
9. **Consistency check:** the result, and how each DIFF was resolved
10. **Open items and known limitations,** each with its source ID
11. **Workflow and reuse:** stages, skills, gates, lessons
12. **Index** of deliverables, reports and evidence

The HTML version adds per-case tables (149 rows with M4 and M5 side by side; 28 M5 rows with their classifications) and links to `m4-manual-execution/reports/index.html`, `m5-automation/reports/automation-execution.html` and every per-run report.

### 4.3 `reports/implementation-summary.xlsx` (D2: how each milestone was implemented)

| Sheet | Content |
|---|---|
| **Milestones (main)** | One row per milestone, M0–M6. Columns: goal; inputs; **how it was implemented** (activities and method); reusable solution (skill and scripts); tools and MCP servers; outputs; review rounds (R-IDs); approval (D-/R-IDs); **status** (§7); evidence; contributions (§6) |
| Milestone steps | For each milestone, its implementation steps in order (from the skill's instructions and the review log), with the tool and output of each step |
| Deliverables | Every deliverable in the brief and the plan: path, milestone, status, notes (e.g. the planned `reports/manual-execution.html` was delivered as `m4-manual-execution/reports/`) |
| Results | 149 cases: ID, title, requirements, priority, phase, Valid in Scope, Needs Automation, M4 status and note, M5 status, classification, defect, healing |
| Defects and open items | DEF-001, open Q-NNN, pending decisions, known limitations: ID, summary, state, source |
| Decisions | D-001 onward: ID, date, milestone, status, one-line title from the log |

The supporting sheets can be dropped if you only want the milestone summary (F1-3).

### 4.4 `reports/workflow-diagram.html`
- **Part A, end to end:**
  - the stages M0 → M6, with what each receives from the stage before and passes to the next
  - the review loop at every milestone (approve, request changes, decide)
  - the traceability chain REQ → TC → result → DEF → spec
- **Part B, one flowchart per milestone (the reusable solution):**
  - **M0:** `qa-project-setup` → workspace check → MCP config → `verify-mcp.mjs` → setup docs → approval
  - **M1:** `qa-app-exploration` → plans → `mcp-run.mjs` → snapshots → `summarize-snapshots.mjs` → inventory → `qa-prd-generation` → PRD → scope proposal → approval
  - **M2:** `qa-deep-exploration` → page, validation, dependency and API plans → evidence → findings, API inventory, dependency map, RTM (`build-rtm.mjs`) → approval
  - **M3:** `qa-test-design-review` + `qa-test-design-standard` → `test-cases-source.mjs` → `build-test-cases.mjs` → CSV and traceability matrix → review columns → approval
  - **M4:** `qa-manual-execution` → `run-m4.mjs` (groups A and B) → `harness.mjs` → JSONL → `generate-qa-report` via `render-report.mjs` → index → defects → approval
  - **M5:** `qa-playwright-automation` → selection (G1) → plan (G2) → implementation → run (G3, IntelliJ) → failure handoff → `qa-automation-healing` (H1/H2) → rerun → report pipeline → approval
  - **M6:** `qa-final-reporting` → consistency check → plan (F1) → collect → build → verify → sign-off (F2)
- Each box names its skill, script or tool and its output file, and each gate is marked. The steps come from the skills and `project/scripts/README.md`, not from memory.
- Part B is a flowchart. A sequence diagram (actor ↔ skill ↔ tool ↔ app) can be added for M4 and M5, where the interaction matters most (F1-4).

## 5. Keeping the deliverables consistent
1. **One data model.** All four deliverables are generated from the same `m6-final-reporting/reports/model.json` in one `build-all` run. No figure, status or classification is typed into a deliverable.
2. **Model fingerprint.** Each deliverable shows the model's SHA-256 prefix and build time in its footer (the workbook in a README sheet), so it's visible that all four come from the same build.
3. **Precondition.** The consistency check must report 0 DIFF (it does now: `m6-final-reporting/evidence/consistency-check-20261101-after-r6.2.txt`). Otherwise the build stops.
4. **Read-back verification (`verify.mjs`):**
   - re-read the workbook: sheet names, row counts, and every count cell equal the model
   - parse the HTML report and the Markdown for the headline figures and per-case statuses, and compare them with the model
   - check that the diagram's stages, skills and gates equal the model's milestone list
   - check that every link resolves
   - run a secret scan over all outputs: credentials, cookies, personal paths, and the Admin password by hash
5. **Changes later.** Fix the source record, then rebuild everything. Never edit a deliverable by hand.

## 6. Attribution: who did what
Contributions are attributed **only as the records show them**. When nothing records it, the entry says "not recorded".

| Role | Who | Identified from |
|---|---|---|
| **Reviewer / project owner** | The person who reviewed and approved the work: shown as recorded in git (`HASHEM-99`), or as you prefer (F1-5) | Review log: "Reviewer decisions", "Reviewer's words", "Reviewer outcome"; decision log: rationale "Reviewer instruction/decision"; the reviewer's observations (e.g. Q-031, Q-032); the master brief |
| **AI agent** | Claude (Claude Code) | Review log: "Submitted", "Done" and "Action taken" sections; files created and changed; the `Co-Authored-By` line on the M2–M5 commit |
| **External** | OrangeHRM (the application and v5.9 source); the author of `generate-qa-report` (vendored unchanged, D-039, repository and commit recorded there); Playwright, Playwright MCP, Postman MCP, IntelliJ, VS Code | D-039, `m0-project-setup/docs/tooling-and-mcp-setup.md`, `package.json`, `.mcp.json` |

Rules:
- The reviewer's instructions and decisions are quoted or cited by R-/D- ID, never rephrased as Claude's.
- Claude's work is never presented as the reviewer's.
- Joint outcomes (an approved deliverable) show both parts: "prepared by Claude; approved by the reviewer (R-ID)".
- The workbook has a contributions column per milestone, and the final report has a short roles section.

## 7. Status vocabulary (completed, pending, approved, planned)
Every status is derived from a record and shows its source ID.

| Status | Meaning | Source that sets it |
|---|---|---|
| **Approved** | The reviewer approved it | An R- or D- entry with an approval (e.g. M5: R5.29 "M5 is approved", R5.31) |
| **Completed, awaiting review** | Delivered; review outcome not yet recorded | An R- entry with outcome "Pending" |
| **In progress** | Started, not delivered | M6 until F2 |
| **Pending decision** | Waiting on the reviewer | Open D-/Q- item or "Pending" outcome |
| **Planned** | Defined, not started | Plan or brief only |
| **Superseded / Deferred / Dropped** | Replaced or not done, with the decision | The superseding D-ID (e.g. L-4 dropped, D-069) |
| **Open question** | Q-NNN still open | Decision log Q table, `m5-automation/docs/m5-open-questions.json` |
| **Known limitation** | Accepted, documented gap | M5 summary §7, D-069 |

Test results keep their execution status (**Passed, Failed, Blocked, Not Executed**). A classification, open question or note explains a result and never changes it. For example, TC-ADM-148 stays **Failed** with the classification "environment (demo reset)".

**Current milestone statuses as the records show them:**
- **M0:** closed (D-012)
- **M1:** accepted as the basis, with a scope change to Admin only (R1.2)
- **M2:** approved, subject to final file review
- **M3:** approved by the execution instruction (D-040)
- **M4:** approved with corrections (R4.2)
- **M5:** approved (R5.29, R5.31)
- **M6:** in progress (R6.0 to R6.2)

## 8. Verification before F2
- `build-all` with 0 DIFF and a clean verification file
- Self-review against the skill's checklist
- Every deliverable opened and inspected (the HTML files in a local browser, the workbook read back)
- Six-item milestone report, then STOP for F2

## 9. Remaining F1 points

| # | Point | Proposal |
|---|---|---|
| F1-1 | Approve this plan (v0.2) | — |
| F1-2 | Workbook tooling: a dependency-free writer (Node built-ins), or install `exceljs` | Dependency-free (no new dependency) |
| F1-3 | Workbook sheets: the milestone summary only, or plus the five supporting sheets | Keep all; the milestone sheet comes first |
| F1-4 | Diagram: flowcharts only, or also sequence diagrams for M4 and M5 | Flowcharts for all, plus the two sequence diagrams |
| F1-5 | How to name the reviewer in the deliverables | "Reviewer (HASHEM-99)", as in git, unless you prefer otherwise |
