# M5 G3 Checklist: full run of all 28 UI cases

| | |
|---|---|
| Version | 1 (2026-11-01). The first run's checklist, `docs/m5-g3-run-checklist.md` v2, stays as the record of run `20261031T173300Z`. |
| Status | **G3 approved (R5.16) and executed: run `20261101T123748Z`, 2026-11-01 12:38–12:50Z, IntelliJ. 23 Passed, 5 Failed of 28; teardown clean (R5.17).** Prepared in VS Code (v1). |
| Purpose | One run of all 28 in-scope cases, with every accepted healing fix in place. Today's "latest result per case" (26 Passed, 2 Failed) comes from five different runs, 12 of them from before the shared fixes. This run gives one consistent result for the M5 report. |
| Scope | 28 cases (`docs/m5-automation-selection.md`; D-049, D-059 to D-061). **No scope change.** |
| Skills | `qa-playwright-automation`: run, failure handoff, report. `qa-automation-healing`: only after a separate H1. |
| Environment | **IntelliJ IDEA only** (D-053). VS Code is for development and review; no test runs there. |

## 1. Verification (done in VS Code on 2026-11-01; no test executed)

| Check | Result |
|---|---|
| Selection | **28 cases.** `SELECTED` in `scripts/m5/lib.mjs` (from `scripts/m3/test-cases-source.mjs`) and the `--list` titles are identical: none missing, none extra, no duplicates |
| TC-ADM-014 | **Excluded.** Needs Automation = No (D-059). Also excluded: TC-ADM-021 and TC-ADM-034 (D-060), TC-ADM-032 (D-061). |
| `TC-API-` cases | **0** |
| `npx playwright test --list` | **31 entries:** 19 `readonly`, 9 `data`, plus `setup`, `data-setup`, `data-teardown`. **0 results recorded** (listing only); the listing's output folders were deleted afterwards. |
| Data file order | `10-job-title` (TC-ADM-041, 143) → `20-reference-propagation` (TC-ADM-144) → `30-ess-user-lifecycle` (TC-ADM-012 → TC-AUTH-004 → TC-ADM-030 → 031 → 025 → 148) |
| `npx tsc --noEmit` | Pass |
| Free disk space (C:) | About 12 GB |

**Accepted healing changes in the current code:**

| Experiment | Change, as recorded in `docs/healing-experiments.md` | In the code |
|---|---|---|
| EXP-012 | `navigation.spec.ts`: page title checked by exact text instead of heading role | Yes, line 53 |
| EXP-013 to EXP-018 | `tests/support/oxd.ts` `recordLabel`: regex allows leading and trailing spaces | Yes, line 75 |
| EXP-019, EXP-020 | `tests/pages/DropdownProbe.ts` `options()`: page title checked by exact text | Yes, line 20. Its comment cites "EXP-014"; the log records EXP-019/020. Comment only, not changed. |
| EXP-025 | `tests/pages/Shell.ts` `topMenuItems()`: menu closed by a breadcrumb click | Yes, line 30 |
| EXP-026 | `tests/fixtures/index.ts` `loginInNewContext`: second context starts logged out | Yes, line 62. The patch is applied exactly (`git apply --reverse --check` passes). |

Entries with no code change: EXP-022 (Q-031), EXP-023 and EXP-028 (environment), EXP-027 (DEF-001). EXP-021 and EXP-024 stay Unresolved as recorded; EXP-025 and EXP-026 fixed their causes.

## 2. Expected outcomes

| Case | Expected | Why |
|---|---|---|
| **TC-ADM-144** | **Fail** at the sub unit rename | **Known application defect DEF-001** (EXP-027). The first three entities should pass. The test isn't changed, and a known failure is not a new defect. |
| **TC-ADM-023** | **Fail** at Confirm Password ("Passwords do not match" instead of "Required") | **Pending your decision on Q-031.** The expected result is unchanged until you decide. The source (`PasswordInput.vue` L107–113) shows the app always shows the match message for an empty confirmation. |
| The other 26 | Pass | Each has passed with the current fixes, except 12 that last ran before the shared fixes. Those fixes touched shared code, so this run is their first check with it. |

**After the run:**
- **TC-ADM-023:** the report labels it as Q-031 by itself (the label applies from its first failing run onward).
- **TC-ADM-144:** it will show "awaiting investigation", because EXP-027 is tied to run `20261031T184619Z`. If the failure matches DEF-001 (same step, dialog left loading, name unchanged), a classification-only note for this run is needed, with no code change. See §7, decision 3.

**Possible environment effects:** demo slowness (EXP-023, EXP-028), a reset within the run, visitors changing shared lists. These are classified as environment, not defects.

## 3. Test data (Q-025, Q-030: approved for repeated runs)

| Record | Name | Created by | Removed by |
|---|---|---|---|
| R-01 job title | `<RUN>_JobTitle` → `_Ed` | TC-ADM-041 | TC-ADM-041 |
| R-01b job title | `<RUN>_JobTitle143` → `_Ed` | TC-ADM-143 | TC-ADM-143 |
| R-03, R-04, R-06, R-07 | `<RUN>_EmpStatus`, `_JobCat`, `_Location` (Canada), `_Unit` | TC-ADM-144 | TC-ADM-144. **The sub unit is expected to be left by DEF-001** and is then deleted by the teardown, by id (as in run `20261031T184619Z`). |
| R-20 employee | `<RUN>` `Employee` | Before TC-ADM-012 | TC-ADM-148 (after the ownership gate) |
| R-21 ESS user | `<RUN>_ess` | TC-ADM-012 | TC-ADM-025 |
| R-22 ESS user | `<RUN>_ess2` | Precondition of TC-ADM-148 | With R-20 in TC-ADM-148 |

