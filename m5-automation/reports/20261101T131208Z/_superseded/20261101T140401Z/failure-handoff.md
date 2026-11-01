# Failure handoff: run 20261101T131208Z

Written by `m5-automation/scripts/failure-handoff.mjs` from `test-results/20261101T131208Z/results.json`. Input for `/qa-automation-healing 20261101T131208Z` (needs H1 approval).
Facts only: no root cause is classified here and no test was changed.

| | |
|---|---|
| Run | 20261101T131208Z |
| Started (UTC) | 2026-11-01T13:12:39.834Z |
| Failed or Blocked | 8 of 28 selected cases |

## TC-AUTH-004: Disabled user cannot log in, and can again after being re-enabled

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T13:19:49.262Z, 0 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | none |
| Annotations | serial:  |

**Expected (test design CSV):**

```
Step 3: login is refused, the login page stays open and shows "Account disabled" (exact text Needs confirmation).
Step 6: login succeeds and the Dashboard opens.
```

**Error:**

```
(no error message: see status reason)
```

## TC-ADM-012: Admin creates an ESS user for our own employee

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T13:18:50.116Z, 0 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T131208Z/output/specs-data-30-ess-user-lif-77b7c-S-user-for-our-own-employee-data/error-context.md` |
| Annotations | serial: <br>serial:  |

**Expected (test design CSV):**

```
A success message appears (text Needs confirmation) and the System Users list opens.
The search returns one row: <RUN>_ess, ESS, R-20's name, Enabled.
```

**Error:**

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/pim\/viewPersonalDetails\/empNumber\/\d+$/
Received string:  "https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee"
Timeout: 45000ms

Call log:
  - Expect "toHaveURL" with timeout 45000ms
    89 × locator resolved to <html>…</html>
       - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee"


   at pages\PimPages.ts:18

  16 |     await this.page.locator('input[name="lastName"]').fill(last);
  17 |     await this.page.getByRole('button', { name: 'Save' }).click();
> 18 |     await expect(this.page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+$/, { timeout: 45_000 });
     |                             ^
  19 |     return Number(this.page.url().match(/empNumber\/(\d+)/)![1]);
  20 |   }
  21 | }
    at AddEmployeePage.create (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\PimPages.ts:18:29)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\30-ess-user-lifecycle.spec.ts:34:11
```

## TC-ADM-023: Saving an empty Add User form flags every required field

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T13:15:35.134Z, 14 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T131208Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/error-context.md`<br>trace: `test-results/20261101T131208Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
The form stays open. "Required" appears under User Role, Employee Name, Status, Username, Password and Confirm Password. No user is created.
```

**Error:**

```
Error: Confirm Password: <REDACTED>

expect(locator).toHaveText(expected) failed

Locator:  locator('.oxd-input-group').filter({ has: locator('label').filter({ hasText: /^Confirm Password\*?$/ }) }).locator('.oxd-input-field-error-message')
Expected: "Required"
Received: "Passwords do not match"
Timeout:  10000ms

Call log:
  - Confirm Password: <REDACTED>\*?$/ }) }).locator('.oxd-input-field-error-message') with timeout 10000ms
  - waiting for locator('.oxd-input-group').filter({ has: locator('label').filter({ hasText: /^Confirm Password\*?$/ }) }).locator('.oxd-input-field-error-message')
    23 × locator resolved to <span data-v-7b563373="" data-v-957b4417="" class="oxd-text oxd-text--span oxd-input-field-error-message oxd-input-group__message">Passwords do not match</span>
       - unexpected value "Passwords do not match"


  122 |   await expect(page).toHaveURL(/\/admin\/saveSystemUser$/);
  123 |   for (const f of ['User Role', 'Employee Name', 'Status', 'Username', 'Password', 'Confirm Password']) {
> 124 |     await expect(fieldMessage(page, f), `${f}: Required`).toHaveText('Required');
      |                                                           ^
  125 |   }
  126 |   await users.goto();
  127 |   expect(await recordCount(page), 'user count unchanged').toBe(before);
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\system-users.spec.ts:124:59
```

## TC-ADM-025: Admin deletes our ESS user

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T13:19:49.265Z, 0 s |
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
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T13:19:49.264Z, 0 s |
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
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T13:19:49.265Z, 0 s |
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

## TC-ADM-144: New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/20-reference-propagation.spec.ts`, project `data` |
| Failing step | subunit |
| Started (UTC), duration | 2026-11-01T13:16:57.826Z, 107 s |
| Previous result (M4 manual) | Failed |
| Related defect | DEF-001 (sub unit rename, open): a lead to verify, not a conclusion |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T131208Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/error-context.md`<br>trace: `test-results/20261101T131208Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
Each record is offered after create, offered under its new name after rename, and gone after delete.
```

**Error:**

```
Error: sub unit renamed (dialog stayed in its loading state; known lead: DEF-001)

expect(received).toBe(expected) // Object.is equality

Expected: "QA_AI_1101a_Unit_Ed"
Received: "QA_AI_1101a_Unit"

  46 |
  47 |     const closed = await org.rename(name, renamed);
> 48 |     expect((await stored(unit!.id))?.name, `sub unit renamed (dialog ${closed ? 'closed' : 'stayed in its loading state'}; known lead: DEF-001)`).toBe(renamed);
     |                                                                                                                                                   ^
  49 |     await probe.checkOffered('subunit after rename', unitPlaces, [renamed], [name]);
  50 |
  51 |     await org.delete(renamed);
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\20-reference-propagation.spec.ts:48:147
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\20-reference-propagation.spec.ts:35:3
```

## TC-ADM-148: Deleting our employee in PIM removes their system user from Admin

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T13:19:49.265Z, 0 s |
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
