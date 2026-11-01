# M5 Automation Plan: Admin Smoke Suite

| | |
|---|---|
| Version | 0.1 (2026-10-30) |
| Status | **For review. Nothing is implemented or installed.** Implementation starts only after the reviewer explicitly approves this plan (R4.2). |
| Scope source | Reviewer, R4.2: "Automate the test cases that 'Valid in scope' and Smoke for now" |
| Inputs | `test-data/test-cases.csv` (with D-041 corrections), `reports/manual-execution-results.csv`, `docs/test-data-plan.md`, `docs/project-plan.md` (M5 row) |
| Skill | `qa-automation-healing` (to be created per `docs/templates/skill-template.md`) |

## 1. Scope

### 1.1 In scope: Valid in Scope = Yes **and** Test Phase = Smoke (13 cases)

All 13 also have Needs Automation = Yes.

| # | Test case | Title | Interface | Data | M4 result | Note for automation |
|---|---|---|---|---|---|---|
| 1 | TC-AUTH-001 | Admin logs in with valid credentials | UI | none | Passed | Fresh context (no saved session) |
| 2 | TC-AUTH-002 | Admin logs out from the user menu | UI | none | Passed | Uses its own login, so the shared session isn't ended |
| 3 | TC-NAV-001 | Admin entry in the side panel opens System Users | UI | none | Passed | |
| 4 | TC-NAV-002 | Admin top menu lists every Admin page | UI | none | Passed | Opens dropdowns only |
| 5 | TC-NAV-003 | Every Admin page opens and loads its data | UI + API | none | Passed | Opens global-settings pages **read-only**. Never clicks Edit or Save (D-035, D7). |
| 6 | TC-ADM-001 | System Users page shows its filters, columns and record count | UI + API | none | Failed | Asserts the **corrected** expected result (D-041). The first automated run is the pending verification of the correction. |
| 7 | TC-ADM-002 | Searching by an exact username returns only that user | UI | none | Passed | Reads the default `Admin` row only (D8: no change) |
| 8 | TC-ADM-009 | Add User form shows the six required fields | UI | none | Passed | Cancel only, never Save |
| 9 | TC-ADM-012 | Admin creates an ESS user for our own employee | UI | R-20, R-21 (A5) | Passed | Serial chain 12 → 24 → 25 |
| 10 | TC-ADM-024 | Admin changes the password of our ESS user | UI | R-21 (A5) | Passed | Second browser context for the ESS logins |
| 11 | TC-ADM-025 | Admin deletes our ESS user | UI + API | R-21 (A5) | Passed | In the smoke subset it runs right after TC-ADM-024. Its precondition only needs R-21 to exist. |
| 12 | TC-ADM-041 | Admin creates, renames and deletes a job title | UI | R-01 (A1) | Passed | Self-contained lifecycle |
| 13 | TC-API-002 | Admin endpoints return data for an Admin session | API | none | Failed | Asserts the **corrected** envelope (D-041). GET only. |

### 1.2 Not in this scope

- The other 90 Valid = Yes / Needs Automation = Yes cases (60 Edge Case, 30 Regression) are **later scope**, by reviewer decision.
- The Needs Review and No cases are excluded, as are D7/D8 cases (D-035).
- TC-ADM-008 stays Blocked (proposal A12, not approved). TC-ADM-081 and TC-ADM-144 (DEF-001) are not in scope: they're not Smoke.

## 2. Framework and structure

**Stack:**
- Playwright Test + TypeScript (D-005), Page Object Model + fixtures
- **Chromium only** (D-026), viewport 1920×1080 (as in the test case preconditions)

**Proposed layout** (created only after approval):

```
playwright.config.ts           baseURL from ORANGEHRM_BASE_URL; chromium; workers 1; viewport 1920×1080
tsconfig.json
package.json                   pinned @playwright/test and typescript (exact versions recorded at install)
tests/
  setup/auth.setup.ts          logs in once as Admin and saves the session (storageState, git-ignored)
  fixtures/index.ts            pages, api client, run id, record tracker and cleanup
  pages/                       LoginPage, DashboardPage (side panel), AdminTopMenu, SystemUsersPage,
                               UserFormPage, JobTitlesPage, AddEmployeePage (PIM, data setup only)
  support/                     env, run-id, password generator, record tracker, sweep, redaction
  specs/
    auth.spec.ts               TC-AUTH-001, TC-AUTH-002
    navigation.spec.ts         TC-NAV-001, TC-NAV-002, TC-NAV-003
    system-users.spec.ts       TC-ADM-001, TC-ADM-002, TC-ADM-009
    user-lifecycle.spec.ts     TC-ADM-012 → 024 → 025 (test.describe.serial)
    job-titles.spec.ts         TC-ADM-041
    api-admin.spec.ts          TC-API-002
  teardown/sweep.teardown.ts   read-only QA_AI_ sweep; fails the run report if anything is left
scripts/m5/                    results export (CSV), report wrapper
```

