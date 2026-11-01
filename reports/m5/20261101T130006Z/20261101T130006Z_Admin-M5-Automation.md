# QA Execution Report — test-data/test-cases.csv — 28 UI cases selected for automation (D-049)

**Environment:** OrangeHRM OS 5.9 public demo (shared; resets about 00:00 and 12:00 UTC); Playwright Test 1.64.1 + Chromium 156.0.8078.4 (revision 1248); executed by Claude Code in IntelliJ IDEA (connection recorded in environment.json) &middot; https://opensource-demo.orangehrmlive.com/
**Supplier:** OrangeHRM OS 5.9 (API 2.8.0)  **Credentials Selector:** Admin (.env) + run-generated QA_AI_ users
**Started:** 2026-11-01T13:00:09.727Z
**Project Type:** UI
**Ended:** 2026-11-01T13:01:31.584Z
**Status:** COMPLETE
**Prior runs:** 20261031T173300Z, 20261031T182711Z, 20261031T184619Z, 20261031T190729Z, 20261031T192338Z, 20261031T214603Z, 20261031T214713Z, 20261031T214959Z, 20261101T091932Z, 20261101T092436Z, 20261101T123748Z

## Summary

- Test cases logged: 3 of 28 planned
- Passed: 3
- Failed: 0
- Blocked: 0

## Test case results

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
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261101T130006Z [TC-ADM-001 - final-screen](../../../evidence/m5/20261101T130006Z/TC-ADM-001-final-screen.png)

### TC-ADM-002 — PASS

- **Test Case:** Searching by an exact username returns only that user
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Type "Admin" in the Username filter. Click "Search".
- **Observed:** All assertions held.
- **Expected:** "(1) Record Found" is shown, with one row: Username "Admin", User Role "Admin".
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261101T130006Z [TC-ADM-002 - final-screen](../../../evidence/m5/20261101T130006Z/TC-ADM-002-final-screen.png)

### TC-ADM-143 — PASS

- **Test Case:** New, renamed and deleted job title is reflected in the other modules
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** after create: PIM Employee List filter Job Title → after create: Job tab (employee 104) Job Title → after create: Recruitment Add Vacancy Job Title → after create: Performance Add KPI Job Title → after create: Directory filter Job Title → after rename: PIM Employee List filter Job Title → after rename: Job tab (employee 104) Job Title → after rename: Recruitment Add Vacancy Job Title → after rename: Performance Add KPI Job Title → after rename: Directory filter Job Title → after delete: PIM Employee List filter Job Title → after delete: Job tab (employee 104) Job Title → after delete: Recruitment Add Vacancy Job Title → after delete: Performance Add KPI Job Title → after delete: Directory filter Job Title
- **Observed:** All assertions held.
- **Expected:** After create: offered in all five. After rename: offered under the new name only. After delete: no longer offered.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/data/10-job-title.spec.ts; Playwright run 20261101T130006Z [TC-ADM-143 - final-screen](../../../evidence/m5/20261101T130006Z/TC-ADM-143-final-screen.png)

## Findings

No findings logged yet.

## Proposed requirement (PRD) updates

No PRD updates proposed in this run.

## Cleanup / follow-up

Nothing left needing cleanup.

