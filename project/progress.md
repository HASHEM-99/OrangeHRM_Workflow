# Progress and Session Handoff

**Read this first in any new session.**

| | |
|---|---|
| Current milestone | **M6 final reporting: deliverables generated and verified (R6.3), awaiting final sign-off (F2).** Folder `m6-final-reporting/deliverables/final-submission/`: `final-summary.md`, `final-qa-report.html`, `implementation-summary.xlsx`, `workflow-diagram.html`. Rebuild with `node m6-final-reporting/scripts/build-all.mjs`; verification `m6-final-reporting/evidence/verification-20261101.txt`. M5 approved (R5.29, R5.31). 28 UI cases in scope. | **Latest result per case: 25 Passed, 3 Failed of 28**, all from the fourth full run `20261101T134209Z` (R5.25). Failed: TC-ADM-023 (Q-031, open), TC-ADM-144 (matches DEF-001; note for this run awaits approval), TC-ADM-148 (shared demo reset at ~14:00Z mid-run; awaits H1). Every earlier run is listed under "Individual runs" below. |
| Last updated | 2026-11-01, folder restructure by milestone (R6.6, D-073; old → new paths: `project/history/path-map-2026-11-01.md`). Before that: 2026-11-01, M6 start (R6.1). M5 status reconciled with run `20261101T134209Z`'s `summary.json`, `m5-automation/reports/automation-results.csv` and `m5-automation/reports/automation-execution.html` (R5.26) |
| Next step | **Blocked (R6.6):** the test case CSV `m3-test-design/test-data/test-cases.csv` was changed outside the workflow at 20:59 on 2026-11-01 (a prompt pasted into TC-AUTH-004, LF line endings, 65 cells differ from the builder), so the M6 consistency check shows 2 DIFF and `build-all.mjs` stops. Reviewer to decide how to restore it; then rebuild the M6 deliverables. Then **F2:** review the four deliverables and sign off M6. Then, on approval only: commit and push of the M6 work and the record updates; fast-forward of `master`. |
| Scope | **Admin module only** (D-019). Other modules are visited only to evidence Admin dependencies. |
| Data rule | Only `QA_AI_` records under plan items A1–A11 (D-031). No global settings (D7), no default Admin (D8). A12 (TC-ADM-008) **not approved**. |

## Milestone tracker

| Milestone | Status | Approved on |
|---|---|---|
| M0 Project setup | **Closed** (D-012) | 2026-10-24 |
| M1 Exploration and PRD | **Accepted** as the basis, with a scope change to Admin only (R1.2) | 2026-10-29 |
| M2 Detailed exploration (Admin) | **Approved** (subject to final file review) | 2026-10-29 |
| M3 Test design and review | **Approved** by execution instruction (D-040) | 2026-10-30 |
| M4 Manual execution | **Approved with corrections** (R4.2): 107 Passed, 5 Failed, 1 Blocked of 113; DEF-001 open; 3 expected results corrected (D-041) | 2026-10-30 |
| M5 Automation and healing | **Approved** (R5.29, D-068): G1/G2 approved, G3 given per run; 14 runs (four full runs + healing reruns); healing EXP-012 to EXP-035 at approval, EXP-036 and EXP-037 (classification only) added in M6 (R6.2); latest full run `20261101T134209Z`: 25 Passed, 3 Failed of 28. Committed locally as `a0ff90b` on branch `m2-m5-qa-work` (R5.28). Open items carried forward (see below). | 2026-11-01 |
| M6 Final reporting | **In progress** (R6.0 to R6.3): F1 approved (D-071); deliverables generated in `m6-final-reporting/deliverables/final-submission/`, awaiting final sign-off (F2) | — |

## M2: done

- **Skill:** `qa-deep-exploration`
- **UI evidence** (read-only; Playwright MCP direct tools + `project/scripts/mcp-run.mjs`):
  - all 37 Admin pages
  - 62 validation cases (typed, never saved)
  - dependency pages in PIM, Directory, Recruitment, Performance, Leave and Dashboard
  - 48 authenticated API GETs and 26 unauthenticated GETs
