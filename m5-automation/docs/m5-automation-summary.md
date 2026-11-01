# M5 Automation Summary: Admin Module

| | |
|---|---|
| Date | 2026-10-31 to 2026-11-01 (UTC) |
| Status | **Approved** (R5.29, D-068). Open items carried forward: §7. |
| Scope | **28 UI test cases**: Priority High AND Valid in Scope Yes AND Needs Automation Yes AND not `TC-API-` (D-047, D-049), minus TC-ADM-014, 021, 032 and 034, which stay manual (D-059 to D-061). Selection: `m5-automation/docs/m5-automation-selection.md`. |
| How | Playwright Test 1.64.1 + TypeScript 7.0.2, Chromium 156.0.8078.4, Node v26.4.0. Developed in VS Code; **every run executed by Claude Code in IntelliJ IDEA** (D-053; all 14 runs record `executedInIntelliJ: true`). Skills `qa-playwright-automation` (automation, execution, reporting) and `qa-automation-healing` (healing) (D-050). |
| Reports | **Start here: `m5-automation/reports/automation-execution.html`** (every run and the latest result of each case). One report per run in `m5-automation/reports/<runId>/`, rendered by the vendored `generate-qa-report` skill through `m5-automation/scripts/build-report.mjs` (D-039, D-054). |
| Results | `m5-automation/reports/automation-results.csv` (latest run, 28 rows) and each run's own `automation-results.csv` |
| Healing | `m5-automation/docs/healing-experiments.md` (EXP-012 to EXP-037), rules in `m5-automation/docs/healing-process.md` |
| Defects | `project/defects.md` (DEF-001) |
| Code | `m5-automation/automation/` (specs, page objects, fixtures, support, data), `playwright.config.ts`; committed as `a0ff90b` on branch `m2-m5-qa-work` (R5.28) |

## 1. Final results (latest result per case)

All 28 latest results come from the fourth full run, `20261101T134209Z` (2026-11-01 13:51–14:00Z, 9.1 min). Its `summary.json`, the results CSV and the index agree (R5.26).

| Status | Count | Cases |
|---|---|---|
| Passed | **25** | All others |
| Failed | **3** | **TC-ADM-144:** the sub unit rename fails exactly as **DEF-001** (all four criteria matched: rename stage; dialog stays loading; stored name unchanged; `PUT /api/v2/admin/subunits/19` → 422). Classified as DEF-001 by EXP-036 (classification only; reviewer decision D3, R6.2), with all four criteria confirmed from this run's own evidence. **TC-ADM-023:** "Passwords do not match" instead of "Required" under Confirm Password on an empty form: **open question Q-031**, not a confirmed defect (D-062). **TC-ADM-148:** the shared demo was reset at ~14:00Z, mid-run; the test met the login page. Classified as a **test data or environment issue** by EXP-037 (classification only under H1, no rerun; reviewer decision D4, R6.2). The result **stays Failed**: the classification explains the cause and doesn't change it. |
| Blocked, Skipped, Not Executed | 0 | |

**Against M4:** TC-ADM-001 passes in M5. It failed in M4 on an inaccurate expected result, corrected afterwards (D-041), so M5 verifies the corrected expectation. TC-ADM-023 passed in M4, but that pass was false: the M4 harness counted the form's "* Required" legend (found 2026-11-01; how to record it is open, §7). TC-ADM-148 passed in M4; its M5 failure is the demo reset, so its behaviour is unverified by M5 automation.

## 2. Cases, traceability and automation

