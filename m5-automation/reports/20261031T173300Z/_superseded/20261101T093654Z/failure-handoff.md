# Failure handoff: run 20261031T173300Z

Written by `m5-automation/scripts/failure-handoff.mjs` from `test-results/20261031T173300Z/results.json`. Input for `/qa-automation-healing 20261031T173300Z` (needs H1 approval).
Facts only: no root cause is classified here and no test was changed.

| | |
|---|---|
| Run | 20261031T173300Z |
| Started (UTC) | 2026-10-31T17:49:57.157Z |
| Failed or Blocked | 20 of 32 selected cases |

## TC-AUTH-004: Disabled user cannot log in, and can again after being re-enabled

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T18:00:50.521Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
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

## TC-NAV-002: Admin top menu lists every Admin page

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/navigation.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T17:52:42.849Z, 23 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-readonly-navigation--3d9e4-menu-lists-every-Admin-page-readonly/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-readonly-navigation--3d9e4-menu-lists-every-Admin-page-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
User Management: Users.
Job: Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts.
Organization: General Information, Locations, Structure.
Qualifications: Skills, Education, Licenses, Languages, Memberships.
Nationalities and Corporate Branding are direct items.
Configuration: Email Configuration, Email Subscriptions, Localization, Language Packages, Modules, Social Media Authentication, Register OAuth Client, LDAP Configuration.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() with timeout 10000ms
  - waiting for locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()


   at pages\SystemUsersPage.ts:21

  19 |     await expect(this.heading).toBeVisible();
  20 |     const json = await (await resp).json();
> 21 |     await expect(recordLabel(this.page).first()).toBeVisible();
     |                                                  ^
  22 |     return json;
  23 |   }
  24 |
    at SystemUsersPage.goto (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\SystemUsersPage.ts:21:50)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\navigation.spec.ts:17:3
