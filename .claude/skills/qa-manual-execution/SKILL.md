---
name: qa-manual-execution
description: Milestone 4 for this project. Execute only the test cases marked Valid in Scope = Yes in m3-test-design/test-data/test-cases.csv against the OrangeHRM demo (Playwright MCP + REST API v2), with the approved QA_AI_ test data plan, and persist every verdict through the generate-qa-report skill (JSONL → Markdown → HTML). Use when the reviewer has authorized execution. Never executes Needs Review or No cases.
argument-hint: "[start | group A|B <slug> | finish <slug>]"
disable-model-invocation: true
---

# Manual Execution and Reporting (Milestone 4)

## Purpose
Run the approved test suite and leave a durable, evidence-backed result for every executed case.
- **Execution:** `m4-manual-execution/scripts/` drives the pinned Playwright MCP server for the UI steps and a session-cookie HTTP client for the API steps.
- **Reporting:** delegated to the vendored skill `generate-qa-report` (`.claude/skills/generate-qa-report/`). Its renderers are used unchanged.

## Required inputs
| Input | Location | Required state |
|---|---|---|
| Test suite | `m3-test-design/test-data/test-cases.csv` (built from `m3-test-design/scripts/test-cases-source.mjs`) | M3 approved, or execution explicitly authorized by the reviewer |
| Test data plan | `m3-test-design/docs/test-data-plan.md` | Approved items recorded (D-031). Exclusions D-035. TC-ADM-148 gate D-037. |
| Execution authorization | review log / chat | Explicit reviewer instruction (D-038: classifications alone are not authorization) |

## Expected outputs
| Output | Location |
|---|---|
| Run log (source of truth) | `m4-manual-execution/reports/<slug>.jsonl` (schema: generate-qa-report `references/log-schema.md`) |
| Live and final reports | `m4-manual-execution/reports/<slug>.md`, `m4-manual-execution/reports/<slug>.html`, `m4-manual-execution/reports/<slug>_TimeBreakdown.html` |
| Results CSV | `m4-manual-execution/reports/manual-execution-results.csv` |
| Defects | `project/defects.md` (only investigated defects) |
| Evidence | `m4-manual-execution/evidence/run/` (per-step MCP output, redacted), `m4-manual-execution/evidence/shots/` |

## Instructions
1. Confirm the execution authorization and read the exclusions (D-035). The harness refuses any case that isn't `Valid in Scope = Yes`.
2. Create the run: `node m4-manual-execution/scripts/run-m4.mjs start`. This prints the slug and writes `run_start` plus the adapter CSV that the report's "View Test Case" panel reads.
3. Group A, non-destructive (read-only, typing-only, empty Save): `node m4-manual-execution/scripts/run-m4.mjs group A <slug>`.
4. Group B, data (approved `QA_AI_` records only, plan run order without the excluded steps): `node m4-manual-execution/scripts/run-m4.mjs group B <slug>`. Before deleting the test employee, run the ownership and dependency gate (D-037). If the gate fails, skip the case and ask the reviewer.
5. Close and render: `node m4-manual-execution/scripts/run-m4.mjs finish <slug> [complete|interrupted]`. This appends `run_end` and runs `render-html.js` and `render-tb.js`, with `QA_LOG_DIR` and `QA_TESTCASES_DIR` set to `m4-manual-execution/reports`.
6. Investigate every FAIL and BLOCKED: is the cause the application, the test data, the environment, or a wrong expectation? Log a `finding` only after that. A defect gets a `DEF-NNN` in `project/defects.md`.
7. Write `m4-manual-execution/reports/manual-execution-results.csv`, update the logs and `project/progress.md`, and report with the six-item milestone report. Then STOP.

## Rules specific to this stage
- **Verdict rules:**
  - PASS: every check held.
  - FAIL: a check didn't hold.
  - BLOCKED: the case couldn't be completed. The reason goes in Actual.
  - Never PASS without having run the case.
- **Never weaken an expected result to make a case pass.** A wrong expectation is reported as such, with the reviewer deciding the correction.
- **Reviewer-approved data only.** Use `QA_AI_<MMDD><letter>` names. Delete your own records by the id captured at creation, and never touch existing records or global settings.
- **Never print, log or save credentials.** The harness redacts the demo password and every generated password.
- **Deviation from generate-qa-report, documented:**
  - The skill's default paths (`NDC_Integration/...`) are replaced by `QA_LOG_DIR=m4-manual-execution/reports`.
  - `reporting_ended_at` is stamped into the line just appended, after the Markdown re-render. That's the only in-place edit, because the end time can't be known earlier.
  - The `.md` is otherwise re-rendered after every test case, as the skill requires.
- **Dry runs** used to debug the harness go into a `dryrun-*` log. They are not the reported result.

## Environment lessons (M4, 2026-10-30)
- **Plan runs between demo resets:** the demo resets about every 12 hours (00:00 and 12:00 UTC observed), which drops sessions and reverts data.
- **Keep the test PC awake** and keep about 1 GB free on C: (Chrome's temporary profile, evidence, logs).
- **Re-run only what's needed:** use `M4_ENTITIES`, `M4_SKIP_D3` and `M4_RERUN_NOTE`, then export results across runs with `node m4-manual-execution/scripts/export-results.mjs <runs oldest first>`. List any line that wasn't a real execution in `EXCLUDE`.
- **Set `environment_text` on `run_start`:** the vendored renderer otherwise prints its default "staging".
- **Reviewer-facing reports:** render with `node m4-manual-execution/scripts/render-report.mjs <slug> …`. It writes corrected copies to `m4-manual-execution/reports/rendered/` (real environment and status, original-project template text replaced, manifest with an identical-lines check) and never touches the original log or the skill.
- **Index:** `node m4-manual-execution/scripts/build-index.mjs` regenerates `m4-manual-execution/reports/index.html`, which links every run and shows each case's final result. Don't merge runs into one log (D-043).
- **Expected result found wrong after execution:** keep the executed result as is. Correct the test design only on the reviewer's approval, with the original text kept in the comments, and note it in `export-results.mjs` (D-041).

## Quality checklist (self-review before reporting)
- [ ] Only `Valid in Scope = Yes` cases were executed. Excluded and Needs Review cases were not touched.
- [ ] Every executed case has one `test_case` line with started_at, timestamp and reporting stamps
- [ ] Every FAIL and BLOCKED is investigated and classified (application, data, environment, expectation)
- [ ] All `QA_AI_` data is cleaned up and the final sweep is saved. Leftovers, if any, are reported.
- [ ] A secret scan of `m4-manual-execution/reports` and `m4-manual-execution/evidence` is clean
- [ ] The HTML report and the Time Breakdown page are rendered from the final JSONL
