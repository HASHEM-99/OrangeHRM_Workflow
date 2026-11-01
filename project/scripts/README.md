# Scripts Index

| | |
|---|---|
| Purpose | Navigation only: what each script does, which milestone it belongs to, what it reads and writes, and whether it touches the shared demo |
| Created | 2026-11-01 (R5.26); reorganized by milestone folder 2026-11-01 (D-073) |
| Run from | The project root (`node <folder>/scripts/...`). Every script has a usage comment at the top; that comment is the reference. |

**Layout (D-073).** Shared utilities are here in `project/scripts/`. Every other script lives in the `scripts/` folder of the milestone it belongs to, and exploration plans in that milestone's `plans/`. Paths in the tables below are relative to the project root.

**Demo safety.** Scripts marked **Demo** open the shared OrangeHRM demo. Run them only within an approved scope (`CLAUDE.md`, shared-demo rules). M5 tests are run with Playwright in IntelliJ only (D-053), never through these scripts.

## `project/scripts/`: shared utilities (M0–M3)

| Script | Milestone | What it does | Reads → writes | Demo |
|---|---|---|---|---|
| `verify-mcp.mjs` | M0 | Verifies the MCP servers in `.mcp.json`; `--smoke-url` opens the login page read-only and redacts the credentials | `.mcp.json` → stdout or `--out` file (default `m0-project-setup/evidence/mcp-verification.json`) | Read-only (smoke) |
| `mcp-run.mjs` | M1–M3 | Runs a scripted exploration plan through the pinned Playwright MCP server (D-013) | `mN-*/plans/*.json` → per-step results in `--out <dir>` (pass the milestone's `evidence/<plan-name>`; default `.playwright-mcp/mcp-run-<timestamp>`); the MCP server's own files go to `.playwright-mcp/` (raw, git-ignored) | **Demo** |
| `summarize-snapshots.mjs` | M1 | Condenses MCP snapshots into a per-page inventory | a run folder → stdout | No |

## Exploration plans: `m1-exploration-prd/plans/`, `m2-deep-exploration/plans/`, `m3-test-design/plans/`

`m1-*.json`, `m2-*.json`, `m3-*.json` are plans run by `project/scripts/mcp-run.mjs`; their curated evidence is in the same milestone's `evidence/`, in folders with matching names. `m2-deep-exploration/plans/gen-m2-*.mjs` generated the larger M2 plans (validation, dependencies, API GETs). All plans are read-only on the demo.

## `m2-deep-exploration/scripts/` (M2)

| Script | What it does | Reads → writes | Demo |
|---|---|---|---|
| `extract-validation.mjs` | Turns the validation-pass snapshots into a markdown table | `m2-deep-exploration/evidence/02-admin-validation` → stdout | No |
| `compare-dependency-options.mjs` | Compares Admin lists with the dropdown options shown in other modules | two run folders → stdout | No |
| `gen-rtm-scope-v02.mjs` | Created `m2-deep-exploration/docs/rtm-scope.json` v0.2 **once**. Never rerun over the reviewer's decisions | `m1-exploration-prd/docs/PRD.md` → `m2-deep-exploration/docs/rtm-scope.json` | No |
| `build-rtm.mjs` | Builds the requirements traceability matrix; `--check` validates only | `m1-exploration-prd/docs/PRD.md`, `m2-deep-exploration/docs/rtm-scope.json` → `m1-exploration-prd/docs/requirements-traceability.md` | No |

## `m3-test-design/scripts/` (M3)

| Script | What it does | Reads → writes | Demo |
|---|---|---|---|
| `build-test-cases.mjs` | Builds the test-case CSV and traceability matrix from the catalogue; `--check` validates only; never overwrites reviewer decisions | `m3-test-design/scripts/test-cases-source.mjs`, `m1-exploration-prd/docs/PRD.md`, `m2-deep-exploration/docs/rtm-scope.json`, `m4-manual-execution/reports/manual-execution-results.csv` → `m3-test-design/test-data/test-cases.csv`, `m3-test-design/test-data/test-cases.generated.json`, `m3-test-design/docs/traceability-matrix.md` | No |
| `test-cases-source.mjs` | **Data, not a tool** (see below) | — | — |

`test-cases-source.mjs` is the single source of every test case (IDs, steps, expected results, Priority, Valid in Scope, Needs Automation). `build-test-cases.mjs` generates the CSV from it, and it is also imported by `m4-manual-execution/scripts/harness.mjs`, `m4-manual-execution/scripts/export-results.mjs` and `m5-automation/scripts/lib.mjs` (the M5 selection and expected results).

- Change test cases only there, then run `node m3-test-design/scripts/build-test-cases.mjs`. Never edit `m3-test-design/test-data/test-cases.csv` by hand.
- IDs are stable once published: deprecate, never renumber or reuse.

## `m4-manual-execution/scripts/`: manual execution harness and reports (M4, closed)

Kept as they are: they reproduce the historical M4 reports. New work reuses `m5-automation/scripts/` instead.

| Script | What it does | Demo |
|---|---|---|
| `run-m4.mjs` | Orchestrator: creates a run and executes group A or B into one run log | **Demo** |
| `harness.mjs` | Drives the pinned Playwright MCP server and an HTTP client; writes one JSONL line per case; redacts output | **Demo** |
| `cases-nondestructive.mjs` | Group A cases (read-only, typing only, empty-form Save) | **Demo** (read-only) |
| `cases-data.mjs` | Group B cases on approved `QA_AI_` records only, tracked by id and removed by the run | **Demo** (writes) |
| `investigate-subunit-rename.mjs` | DEF-001 investigation (TC-ADM-081) on one own `QA_AI_` unit | **Demo** (writes) |
| `sweep.mjs` | `QA_AI_` sweep; read-only unless `--delete <path>:<id>` for one own record | **Demo** |
| `demo-state.mjs` | Read-only snapshot of demo data volumes (detects a reset) | **Demo** (read-only) |
| `export-results.mjs` | Writes `m4-manual-execution/reports/manual-execution-results.csv` from the reporting runs | No |
| `render-report.mjs` | **Wrapper** around the vendored `generate-qa-report` renderers (D-039, D-042) → `m4-manual-execution/reports/rendered/` | No |
| `rerender-redacted.mjs` | Re-renders the M4 reports that showed the demo credentials, using the redacted screenshot (R5.1) | No |
| `redact-screenshot.mjs` | Writes a redacted copy of a login-page screenshot; the original is kept | No |
| `build-index.mjs` | Builds `m4-manual-execution/reports/index.html` | No |

## `m5-automation/scripts/`: automation report pipeline (M5)

None of these scripts opens the demo or runs tests; they work on a finished run's output. The run order is in `m5-automation/docs/m5-g3-full-run-checklist.md` §4. The test code itself is in `m5-automation/automation/`.

| Script | Step | What it does | Reads → writes |
|---|---|---|---|
| `select-cases.mjs` | G1 | Selection: Priority High, Valid in Scope Yes, Needs Automation Yes, not `TC-API-` (D-047, D-049) | `m3-test-design/test-data/test-cases.csv`, `m4-manual-execution/reports/manual-execution-results.csv` → `m5-automation/docs/m5-automation-selection.md` |
| `record-environment.mjs` | Before the run | Records the IDE (IntelliJ) from the Claude Code lock files, IDE name only; exit 1 if not IntelliJ | → `m5-automation/reports/<runId>/environment.json` |
| `secret-scan.mjs` | After the run | Scans the run's raw output for the Admin password, generated passwords and session cookies | `test-results/<runId>/`, `playwright-report/<runId>/`, `m5-automation/reports/<runId>/` → stdout |
| `failure-handoff.mjs` | After the run | Facts for each Failed or Blocked case; the input to `qa-automation-healing` | `results.json`, healing log → `m5-automation/reports/<runId>/failure-handoff.md` |
| `build-report.mjs` | After the run | **Wrapper** around the vendored `generate-qa-report` renderers. Maps statuses, publishes checked derivatives and masked screenshots, refuses publication if a credential is found. `--run-only` leaves the top-level CSV alone; `--validate --out <dir>` writes elsewhere | `test-results/<runId>/results.json`, `m5-automation/docs/healing-experiments.md`, `m5-automation/docs/m5-open-questions.json`, `project/defects.md` → `m5-automation/reports/<runId>/`, `m5-automation/evidence/<runId>/`, `m5-automation/reports/automation-results.csv` (newest run only), then the index |
| `build-index.mjs` | After the run | All runs plus the latest result per case | `m5-automation/reports/*/summary.json` → `m5-automation/reports/automation-execution.html` |
| `screenshot-check.mjs` | Used by `build-report.mjs` | Pixel check: refuses an image whose demo-credentials panel is readable (D-064); local headless Chromium | PNG → verdict |
| `lib.mjs` | Shared | Selection (`SELECTED`), Playwright JSON parsing, statuses, healing-log and open-question parsing, redaction | `m3-test-design/scripts/test-cases-source.mjs`, `m5-automation/docs/healing-experiments.md`, `m5-automation/docs/m5-open-questions.json` |

## `m6-final-reporting/scripts/`: final reporting (M6)

| Script | What it does | Reads → writes |
|---|---|---|
| `consistency-check.mjs` | Read-only cross-check of the PRD, test cases, M4 results, defects, M5 selection, specs and results, and the traceability matrix; one OK/DIFF line per check; exit 1 on any DIFF | the sources → stdout (saved as `m6-final-reporting/evidence/consistency-check-<date>.txt`) |
| `collect.mjs` | Builds the single data model from the records; stops on a consistency DIFF | the records → `m6-final-reporting/reports/model.json` |
| `content.mjs`, `common.mjs` | Curated narrative with record citations; shared facts, wording and status vocabulary | — |
| `build-final-summary.mjs`, `build-final-report.mjs`, `build-workbook.mjs`, `build-diagram.mjs` | The four deliverables | `model.json` → `m6-final-reporting/deliverables/final-submission/` |
| `xlsx.mjs` | `.xlsx` writer and reader on Node built-ins (`zlib`) | — |
| `verify.mjs` | Read-back, cross-deliverable consistency, links, rendering, secret scan, preserved history (compared with commit `a0ff90b` under the pre-restructure paths) | → `m6-final-reporting/evidence/verification-<date>.txt` (a second run on the same day adds a time suffix), render screenshots |
| `build-all.mjs` | All of the above in order; stops on the first failure | — |

## Related data folders (not scripts)

| Folder | Contents | Edited by |
|---|---|---|
| `m3-test-design/test-data/` | **Test cases**: `test-cases.csv` (the M3 deliverable, with the reviewer's columns) and `test-cases.generated.json` (what the builder last wrote, so a differing CSV value is recognised as a reviewer edit and kept) | Generated by `build-test-cases.mjs` |
| `m5-automation/automation/data/` | **Automation data definitions**: the Admin screens and record names the data specs use (`entities.ts`, data plan R-xx), and the run-specific Employee Id (`employeeIdFor`, D-065) | Part of the test code (M5 rules apply) |
| `m3-test-design/scripts/test-cases-source.mjs` | The test-case catalogue (see M3 above) | By hand, then rebuild |
