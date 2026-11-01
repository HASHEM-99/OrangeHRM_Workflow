# M5 G3 Run Checklist: first automated run

| | |
|---|---|
| Version | 2 (2026-10-31, R5.1). v1 offered a run from VS Code; that option is withdrawn. |
| Status | **Awaiting G3 approval, to be given in the IntelliJ session. No test has been executed.** |
| Scope | The 32 approved UI test cases (G1, D-049; `m5-automation/docs/m5-automation-selection.md`). **From D-059 (2026-10-31): 31**, TC-ADM-014 no longer automated. **From D-060: 29**, TC-ADM-021 and TC-ADM-034 no longer automated. **From D-061: 28**, TC-ADM-032 no longer automated. |
| Plan | `m5-automation/docs/m5-automation-plan.md` v0.3 (G2 approved, R5.0) |
| Skills | `qa-playwright-automation`: run, evidence, failure handoff, report. `qa-automation-healing`: only after a separate H1 approval. |
| **Environments (R5.1)** | **VS Code:** development, code review, type-check, test listing only. **No OrangeHRM test is ever run from VS Code.** **IntelliJ IDEA:** the only approved environment for test execution and healing reruns, with Claude Code started in IntelliJ's terminal. Both use the same project folder, config, dependencies and test data strategy. |

## 1. Readiness (checked in VS Code, nothing sent to the demo)

| Check | Result |
|---|---|
| Packages (Q-024), exact pins | `@playwright/test` 1.64.1, `typescript` 7.0.2, `@types/node` 26.6.5 |
| Browser | Chromium 156.0.8078.4 (revision 1248), headless |
| `npx tsc --noEmit` | Pass |
| `npx playwright test --list` | 35 entries: 32 test cases + login setup, data setup, data teardown (**34 / 31 from D-059; 32 / 29 from D-060; 31 / 28 from D-061**). IDs identical to the selection; no `TC-API-`. Data files in numbered order. |
| Report pipeline (Q-027) | Validated on a **listing** JSON (no execution): 32 × Not Executed, 0 result lines, skill rendering, wrapper (no leftover original-project terms), index page, publication scan clean |
| Screenshots | Playwright's automatic screenshots are off (they can't mask). Every test keeps a final screenshot, and every second-user session one before it closes, with the demo-credentials panel masked (`m5-automation/automation/fixtures`). |
| Raw output | `test-results/<runId>/` (incl. `results.json`) and `playwright-report/<runId>/` are git-ignored. Only checked derivatives are published to `m5-automation/reports/<runId>/` and `m5-automation/evidence/<runId>/`. |
| `.env` | Not verifiable by Claude (reading and listing are denied). **Reviewer to confirm** `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD`. The login setup stops with a clear message if they're missing. |
| Free disk space (C:) | About 9.5 GB |

## 2. Steps in the IntelliJ session (in this order)

**Reviewer:**
1. Open the project folder in IntelliJ IDEA.
2. Open IntelliJ's terminal and start `claude`.
3. Run `/ide` and check that it reports **Connected to IntelliJ IDEA**.
4. Ask Claude to continue M5 from `project/progress.md`.

**Claude, before asking for G3:**
5. Choose the run id: `<UTC date>T<time>Z`, e.g. `20261101T093000Z`. It names every output folder.
6. Record the environment: `node m5-automation/scripts/record-environment.mjs <runId>`.
   - This writes `m5-automation/reports/<runId>/environment.json`.
   - It must show `executedInIntelliJ: true`: the terminal is IntelliJ's (JediTerm) **and** Claude Code's IDE lock names IntelliJ IDEA.
   - Together with the reviewer's `/ide` confirmation, this is the M-3 evidence.
   - **If it's false: stop.** No run, and no claim of IntelliJ.
7. Re-check in IntelliJ: `npx tsc --noEmit`, `npx playwright test --list` (35 entries), free disk space, and the time (not within ±30 minutes of 00:00 or 12:00 UTC).
8. Present the final G3 confirmation, and wait for the reviewer's explicit G3 approval.

**Claude, after G3:**
9. Run the tests, keeping the console output:

   ```
   M5_RUN_ID=<runId> npx playwright test 2>&1 | tee m5-automation/reports/<runId>/run.log
   ```

   In PowerShell: `$env:M5_RUN_ID='<runId>'; npx playwright test 2>&1 | Tee-Object m5-automation/reports/<runId>/run.log`
