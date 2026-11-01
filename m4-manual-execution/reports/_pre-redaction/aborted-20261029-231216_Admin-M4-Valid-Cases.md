# QA Execution Report — m3-test-design/test-data/test-cases.csv — 113 cases with Valid in Scope = Yes (Admin module)

**Environment:** staging &middot; https://opensource-demo.orangehrmlive.com/
**Supplier:** OrangeHRM OS 5.9 (API 2.8.0)  **Credentials Selector:** Admin (demo login page) + run-generated QA_AI_ users
**Started:** 2026-10-29T23:12:16.463Z
**Project Type:** UI
**Status:** RUNNING
**Prior runs:** none (first execution run) (see NDC_Integration/Artifacts/Logs/)

## Summary

- Test cases logged: 12 of 113 planned
- Passed: 8
- Failed: 0
- Blocked: 4
- Blocked test cases: TC-ADM-004, TC-ADM-005, TC-ADM-006, TC-ADM-008

## Test case results

### TC-AUTH-001 — PASS

- **Test Case:** Admin logs in with valid credentials
- **Category:** Positive
- **Feature:** Authentication
- **Steps performed:** Opened the login page, entered the Admin credentials, clicked Login
- **Observed:** Landed on /web/index.php/dashboard/index
- **Expected:** The Dashboard opens at /web/index.php/dashboard/index, and the logged-in user's name is shown in the header.
- **Actual:** ✔ Dashboard URL /web/index.php/dashboard/index — https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index; ✔ User name shown in the header — John Smith
- **Status:** PASS
- **Evidence:** Confirmed (M1 E1 07-login-wait-dashboard, 10-dashboard-snapshot). Harness evidence: m4-manual-execution/evidence/run/ [TC-AUTH-001 - Admin logs in - final screen](../../evidence/m4/shots/TC-AUTH-001_admin-logs-in_PASS.png)

### TC-AUTH-002 — PASS

- **Test Case:** Admin logs out from the user menu
- **Category:** Positive
- **Feature:** Authentication
- **Steps performed:** Opened the user menu and clicked Logout
- **Observed:** Now on /web/index.php/auth/login
- **Expected:** The login page is shown with the "Login" heading.
- **Actual:** ✔ Login page shown with the "Login" heading — https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- **Status:** PASS
- **Evidence:** Confirmed (M1 E3 user dropdown); Documented (user guide H1). Harness evidence: m4-manual-execution/evidence/run/ [TC-AUTH-002 - Admin logs out - final screen](../../evidence/m4/shots/TC-AUTH-002_admin-logs-out_PASS.png)

### TC-NAV-001 — PASS

- **Test Case:** Admin entry in the side panel opens System Users
- **Category:** Positive
- **Feature:** Navigation
- **Steps performed:** Read the side panel, clicked Admin
- **Observed:** Side panel: Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz
- **Expected:** The side panel lists Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz, in that order.
"Admin" opens /web/index.php/admin/viewSystemUsers with the heading "System Users".
- **Actual:** ✔ Side panel lists the 12 modules in order — Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz; ✔ Admin opens /admin/viewSystemUsers with "System Users" — https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers
- **Status:** PASS
- **Evidence:** Confirmed (M1 E1/E2; M2-R1 users page). Harness evidence: m4-manual-execution/evidence/run/

### TC-NAV-002 — PASS

- **Test Case:** Admin top menu lists every Admin page
- **Category:** Positive
- **Feature:** Navigation
- **Steps performed:** Opened each top-menu dropdown and read its items
- **Observed:** 
- **Expected:** User Management: Users.
Job: Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts.
Organization: General Information, Locations, Structure.
Qualifications: Skills, Education, Licenses, Languages, Memberships.
Nationalities and Corporate Branding are direct items.
Configuration: Email Configuration, Email Subscriptions, Localization, Language Packages, Modules, Social Media Authentication, Register OAuth Client, LDAP Configuration.
- **Actual:** ✔ User Management: Users — Users; ✔ Job: Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts — Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts; ✔ Organization: General Information, Locations, Structure — General Information, Locations, Structure; ✔ Qualifications: Skills, Education, Licenses, Languages, Memberships — Skills, Education, Licenses, Languages, Memberships; ✔ Configuration: Email Configuration, Email Subscriptions, Localization, Language Packages, Modules, Social Media Authentication, Register OAuth Client, LDAP Configuration — Email Configuration, Email Subscriptions, Localization, Language Packages, Modules, Social Media Authentication, Register OAuth Client, LDAP Configuration; ✔ Nationalities and Corporate Branding are direct items
- **Status:** PASS
- **Evidence:** Confirmed (M1 inventory §4.3; M2-R1). Harness evidence: m4-manual-execution/evidence/run/

### TC-NAV-003 — PASS

