# Scripts Index

| | |
|---|---|
| Purpose | Navigation only: what each script does, which milestone it belongs to, what it reads and writes, and whether it touches the shared demo |
| Created | 2026-11-01 (R5.26) |
| Run from | The project root (`node scripts/...`). Every script has a usage comment at the top; that comment is the reference. |

**Layout.** The M0–M3 utilities are at the top level. `m3/`, `m4/` and `m5/` hold later work by milestone, and `plans/` holds the exploration plans. Files are not moved or renamed: `CLAUDE.md`, the skills and the docs refer to these paths.

**Demo safety.** Scripts marked **Demo** open the shared OrangeHRM demo. Run them only within an approved scope (`CLAUDE.md`, shared-demo rules). M5 tests are run with Playwright in IntelliJ only (D-053), never through these scripts.

## Top level (M0–M3)

| Script | Milestone | What it does | Reads → writes | Demo |
|---|---|---|---|---|
| `verify-mcp.mjs` | M0 | Verifies the MCP servers in `.mcp.json`; `--smoke-url` opens the login page read-only and redacts the credentials | `.mcp.json` → stdout or `--out` file | Read-only (smoke) |
| `mcp-run.mjs` | M1–M3 | Runs a scripted exploration plan through the pinned Playwright MCP server (D-013) | `plans/*.json` → per-step results in `--out <dir>` (default `evidence/mcp-run-<timestamp>`); the MCP server's own files go to `evidence/playwright-mcp/` (raw, git-ignored) | **Demo** |
| `summarize-snapshots.mjs` | M1 | Condenses MCP snapshots into a per-page inventory | a run folder → stdout | No |
| `extract-validation.mjs` | M2 | Turns the validation-pass snapshots into a markdown table | `evidence/m2/02-admin-validation` → stdout | No |
| `compare-dependency-options.mjs` | M2 | Compares Admin lists with the dropdown options shown in other modules | two run folders → stdout | No |
| `gen-rtm-scope-v02.mjs` | M2 | Created `docs/rtm-scope.json` v0.2 **once**. Never rerun over the reviewer's decisions | `docs/PRD.md` → `docs/rtm-scope.json` | No |
| `build-rtm.mjs` | M2 | Builds the requirements traceability matrix; `--check` validates only | `docs/PRD.md`, `docs/rtm-scope.json` → `docs/requirements-traceability.md` | No |
| `build-test-cases.mjs` | M3 | Builds the test-case CSV and traceability matrix from the catalogue; `--check` validates only; never overwrites reviewer decisions | `m3/test-cases-source.mjs`, `docs/PRD.md`, `docs/rtm-scope.json`, `reports/manual-execution-results.csv` → `test-data/test-cases.csv`, `test-data/test-cases.generated.json`, `docs/traceability-matrix.md` | No |

## `plans/` (exploration plans, M1–M3)

`m1-*.json`, `m2-*.json`, `m3-*.json` are plans run by `mcp-run.mjs`; their curated evidence is in `evidence/m1/`, `evidence/m2/` and `evidence/m3/`, in folders with matching names. `gen-m2-*.mjs` generated the larger M2 plans (validation, dependencies, API GETs). All plans are read-only on the demo.

## `m3/`: the test-case catalogue

`m3/test-cases-source.mjs` is **data, not a tool**: the single source of every test case (IDs, steps, expected results, Priority, Valid in Scope, Needs Automation). It lives here because `build-test-cases.mjs` generates the CSV from it. It is also imported by `m4/harness.mjs`, `m4/export-results.mjs` and `m5/lib.mjs` (the M5 selection and expected results).

- Change test cases only here, then run `node scripts/build-test-cases.mjs`. Never edit `test-data/test-cases.csv` by hand.
- IDs are stable once published: deprecate, never renumber or reuse.

## `m4/`: manual execution harness and reports (M4, closed)

Kept as they are: they reproduce the historical M4 reports. New work reuses `m5/` instead.