| Case | Title | Requirements | Phase | M4 | M5 latest | Spec |
|---|---|---|---|---|---|---|
| TC-AUTH-001 | Admin logs in with valid credentials | REQ-AUTH-001 | Smoke | Passed | Passed | `readonly/auth.spec.ts` |
| TC-AUTH-002 | Admin logs out from the user menu | REQ-AUTH-005 | Smoke | Passed | Passed | `readonly/auth.spec.ts` |
| TC-AUTH-004 | Disabled user cannot log in, and can again after being re-enabled | REQ-AUTH-003; REQ-ADM-006; REQ-ADM-064 | Edge Case | Passed | Passed | `data/30-ess-user-lifecycle.spec.ts` |
| TC-NAV-001 | Admin entry in the side panel opens System Users | REQ-NAV-001 | Smoke | Passed | Passed | `readonly/navigation.spec.ts` |
| TC-NAV-002 | Admin top menu lists every Admin page | REQ-NAV-003 | Smoke | Passed | Passed | `readonly/navigation.spec.ts` |
| TC-NAV-003 | Every Admin page opens and loads its data | REQ-NAV-003; REQ-API-003 | Smoke | Passed | Passed | `readonly/navigation.spec.ts` |
| TC-ADM-001 | System Users page shows its filters, columns and record count | REQ-ADM-001; REQ-ADM-002; REQ-ADM-005 | Smoke | Failed | Passed | `readonly/system-users.spec.ts` |
| TC-ADM-002 | Searching by an exact username returns only that user | REQ-ADM-001; REQ-ADM-011 | Smoke | Passed | Passed | `readonly/system-users.spec.ts` |
| TC-ADM-009 | Add User form shows the six required fields | REQ-ADM-003 | Smoke | Passed | Passed | `readonly/system-users.spec.ts` |
| TC-ADM-010 | Username shorter than 5 characters is rejected | REQ-ADM-004 | Edge Case | Passed | Passed | `readonly/system-users.spec.ts` |
| TC-ADM-011 | Username longer than 40 characters is rejected | REQ-ADM-004 | Edge Case | Passed | Passed | `readonly/system-users.spec.ts` |
| TC-ADM-012 | Admin creates an ESS user for our own employee | REQ-ADM-003 | Smoke | Passed | Passed | `data/30-ess-user-lifecycle.spec.ts` |
| TC-ADM-013 | Existing username is flagged whatever its letter case | REQ-ADM-004 | Edge Case | Passed | Passed | `readonly/system-users.spec.ts` |
| TC-ADM-015 | Password shorter than 7 characters is rejected by the form | REQ-ADM-004; REQ-AUTH-009 | Edge Case | Passed | Passed | `readonly/system-users.spec.ts` |
| TC-ADM-016 | Password without a number is rejected by the form | REQ-ADM-004; REQ-AUTH-009 | Edge Case | Passed | Passed | `readonly/system-users.spec.ts` |
| TC-ADM-017 | Password containing a space is rejected by the form | REQ-ADM-004; REQ-AUTH-009 | Edge Case | Passed | Passed | `readonly/system-users.spec.ts` |
| TC-ADM-023 | Saving an empty Add User form flags every required field | REQ-ADM-004 | Edge Case | Passed (false pass) | **Failed** (Q-031) | `readonly/system-users.spec.ts` |
| TC-ADM-025 | Admin deletes our ESS user | REQ-ADM-005 | Smoke | Passed | Passed | `data/30-ess-user-lifecycle.spec.ts` |
| TC-ADM-030 | ESS user has no Admin entry in the side panel | REQ-ADM-060; REQ-NAV-001 | Edge Case | Passed | Passed | `data/30-ess-user-lifecycle.spec.ts` |
| TC-ADM-031 | ESS user is denied Admin pages opened by URL | REQ-ADM-060 | Edge Case | Passed | Passed | `data/30-ess-user-lifecycle.spec.ts` |
| TC-ADM-041 | Admin creates, renames and deletes a job title | REQ-ADM-020; REQ-ADM-022 | Smoke | Passed | Passed | `data/10-job-title.spec.ts` |
| TC-ADM-044 | Existing job title is flagged as already existing | REQ-ADM-021; REQ-API-009 | Edge Case | Passed | Passed | `readonly/job-titles.spec.ts` |
| TC-ADM-140 | Job title options in PIM, Recruitment, Performance and Directory match Admin | REQ-ADM-062 | Regression | Passed | Passed | `readonly/dependencies.spec.ts` |
| TC-ADM-141 | Employment status, job category, sub unit and location options match Admin | REQ-ADM-062 | Regression | Passed | Passed | `readonly/dependencies.spec.ts` |
| TC-ADM-142 | Pay grade, skill, membership and nationality options in PIM match Admin | REQ-ADM-062 | Regression | Passed | Passed | `readonly/dependencies.spec.ts` |
| TC-ADM-143 | New, renamed and deleted job title is reflected in the other modules | REQ-ADM-062 | Regression | Passed | Passed | `data/10-job-title.spec.ts` |
| TC-ADM-144 | New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave | REQ-ADM-062 | Regression | Failed (DEF-001) | **Failed** (DEF-001) | `data/20-reference-propagation.spec.ts` |
| TC-ADM-148 | Deleting our employee in PIM removes their system user from Admin | REQ-ADM-065 | Edge Case | Passed | **Failed** (demo reset) | `data/30-ess-user-lifecycle.spec.ts` |