- **Before:** `data-setup` runs a read-only `QA_AI_` sweep, which must be empty or the data tests don't run. It then picks the prefix `QA_AI_<MMDD><letter>`, skipping prefixes already used (e.g. `QA_AI_1101a` from run `20261101T092436Z`). The last data run's final sweep was clean.
- **During:** every record is tracked by id at creation. At most about 4 exist at the same time. Existing employees' forms and global-settings pages are only opened, never saved.
- **After:** `data-teardown` always runs. It deletes any tracked record still present, by id (the employee only behind the ownership gate). The final sweep must be empty; a leftover fails the teardown and is reported, with no blind retries.
- **Accepted residue:** soft-deleted R-01, R-01b and R-21 (data plan §6.4).

## 4. Steps in the IntelliJ session

**Reviewer:**
1. Open the project in IntelliJ IDEA and start `claude` in its terminal.
2. Run `/ide` and check it shows "Connected to IntelliJ IDEA".
3. Ask Claude to continue from `docs/progress.md`.

**Claude, before asking for G3:**
4. Choose the run id, e.g. `20261101T<time>Z`.
5. Record the environment: `node scripts/m5/record-environment.mjs <runId>`. It must report `executedInIntelliJ: true`; **if not, stop.**
6. Re-check: `npx tsc --noEmit`, `npx playwright test --list` (31 entries), free disk space.
7. Check the time: not within ±30 minutes of 00:00 or 12:00 UTC. The last full run took about 11 minutes; allow about 20 for the chain and teardown.
8. Ask for G3 and wait for it.

**Claude, after G3:**
9. Run everything once, keeping the console output:
   `$env:M5_RUN_ID='<runId>'; npx playwright test 2>&1 | Tee-Object reports/m5/<runId>/run.log` (PowerShell)
   or `M5_RUN_ID=<runId> npx playwright test 2>&1 | tee reports/m5/<runId>/run.log` (bash)
10. `node scripts/m5/secret-scan.mjs <runId>`: scans the raw local output.
11. `node scripts/m5/failure-handoff.mjs <runId>`
12. `node scripts/m5/build-report.mjs <runId>`, without `--run-only`: this is the newest run, so it writes the top-level CSV and rebuilds the index.
13. Report the results, then **STOP**. No healing without H1.

## 5. Reports, CSV and history

| Output | Behaviour |
|---|---|
| `test-results/<runId>/` (incl. `results.json`), `playwright-report/<runId>/` | New folders, git-ignored. Earlier runs' folders aren't touched. |
| `reports/m5/<runId>/` | New folder: environment record, run log, handoff, the generate-qa-report report (HTML, MD, time breakdown), CSV, summary, manifest. **Earlier run folders aren't touched.** |
| `reports/automation-results.csv` | Replaced with this run's 28 rows. The content it replaces (run `20261101T092436Z`) is identical to that run's own `reports/m5/20261101T092436Z/automation-results.csv`, so nothing is lost. |
| `reports/automation-execution.html` | Rebuilt. Every run stays listed; each case's latest result comes from this run when it executed the case. |
| Publication | A file is refused if any credential is found (Admin password, generated password, session cookie, demo-credentials text). |
| Screenshots | **Published** (D-064): `build-report.mjs` writes the inline masked screenshots to `evidence/m5/<runId>/` after the pixel check (`scripts/m5/screenshot-check.mjs`); withheld images are listed in the run manifest |

## 6. Blockers and dependencies

| Item | Status |
|---|---|
| IntelliJ session with `/ide` connected | Needed before step 4 (reviewer) |
| `.env` (`ORANGEHRM_USERNAME`, `ORANGEHRM_PASSWORD`) | Confirmed earlier (R5.3); the login setup stops with a clear message if missing |
| Clean pre-run sweep | Checked by `data-setup`; the last data run ended clean |
| Reset window, PC awake, disk space | Checked at steps 6–7 |
| **Hard blockers found** | **None** |

## 7. Decisions before or after the run

| # | Decision | Before the run? | Recommendation |
|---|---|---|---|
| 1 | **Publish the masked screenshots** | **Done** (R5.15, D-064): all 10 earlier runs regenerated; 51 published, 0 withheld | — |
| 2 | **Q-031 (TC-ADM-023):** correct the expected result, or raise a defect | **Decided (R5.15): later.** TC-ADM-023 runs unchanged and may remain Failed. | — |
| 3 | **TC-ADM-144 classification for the new run** | **Approved (R5.15), conditionally:** a classification-only note **only if** the new failure evidence matches DEF-001 (sub unit rename stage; the dialog stays loading; the stored name unchanged; a 422 on the PUT if captured). **Not** by test case ID alone. If the behaviour differs, stop and present the evidence. | After the run |
| 4 | **G3** for this run | **Not yet approved** (R5.15). The reviewer gives it in the IntelliJ session after the §4 checks. | — |

**Not blocking this run:** Q-032 (product question; TC-NAV-002 passes), the DEF-001 source details, recording M4's false pass for TC-ADM-023, and the `DropdownProbe.ts` comment reference.