```

## TC-NAV-003: Every Admin page opens and loads its data

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/navigation.spec.ts`, project `readonly` |
| Failing step | /admin/listMailConfiguration shows "Email Configuration" |
| Started (UTC), duration | 2026-10-31T17:53:07.648Z, 53 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-readonly-navigation--4a7ea-ge-opens-and-loads-its-data-readonly/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-readonly-navigation--4a7ea-ge-opens-and-loads-its-data-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
Each page shows its own heading and content, with no error message.
Every /api/v2/admin/* call made by the page returns 200.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Email Configuration', exact: true }).first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Email Configuration', exact: true }).first() with timeout 30000ms
  - waiting for getByRole('heading', { name: 'Email Configuration', exact: true }).first()


  49 |     await test.step(`${path} shows "${heading}"`, async () => {
  50 |       await page.goto(APP + path);
> 51 |       await expect(page.getByRole('heading', { name: heading, exact: true }).first()).toBeVisible({ timeout: 30_000 });
     |                                                                                       ^
  52 |       await expect(page.locator('.oxd-toast--error'), 'error message').toHaveCount(0); // error toasts have no role
  53 |     });
  54 |   }
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\navigation.spec.ts:51:87
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\navigation.spec.ts:49:5
```

## TC-ADM-001: System Users page shows its filters, columns and record count

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T17:54:04.175Z, 21 s |
| Previous result (M4 manual) | Failed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-readonly-system-user-7a808-rs-columns-and-record-count-readonly/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-readonly-system-user-7a808-rs-columns-and-record-count-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
Filters: Username, User Role, Employee Name ("Type for hints..."), Status. Buttons: Reset, Search, Add.
Columns: Username, User Role, Employee Name, Status, Actions. Every row has the delete (trash) and edit (pencil) icons. Every row shows a selection checkbox except the logged-in user's own row, which is not selectable.
The label reads "(n) Records Found", where n equals meta.total.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() with timeout 10000ms
  - waiting for locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()


   at pages\SystemUsersPage.ts:21

  19 |     await expect(this.heading).toBeVisible();
  20 |     const json = await (await resp).json();
> 21 |     await expect(recordLabel(this.page).first()).toBeVisible();
     |                                                  ^
  22 |     return json;
  23 |   }
  24 |
    at SystemUsersPage.goto (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\SystemUsersPage.ts:21:50)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\system-users.spec.ts:8:16
```

## TC-ADM-002: Searching by an exact username returns only that user

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T17:54:27.597Z, 14 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-readonly-system-user-ca7ff-name-returns-only-that-user-readonly/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-readonly-system-user-ca7ff-name-returns-only-that-user-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
"(1) Record Found" is shown, with one row: Username "Admin", User Role "Admin".
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() with timeout 10000ms
  - waiting for locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()


   at pages\SystemUsersPage.ts:21

  19 |     await expect(this.heading).toBeVisible();
  20 |     const json = await (await resp).json();
> 21 |     await expect(recordLabel(this.page).first()).toBeVisible();
     |                                                  ^
  22 |     return json;
  23 |   }
  24 |
    at SystemUsersPage.goto (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\SystemUsersPage.ts:21:50)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\system-users.spec.ts:43:3
```

## TC-ADM-009: Add User form shows the six required fields

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T17:54:44.062Z, 23 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-readonly-system-user-3cde9-ows-the-six-required-fields-readonly/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-readonly-system-user-3cde9-ows-the-six-required-fields-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
URL /web/index.php/admin/saveSystemUser, heading "Add User".
Fields: User Role*, Employee Name*, Status*, Username*, Password*, Confirm Password*.
Buttons: Cancel, Save. Cancel returns to System Users.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() with timeout 10000ms
  - waiting for locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()


   at pages\SystemUsersPage.ts:21

  19 |     await expect(this.heading).toBeVisible();
  20 |     const json = await (await resp).json();
> 21 |     await expect(recordLabel(this.page).first()).toBeVisible();
     |                                                  ^
  22 |     return json;
  23 |   }
  24 |
    at SystemUsersPage.goto (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\SystemUsersPage.ts:21:50)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\system-users.spec.ts:53:3
```

## TC-ADM-012: Admin creates an ESS user for our own employee

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T17:59:03.836Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-data-30-ess-user-lif-77b7c-S-user-for-our-own-employee-data/error-context.md` |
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
    90 × locator resolved to <html>…</html>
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
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\30-ess-user-lifecycle.spec.ts:33:11
```

## TC-ADM-014: API rejects a username that differs only in letter case

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T18:00:50.521Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | none |
| Annotations | serial:  |

**Expected (test design CSV):**

```
The POST is rejected (status and message Needs confirmation; not 200). No second user exists.
```

**Error:**

```
(no error message: see status reason)
```

## TC-ADM-021: API rejects passwords that break the policy

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T18:00:50.521Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | none |
| Annotations | serial:  |

**Expected (test design CSV):**

```
All four requests are rejected (status and message Needs confirmation; not 200). No <RUN>_pw user exists.
```

**Error:**

```
(no error message: see status reason)
```

## TC-ADM-023: Saving an empty Add User form flags every required field

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T17:56:19.945Z, 14 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
The form stays open. "Required" appears under User Role, Employee Name, Status, Username, Password and Confirm Password. No user is created.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() with timeout 10000ms
  - waiting for locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()


   at pages\SystemUsersPage.ts:21

  19 |     await expect(this.heading).toBeVisible();
  20 |     const json = await (await resp).json();
> 21 |     await expect(recordLabel(this.page).first()).toBeVisible();
     |                                                  ^
  22 |     return json;
  23 |   }
  24 |
    at SystemUsersPage.goto (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\SystemUsersPage.ts:21:50)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\system-users.spec.ts:116:3
```

## TC-ADM-025: Admin deletes our ESS user

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T18:00:50.521Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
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
| Started (UTC), duration | 2026-10-31T18:00:50.521Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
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
| Started (UTC), duration | 2026-10-31T18:00:50.521Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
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

## TC-ADM-032: ESS session is denied the Admin users and job titles APIs

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T18:00:50.521Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | none |
| Annotations | serial:  |

**Expected (test design CSV):**

```
Neither request returns 200 with data. Status and message Need confirmation.
```

**Error:**

```
(no error message: see status reason)
```

## TC-ADM-034: ESS session cannot create a job title through the API

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T18:00:50.521Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | none |
| Annotations | serial:  |

**Expected (test design CSV):**

```
The POST is denied (status Needs confirmation; not 200). No job title <RUN>_EssWrite exists.
```

**Error:**

```
(no error message: see status reason)
```

## TC-ADM-041: Admin creates, renames and deletes a job title

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/10-job-title.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T17:56:41.722Z, 21 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-data-10-job-title-TC-3f3ec-mes-and-deletes-a-job-title-data/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-data-10-job-title-TC-3f3ec-mes-and-deletes-a-job-title-data/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
After save: <RUN>_JobTitle is listed with its description.
After rename: only <RUN>_JobTitle_Ed is listed.
After delete: it is no longer listed. The GET result Needs confirmation for a soft-deleted title.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() with timeout 10000ms
  - waiting for locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()


   at pages\ReferenceListPage.ts:14

  12 |     await this.page.goto(APP + this.e.listPath);
  13 |     await expect(this.page.getByRole('heading', { name: this.e.listHeading, exact: true }).first()).toBeVisible();
> 14 |     await expect(recordLabel(this.page).first()).toBeVisible();
     |                                                  ^
  15 |   }
  16 |
  17 |   async gotoAdd() {
    at ReferenceListPage.gotoList (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\ReferenceListPage.ts:14:50)
    at ReferenceListPage.isListed (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\ReferenceListPage.ts:52:5)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\10-job-title.spec.ts:20:10
```

## TC-ADM-140: Job title options in PIM, Recruitment, Performance and Directory match Admin's list

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/dependencies.spec.ts`, project `readonly` |
| Failing step | Performance Add KPI: Job Title |
| Started (UTC), duration | 2026-10-31T17:51:14.654Z, 28 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-readonly-dependencie-e8ced-irectory-match-Admin-s-list-readonly/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-readonly-dependencie-e8ced-irectory-match-Admin-s-list-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
Every dropdown offers exactly the Admin job titles.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first() with timeout 10000ms
  - waiting for getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first()


   at pages\DropdownProbe.ts:18

  16 |   async options(p: Place): Promise<string[]> {
  17 |     await this.page.goto(APP + p.path);
> 18 |     await expect(this.page.getByRole('heading', { name: p.heading, exact: true }).first()).toBeVisible();
     |                                                                                            ^
  19 |     await formReady(this.page);
  20 |     if (p.opener) { await p.opener(this.page).click(); await formReady(this.page); }
  21 |     return readOptions(this.page, p.label);
    at DropdownProbe.options (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\DropdownProbe.ts:18:92)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\dependencies.spec.ts:15:29
    at checkAll (C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\dependencies.spec.ts:14:5)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\dependencies.spec.ts:25:3
```

## TC-ADM-143: New, renamed and deleted job title is reflected in the other modules

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/10-job-title.spec.ts`, project `data` |
| Failing step | after create: Performance Add KPI Job Title |
| Started (UTC), duration | 2026-10-31T17:57:05.047Z, 67 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-data-10-job-title-TC-23389-lected-in-the-other-modules-data/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-data-10-job-title-TC-23389-lected-in-the-other-modules-data/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
After create: offered in all five. After rename: offered under the new name only. After delete: no longer offered.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first() with timeout 10000ms
  - waiting for getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first()


   at pages\DropdownProbe.ts:18

  16 |   async options(p: Place): Promise<string[]> {
  17 |     await this.page.goto(APP + p.path);
> 18 |     await expect(this.page.getByRole('heading', { name: p.heading, exact: true }).first()).toBeVisible();
     |                                                                                            ^
  19 |     await formReady(this.page);
  20 |     if (p.opener) { await p.opener(this.page).click(); await formReady(this.page); }
  21 |     return readOptions(this.page, p.label);
    at DropdownProbe.options (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\DropdownProbe.ts:18:92)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\DropdownProbe.ts:31:19
    at DropdownProbe.checkOffered (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\DropdownProbe.ts:30:7)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\10-job-title.spec.ts:42:3
```

## TC-ADM-144: New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/20-reference-propagation.spec.ts`, project `data` |
| Failing step | empStatus |
| Started (UTC), duration | 2026-10-31T17:58:15.744Z, 45 s |
| Previous result (M4 manual) | Failed |
| Possibly related known defect | DEF-001 (sub unit rename, open): a lead to verify, not a conclusion |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T173300Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/error-context.md`<br>trace: `test-results/20261031T173300Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
Each record is offered after create, offered under its new name after rename, and gone after delete.
```

**Error:**

```
Error: expect(locator).toBeVisible() failed

Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() with timeout 10000ms
  - waiting for locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()


   at pages\ReferenceListPage.ts:14

  12 |     await this.page.goto(APP + this.e.listPath);
  13 |     await expect(this.page.getByRole('heading', { name: this.e.listHeading, exact: true }).first()).toBeVisible();
> 14 |     await expect(recordLabel(this.page).first()).toBeVisible();
     |                                                  ^
  15 |   }
  16 |
  17 |   async gotoAdd() {
    at ReferenceListPage.gotoList (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\ReferenceListPage.ts:14:50)
    at ReferenceListPage.isListed (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\ReferenceListPage.ts:52:5)
    at ReferenceListPage.deleteByName (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\ReferenceListPage.ts:65:11)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\20-reference-propagation.spec.ts:29:7
```

## TC-ADM-148: Deleting our employee in PIM removes their system user from Admin

| Field | Value |
|---|---|
| Status | **Blocked** (prerequisite TC-ADM-012 failed in the serial chain) |
| Spec | `specs/data/30-ess-user-lifecycle.spec.ts`, project `data` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T18:00:50.522Z, 0 s |
| Previous result (M4 manual) | Passed |
| Possibly related known defect | none known |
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
