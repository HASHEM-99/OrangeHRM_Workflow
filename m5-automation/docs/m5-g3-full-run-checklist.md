# M5 G3 Checklist: full run of all 28 UI cases

| | |
|---|---|
| Version | **2 (2026-11-01, R5.22).** v1 (archived: `project/history/m5-g3-full-run-checklist-v1.md`) was used for runs `20261101T123748Z` (R5.16–R5.18) and `20261101T131208Z` (R5.19–R5.20). The first run's checklist, `m5-automation/docs/m5-g3-run-checklist.md` v2, stays as the record of run `20261031T173300Z`. |
| Status | **Prepared. Awaiting G3, to be given by the reviewer in the IntelliJ session after the §4 pre-run checks. No test has been run for this version.** |
| What changed since v1 | **EXP-034 (H2, D-065):** R-20 is created with a run-specific Employee Id, so another visitor's new employee can't take the auto-filled Id first (the cause of TC-ADM-012's failure in run `20261101T131208Z`, EXP-033). Not yet verified by a run; this run is its verification. |
| Purpose | One run of all 28 in-scope cases with every accepted fix, and the first run of EXP-034. |
| Scope | 28 cases (`m5-automation/docs/m5-automation-selection.md`; D-049, D-059 to D-061). **No scope change.** |
| Skills | `qa-playwright-automation`: run, failure handoff, report. `qa-automation-healing`: only after a separate H1. |
| Environment | **IntelliJ IDEA only** (D-053). |

## 1. Verification (2026-11-01, 13:30–13:39Z; no test executed)

| Check | Result |
|---|---|
| Selection | 28 cases; TC-ADM-014, 021, 032, 034 excluded (D-059 to D-061); 0 `TC-API-` |
| `npx tsc --noEmit` | Pass (after EXP-034) |
| `npx playwright test --list` | 31 entries (19 `readonly`, 9 `data`, `setup`, `data-setup`, `data-teardown`); listing folders deleted |
| Data file order | `10-job-title` (TC-ADM-041, 143) → `20-reference-propagation` (TC-ADM-144) → `30-ess-user-lifecycle` (TC-ADM-012 → TC-AUTH-004 → TC-ADM-030 → 031 → 025 → 148) |
| Employee Id length (EXP-034) | The Add Employee form accepts 7 and 10 characters; 11 or more → "Should not exceed 10 characters". Nothing saved. `m5-automation/evidence/healing/TC-ADM-012-exp034-employee-id-length-20261101T1335Z.json` |
| `employeeIdFor` unit check | 9 of 9 pass (7 characters, unique per run, bad formats and out-of-range dates refused). `m5-automation/evidence/healing/TC-ADM-012-exp034-employee-id-unit-check.txt` |
| Free disk space (C:) | **3.8 GB** (was 11–12 GB earlier today; not caused by this project). A full run writes about 80 MB. |

**Accepted healing changes in the current code:**

| Experiment | Change | In the code |
|---|---|---|
| EXP-012 | `navigation.spec.ts`: page title by exact text | Yes |
| EXP-013 to EXP-018 | `m5-automation/automation/support/oxd.ts` `recordLabel` regex | Yes |
| EXP-019, EXP-020 | `m5-automation/automation/pages/DropdownProbe.ts` page title by exact text | Yes |
| EXP-025 | `m5-automation/automation/pages/Shell.ts` menu closed by a breadcrumb click | Yes |
| EXP-026 | `m5-automation/automation/fixtures/index.ts` second context starts logged out | Yes |
| **EXP-034** | `m5-automation/automation/pages/PimPages.ts` `AddEmployeePage.create` types the Employee Id; `m5-automation/automation/data/entities.ts` `employeeIdFor`; the lifecycle spec's `beforeAll` passes it | **Yes (applied 2026-11-01, unverified)** |

No code change: EXP-022 (Q-031), EXP-023, EXP-028, EXP-030 to EXP-032 (environment), EXP-027, EXP-029, EXP-035 (DEF-001). EXP-033 is the investigation behind EXP-034.

## 2. Expected outcomes

| Case | Expected | Why |
|---|---|---|
| **TC-ADM-144** | **Fail** at the sub unit rename | Known application defect **DEF-001** (EXP-027, EXP-029, EXP-035). The test isn't changed. After the run: a classification-only note only if the four criteria match (rename stage; dialog stays loading; stored name unchanged; 422 on the PUT). |
| **TC-ADM-023** | **Fail** at Confirm Password ("Passwords do not match" instead of "Required") | **Q-031 open** (R5.21, D-065): no expected-result change, no defect, until confirmed against the requirement or by the product owner. Labelled as an open question by the report. |
| **TC-ADM-012** and its chain | Pass | First run with EXP-034. R-20's Employee Id will be `employeeIdFor(<runId>)`. If the precondition fails again, the chain is reported Blocked and the failure goes to healing (H1). |
| The other 20 | Pass | All passed in run `20261101T131208Z` with the current code. |

**Possible environment effects:** slow script delivery (EXP-028, EXP-030/031), a transient denial (EXP-032), a reset within the run, visitors changing shared lists. Classified as environment, not defects.

## 3. Test data (Q-025, Q-030: approved for repeated runs)

| Record | Name | Created by | Removed by |
|---|---|---|---|
| R-01 job title | `<RUN>_JobTitle` → `_Ed` | TC-ADM-041 | TC-ADM-041 |
| R-01b job title | `<RUN>_JobTitle143` → `_Ed` | TC-ADM-143 | TC-ADM-143 |
| R-03, R-04, R-06, R-07 | `<RUN>_EmpStatus`, `_JobCat`, `_Location` (Canada), `_Unit` | TC-ADM-144 | TC-ADM-144; the sub unit left by DEF-001 is deleted by the teardown, by id |
| R-20 employee | `<RUN>` `Employee`, **Employee Id `QA` + 5 base-36 characters from the run id (D-065)** | Before TC-ADM-012 | TC-ADM-148 (after the ownership gate, unchanged), or the teardown by empNumber |
| R-21 ESS user | `<RUN>_ess` | TC-ADM-012 | TC-ADM-025 |
| R-22 ESS user | `<RUN>_ess2` | Precondition of TC-ADM-148 | With R-20 in TC-ADM-148 |

`<RUN>` is the prefix `QA_AI_<MMDD><letter>` chosen by `data-setup` after an empty pre-run sweep. It can repeat between runs once earlier records are cleaned up (it was `QA_AI_1101a` in all three runs today); the Employee Id doesn't repeat. The final sweep must be empty; accepted residue: soft-deleted R-01, R-01b and R-21 (data plan §6.4).

## 4. Steps in the IntelliJ session

**Reviewer:**
1. Open the project in IntelliJ IDEA and start `claude` in its terminal; `/ide` shows "Connected to IntelliJ IDEA".

**Claude, before asking for G3 (final pre-run checks):**
2. Choose the run id (`<UTC start>`), and note its Employee Id (`employeeIdFor(<runId>)`).
3. `node m5-automation/scripts/record-environment.mjs <runId>`: must report `executedInIntelliJ: true`; **if not, stop.**
4. `npx tsc --noEmit`; `npx playwright test --list` (31 entries); free disk space (at least 1 GB); free memory.
5. Time: not within ±30 minutes of 00:00 or 12:00 UTC (a run takes 8–12 minutes).
6. Demo script delivery (`app.js`, `chunk-vendors.js`) measured, ideally under 5 s.
7. Present the results and **wait for G3**.

**Claude, after G3:**
8. `M5_RUN_ID=<runId> npx playwright test 2>&1 | tee m5-automation/reports/<runId>/run.log`
9. `node m5-automation/scripts/secret-scan.mjs <runId>`
10. `node m5-automation/scripts/failure-handoff.mjs <runId>`
11. `node m5-automation/scripts/build-report.mjs <runId>` (newest run: writes the top-level CSV and the index)
12. Record EXP-034's verification result (TC-ADM-012 and the chain), check TC-ADM-144 against the DEF-001 criteria, report, then **STOP**. No healing without H1.

## 5. Reports, CSV and history

| Output | Behaviour |
|---|---|
| `test-results/<runId>/`, `playwright-report/<runId>/` | New folders, git-ignored; earlier runs untouched |
| `m5-automation/reports/<runId>/` | New folder; earlier run folders untouched |
| `m5-automation/reports/automation-results.csv` | Replaced with this run's 28 rows; the content it replaces is identical to run `20261101T131208Z`'s own CSV |
| `m5-automation/reports/automation-execution.html` | Rebuilt; every run stays listed |
| Publication | Refused if any credential is found; masked screenshots published after the pixel check (D-064) |

## 6. Blockers and dependencies

| Item | Status |
|---|---|
| G3 | **Pending** (reviewer, in the IntelliJ session) |
| IntelliJ session with `/ide` connected | Needed (checked at step 3) |
| `.env` | Confirmed earlier (R5.3) |
| Disk space | 3.8 GB free at 13:39Z: enough for a run; worth freeing |
| **Hard blockers found** | **None** |

## 7. Decisions

| # | Decision | Status |
|---|---|---|
| 1 | EXP-034 run-specific Employee Id (H2) | **Approved and applied** (R5.21, D-065); verification is this run |
| 2 | Q-031 (TC-ADM-023) | **Leave failing; Q-031 open** (R5.21) |
| 3 | TC-ADM-144 note for run `20261101T131208Z` | **Done** (EXP-035) |
| 4 | TC-ADM-144 note for this run | Only if the four criteria match; the reviewer's approval applies per run |
| 5 | **G3 for this run** | **Pending** |