Every test title starts with its case ID; the reports and CSV map results back to cases by that ID. Specs are in `m5-automation/automation/specs/`.

## 3. Runs (14, each kept in `m5-automation/reports/<runId>/`)

Counts are against today's 28-case selection (reports regenerated with `--run-only`, D-063).

| Run | Purpose | Passed | Failed | Blocked | Not Executed |
|---|---|---|---|---|---|
| `20261031T173300Z` | First full run (G3, D-057); 32 cases at the time | 12 | 11 | 5 | 0 |
| `20261031T182711Z` | Healing rerun, TC-NAV-003 (EXP-012) | 1 | 0 | 0 | 27 |
| `20261031T184619Z` | Healing reruns after the shared fixes (EXP-013 to EXP-020) | 6 | 3 | 0 | 19 |
| `20261031T190729Z`, `20261031T192338Z` | User-chain reruns (EXP-023, EXP-024) | 1 | 1 | 4 | 22 (each) |
| `20261031T214603Z`, `214713Z`, `214959Z` | TC-NAV-002 reruns; demo too slow (EXP-028) | 0 | 1 | 0 | 27 (each) |
| `20261101T091932Z` | TC-NAV-002 after EXP-025 | 1 | 0 | 0 | 27 |
| `20261101T092436Z` | User chain after EXP-026 | 6 | 0 | 0 | 22 |
| `20261101T123748Z` | Second full run | 23 | 5 | 0 | 0 |
| `20261101T130006Z` | H1 rerun of TC-ADM-001, 002, 143 (EXP-030 to EXP-032) | 3 | 0 | 0 | 25 |
| `20261101T131208Z` | Third full run (TC-ADM-012 precondition lost a race, EXP-033) | 20 | 3 | 5 | 0 |
| `20261101T134209Z` | Fourth full run; EXP-034 verified; demo reset at ~14:00Z | 25 | 3 | 0 | 0 |

## 4. Healing (26 experiments, `m5-automation/docs/healing-experiments.md`)

