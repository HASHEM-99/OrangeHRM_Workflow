# Failure handoff: run 20261101T123748Z

Written by `m5-automation/scripts/failure-handoff.mjs` from `test-results/20261101T123748Z/results.json`. Input for `/qa-automation-healing 20261101T123748Z` (needs H1 approval).
Facts only: no root cause is classified here and no test was changed.

| | |
|---|---|
| Run | 20261101T123748Z |
| Started (UTC) | 2026-11-01T12:38:13.026Z |
| Failed or Blocked | 5 of 28 selected cases |

## TC-ADM-001: System Users page shows its filters, columns and record count

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T12:41:35.994Z, 21 s |
| Previous result (M4 manual) | Failed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T123748Z/output/specs-readonly-system-user-7a808-rs-columns-and-record-count-readonly/error-context.md`<br>trace: `test-results/20261101T123748Z/output/specs-readonly-system-user-7a808-rs-columns-and-record-count-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
Filters: Username, User Role, Employee Name ("Type for hints..."), Status. Buttons: Reset, Search, Add.
Columns: Username, User Role, Employee Name, Status, Actions. Every row has the delete (trash) and edit (pencil) icons. Every row shows a selection checkbox except the logged-in user's own row, which is not selectable.
The label reads "(n) Records Found", where n equals meta.total.
```

**Error:**

```
TimeoutError: page.waitForResponse: Timeout 20000ms exceeded while waiting for event "response"

   at pages\SystemUsersPage.ts:17

  15 |   /** Opens the page and returns the list response the page itself loaded. */
  16 |   async goto(): Promise<any> {
> 17 |     const resp = this.page.waitForResponse(isUserList);
     |                            ^
  18 |     await this.page.goto(`${APP}/admin/viewSystemUsers`);
  19 |     await expect(this.heading).toBeVisible();
  20 |     const json = await (await resp).json();
    at SystemUsersPage.goto (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\SystemUsersPage.ts:17:28)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\system-users.spec.ts:8:28
Error: page.goto: Test ended.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers", waiting until "load"


   at pages\SystemUsersPage.ts:18

  16 |   async goto(): Promise<any> {
  17 |     const resp = this.page.waitForResponse(isUserList);
> 18 |     await this.page.goto(`${APP}/admin/viewSystemUsers`);
     |                     ^
  19 |     await expect(this.heading).toBeVisible();
```

## TC-ADM-002: Searching by an exact username returns only that user

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T12:41:57.924Z, 21 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T123748Z/output/specs-readonly-system-user-ca7ff-name-returns-only-that-user-readonly/error-context.md`<br>trace: `test-results/20261101T123748Z/output/specs-readonly-system-user-ca7ff-name-returns-only-that-user-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
"(1) Record Found" is shown, with one row: Username "Admin", User Role "Admin".
```

**Error:**

```
TimeoutError: page.waitForResponse: Timeout 20000ms exceeded while waiting for event "response"

   at pages\SystemUsersPage.ts:17

  15 |   /** Opens the page and returns the list response the page itself loaded. */
  16 |   async goto(): Promise<any> {
> 17 |     const resp = this.page.waitForResponse(isUserList);
     |                            ^
  18 |     await this.page.goto(`${APP}/admin/viewSystemUsers`);
  19 |     await expect(this.heading).toBeVisible();
  20 |     const json = await (await resp).json();
    at SystemUsersPage.goto (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\SystemUsersPage.ts:17:28)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\system-users.spec.ts:43:15
Error: page.goto: Test ended.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers", waiting until "load"


   at pages\SystemUsersPage.ts:18

  16 |   async goto(): Promise<any> {
  17 |     const resp = this.page.waitForResponse(isUserList);
> 18 |     await this.page.goto(`${APP}/admin/viewSystemUsers`);
     |                     ^
  19 |     await expect(this.heading).toBeVisible();
```

## TC-ADM-023: Saving an empty Add User form flags every required field

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-11-01T12:44:13.316Z, 20 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T123748Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/error-context.md`<br>trace: `test-results/20261101T123748Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/trace.zip` |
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

## TC-ADM-143: New, renamed and deleted job title is reflected in the other modules

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/10-job-title.spec.ts`, project `data` |
| Failing step | after delete: Recruitment Add Vacancy Job Title |
| Started (UTC), duration | 2026-11-01T12:44:58.855Z, 66 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T123748Z/output/specs-data-10-job-title-TC-23389-lected-in-the-other-modules-data/error-context.md`<br>trace: `test-results/20261101T123748Z/output/specs-data-10-job-title-TC-23389-lected-in-the-other-modules-data/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
After create: offered in all five. After rename: offered under the new name only. After delete: no longer offered.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Add Vacancy', { exact: true }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Add Vacancy', { exact: true }).first() with timeout 10000ms
  - waiting for getByText('Add Vacancy', { exact: true }).first()


   at pages\DropdownProbe.ts:20

  18 |     // Most page titles are a heading role, but some (e.g. "Add Key Performance Indicator") render as a
  19 |     // <p> (EXP-014); text match works for both without weakening the check.
> 20 |     await expect(this.page.getByText(p.heading, { exact: true }).first()).toBeVisible();
     |                                                                           ^
  21 |     await formReady(this.page);
  22 |     if (p.opener) { await p.opener(this.page).click(); await formReady(this.page); }
  23 |     return readOptions(this.page, p.label);
    at DropdownProbe.options (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\DropdownProbe.ts:20:75)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\DropdownProbe.ts:33:19
    at DropdownProbe.checkOffered (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\DropdownProbe.ts:32:7)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\10-job-title.spec.ts:49:3
```

## TC-ADM-144: New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/20-reference-propagation.spec.ts`, project `data` |
| Failing step | subunit |
| Started (UTC), duration | 2026-11-01T12:46:07.113Z, 109 s |
| Previous result (M4 manual) | Failed |
| Related defect | DEF-001 (sub unit rename, open): a lead to verify, not a conclusion |
| Healing log | no entry yet |
| Evidence (local, git-ignored) | error-context: `test-results/20261101T123748Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/error-context.md`<br>trace: `test-results/20261101T123748Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/trace.zip` |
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

## For the healing session

- Check the environment first: failure time vs the demo resets (00:00 and 12:00 UTC), and the sweeps in `test-results/<runId>/state/`.
- Traces (`trace.zip`) and error-context files are local only. They can contain page text from the login page and must not be copied.