- **Source:** the v5.9 routes plus two line-linked research reports. 6 claims were re-checked personally.
- **Deliverables:**
  - `m2-deep-exploration/docs/exploration-findings.md` (findings F-01 to F-19)
  - `m2-deep-exploration/docs/api-endpoint-inventory.md` (API-01 to API-34)
  - `m2-deep-exploration/docs/admin-dependency-map.md` (DEP-01 to DEP-36, regression risks RR-01 to RR-14)
  - `m2-deep-exploration/docs/test-data-proposal.md` (D1–D8)
  - `m1-exploration-prd/docs/test-scope-proposal.md` v0.2
  - `m1-exploration-prd/docs/PRD.md` v0.2 (96 REQ, of which 62 are in scope)
  - `m2-deep-exploration/docs/rtm-scope.json` v0.2 and `m1-exploration-prd/docs/requirements-traceability.md` (Ready 39 / Blocked 14 / Unverified 9)
  - `m2-deep-exploration/api-examples/` (16 sanitized GET examples)
- **New scripts:** `extract-validation.mjs`, `compare-dependency-options.mjs`, `gen-rtm-scope-v02.mjs`, plan generators `m2-deep-exploration/plans/gen-m2-*.mjs`

## M4: done (R4.2)

- **Results:** `m4-manual-execution/reports/manual-execution-results.csv`. **Index of all runs and final results:** `m4-manual-execution/reports/index.html`.
- **Reports:** originals in `m4-manual-execution/reports/`; corrected renderings in `m4-manual-execution/reports/rendered/` (D-042). They're not consolidated (D-043).
- **Defects:** DEF-001 open (`project/defects.md`).
- **Summary:** `m4-manual-execution/docs/m4-execution-summary.md`.

## M5: status (2026-11-01)

**Scope:** 28 UI cases: Priority High AND Valid in Scope Yes AND Needs Automation Yes AND not `TC-API-` (D-049), minus TC-ADM-014 (D-059), TC-ADM-021 and TC-ADM-034 (D-060), and TC-ADM-032 (D-061). Selection: `m5-automation/docs/m5-automation-selection.md`; checked against `m5-automation/scripts/lib.mjs` and `--list` on 2026-11-01: 28, no `TC-API-`, TC-ADM-014 excluded.

### Latest result per case (consolidated across runs)

Source: `m5-automation/reports/automation-execution.html`. Each case shows its most recent executed result from any run. Since the fourth full run `20261101T134209Z` executed all 28, every latest result comes from that run. Reconciled on 2026-11-01 (R5.26): the run's `summary.json`, `m5-automation/reports/automation-results.csv` (28 rows, all from this run) and the index agree.

| Status | Count | Cases |
|---|---|---|
| Passed | **25** | All others, including TC-ADM-012 and its chain (TC-AUTH-004, TC-ADM-030, 031, 025): EXP-034 verified |
| Failed | **3** | **TC-ADM-023:** Q-031 (open, unchanged). **TC-ADM-144:** matches DEF-001 on all four criteria (rename stage; dialog stayed loading; name unchanged; `PUT /api/v2/admin/subunits/19` → 422); the report shows "awaiting investigation" because the classification note for this run awaits your approval. **TC-ADM-148:** the shared demo was reset at ~14:00Z mid-run (evidence: `m5-automation/evidence/healing/run-20261101T134209Z-demo-reset-evidence-1402Z.json`); not yet classified (needs H1); the report shows "awaiting investigation". |
| Blocked, Skipped, Not Executed | 0 | |

| Latest result comes from run | Cases |
|---|---|
| `20261101T134209Z` (fourth full run) | All 28 |

### Individual runs (historical, each kept in `m5-automation/reports/<runId>/`)

Counts are against today's 28-case selection (reports regenerated with `--run-only`, D-063). Cases a run didn't include are Not Executed in that run.