| Outcome | Experiments |
|---|---|
| **Accepted code fixes (12)** | Locators: EXP-012 (TC-NAV-003), EXP-013 to EXP-018 (one shared `recordLabel` fix in `m5-automation/automation/support/oxd.ts`), EXP-019 and EXP-020 (`DropdownProbe` page title). Automation implementation: EXP-025 (top menu closed by a breadcrumb click), EXP-026 (second browser context starts logged out). Test data: EXP-034 (run-specific Employee Id for R-20, D-065). |
| **Application defect, classification only (4)** | EXP-027, EXP-029, EXP-035, EXP-036: TC-ADM-144 on DEF-001; the test is intentionally left failing |
| **Environment, no code change (6)** | EXP-023, EXP-028, EXP-030, EXP-031, EXP-032 (EXP-032's 403 cause: Needs confirmation), EXP-037 (TC-ADM-148, demo reset; no rerun) |
| **Referred to the reviewer (1)** | EXP-022: TC-ADM-023 → Q-031 |
| **Unresolved as recorded (2)** | EXP-021, EXP-024; their causes were later fixed by EXP-025 and EXP-026 |
| **Investigation (1)** | EXP-033: led to EXP-034 |

No assertion was weakened and no expected result was changed to make a test pass. Code changes were made only under H1 or H2 approval. The prepared patches for EXP-026 and EXP-034 are kept in `m5-automation/healing-patches/`.

## 5. Automation design (as built)

- **Projects:** `setup` (Admin login, saved session) → `readonly` and `data-setup` → `data` → `data-teardown`. One worker, no retries, so failures stay visible for healing.
- **Structure:** Page Object Model (`m5-automation/automation/pages/`), fixtures (`m5-automation/automation/fixtures/`), OXD widget helpers, API client, run state and cleanup (`m5-automation/automation/support/`), record definitions (`m5-automation/automation/data/`). Locators follow `CLAUDE.md` (role, label, text first). Where CSS is used, a comment says why: OXD labels aren't linked to their inputs.
- **Data safety:** only this run's `QA_AI_` records, created through the UI, tracked by id and deleted by id. An employee is deleted only behind an ownership gate (D-037). A read-only sweep runs before and after every data run, and R-20 gets a run-specific Employee Id (D-065).
- **Credential safety:** passwords are entered without appearing in step titles (`fillSecret`, D-052). Traces are off in specs that type passwords. Screenshots mask the login page's demo-credentials panel. Each run gets a secret scan, and publication is refused if a credential is found. Published screenshots pass a pixel check (D-064).
- **Reporting:** `m5-automation/scripts/` maps Playwright's JSON to Passed / Failed / Blocked / Skipped / Not Executed, writes a failure handoff for healing, renders the per-run report and CSV, and rebuilds the index. Open questions and healing classifications label failures; they never change a status.

## 6. Test data and cleanup

- **Records used** (data plan R-01 to R-22): job titles, employment status, job category, location, sub unit, one employee and two ESS users, all named `QA_AI_<MMDD><letter>…`.
- **Cleanup:** every run ended with no `QA_AI_` record left. In run `20261101T134209Z` the demo reset removed the records first, and the teardown's requests got 401. Cleanup was verified independently at 14:02Z: 0 records, and no employee with the run's Id.
- **Never touched:** existing records, global settings and the default Admin.

## 7. Open items and known limitations (carried forward, D-068)

| Item | State |
|---|---|
| Q-031 (TC-ADM-023) | Open: correct the expected result or raise a defect. The test stays unchanged and Failed. |
| TC-ADM-144 in run `20261101T134209Z` | **Done:** EXP-036, DEF-001 (D3, R6.2) |
| TC-ADM-148 in run `20261101T134209Z` | **Done:** EXP-037, environment (demo reset), no rerun; stays Failed (D4, R6.2) |
| **Teardown and 401 responses** | **Known limitation (R5.31):** `exists()` in `m5-automation/automation/support/sweep.ts` treats an unreadable list (401) as "record gone" and untracks it. After a demo reset, `created-records.json` can therefore end empty although nothing was deleted. The final sweep still fails visibly on the 401s, and cleanup must then be verified independently, as it was in R5.25. Not fixed: no more automation is planned. |
| M4 TC-ADM-023 | **Done (D7, R6.2):** a note on M4's TC-ADM-023 result explains the false pass; TC-ADM-110's M4 result is marked Needs confirmation. No M4 status changed. |
| DEF-001 record | **Done (D6, R6.2):** v5.9 source detail added as an addendum; status unchanged |
| Q-032 (TC-NAV-002) | A product question only; the test passes since EXP-025 |
| EXP-032 | The 403's cause is Needs confirmation |
| Code comment | `m5-automation/automation/pages/DropdownProbe.ts` cites EXP-014 instead of EXP-019/020. Not changed: L-4 was dropped (R5.31), and no further test-code change is planned. |
| Raw run output | Kept as it is, all three groups (R5.31). `playwright-report/` may be archived off the C: drive at project close. |

## 8. Lessons for reuse

- **Shared demo:** runs must avoid the 00:00 and 12:00 UTC reset windows, and an unscheduled reset (~14:00Z on 2026-11-01) can still happen. Other visitors take auto-assigned values (Employee Id), so data that must be unique needs run-specific values.
- **OXD:** form labels aren't linked to their inputs. Lists need exact text matches (a leading space broke the record label, EXP-013). A second click on a top-menu tab doesn't close its dropdown (EXP-025).
- **Playwright:** `browser.newContext()` inside a test inherits the project's storage state (EXP-026). Step titles show filled values, so secrets need `fillSecret`.
- **Process:** retries off and one worker kept every failure visible. Separating automation from healing made every fix an explicit, logged decision.