| Script | What it does | Demo |
|---|---|---|
| `run-m4.mjs` | Orchestrator: creates a run and executes group A or B into one run log | **Demo** |
| `harness.mjs` | Drives the pinned Playwright MCP server and an HTTP client; writes one JSONL line per case; redacts output | **Demo** |
| `cases-nondestructive.mjs` | Group A cases (read-only, typing only, empty-form Save) | **Demo** (read-only) |
| `cases-data.mjs` | Group B cases on approved `QA_AI_` records only, tracked by id and removed by the run | **Demo** (writes) |
| `investigate-subunit-rename.mjs` | DEF-001 investigation (TC-ADM-081) on one own `QA_AI_` unit | **Demo** (writes) |
| `sweep.mjs` | `QA_AI_` sweep; read-only unless `--delete <path>:<id>` for one own record | **Demo** |
| `demo-state.mjs` | Read-only snapshot of demo data volumes (detects a reset) | **Demo** (read-only) |
| `export-results.mjs` | Writes `reports/manual-execution-results.csv` from the reporting runs | No |
| `render-report.mjs` | **Wrapper** around the vendored `generate-qa-report` renderers (D-039, D-042) → `reports/m4/rendered/` | No |
| `rerender-redacted.mjs` | Re-renders the M4 reports that showed the demo credentials, using the redacted screenshot (R5.1) | No |
| `redact-screenshot.mjs` | Writes a redacted copy of a login-page screenshot; the original is kept | No |
| `build-index.mjs` | Builds `reports/m4/index.html` | No |

## `m5/`: automation report pipeline (M5)

None of these scripts opens the demo or runs tests; they work on a finished run's output. The run order is in `docs/m5-g3-full-run-checklist.md` §4.

| Script | Step | What it does | Reads → writes |
|---|---|---|---|
| `select-cases.mjs` | G1 | Selection: Priority High, Valid in Scope Yes, Needs Automation Yes, not `TC-API-` (D-047, D-049) | `test-data/test-cases.csv`, `reports/manual-execution-results.csv` → `docs/m5-automation-selection.md` |
| `record-environment.mjs` | Before the run | Records the IDE (IntelliJ) from the Claude Code lock files, IDE name only; exit 1 if not IntelliJ | → `reports/m5/<runId>/environment.json` |
| `secret-scan.mjs` | After the run | Scans the run's raw output for the Admin password, generated passwords and session cookies | `test-results/<runId>/`, `playwright-report/<runId>/`, `reports/m5/<runId>/` → stdout |
| `failure-handoff.mjs` | After the run | Facts for each Failed or Blocked case; the input to `qa-automation-healing` | `results.json`, healing log → `reports/m5/<runId>/failure-handoff.md` |
| `build-report.mjs` | After the run | **Wrapper** around the vendored `generate-qa-report` renderers. Maps statuses, publishes checked derivatives and masked screenshots, refuses publication if a credential is found. `--run-only` leaves the top-level CSV alone; `--validate --out <dir>` writes elsewhere | `test-results/<runId>/results.json`, `docs/healing-experiments.md`, `docs/m5-open-questions.json`, `docs/defects.md` → `reports/m5/<runId>/`, `evidence/m5/<runId>/`, `reports/automation-results.csv` (newest run only), then the index |
| `build-index.mjs` | After the run | All runs plus the latest result per case | `reports/m5/*/summary.json` → `reports/automation-execution.html` |
| `screenshot-check.mjs` | Used by `build-report.mjs` | Pixel check: refuses an image whose demo-credentials panel is readable (D-064); local headless Chromium | PNG → verdict |
| `lib.mjs` | Shared | Selection (`SELECTED`), Playwright JSON parsing, statuses, healing-log and open-question parsing, redaction | `m3/test-cases-source.mjs`, `docs/healing-experiments.md`, `docs/m5-open-questions.json` |

## Related data folders (not scripts)

| Folder | Contents | Edited by |
|---|---|---|
| `test-data/` | **Test cases**: `test-cases.csv` (the M3 deliverable, with the reviewer's columns) and `test-cases.generated.json` (what the builder last wrote, so a differing CSV value is recognised as a reviewer edit and kept) | Generated by `build-test-cases.mjs` |
| `tests/data/` | **Automation data definitions**: the Admin screens and record names the data specs use (`entities.ts`, data plan R-xx), and the run-specific Employee Id (`employeeIdFor`, D-065) | Part of the test code (M5 rules apply) |
| `scripts/m3/test-cases-source.mjs` | The test-case catalogue (see `m3/` above) | By hand, then rebuild |
