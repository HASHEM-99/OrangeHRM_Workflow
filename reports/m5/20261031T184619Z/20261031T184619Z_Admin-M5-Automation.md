# QA Execution Report — test-data/test-cases.csv — 28 UI cases selected for automation (D-049)

**Environment:** OrangeHRM OS 5.9 public demo (shared; resets about 00:00 and 12:00 UTC); Playwright Test 1.64.1 + Chromium 156.0.8078.4 (revision 1248); executed by Claude Code in IntelliJ IDEA (connection recorded in environment.json) &middot; https://opensource-demo.orangehrmlive.com/
**Supplier:** OrangeHRM OS 5.9 (API 2.8.0)  **Credentials Selector:** Admin (.env) + run-generated QA_AI_ users
**Started:** 2026-10-31T18:46:28.829Z
**Project Type:** UI
**Ended:** 2026-10-31T18:51:23.275Z
**Status:** COMPLETE
**Prior runs:** 20261031T173300Z, 20261031T182711Z, 20261031T190729Z, 20261031T192338Z, 20261031T214603Z, 20261031T214713Z, 20261031T214959Z, 20261101T091932Z, 20261101T092436Z

## Summary

- Test cases logged: 9 of 28 planned
- Passed: 6
- Failed: 3
- Blocked: 0
- Failed test cases: TC-NAV-002, TC-ADM-023, TC-ADM-144

## Test case results

### TC-NAV-002 — FAIL

- **Test Case:** Admin top menu lists every Admin page
- **Category:** Positive
- **Feature:** Navigation
- **Steps performed:** Open each top-menu dropdown in turn and read its items: User Management, Job, Organization, Qualifications, Configuration. Read the single items Nationalities and Corporate Branding.
- **Observed:** Failed: Error: expect(locator).toHaveCount(expected) failed Locator:  locator('.oxd-dropdown-menu') Expected: 0 Received: 1 Timeout:  10000ms Call log:
- **Expected:** User Management: Users.
Job: Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts.
Organization: General Information, Locations, Structure.
Qualifications: Skills, Education, Licenses, Languages, Memberships.
Nationalities and Corporate Branding are direct items.
Configuration: Email Configuration, Email Subscriptions, Localization, Language Packages, Modules, Social Media Authentication, Register OAuth Client, LDAP Configuration.
- **Actual:** Failed: Error: expect(locator).toHaveCount(expected) failed Locator:  locator('.oxd-dropdown-menu') Expected: 0 Received: 1 Timeout:  10000ms Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/navigation.spec.ts; Playwright run 20261031T184619Z; healing EXP-021 (**Unresolved**), EXP-025 (**Accepted.** It passes for the stated reason: the menus now close via an outside click, which the app supports, and the unchanged `toHaveCount(0)` guard confirms each one is closed before the next is read. Validation preserved (same assertions and expected values).) [TC-NAV-002 - final-screen](../../../evidence/m5/20261031T184619Z/TC-NAV-002-final-screen.png)

### TC-ADM-001 — PASS

- **Test Case:** System Users page shows its filters, columns and record count
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Open Admin &gt; User Management &gt; Users. Wait for the "System Users" heading. Read the filter area, the buttons, the column headers and the record label. Compare the record count with meta.total in the page's GET /api/v2/admin/users response.
- **Observed:** All assertions held.
- **Expected:** Filters: Username, User Role, Employee Name ("Type for hints..."), Status. Buttons: Reset, Search, Add.
Columns: Username, User Role, Employee Name, Status, Actions. Every row has the delete (trash) and edit (pencil) icons. Every row shows a selection checkbox except the logged-in user's own row, which is not selectable.
The label reads "(n) Records Found", where n equals meta.total.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T184619Z [TC-ADM-001 - final-screen](../../../evidence/m5/20261031T184619Z/TC-ADM-001-final-screen.png)

### TC-ADM-002 — PASS

- **Test Case:** Searching by an exact username returns only that user
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Type "Admin" in the Username filter. Click "Search".
- **Observed:** All assertions held.
- **Expected:** "(1) Record Found" is shown, with one row: Username "Admin", User Role "Admin".
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T184619Z [TC-ADM-002 - final-screen](../../../evidence/m5/20261031T184619Z/TC-ADM-002-final-screen.png)

### TC-ADM-009 — PASS

- **Test Case:** Add User form shows the six required fields
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Click "Add". Read the heading, the fields and the buttons. Click "Cancel".
- **Observed:** All assertions held.
- **Expected:** URL /web/index.php/admin/saveSystemUser, heading "Add User".
Fields: User Role*, Employee Name*, Status*, Username*, Password*, Confirm Password*.
Buttons: Cancel, Save. Cancel returns to System Users.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T184619Z [TC-ADM-009 - final-screen](../../../evidence/m5/20261031T184619Z/TC-ADM-009-final-screen.png)

### TC-ADM-023 — FAIL