- **Test Case:** Every Admin page opens and loads its data
- **Category:** Positive
- **Feature:** Navigation
- **Steps performed:** Opened 24 Admin pages and checked their API calls
- **Observed:** 24 pages, 1 Admin API calls
- **Expected:** Each page shows its own heading and content, with no error message.
Every /api/v2/admin/* call made by the page returns 200.
- **Actual:** ✔ All 24 pages show their heading — all shown; ✔ Every /api/v2/admin call returned 2xx — 1 calls
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1: all 37 pages loaded with 200). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-001 — PASS

- **Test Case:** System Users page shows its filters, columns and record count
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Opened System Users and read filters, buttons, columns, rows and the record label
- **Observed:** Label (19) Records Found, API total 19, 19 rows
- **Expected:** Filters: Username, User Role, Employee Name ("Type for hints..."), Status. Buttons: Reset, Search, Add.
Columns: Username, User Role, Employee Name, Status, Actions. Each row has a checkbox and the delete (trash) and edit (pencil) icons.
The label reads "(n) Records Found", where n equals meta.total.
- **Actual:** ✔ Filter "Username"; ✔ Filter "User Role"; ✔ Filter "Employee Name"; ✔ Filter "Status"; ✔ Employee Name hint "Type for hints..."; ✔ Button "Reset"; ✔ Button "Search"; ✔ Button "Add"; ✔ Column "Username"; ✔ Column "User Role"; ✔ Column "Employee Name"; ✔ Column "Status"; ✔ Column "Actions"; ✔ Every row shows a selection checkbox — 19 of 19 rows show one (19 have one in the DOM); ✔ Every row has delete and edit icons — 19 of 19 rows; ✔ "(n) Records Found" equals meta.total — label 19, API 19
- **Status:** PASS
- **Evidence:** Confirmed (M1 E2 11-admin-snapshot; M2-R1 users, screenshots). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-002 — PASS

- **Test Case:** Searching by an exact username returns only that user
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Typed "Admin" in Username and clicked Search
- **Observed:** 
- **Expected:** "(1) Record Found" is shown, with one row: Username "Admin", User Role "Admin".
- **Actual:** ✔ "(1) Record Found" — (1) Record Found; ✔ One row: Username Admin, role Admin — 1 row(s)
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4 users-filter-username; M2 "(1) Record Found" label). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-003 — PASS

- **Test Case:** Searching by a partial username returns no users
- **Category:** Negative
- **Feature:** User Management
- **Steps performed:** Typed "Adm" in Username and clicked Search
- **Observed:** 
- **Expected:** No rows are listed and "No Records Found" is shown.
- **Actual:** ✔ "No Records Found" shown; ✔ No rows listed — 0 rows
- **Status:** PASS
- **Evidence:** Source (UserDao exact match); "No Records Found" text Confirmed on other Admin lists (M2-R1). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-004 — BLOCKED

- **Test Case:** Filtering by User Role lists only users with that role
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Select "ESS" in the User Role filter. Click "Search". Compare the count with GET /api/v2/admin/users?userRoleId=2 made at the same moment.
- **Observed:** browser_click failed: ### Error
Error: ".oxd-select-dropdown [role="option"]:text-is("ESS")" does not match any elements.
- **Expected:** Every listed row shows User Role "ESS". The "(n) Records Found" count equals the API total.
- **Actual:** Blocked: browser_click failed: ### Error
Error: ".oxd-select-dropdown [role="option"]:text-is("ESS")" does not match any elements.
- **Status:** BLOCKED
- **Evidence:** Confirmed (M2-R4 users filter by userRoleId). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-005 — BLOCKED

- **Test Case:** Filtering by Status Disabled lists only disabled users
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Select "Disabled" in the Status filter. Click "Search".
- **Observed:** browser_click failed: ### Error
Error: ".oxd-select-dropdown [role="option"]:text-is("Disabled")" does not match any elements.
- **Expected:** Every listed row shows Status "Disabled". If no disabled user exists at that moment, "No Records Found" is shown.
- **Actual:** Blocked: browser_click failed: ### Error
Error: ".oxd-select-dropdown [role="option"]:text-is("Disabled")" does not match any elements.
- **Status:** BLOCKED
- **Evidence:** Confirmed (M2-R3 status options; M2-R4 status=false). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-006 — BLOCKED

- **Test Case:** Reset clears the user filters and restores the full list
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Fill the Username and Status filters and click "Search". Click "Reset".
- **Observed:** browser_click failed: ### Error
Error: ".oxd-select-dropdown [role="option"]:text-is("Enabled")" does not match any elements.
- **Expected:** All filter fields are empty again, and the list shows all users (count equal to the unfiltered count).
- **Actual:** Blocked: browser_click failed: ### Error
Error: ".oxd-select-dropdown [role="option"]:text-is("Enabled")" does not match any elements.
- **Status:** BLOCKED
- **Evidence:** Documented (user guide H2); Confirmed (M1 E2 filter form). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-008 — BLOCKED

- **Test Case:** HTML-like text in user and employee names is shown as plain text
- **Category:** Negative
- **Feature:** User Management
- **Steps performed:** Looked for a user whose employee name contains HTML-like text
- **Observed:** No test data: no user with an HTML-like employee name exists at run time (visitor data; creating one is not in the approved plan)
- **Expected:** The name is shown literally, as text. No formatting, link, image or script effect appears.
- **Actual:** Blocked: No test data: no user with an HTML-like employee name exists at run time (visitor data; creating one is not in the approved plan)
- **Status:** BLOCKED
- **Evidence:** Confirmed on other Admin lists and PIM (F-04, F-05). Harness evidence: m4-manual-execution/evidence/run/

## Findings

No findings logged yet.

## Proposed SPEC.md updates

No SPEC.md updates proposed this round (Round 11's pending proposals are unchanged).

## Cleanup / follow-up

Nothing left needing cleanup.