| Run | Purpose | Passed | Failed | Blocked | Not Executed |
|---|---|---|---|---|---|
| `20261031T173300Z` | First full run (G3, D-057). At the time: 12 Passed, 11 Failed, 9 Blocked of 32. The 4 cases since removed were all Blocked. | 12 | 11 | 5 | 0 |
| `20261031T182711Z` | Healing rerun, TC-NAV-003 (EXP-012) | 1 | 0 | 0 | 27 |
| `20261031T184619Z` | Healing reruns after the shared fixes (EXP-013 to EXP-020) | 6 | 3 | 0 | 19 |
| `20261031T190729Z` | User chain rerun (EXP-023): TC-ADM-012 passed, TC-AUTH-004 failed | 1 | 1 | 4 | 22 |
| `20261031T192338Z` | User chain rerun, same result (EXP-024) | 1 | 1 | 4 | 22 |
| `20261031T214603Z`, `20261031T214713Z`, `20261031T214959Z` | TC-NAV-002 reruns; demo too slow (EXP-028) | 0 | 1 | 0 | 27 (each) |
| `20261101T091932Z` | TC-NAV-002 after EXP-025 | 1 | 0 | 0 | 27 |
| `20261101T092436Z` | User chain after EXP-026: 9/9 entries passed, cleanup clean | 6 | 0 | 0 | 22 |
| `20261101T123748Z` | Second full run, all 28 (G3, `m5-automation/docs/m5-g3-full-run-checklist.md`); 11.6 min; teardown clean | 23 | 5 | 0 | 0 |
| `20261101T130006Z` | H1 rerun of TC-ADM-001, 002, 143 (EXP-030 to EXP-032); no code change; sweeps clean | 3 | 0 | 0 | 25 |
| `20261101T131208Z` | Third full run, all 28 (R5.19); 7.3 min; teardown clean. TC-ADM-012 failed in its Add Employee precondition: another visitor took the auto-filled Employee Id (EXP-033), so the 5 chain tests were Blocked; fixed by EXP-034 (H2, D-065). TC-ADM-144 DEF-001 (EXP-035); TC-ADM-023 Q-031 | 20 | 3 | 5 | 0 |
| `20261101T134209Z` | Fourth full run, all 28 (G3, R5.24–R5.25); 9.1 min; EXP-034 verified. The demo was reset at ~14:00Z: TC-ADM-148 and the teardown failed (401); cleanup verified independently (0 `QA_AI_` records) | 25 | 3 | 0 | 0 |

All 14 runs recorded `executedInIntelliJ: true` (checked in each `m5-automation/reports/<runId>/environment.json`).

### Healing (`m5-automation/docs/healing-experiments.md`)