- **Test Case:** Saving an empty Add User form flags every required field
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Click "Save" without entering anything. Read the messages under each field. Open System Users and confirm the user count is unchanged.
- **Observed:** Failed: Error: Confirm Password: &lt;REDACTED&gt; expect(locator).toHaveText(expected) failed Locator:  locator('.oxd-input-group').filter({ has: locator('label').filter({ hasText: /^Confirm Password\*?$/ }) }).locator('.oxd-input-field-error-message') Expected: "Required" Received: "Passwords do not match" Timeout:  10000ms
- **Expected:** The form stays open. "Required" appears under User Role, Employee Name, Status, Username, Password and Confirm Password. No user is created.
- **Actual:** Failed: Error: Confirm Password: &lt;REDACTED&gt; expect(locator).toHaveText(expected) failed Locator:  locator('.oxd-input-group').filter({ has: locator('label').filter({ hasText: /^Confirm Password\*?$/ }) }).locator('.oxd-input-field-error-message') Expected: "Required" Received: "Passwords do not match" Timeout:  10000ms
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T184619Z; healing EXP-022 (**Referred to reviewer (Q-031); test not changed**) [TC-ADM-023 - final-screen](../../../evidence/m5/20261031T184619Z/TC-ADM-023-final-screen.png)

### TC-ADM-041 — PASS

- **Test Case:** Admin creates, renames and deletes a job title
- **Category:** Positive
- **Feature:** Job
- **Steps performed:** Click "Add" on Job Titles, enter the title and description, click "Save". Edit the new title, rename it to &lt;RUN&gt;_JobTitle_Ed and save. Delete it from the list and confirm. GET /api/v2/admin/job-titles/{id} with the id captured at creation.
- **Observed:** GET /admin/job-titles/34 after the (soft) delete: HTTP 200; GET /admin/job-titles/34 after the (soft) delete: HTTP 200
- **Expected:** After save: &lt;RUN&gt;_JobTitle is listed with its description.
After rename: only &lt;RUN&gt;_JobTitle_Ed is listed.
After delete: it is no longer listed. The GET result Needs confirmation for a soft-deleted title.
- **Actual:** All assertions held. Recorded only (Needs confirmation, Q-026): GET /admin/job-titles/34 after the (soft) delete: HTTP 200; GET /admin/job-titles/34 after the (soft) delete: HTTP 200
- **Status:** PASS
- **Evidence:** Spec specs/data/10-job-title.spec.ts; Playwright run 20261031T184619Z [TC-ADM-041 - final-screen](../../../evidence/m5/20261031T184619Z/TC-ADM-041-final-screen.png)

### TC-ADM-140 — PASS

- **Test Case:** Job title options in PIM, Recruitment, Performance and Directory match Admin's list
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** PIM Employee List filter: Job Title → Job tab (employee 104): Job Title → Recruitment Add Vacancy: Job Title → Performance Add KPI: Job Title → Directory filter: Job Title
- **Observed:** All assertions held.
- **Expected:** Every dropdown offers exactly the Admin job titles.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/dependencies.spec.ts; Playwright run 20261031T184619Z [TC-ADM-140 - final-screen](../../../evidence/m5/20261031T184619Z/TC-ADM-140-final-screen.png)

### TC-ADM-143 — PASS

- **Test Case:** New, renamed and deleted job title is reflected in the other modules
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** after create: PIM Employee List filter Job Title → after create: Job tab (employee 104) Job Title → after create: Recruitment Add Vacancy Job Title → after create: Performance Add KPI Job Title → after create: Directory filter Job Title → after rename: PIM Employee List filter Job Title → after rename: Job tab (employee 104) Job Title → after rename: Recruitment Add Vacancy Job Title → after rename: Performance Add KPI Job Title → after rename: Directory filter Job Title → after delete: PIM Employee List filter Job Title → after delete: Job tab (employee 104) Job Title → after delete: Recruitment Add Vacancy Job Title → after delete: Performance Add KPI Job Title → after delete: Directory filter Job Title
- **Observed:** All assertions held.
- **Expected:** After create: offered in all five. After rename: offered under the new name only. After delete: no longer offered.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/data/10-job-title.spec.ts; Playwright run 20261031T184619Z [TC-ADM-143 - final-screen](../../../evidence/m5/20261031T184619Z/TC-ADM-143-final-screen.png)

### TC-ADM-144 — FAIL

- **Test Case:** New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** empStatus → jobCat → location → subunit
- **Observed:** Failed: Error: sub unit renamed (dialog stayed in its loading state; known lead: DEF-001) expect(received).toBe(expected) // Object.is equality Expected: "QA_AI_1031a_Unit_Ed" Received: "QA_AI_1031a_Unit"   46 |   47 |     const closed = await org.rename(name, renamed);
- **Expected:** Each record is offered after create, offered under its new name after rename, and gone after delete.
- **Actual:** Failed: Error: sub unit renamed (dialog stayed in its loading state; known lead: DEF-001) expect(received).toBe(expected) // Object.is equality Expected: "QA_AI_1031a_Unit_Ed" Received: "QA_AI_1031a_Unit"   46 |   47 |     const closed = await org.rename(name, renamed);
- **Status:** FAIL
- **Evidence:** Spec specs/data/20-reference-propagation.spec.ts; Playwright run 20261031T184619Z; healing EXP-027 (**Accepted** (classification only; test intentionally left failing, no code change)) [TC-ADM-144 - final-screen](../../../evidence/m5/20261031T184619Z/TC-ADM-144-final-screen.png)

## Findings

### Defects

- **[TC-ADM-144] DEF-001 (new) &mdash; Renaming a sub unit that was created without Unit Id and Description never saves, and the dialog hangs** Field: ``. Expected: . **Impact:**  Evidence: docs/defects.md; healing EXP-027 (**Accepted** (classification only; test intentionally left failing, no code change))

## Proposed requirement (PRD) updates

No PRD updates proposed in this run.

## Cleanup / follow-up

Nothing left needing cleanup.

