# Failure handoff: run 20261101T134209Z

Written by `m5-automation/scripts/failure-handoff.mjs` from `test-results/20261101T134209Z/results.json`. Input for `/qa-automation-healing 20261101T134209Z` (needs H1 approval).
Facts only: no root cause is classified here and no test was changed.

| | |
|---|---|
| Run | 20261101T134209Z |
| Started (UTC) | 2026-11-01T13:51:32.290Z |
| Failed or Blocked | 3 of 28 selected cases |

## TC-ADM-023: Saving an empty Add User form flags every required field

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T13:56:01.879Z, 14 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T134209Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/error-context.md`<br>trace: `test-results/20261101T134209Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/trace.zip` |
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

## TC-ADM-144: New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/20-reference-propagation.spec.ts`, project `data` |
| Failing step | subunit |
| Started (UTC), duration | 2026-11-01T13:57:18.527Z, 92 s |
| Previous result (M4 manual) | Failed |
| Related defect | **Confirmed application defect: DEF-001** (EXP-036) |
| Healing log | EXP-036: **Application defect** (DEF-001, confirmed). Matched on all four criteria, each from this run's own evidence (reviewer decision D3, R6.2): (1) the sub unit rename stage; (2) the dialog stayed in its loading state (the test's own message); (3) the stored name unchanged (read back through the API: "QA_AI_1101a_Unit"); (4) a 422 on the PUT (trace). Not matched by test case ID alone. (**Accepted** (classification only; test intentionally left failing, no code change)) |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T134209Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/error-context.md`<br>trace: `test-results/20261101T134209Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/trace.zip` |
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
| Status | **Failed** |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | precondition: create R-22 linked to R-20 (plan 3.8) |
| Started (UTC), duration | 2026-11-01T14:00:12.607Z, 20 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | EXP-037: **Test data or environment issue** (Confirmed): the shared OrangeHRM demo was reset during the run (reviewer decision D4, R6.2, under H1). The reset ended the Admin session, so TC-ADM-148's precondition found the login page, and it removed this run's records. Outside the documented 00:00 and 12:00 UTC reset windows. Ruled out: locator (the same `gotoAdd()` passed earlier in this run, in TC-ADM-012), automation, application defect (no Admin behaviour was exercised). (**Accepted** (classification only under H1; no rerun; result stays Failed)) |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T134209Z/output/specs-data-30-ess-user-lif-d31c5-heir-system-user-from-Admin-data/error-context.md` |
| Annotations | serial: <br>serial:  |

**Expected (test design CSV):**

```
Steps 1–3: R-20 and R-22 are confirmed as this run's own records, with no other user or link depending on them.
After the delete: R-20 is gone from PIM, the search shows "No Records Found", and the API total is 0.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Add User', exact: true })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Add User', exact: true }) with timeout 10000ms
  - waiting for getByRole('heading', { name: 'Add User', exact: true })


   at pages\UserFormPage.ts:15

  13 |   async gotoAdd() {
  14 |     await this.page.goto(`${APP}/admin/saveSystemUser`);
> 15 |     await expect(this.page.getByRole('heading', { name: 'Add User', exact: true })).toBeVisible();
     |                                                                                     ^
  16 |     await formReady(this.page);
  17 |   }
  18 |
    at UserFormPage.gotoAdd (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\UserFormPage.ts:15:85)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\30-ess-user-lifecycle.spec.ts:135:5
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\30-ess-user-lifecycle.spec.ts:134:3
```

## For the healing session

- Check the environment first: failure time vs the demo resets (00:00 and 12:00 UTC), and the sweeps in `test-results/<runId>/state/`.
- Traces (`trace.zip`) and error-context files are local only. They can contain page text from the login page and must not be copied.