**Conventions (CLAUDE.md):**
- **Titles** start with the id, e.g. `test('TC-ADM-002 searching by an exact username returns only that user', …)`.
- **Locator order:** `getByRole` → `getByLabel` → `getByText` → `getByTestId` → CSS. No XPath.
  - Headings, buttons, links and menu items use `getByRole`.
  - OXD form labels aren't linked to their inputs: M4's harness had to scope fields by their `.oxd-input-group`. So fields are expected to be reached as `page.locator('.oxd-input-group').filter({ hasText: 'Username' }).getByRole('textbox')`, with a comment wherever CSS is unavoidable.
  - **Assumption**, to be confirmed while writing the page objects.
- **Waits:** no fixed sleeps. Only web-first assertions (`toBeVisible`, `toHaveText`, `toHaveURL`) and `waitForResponse` for API calls the page makes.
- **Configuration:**
  - workers 1, `fullyParallel: false`: one shared demo, a serial data chain, and no load on the demo
  - retries 0, so the healing process sees every failure
  - trace and screenshot on failure only (see §5 on secrets)

## 3. Authentication and API checks

**Credentials:**
- `ORANGEHRM_BASE_URL`, `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD` are read from `.env` with Node's built-in `process.loadEnvFile` (Node v26.4.0 is installed, Confirmed). No extra dependency is needed.
- The reviewer fills `.env`. Claude can't read it (`.claude/settings.json` denies it).

**Session:**
- A setup project logs in once and saves the session to a git-ignored storageState file (`.gitignore` already covers `**/storageState*.json`).
- TC-AUTH-001 and TC-AUTH-002 use a fresh context and their own login.

**API checks** (TC-NAV-003, TC-ADM-001, TC-ADM-025, TC-API-002):
- They use the authenticated context's `request`, the same session-cookie auth as M4 (D-021/D-025).
- They are GET only.
- TC-NAV-003 collects every `/api/v2/admin/*` response the pages make, and asserts status 200.

## 4. Test data

| Record | Used by | Approval | Creation | Cleanup |
|---|---|---|---|---|
| R-20 employee `<RUN>` / `Employee` | TC-ADM-012 (precondition) | A5 (D-031) | PIM Add Employee UI, in a fixture, as in M4 (`scripts/m4/cases-data.mjs`) | Deleted by `empNumber` in fixture teardown, after the D-037-style ownership gate (only our user linked, nothing else depends on it) |
| R-21 ESS user `<RUN>_ess` | TC-ADM-012, 024, 025 | A5 | TC-ADM-012 itself | TC-ADM-025 deletes it. If the chain stops earlier, teardown deletes it by id. |
| R-01 job title `<RUN>_JobTitle` | TC-ADM-041 | A1 | TC-ADM-041 itself | TC-ADM-041 deletes it. If it stops earlier, teardown deletes it by id. |

**Rules carried over from the plan (§2) and M4:**
- **Run id:** `QA_AI_<MMDD><letter>`.
  - The fixture picks the first letter for which the read-only check `GET /admin/validation/user-name?userName=<RUN>_ess` returns `valid:true`, and no `QA_AI_<MMDD><letter>` record exists.
  - This keeps the naming convention for repeated runs.
- **Deletion:** only ids captured at creation are deleted. Nothing is deleted by name, and existing records are never touched.
- **Sweep:** a read-only `QA_AI_` sweep runs before and after each run. If cleanup fails: stop and report, with no blind retries.
- **Passwords:** the ESS password is generated in memory per run and never written to a file or logged.
- **Timing:** runs avoid ±30 minutes around the demo resets (00:00 and 12:00 UTC, observed in M4). A run that hits a reset is classified as environment.

## 5. Secrets in automation artifacts

The risk: Playwright traces, and possibly report steps, record the values passed to `fill()`, which includes the passwords.

**Mitigation:**
1. Trace is recorded only on failure, and is off for the specs that type passwords (`auth.setup`, `auth.spec`, `user-lifecycle.spec`). Screenshots are kept.
2. The raw `playwright-report/` and `test-results/` folders stay git-ignored (already in `.gitignore`).
3. A secret scan runs on every report before anything is copied to `reports/` or `evidence/m5/`. It checks for the demo password and the run's generated passwords.

Whether the HTML report shows `fill` values is **Needs confirmation** on the first run. The scan is the guarantee either way.

## 6. Expected results and assertions