- **Accepted code fixes, all in the current code (checked 2026-11-01):**
  - EXP-012: `navigation.spec.ts` page-title text match
  - EXP-013 to EXP-018: `m5-automation/automation/support/oxd.ts` `recordLabel` regex
  - EXP-019, EXP-020: `m5-automation/automation/pages/DropdownProbe.ts` title text match
  - EXP-025: `m5-automation/automation/pages/Shell.ts` menu close by a breadcrumb click
  - EXP-026: `m5-automation/automation/fixtures/index.ts` second context starts logged out
  - EXP-034: run-specific Employee Id for R-20 (`m5-automation/automation/pages/PimPages.ts`, `m5-automation/automation/data/entities.ts` `employeeIdFor`, the lifecycle spec's `beforeAll`); verified in run `20261101T134209Z`
- **No code change:** EXP-022 (Q-031), EXP-023, EXP-028 and EXP-030 to EXP-032 (environment), EXP-027, EXP-029 and EXP-035 (DEF-001). EXP-033 is the investigation behind EXP-034 (its index row still reads "Open: awaiting reviewer"; not changed here).
- **Kept as recorded, Unresolved:** EXP-021 and EXP-024. Their causes were later fixed by EXP-025 and EXP-026.

### Known gaps

- **Screenshots: fixed 2026-11-01 (D-064).** `build-report.mjs` now publishes the inline masked screenshots after a pixel check (`m5-automation/scripts/screenshot-check.mjs`). All 10 runs were regenerated: 51 published to `m5-automation/evidence/<runId>/`, 0 withheld; no executed result changed. Runs since then publish their screenshots in the normal pipeline (run `20261101T134209Z`: 33 published, 0 withheld), and the top-level `m5-automation/reports/automation-results.csv` now comes from that run, with Evidence paths.
- **M4 TC-ADM-023 "Passed" was a false pass** (weak harness check counted the "* Required" legend); found 2026-11-01, not yet recorded as a decision.

## Waiting on the reviewer

| Item | Decision |
|---|---|
| **M6 F2** | Final sign-off of `m6-final-reporting/deliverables/final-submission/` (R6.3). F1 approved (D-071). The three stale decision-log entries were updated (R6.4): Q-014 and M-3 resolved; Q-032's automation issue resolved, its product question still open. |
| After M5 approval (R5.29, R5.31) | Decided: raw output kept as it is; L-4 dropped; teardown 401 handling recorded as a known limitation; M5 summary written. Still open: fast-forward `master` to `m2-m5-qa-work`; commit and push of the uncommitted record updates. |
| Full run + H1 | Done (R5.16–R5.18): pending your review. EXP-032's 403 cause is Needs confirmation |
| **After full run `20261101T134209Z`** (R5.25) | 25 Passed, 3 Failed. EXP-034 verified (TC-ADM-012 + 4 chain tests passed). The demo was reset at ~14:00Z mid-run: TC-ADM-148 and the teardown failed; cleanup verified independently (0 `QA_AI_` records). Decide: (1) DEF-001 note for TC-ADM-144 in this run; (2) H1 or a lifecycle-spec rerun for TC-ADM-148; (3) fix the teardown's 401 handling? |
| Screenshot publication | Done (D-064, R5.15): pending your review |
| **Q-031** | TC-ADM-023: correct the expected result (Confirm Password shows "Passwords do not match", per `PasswordInput.vue` L107–113), or raise a defect. **Reviewer (R5.15): decide later**; the test and expected result stay unchanged and it may stay Failed in the full run. |
| M4 TC-ADM-023 | How to record M4's false pass (and whether to re-check TC-ADM-110's M4 result) |
| DEF-001 record | Add the source detail found on 2026-11-01 (create sends empty strings, stored as null; edit sends null back; same validation for both) |
| Earlier (done) | R5.1 to R5.3: gap fixes (D-054), M4 and M3 redactions (D-055, D-056), first G3 run and H1 (D-057); `.env` and IntelliJ (M-3) confirmed; first-run teardown sweep resolved (0 `QA_AI_` records) |
| Q-028 | TC-ADM-008 data proposal A12 (separate from M5) |
| Still open | Q-019, Q-020, Q-021, Q-022 (product rules); Q-031 (TC-ADM-023), Q-032 (TC-NAV-002 menu-close, product question only) |

**Environments (D-053):** VS Code = development only; IntelliJ = execution and healing. Never run OrangeHRM tests from VS Code.

## Session notes

- The Playwright MCP tools loaded directly on 2026-10-29 (M-1 done, Q-015 resolved for now).
- The Postman MCP still needs a browser login (M-2). It's not on the critical path.
- The demo is slow at times, and its data changes constantly (F-03). Global settings have been changed by visitors (F-02).
- Session history: `project/logs/session-log.md` covers session 1 (M0–M1) only; later sessions are traced through `project/logs/review-log.md` and this file. Git: remote `origin` = https://github.com/HASHEM-99/OrangeHRM_Workflow (private; Q-014 resolved, R5.30). Pushed: `master` (`6662575`, M0/M1; the default branch) and `m2-m5-qa-work` (`a0ff90b`, M2–M5). `master` is not yet fast-forwarded to `m2-m5-qa-work`.
- Navigation: `project/README.md` indexes the documentation and `project/scripts/README.md` the scripts (R5.26).

## Next steps (only after approval)

**Four full runs are done; the latest is `20261101T134209Z`** (R5.25). Remaining for the reviewer: the three R5.25 decisions (TC-ADM-144 DEF-001 note for this run; H1 or a lifecycle-spec rerun for TC-ADM-148; the teardown's 401 handling), Q-031 (TC-ADM-023), the DEF-001 record update, how to record M4's TC-ADM-023 false pass, and the cause of EXP-032's 403 (Needs confirmation). Then the M5 milestone report.

Healing: only with `/qa-automation-healing <runId>` after H1, in IntelliJ.
