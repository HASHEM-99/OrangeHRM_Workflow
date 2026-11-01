# Failure handoff: run 20261031T190729Z

Written by `m5-automation/scripts/failure-handoff.mjs` from `test-results/20261031T190729Z/results.json`. Input for `/qa-automation-healing 20261031T190729Z` (needs H1 approval).
Facts only: no root cause is classified here and no test was changed.

| | |
|---|---|
| Run | 20261031T190729Z |
| Started (UTC) | 2026-10-31T19:07:48.720Z |
| Failed or Blocked | 5 of 28 selected cases |

## TC-AUTH-004: Disabled user cannot log in, and can again after being re-enabled

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T19:08:33.353Z, 35 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | EXP-024: **Unclear — not yet distinguishable between environment and a real implementation issue.** Initially tentatively classified as environment (a clean, unrelated reproduction of the login page rendered correctly and promptly). A second, independent rerun (`20261031T192338Z`, fresh `QA_AI_` employee and ESS user, same chain from `TC-ADM-012`) reproduced the **exact same failure**: same locator, same 10000ms timeout, same `LoginPage.goto()` line, same misleading error-context (again shows the original admin page's Edit User screen, not the new context). Two identical reproductions in a row is more consistent with a real, repeatable issue in `loginInNewContext`/`LoginPage.goto()` for this specific scenario (logging in as a user that Admin just disabled, in a brand-new context, immediately after the disable) than with random demo slowness — but the available evidence still cannot show what `s1.page` actually displayed at the moment of failure, because Playwright's auto-attached snapshot does not follow a test's secondary pages/contexts. (**Unresolved** (two reruns did not resolve it; per the skill's rule, a third identical, unexplained repetition without new evidence would not be a productive next step — the next step should add diagnostics, not just retry again))<br>EXP-026: **Incorrect automation implementation** (proposed). The test's second-context precondition ("in the second browser context, log in as <RUN>_ess") is not met, because the context isn't logged out. Not yet verified by a run. (**Accepted.** TC-AUTH-004 passes for the stated reason (the second context now starts logged out, so the disabled ESS user is really refused and later really logged in), validation is preserved, and the 5 tests behind it in the chain ran and passed with clean cleanup. EXP-024 stays as recorded (its cause is now explained by this entry).) |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T190729Z/output/specs-data-30-ess-user-lif-fe955-gain-after-being-re-enabled-data/error-context.md` |
| Annotations | serial: <br>serial:  |

**Expected (test design CSV):**

```
Step 3: login is refused, the login page stays open and shows "Account disabled" (exact text Needs confirmation).
Step 6: login succeeds and the Dashboard opens.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Login', exact: true })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Login', exact: true }) with timeout 10000ms
  - waiting for getByRole('heading', { name: 'Login', exact: true })


   at pages\LoginPage.ts:20

  18 |   async goto() {
  19 |     await this.page.goto(`${APP}/auth/login`);
> 20 |     await expect(this.heading).toBeVisible();
     |                                ^
  21 |   }
  22 |
  23 |   /** Submits the credentials and waits until the app either opens the Dashboard or shows an alert. */
    at LoginPage.goto (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\LoginPage.ts:20:32)
    at loginInNewContext (C:\Hashem\1- Software Testing\Orange_HRM\tests\fixtures\index.ts:65:3)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\30-ess-user-lifecycle.spec.ts:67:14
```

## TC-ADM-025: Admin deletes our ESS user

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-AUTH-004 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T19:09:09.283Z, 0 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | none |
| Annotations | serial:  |

**Expected (test design CSV):**

```
A confirmation dialog is shown (text Needs confirmation).
After confirming, the search shows "No Records Found" and the API returns meta.total 0.
Login as <RUN>_ess is refused.
```

**Error:**

```
(no error message: see status reason)
```

## TC-ADM-030: ESS user has no Admin entry in the side panel

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-AUTH-004 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T19:09:09.282Z, 0 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | none |
| Annotations | serial:  |

**Expected (test design CSV):**

```
"Admin" is not in the side panel.
```

**Error:**

```
(no error message: see status reason)
```

## TC-ADM-031: ESS user is denied Admin pages opened by URL

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-AUTH-004 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T19:09:09.282Z, 0 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | none |
| Annotations | serial:  |

**Expected (test design CSV):**

```
None of the Admin pages shows its content (no System Users list, no Job Titles list, no Localization form). How the denial is shown Needs confirmation.
```

**Error:**

```
(no error message: see status reason)
```

## TC-ADM-148: Deleting our employee in PIM removes their system user from Admin

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-AUTH-004 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T19:09:09.283Z, 0 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | none |
| Annotations | serial:  |

**Expected (test design CSV):**

```
Steps 1–3: R-20 and R-22 are confirmed as this run's own records, with no other user or link depending on them.
After the delete: R-20 is gone from PIM, the search shows "No Records Found", and the API total is 0.
```

**Error:**

```
(no error message: see status reason)
```

## For the healing session

- Check the environment first: failure time vs the demo resets (00:00 and 12:00 UTC), and the sweeps in `test-results/<runId>/state/`.
- Traces (`trace.zip`) and error-context files are local only. They can contain page text from the login page and must not be copied.