- Assertions implement the current expected results in `test-data/test-cases.csv`, including the D-041 corrections. **Nothing is weakened** for automation.
- **"Needs confirmation" parts:**

  | Case | Item | Observed in M4 |
  |---|---|---|
  | TC-ADM-012, 024 | Success message text | Not captured (M4 checked the saved record, not the toast) |
  | TC-ADM-025 | Dialog text | Confirm button "Yes, Delete" |
  | TC-ADM-041 | GET of a soft-deleted title | Not captured (M4 checked the list) |

  These parts are **recorded as annotations, not asserted**: the first automated run captures them. They become assertions only if the reviewer confirms the observed texts as expected results (Q-026).
- **Defects:** a failure is investigated (data, environment, expectation, locator) before it's called a defect. DEF-001 is not exercised by this scope.

## 7. Reporting

| Output | Content |
|---|---|
| Playwright HTML + JSON reporters | Raw, git-ignored (`playwright-report/`, `test-results/`) |
| `reports/automation-results.csv` | One row per in-scope case: id, title, status (Passed / Failed / Blocked / Not Executed), duration, run id, M4 status, defect, notes. Exported from the JSON report by `scripts/m5/export-results.mjs`. |
| `reports/automation-execution.html` | The run report. **Recommended:** convert the Playwright JSON to the `generate-qa-report` JSONL schema and render it with the same wrapper as M4 (`scripts/m4/render-report.mjs` pattern), so M4 and M5 reports look alike. The skill itself stays unchanged (D-039, D-042). Alternative: a copy of the Playwright HTML report. Q-027. |
| Traceability | `docs/traceability-matrix.md` gains an Automation column (spec file and last automated result) |

Each run keeps its own files. Earlier runs are never overwritten, as in M4.

## 8. Healing (`docs/healing-process.md`, `docs/healing-experiments.md`)

**1. Classify the failure first:**
- locator or structure change
- timing
- test data
- environment (reset, network)
- expectation wrong
- application defect

**2. What a heal may change:**

| May change | Never changes |
|---|---|
| A locator, following the locator order | An expected result |
| A wait condition (a web-first assertion or response wait) | An assertion's strength |
| | It never adds sleeps, retries or try/catch that hides a failure |

**3. How heals are recorded and approved:**
- Each heal is an `EXP-NNN` entry in `docs/healing-experiments.md`: the failure, its evidence, its classification, the before and after, and the re-run result.
- A wrong expectation or a suspected defect goes to the reviewer, as in M4 (D-041).

## 9. Environment and setup (needs approval)

| Step | Status |
|---|---|
| Node v26.4.0, npm 11.17.0 | Confirmed present |
| `npm init` + `npm install -D @playwright/test typescript` (exact versions pinned and recorded in the decision log) | **Needs approval** (downloads packages) |
| `npx playwright install chromium` (about 150–200 MB download) | **Needs approval.** C: ran out of space during M4, so free space is checked first. |
| IntelliJ IDEA CE 2024.3 + Claude Code plugin, Manual permission mode | Installed (D-009). The IDE ↔ CLI connection is **M-3, still open**: the reviewer confirms "Connected to IntelliJ IDEA". |

## 10. M5 deliverables (after approval)

- `tests/` and the configuration (§2)
- `reports/automation-execution.html` and `reports/automation-results.csv`
- `docs/healing-process.md`, `docs/healing-experiments.md`
- `.claude/skills/qa-automation-healing/SKILL.md`
- Updates to the traceability matrix, logs and progress
- The six-item milestone report, then STOP

## 11. Risks

| Risk | Effect | Mitigation |
|---|---|---|
| Shared demo: other visitors change the default `Admin` row or the user list | TC-ADM-001/002 counts or rows change | Assertions read live counts (UI vs API), not fixed numbers. A data change is classified as environment. |
| Demo reset mid-run | Session lost, our records reverted | Reset windows avoided; the sweep shows it |
| OXD widgets (custom selects, autocomplete) are slow to load | Flaky clicks | Wait for the option list or response; no sleeps |
| Secrets in traces | Leak | §5 |
| Low disk space (seen in M4) | Crashed run | Check before install and before each run |

## 12. Open questions for the reviewer

| ID | Question | Recommendation |
|---|---|---|
| Q-024 | May I install `@playwright/test`, `typescript` and Chromium in the project (§9)? | Yes, pinned versions |
| Q-025 | Does the A1/A5 approval (D-031) also cover **repeated automated runs** that create and delete R-01, R-20 and R-21 on each run? | Yes, with the sweep and stop rules in §4 |
| Q-026 | Should the "Needs confirmation" texts (the "Yes, Delete" dialog seen in M4; the success messages and soft-deleted GET captured on the first automated run) become asserted expected results, or stay annotations? | Keep them as annotations until you confirm the texts |
| Q-027 | Report format for `reports/automation-execution.html`: the generate-qa-report render (like M4) or a copy of the Playwright HTML report? | generate-qa-report, via a converter and wrapper |
| M-3 | Please confirm the IntelliJ ↔ Claude Code connection (needed to run M5 there) | — |