10. Run `node m5-automation/scripts/secret-scan.mjs <runId>`. It scans the run's raw local output. Findings in raw, git-ignored files (e.g. Playwright's error-context of a login-page failure) are reported and never copied.
11. Write the failure handoff: `node m5-automation/scripts/failure-handoff.mjs <runId>`.
12. Build the report: `node m5-automation/scripts/build-report.mjs <runId>`. It writes:
    - in `m5-automation/reports/<runId>/`: the generate-qa-report log, `.md` and `.html`, the time breakdown, `automation-results.csv`, `summary.json` and the manifest
    - in `m5-automation/evidence/<runId>/`: the masked screenshots
    - `m5-automation/reports/automation-results.csv`
    - the index `m5-automation/reports/automation-execution.html`

    It refuses to publish if any text output contains a credential.
13. Report the results (milestone format), then **stop**. No healing without H1. Any healing rerun also happens in IntelliJ.

## 3. Test cases and execution sequence

| # | Project | What | Test cases |
|---|---|---|---|
| 1 | `setup` | Logs in as Admin once and saves the session (git-ignored) | — |
| 2 | `readonly` (19) | No data created. Forms are left with Cancel or by navigation. | TC-AUTH-001, 002 · TC-NAV-001, 002, 003 · TC-ADM-001, 002, 009, 010, 011, 013, 015, 016, 017, 023 · TC-ADM-044 · TC-ADM-140, 141, 142 |
| 3 | `data-setup` | Read-only `QA_AI_` sweep, which **must be clean**. Then picks the prefix `QA_AI_<MMDD><letter>`. | — |
| 4 | `data` (13) | `10-job-title` | TC-ADM-041, TC-ADM-143 |
| | | `20-reference-propagation` | TC-ADM-144 |
| | | `30-ess-user-lifecycle`, serial | TC-ADM-012 → TC-AUTH-004 → TC-ADM-030 → 031 → 025 → 148 (014 removed by D-059; 034, 021 by D-060; 032 by D-061) |
| 5 | `data-teardown` | Always runs after the data tests: deletes tracked leftovers by id (employee behind the ownership gate), then the final sweep | — |

**Order:** the read-only group and the data group both depend only on the login setup. Playwright decides which starts first.

## 4. Test data (Q-025, Q-030: approved for repeated runs)

| Record | Name | Created by | Removed by |
|---|---|---|---|
| R-01 job title | `<RUN>_JobTitle` → `_Ed` | TC-ADM-041 | TC-ADM-041 |
| R-01b job title | `<RUN>_JobTitle143` → `_Ed` | TC-ADM-143 | TC-ADM-143 |
| R-03, R-04, R-06, R-07 | `<RUN>_EmpStatus`, `_JobCat`, `_Location` (Canada), `_Unit` | TC-ADM-144 | TC-ADM-144. A sub unit left by DEF-001 is deleted by teardown, by id. |
| R-20 employee | `<RUN>` `Employee` | Before TC-ADM-012 | TC-ADM-148 (after the ownership gate) |
| R-21 ESS user | `<RUN>_ess` | TC-ADM-012 | TC-ADM-025 |
| R-22 ESS user | `<RUN>_ess2` | Precondition of TC-ADM-148 | With R-20 in TC-ADM-148 |
| Contingency (C6) | `<RUN>_ESS`, `<RUN>_pw1…4`, `<RUN>_EssWrite` | Only if the app wrongly accepts a request | Deleted at once by id |

- **Concurrent records:** at most about 4 at a time.
- **Existing data:** never modified. Existing employees' forms and global-settings pages are only opened.

## 5. Cleanup

1. Each data test deletes its own records, as its steps require.
2. **Teardown (always):** every record still tracked is deleted by id, newest first. The employee is deleted only if the gate passes; otherwise it's kept and reported.
3. **Final sweep:** must be empty. A leftover fails the teardown and is reported, with no blind retries.
4. **Accepted residue (plan §6.4):** soft-deleted R-01, R-01b and R-21.

## 6. What to expect

- **First run of these locators:** locator or timing failures are possible. They're reported as "Failed: awaiting investigation", not as defects, and go to `qa-automation-healing` only after H1.
- **TC-ADM-144:** expected to fail at the sub unit rename. Lead: DEF-001, open, to be confirmed by the healing investigation.
- **TC-ADM-001:** this run is the pending verification of its corrected expected result (D-041).
- **Q-026:** "Needs confirmation" texts are recorded as annotations only.

## 7. Approvals requested

1. **`.env`:** confirm `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD` are filled.
2. **IntelliJ:** steps 1–4 above (M-3).
3. **G3:** in the IntelliJ session, after steps 5–8.
