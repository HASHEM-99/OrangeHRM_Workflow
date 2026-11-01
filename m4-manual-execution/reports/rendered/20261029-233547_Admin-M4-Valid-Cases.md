# QA Execution Report — m3-test-design/test-data/test-cases.csv — 113 cases with Valid in Scope = Yes (Admin module)

**Environment:** OrangeHRM OS 5.9 public demo (shared; resets about 00:00 and 12:00 UTC), Chrome via Playwright MCP 0.0.83 &middot; https://opensource-demo.orangehrmlive.com/
**Supplier:** OrangeHRM OS 5.9 (API 2.8.0)  **Credentials Selector:** Admin (demo login page) + run-generated QA_AI_ users
**Started:** 2026-10-29T23:35:47.877Z
**Project Type:** Mixed (67 UI, 12 API)
**Ended:** 2026-10-29T23:58:43.306Z
**Status:** INTERRUPTED (after TC-ADM-060)
**Execution Duration:** 22m 55s ([View Time Breakdown](20261029-233547_Admin-M4-Valid-Cases_TimeBreakdown.html))
**Prior runs:** none (first execution run) — index: m4-manual-execution/reports/index.html

## Summary

- Test cases logged: 79 of 113 planned
- Passed: 73
- Failed: 3
- Blocked: 3
- Failed test cases: TC-ADM-001, TC-ADM-083, TC-API-002
- Blocked test cases: TC-ADM-008, TC-ADM-041, TC-ADM-060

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
- **Evidence:** Confirmed (M1 E3 user dropdown); Documented (user guide H1). Harness evidence: m4-manual-execution/evidence/run/ [TC-AUTH-002 - Admin logs out - final screen](../../evidence/m4/shots/TC-AUTH-002_admin-logs-out_PASS.redacted.png)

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

### TC-ADM-001 — FAIL

- **Test Case:** System Users page shows its filters, columns and record count
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Opened System Users and read filters, buttons, columns, rows and the record label
- **Observed:** Label (19) Records Found, API total 19, 19 rows
- **Expected:** Filters: Username, User Role, Employee Name ("Type for hints..."), Status. Buttons: Reset, Search, Add.
Columns: Username, User Role, Employee Name, Status, Actions. Each row has a checkbox and the delete (trash) and edit (pencil) icons.
The label reads "(n) Records Found", where n equals meta.total.
- **Actual:** ✔ Filter "Username"; ✔ Filter "User Role"; ✔ Filter "Employee Name"; ✔ Filter "Status"; ✔ Employee Name hint "Type for hints..."; ✔ Button "Reset"; ✔ Button "Search"; ✔ Button "Add"; ✔ Column "Username"; ✔ Column "User Role"; ✔ Column "Employee Name"; ✔ Column "Status"; ✔ Column "Actions"; ✘ Every row shows a selection checkbox — 18 of 19 rows show one; not shown on: Admin (19 have one in the DOM); ✔ Every row has delete and edit icons — 19 of 19 rows; ✔ "(n) Records Found" equals meta.total — label 19, API 19
- **Status:** FAIL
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

### TC-ADM-004 — PASS

- **Test Case:** Filtering by User Role lists only users with that role
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Selected User Role ESS and clicked Search
- **Observed:** 
- **Expected:** Every listed row shows User Role "ESS". The "(n) Records Found" count equals the API total.
- **Actual:** ✔ Every listed row shows role ESS — 17 of 17; ✔ Count equals the API total for userRoleId=2 — label 17, API 17
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4 users filter by userRoleId). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-005 — PASS

- **Test Case:** Filtering by Status Disabled lists only disabled users
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Selected Status Disabled and clicked Search
- **Observed:** 
- **Expected:** Every listed row shows Status "Disabled". If no disabled user exists at that moment, "No Records Found" is shown.
- **Actual:** ✔ Only Disabled rows, or "No Records Found" — 1 of 1
- **Status:** PASS
- **Evidence:** Confirmed (M2-R3 status options; M2-R4 status=false). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-006 — PASS

- **Test Case:** Reset clears the user filters and restores the full list
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Filled Username and Status, searched, then clicked Reset
- **Observed:** 
- **Expected:** All filter fields are empty again, and the list shows all users (count equal to the unfiltered count).
- **Actual:** ✔ Username filter empty — ### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/adm; ✔ Status back to "-- Select --"; ✔ Full list restored — before 19, after 19
- **Status:** PASS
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

### TC-ADM-007 — PASS

- **Test Case:** User Role options are limited to Admin and ESS
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Opened the User Role dropdown on the filter and on Add User
- **Observed:** 
- **Expected:** Both dropdowns offer only "Admin" and "ESS" (besides the "-- Select --" placeholder). Supervisor is not offered.
- **Actual:** ✔ Filter offers only Admin and ESS — Admin, ESS; ✔ Add User offers only Admin and ESS — Admin, ESS
- **Status:** PASS
- **Evidence:** Confirmed (M2-R3 role options); Source (DS §2.1 computed roles). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-009 — PASS

- **Test Case:** Add User form shows the six required fields
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Clicked Add, read the form, clicked Cancel
- **Observed:** 
- **Expected:** URL /web/index.php/admin/saveSystemUser, heading "Add User".
Fields: User Role*, Employee Name*, Status*, Username*, Password*, Confirm Password*.
Buttons: Cancel, Save. Cancel returns to System Users.
- **Actual:** ✔ URL /admin/saveSystemUser — https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser; ✔ Field User Role*; ✔ Field Employee Name*; ✔ Field Status*; ✔ Field Username*; ✔ Field Password*; ✔ Field Confirm Password*; ✔ Buttons Cancel and Save; ✔ Cancel returns to System Users
- **Status:** PASS
- **Evidence:** Confirmed (M1 E4 add-user snapshot; M2-R1). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-010 — PASS

- **Test Case:** Username shorter than 5 characters is rejected
- **Category:** Boundary
- **Feature:** User Management
- **Steps performed:** Typed "abcd" in Username → Typed "qaaib" in Username
- **Observed:** Form left without saving
- **Expected:** "abcd": "Should be at least 5 characters" under Username.
"qaaib": no message.
- **Actual:** ✔ "abcd": "Should be at least 5 characters" shown — shown; ✔ "qaaib": no "Should be at least" message — no message
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 user-username-4chars, user-username-5chars). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-011 — PASS

- **Test Case:** Username longer than 40 characters is rejected
- **Category:** Boundary
- **Feature:** User Management
- **Steps performed:** Typed 40 characters in Username → Typed 41 characters in Username
- **Observed:** Form left without saving
- **Expected:** 40 characters: no message.
41 characters: "Should not exceed 40 characters".
- **Actual:** ✔ 40 characters: no "Should not exceed" message — no message; ✔ 41 characters: "Should not exceed 40 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 user-username-40chars, user-username-41chars). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-013 — PASS

- **Test Case:** Existing username is flagged whatever its letter case
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Typed "Admin" in Username → Typed "admin" in Username
- **Observed:** Form left without saving
- **Expected:** Both values show "Already exists" under Username.
- **Actual:** ✔ "Admin": "Already exists" shown — shown; ✔ "admin": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed for "Admin" (M2-R2 user-username-existing); "admin" Confirmed through the API the form uses (M2-R4, F-07). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-015 — PASS

- **Test Case:** Password shorter than 7 characters is rejected by the form
- **Category:** Boundary
- **Feature:** User Management
- **Steps performed:** Typed "Abcde1" in Password → Typed "Abcdef1" in Password
- **Observed:** Form left without saving
- **Expected:** 6 characters: "Should have at least 7 characters".
7 characters: no length message.
- **Actual:** ✔ "Abcde1": "Should have at least 7 characters" shown — shown; ✔ "Abcdef1": no "Should have at least" message — no message
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 user-password-short shows the 7-character rule); the exact 6/7 boundary was not typed in M2. Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-016 — PASS

- **Test Case:** Password without a number is rejected by the form
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Typed "abcdefgh" in Password
- **Observed:** Form left without saving
- **Expected:** "Your password must contain minimum 1 number" under Password.
- **Actual:** ✔ "abcdefgh": "Your password must contain minimum 1 number" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 user-password-lower8). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-017 — PASS

- **Test Case:** Password containing a space is rejected by the form
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Typed "Abc def1!x" in Password
- **Observed:** Form left without saving
- **Expected:** "Your password should not contain spaces" under Password.
- **Actual:** ✔ "Abc def1!x": "Your password should not contain spaces" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 user-password-space). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-018 — PASS

- **Test Case:** Password longer than 64 characters is rejected by the form
- **Category:** Boundary
- **Feature:** User Management
- **Steps performed:** Typed 64 characters in Password → Typed 65 characters in Password
- **Observed:** Form left without saving
- **Expected:** 64 characters: no length message.
65 characters: "Should not exceed 64 characters".
- **Actual:** ✔ 64 characters: no "Should not exceed" message — no message; ✔ 65 characters: "Should not exceed 64 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed for 65 (M2-R2 user-password-65chars); Source for 64 (API ≤64). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-019 — PASS

- **Test Case:** Confirm Password must match Password
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Typed a password and a different confirmation
- **Observed:** 
- **Expected:** "Passwords do not match" under Confirm Password.
- **Actual:** ✔ "Passwords do not match" under Confirm Password
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 user-password-mismatch). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-022 — PASS

- **Test Case:** Employee Name that matches no employee is rejected
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Typed "zzqqxxnomatch" in Employee Name
- **Observed:** Form left without saving
- **Expected:** "Invalid" under Employee Name.
- **Actual:** ✔ "zzqqxxnomatch": "Invalid" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 user-employee-nomatch). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-023 — PASS

- **Test Case:** Saving an empty Add User form flags every required field
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Clicked Save on the empty Add User form
- **Observed:** 
- **Expected:** The form stays open. "Required" appears under User Role, Employee Name, Status, Username, Password and Confirm Password. No user is created.
- **Actual:** ✔ Form stays open; ✔ "Required" under all six fields — 6 "Required" messages
- **Status:** PASS
- **Evidence:** Confirmed for Username ("Required", M2-R2); Source for the other five (all six are required, PRD REQ-ADM-004). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-110 — PASS

- **Test Case:** Saving a reference data form with an empty name is blocked
- **Category:** Validation
- **Feature:** Reference Data
- **Steps performed:** Clicked Save on twelve empty Add forms
- **Observed:** 
- **Expected:** The form stays open and no record is created. "Required" appears under each empty required field.
- **Actual:** ✔ Job Title: blocked with "Required" — stayed; 2 Required; ✔ Pay Grade: blocked with "Required" — stayed; 2 Required; ✔ Employment Status: blocked with "Required" — stayed; 2 Required; ✔ Job Category: blocked with "Required" — stayed; 2 Required; ✔ Work Shift: blocked with "Required" — stayed; 2 Required; ✔ Location: blocked with "Required" — stayed; 3 Required; ✔ Skill: blocked with "Required" — stayed; 2 Required; ✔ Education: blocked with "Required" — stayed; 2 Required; ✔ License: blocked with "Required" — stayed; 2 Required; ✔ Language: blocked with "Required" — stayed; 2 Required; ✔ Membership: blocked with "Required" — stayed; 2 Required; ✔ Nationality: blocked with "Required" — stayed; 2 Required
- **Status:** PASS
- **Evidence:** Source (required rules; fields marked *, M2-R1); "Required" Confirmed on Language and Username only (M2-R2, F-12). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-040 — PASS

- **Test Case:** Job Titles list shows its columns and sorts by title
- **Category:** Positive
- **Feature:** Job
- **Steps performed:** Read the columns, sorted Job Titles descending then ascending
- **Observed:** 
- **Expected:** Columns: Job Titles, Job Description, Actions. The list re-orders by title in the chosen direction.
- **Actual:** ✔ Column "Job Titles"; ✔ Column "Job Description"; ✔ Column "Actions"; ✔ Descending puts the API's last title first — first row "woho7", API DESC first "woho7"; ✔ Ascending puts the API's first title first — first row "Account Assistant", API ASC first "Account Assistant"
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1 job-titles; M2-R4 sort by jt.jobTitleName). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-042 — PASS

- **Test Case:** Job title longer than 100 characters is rejected
- **Category:** Boundary
- **Feature:** Job
- **Steps performed:** Typed 100 characters in Job Title → Typed 101 characters in Job Title
- **Observed:** Form left without saving
- **Expected:** 100: no message. 101: "Should not exceed 100 characters".
- **Actual:** ✔ 100 characters: no "Should not exceed" message — no message; ✔ 101 characters: "Should not exceed 100 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed for 101 (M2-R2 jobtitle-101chars); Source for 100. Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-043 — PASS

- **Test Case:** Job description and note longer than 400 characters are rejected
- **Category:** Boundary
- **Feature:** Job
- **Steps performed:** Typed 401 characters in Job Description → Typed 401 characters in Note
- **Observed:** 
- **Expected:** Both fields show "Should not exceed 400 characters".
- **Actual:** ✔ Job Description: "Should not exceed 400 characters"; ✔ Note: "Should not exceed 400 characters"
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 jobtitle-desc-401chars, jobtitle-note-401chars). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-044 — PASS

- **Test Case:** Existing job title is flagged as already existing
- **Category:** Validation
- **Feature:** Job
- **Steps performed:** Typed "Account Assistant" in Job Title
- **Observed:** Form left without saving
- **Expected:** "Already exists" under Job Title.
- **Actual:** ✔ "Account Assistant": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 jobtitle-existing). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-061 — PASS

- **Test Case:** Employment status name: 50 characters accepted, 51 rejected
- **Category:** Boundary
- **Feature:** Job
- **Steps performed:** Typed 50 characters in Name → Typed 51 characters in Name
- **Observed:** Form left without saving
- **Expected:** 50: no message. 51: "Should not exceed 50 characters".
- **Actual:** ✔ 50 characters: no "Should not exceed" message — no message; ✔ 51 characters: "Should not exceed 50 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 empstatus-at-50, empstatus-over-50). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-062 — PASS

- **Test Case:** Existing employment status is flagged as already existing
- **Category:** Validation
- **Feature:** Job
- **Steps performed:** Typed "Freelance" in Name
- **Observed:** Form left without saving
- **Expected:** "Already exists" under Name.
- **Actual:** ✔ "Freelance": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 empstatus-existing). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-064 — PASS

- **Test Case:** Job category name: 50 characters accepted, 51 rejected
- **Category:** Boundary
- **Feature:** Job
- **Steps performed:** Typed 50 characters in Name → Typed 51 characters in Name
- **Observed:** Form left without saving
- **Expected:** 50: no message. 51: "Should not exceed 50 characters".
- **Actual:** ✔ 50 characters: no "Should not exceed" message — no message; ✔ 51 characters: "Should not exceed 50 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 jobcategory-at-50, jobcategory-over-50). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-065 — PASS

- **Test Case:** Existing job category is flagged as already existing
- **Category:** Validation
- **Feature:** Job
- **Steps performed:** Typed "Administrator" in Name
- **Observed:** Form left without saving
- **Expected:** "Already exists" under Name.
- **Actual:** ✔ "Administrator": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 jobcategory-existing). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-067 — PASS

- **Test Case:** Work shift name: 50 characters accepted, 51 rejected
- **Category:** Boundary
- **Feature:** Job
- **Steps performed:** Typed 50 characters in Shift Name → Typed 51 characters in Shift Name
- **Observed:** Form left without saving
- **Expected:** 50: no message. 51: "Should not exceed 50 characters".
- **Actual:** ✔ 50 characters: no "Should not exceed" message — no message; ✔ 51 characters: "Should not exceed 50 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 workshift-at-50, workshift-over-50). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-068 — PASS

- **Test Case:** Existing work shift name is flagged as already existing
- **Category:** Validation
- **Feature:** Job
- **Steps performed:** Typed "General" in Shift Name
- **Observed:** Form left without saving
- **Expected:** "Already exists" under Shift Name.
- **Actual:** ✔ "General": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 workshift-existing). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-070 — PASS

- **Test Case:** General Information shows the organization details as read-only until edit is switched on
- **Category:** Positive
- **Feature:** Organization
- **Steps performed:** Opened General Information and read the fields (Edit switch not touched)
- **Observed:** 
- **Expected:** Fields: Organization Name*, Number of Employees, Registration Number, Tax ID, Phone, Fax, Email, Address Street 1/2, City, State/Province, Zip/Postal Code, Country, Notes. The fields can't be typed in until the Edit toggle is on. Number of Employees is read-only.
- **Actual:** ✔ Field "Organization Name"; ✔ Field "Number of Employees"; ✔ Field "Registration Number"; ✔ Field "Tax ID"; ✔ Field "Phone"; ✔ Field "Fax"; ✔ Field "Email"; ✔ Field "Address Street 1"; ✔ Field "Address Street 2"; ✔ Field "City"; ✔ Field "State/Province"; ✔ Field "Zip/Postal Code"; ✔ Field "Country"; ✔ Field "Notes"; ✔ Fields cannot be typed in until Edit is on — 12 disabled textboxes; Edit switch off
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1 org-general, findings §2). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-074 — PASS

- **Test Case:** Locations list filters by name, city and country
- **Category:** Positive
- **Feature:** Organization
- **Steps performed:** Filtered by name, city and country of "Canadian Regional HQ"
- **Observed:** 
- **Expected:** Each search lists only locations matching the filter, including the chosen one.
- **Actual:** ✔ Name filter lists the matching locations — 1 rows, API 1; ✔ City filter lists the matching locations — 1 rows, API 1; ✔ Country filter lists the matching locations — 1 rows, API 1
- **Status:** PASS
- **Evidence:** Confirmed (filters present, M2-R1); Source (API filters name, city, countryCode). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-075 — PASS

- **Test Case:** Location name longer than 100 characters is rejected
- **Category:** Boundary
- **Feature:** Organization
- **Steps performed:** Typed 100 characters in Name → Typed 101 characters in Name
- **Observed:** Form left without saving
- **Expected:** 100: no message. 101: "Should not exceed 100 characters".
- **Actual:** ✔ 100 characters: no "Should not exceed" message — no message; ✔ 101 characters: "Should not exceed 100 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed for 101 (M2-R2 location-name-101); Source for 100. Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-076 — PASS

- **Test Case:** Location zip code longer than 30 characters is rejected
- **Category:** Boundary
- **Feature:** Organization
- **Steps performed:** Typed 30 characters in Zip/Postal Code → Typed 31 characters in Zip/Postal Code
- **Observed:** Form left without saving
- **Expected:** 30: no message. 31: "Should not exceed 30 characters".
- **Actual:** ✔ 30 characters: no "Should not exceed" message — no message; ✔ 31 characters: "Should not exceed 30 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed for over 30 (M2-R2 location-zip-31); Source for 30. Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-077 — PASS

- **Test Case:** Location phone accepts only digits and + - / ( )
- **Category:** Validation
- **Feature:** Organization
- **Steps performed:** Typed "abc-phone" in Phone → Typed "+1 (555) 010-2030" in Phone
- **Observed:** Form left without saving
- **Expected:** "abc-phone": "Allows numbers and only + - / ( )".
"+1 (555) 010-2030": no message.
- **Actual:** ✔ "abc-phone": "Allows numbers and only + - / ( )" shown — shown; ✔ "+1 (555) 010-2030": no "Allows numbers" message — no message
- **Status:** PASS
- **Evidence:** Confirmed for letters (M2-R2 location-phone-letters); Source for the valid value (regex ^[0-9+\-/() ]+$). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-080 — PASS

- **Test Case:** Organization Structure shows the tree under the root
- **Category:** Positive
- **Feature:** Organization
- **Steps performed:** Expanded every collapsed unit in the tree (display only) → Opened Structure and compared the tree with GET /admin/subunits
- **Observed:** 
- **Expected:** Heading "Organization Structure", root "OrangeHRM", and the same unit names as the API.
- **Actual:** ✔ Heading "Organization Structure"; ✔ Root "OrangeHRM"; ✔ Same unit names as the API — 16 API units
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1 structure; option-comparison flattened tree). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-082 — PASS

- **Test Case:** Sub unit fields reject values over their limits (no save)
- **Category:** Boundary
- **Feature:** Organization
- **Steps performed:** Edit on, opened Add under the root, typed over-limit values, cancelled, Edit off
- **Observed:** 
- **Expected:** Each field shows "Should not exceed N characters" (100, 100, 400).
- **Actual:** ✔ Unit Id: "Should not exceed 100 characters"; ✔ Name: "Should not exceed 100 characters"; ✔ Description: "Should not exceed 400 characters"
- **Status:** PASS
- **Evidence:** Source (SubunitAPI limits; UI limits match per admin-ui-length-rules). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-083 — FAIL

- **Test Case:** Existing sub unit name is flagged as already existing
- **Category:** Validation
- **Feature:** Organization
- **Steps performed:** Typed the existing unit name "Administration" in the Add dialog, cancelled
- **Observed:** 
- **Expected:** "Already exists" under the unit name.
- **Actual:** ✘ "Administration": "Already exists" — not shown; message displayed: Organization unit name should be unique
- **Status:** FAIL
- **Evidence:** Source (unique rule; message Confirmed on other Admin forms, M2-R2). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-091 — PASS

- **Test Case:** Skill name over 120 and description over 400 characters are rejected
- **Category:** Boundary
- **Feature:** Qualifications
- **Steps performed:** Typed 120 characters in Name → Typed 121 characters in Name → Typed 401 characters in Description
- **Observed:** Form left without saving
- **Expected:** Name 120: no message. Name 121: "Should not exceed 120 characters". Description 401: "Should not exceed 400 characters".
- **Actual:** ✔ 120 characters: no "Should not exceed" message — no message; ✔ 121 characters: "Should not exceed 120 characters" shown — shown; ✔ Description 401: "Should not exceed 400 characters"
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 skill-at-120, skill-over-120, skill-desc-401). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-092 — PASS

- **Test Case:** Existing skill is flagged as already existing
- **Category:** Validation
- **Feature:** Qualifications
- **Steps performed:** Typed "Content Creation" in Name
- **Observed:** Form left without saving
- **Expected:** "Already exists" under Name.
- **Actual:** ✔ "Content Creation": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 skill-existing). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-094 — PASS

- **Test Case:** Education level: 100 characters accepted, 101 rejected
- **Category:** Boundary
- **Feature:** Qualifications
- **Steps performed:** Typed 100 characters in Level → Typed 101 characters in Level
- **Observed:** Form left without saving
- **Expected:** 100: no message. 101: "Should not exceed 100 characters".
- **Actual:** ✔ 100 characters: no "Should not exceed" message — no message; ✔ 101 characters: "Should not exceed 100 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 education-at-100, education-over-100). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-095 — PASS

- **Test Case:** Existing education level is flagged as already existing
- **Category:** Validation
- **Feature:** Qualifications
- **Steps performed:** Typed "Bachelor's Degree" in Level
- **Observed:** Form left without saving
- **Expected:** "Already exists" under Level.
- **Actual:** ✔ "Bachelor's Degree": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 education-existing). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-097 — PASS

- **Test Case:** License name: 100 characters accepted, 101 rejected
- **Category:** Boundary
- **Feature:** Qualifications
- **Steps performed:** Typed 100 characters in Name → Typed 101 characters in Name
- **Observed:** Form left without saving
- **Expected:** 100: no message. 101: "Should not exceed 100 characters".
- **Actual:** ✔ 100 characters: no "Should not exceed" message — no message; ✔ 101 characters: "Should not exceed 100 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 license-at-100, license-over-100). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-100 — PASS

- **Test Case:** Language name: 120 characters accepted, 121 rejected
- **Category:** Boundary
- **Feature:** Qualifications
- **Steps performed:** Typed 120 characters in Name → Typed 121 characters in Name
- **Observed:** Form left without saving
- **Expected:** 120: no message. 121: "Should not exceed 120 characters".
- **Actual:** ✔ 120 characters: no "Should not exceed" message — no message; ✔ 121 characters: "Should not exceed 120 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 language-at-120, language-over-120). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-101 — PASS

- **Test Case:** Existing language is flagged as already existing
- **Category:** Validation
- **Feature:** Qualifications
- **Steps performed:** Typed "Arabic" in Name
- **Observed:** Form left without saving
- **Expected:** "Already exists" under Name.
- **Actual:** ✔ "Arabic": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 language-existing). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-104 — PASS

- **Test Case:** Existing membership is flagged as already existing
- **Category:** Validation
- **Feature:** Qualifications
- **Steps performed:** Typed "ACCA" in Name
- **Observed:** Form left without saving
- **Expected:** "Already exists" under Name.
- **Actual:** ✔ "ACCA": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 membership-existing). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-106 — PASS

- **Test Case:** Nationalities list is paged and shows the full total
- **Category:** Positive
- **Feature:** Nationalities
- **Steps performed:** Read the record label and pager, opened the last page
- **Observed:** 
- **Expected:** "(n) Records Found" equals meta.total. The pager has pages, and the last page holds the remaining records.
- **Actual:** ✔ "(n) Records Found" equals meta.total — label 193, API 193; ✔ Pager shows the pages — pager up to 4, expected 4; ✔ Last page holds the remaining records — 43 rows, expected 43
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1 "(193) Records Found", 4 pages; R4 paging). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-108 — PASS

- **Test Case:** Nationality name: 100 characters accepted, 101 rejected
- **Category:** Boundary
- **Feature:** Nationalities
- **Steps performed:** Typed 100 characters in Name → Typed 101 characters in Name
- **Observed:** Form left without saving
- **Expected:** 100: no message. 101: "Should not exceed 100 characters".
- **Actual:** ✔ 100 characters: no "Should not exceed" message — no message; ✔ 101 characters: "Should not exceed 100 characters" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 nationality-at-100, nationality-over-100). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-109 — PASS

- **Test Case:** Existing nationality is flagged as already existing
- **Category:** Validation
- **Feature:** Nationalities
- **Steps performed:** Typed "Afghan" in Name
- **Observed:** Form left without saving
- **Expected:** "Already exists" under Name.
- **Actual:** ✔ "Afghan": "Already exists" shown — shown
- **Status:** PASS
- **Evidence:** Confirmed (M2-R2 nationality-existing). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-120 — PASS

- **Test Case:** Current Corporate Branding colours are applied to the header
- **Category:** Positive
- **Feature:** Configuration
- **Steps performed:** Read GET /admin/theme and the header's computed background
- **Observed:** 
- **Expected:** The header gradient uses the two colours returned by the API.
- **Actual:** ✔ Header gradient uses the theme's two gradient colours — theme #FF920B → #F35C17; header "linear-gradient(90deg, rgb(255, 146, 11) 0px, rgb(243, 92, 23) 90%)"
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1 theme body and screenshots). Harness evidence: m4-manual-execution/evidence/run/ [TC-ADM-120 - header colours - final screen](../../evidence/m4/shots/TC-ADM-120_header-uses-theme-colours_PASS.png)

### TC-ADM-124 — PASS

- **Test Case:** Email Subscriptions lists the five leave notification types and their state
- **Category:** Positive
- **Feature:** Configuration
- **Steps performed:** Compared the Email Subscriptions page with GET /admin/email-subscriptions
- **Observed:** 
- **Expected:** Five notification types are listed, each with the enabled state the API returns.
- **Actual:** ✔ Five notification types listed — 5 rows, API 5; ✔ Every API type is on the page — Leave Applications, Leave Approvals, Leave Assignments, Leave Cancellations, Leave Rejections
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1: 5 types, all disabled). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-125 — PASS

- **Test Case:** Date fields follow the Localization date format
- **Category:** Integration
- **Feature:** Configuration
- **Steps performed:** Read dateFormat "Y-d-m"; opened an existing employee's Job tab (no save) and Leave List
- **Observed:** 
- **Expected:** Both placeholders match dateFormat (for "Y-d-m": "yyyy-dd-mm").
- **Actual:** ✔ Joined Date placeholder "yyyy-dd-mm" — yyyy-dd-mm; ✔ Leave From Date placeholder "yyyy-dd-mm" — yyyy-dd-mm
- **Status:** PASS
- **Evidence:** Confirmed (M2 DEP-19; F-08). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-127 — PASS

- **Test Case:** Language Packages lists the active packages
- **Category:** Positive
- **Feature:** Configuration
- **Steps performed:** Compared Language Packages with the page's own API call
- **Observed:** 
- **Expected:** The list shows the same packages as the API (9 when checked in M2).
- **Actual:** ✔ Packages listed equal the API — label 9, API 9
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-129 — PASS

- **Test Case:** Module Configuration shows a toggle for each optional module
- **Category:** Positive
- **Feature:** Configuration
- **Steps performed:** Compared Module Configuration with GET /admin/modules (no toggle touched)
- **Observed:** 
- **Expected:** Heading "Module Configuration". Toggles for Leave, Time, Recruitment, Performance, Maintenance, Mobile, Directory, Claim, Buzz, each matching the API value.
- **Actual:** ✔ Toggle "Leave"; ✔ Toggle "Time"; ✔ Toggle "Recruitment"; ✔ Toggle "Performance"; ✔ Toggle "Maintenance"; ✔ Toggle "Mobile"; ✔ Toggle "Directory"; ✔ Toggle "Claim"; ✔ Toggle "Buzz"; ✔ Switch states match the API — 11 switches on in UI (2 locked: Admin and PIM), 11 modules true in API
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1 modules body). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-132 — PASS

- **Test Case:** OAuth Client List shows the mobile app client
- **Category:** Positive
- **Feature:** Configuration
- **Steps performed:** Opened Register OAuth Client and read the list
- **Observed:** 
- **Expected:** Heading "OAuth Client List". Columns Name, Redirect URI, Status. The client "orangehrm_mobile_app" is listed.
- **Actual:** ✔ Column "Name"; ✔ Column "Redirect URI"; ✔ Column "Status"; ✔ Client "orangehrm_mobile_app" listed — listed by its name "OrangeHRM Mobile App" (client id orangehrm_mobile_app per API; the expected result quotes the id)
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-134 — PASS

- **Test Case:** Social Media Authentication shows the provider list
- **Category:** Positive
- **Feature:** Configuration
- **Steps performed:** Opened Social Media Authentication
- **Observed:** 
- **Expected:** Heading "Provider List". When no provider exists, "No Records Found" is shown.
- **Actual:** ✔ Heading "Provider List"; ✔ "No Records Found" when none exist — API total 0
- **Status:** PASS
- **Evidence:** Confirmed (M2-R1 social-auth snapshot). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-140 — PASS

- **Test Case:** Job title options in PIM, Recruitment, Performance and Directory match Admin's list
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** Opened the Job Title dropdown in five places (nothing saved)
- **Observed:** 
- **Expected:** Every dropdown offers exactly the Admin job titles.
- **Actual:** ✔ PIM list filter offers exactly the Admin job titles — UI 31 / API 31; ✔ Job tab (employee 230) offers exactly the Admin job titles — UI 31 / API 31; ✔ Recruitment Add Vacancy offers exactly the Admin job titles — UI 31 / API 31; ✔ Performance Add KPI offers exactly the Admin job titles — UI 31 / API 31; ✔ Directory filter offers exactly the Admin job titles — UI 31 / API 31
- **Status:** PASS
- **Evidence:** Confirmed (M2 option-comparison, 34/34 on all five). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-141 — PASS

- **Test Case:** Employment status, job category, sub unit and location options match Admin
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** Opened eight dropdowns in PIM, Directory and Leave (nothing saved)
- **Observed:** 
- **Expected:** Each dropdown offers exactly the Admin values. The PIM list Sub Unit filter includes the root; the Job tab and Leave filter exclude it.
- **Actual:** ✔ PIM list Employment Status matches Admin — UI 7 / API 7; ✔ Job tab Employment Status matches Admin — UI 7 / API 7; ✔ Job tab Job Category matches Admin — UI 11 / API 11; ✔ PIM list Sub Unit (with root) matches Admin — UI 16 / API 16; ✔ Job tab Sub Unit (without root) matches Admin — UI 15 / API 15; ✔ Leave List Sub Unit (without root) matches Admin — UI 15 / API 15; ✔ Job tab Location matches Admin — UI 5 / API 5; ✔ Directory Location matches Admin — UI 5 / API 5
- **Status:** PASS
- **Evidence:** Confirmed (M2 option-comparison; DEP-09 root behaviour). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-142 — PASS

- **Test Case:** Pay grade, skill, membership and nationality options in PIM match Admin
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** Opened the Add forms on employee 230 and read the dropdowns (nothing saved)
- **Observed:** 
- **Expected:** Pay grades, memberships and nationalities match exactly. Skills match Admin skills minus the ones the employee already has.
- **Actual:** ✔ Salary Pay Grade matches Admin pay grades — UI 6 / API 6; ✔ Skills = Admin skills minus the employee's own — UI 21 / API 21; ✔ Memberships match Admin memberships — UI 4 / API 4; ✔ Nationality matches Admin nationalities — UI 193 / API 193
- **Status:** PASS
- **Evidence:** Confirmed (M2 option-comparison; R5b pay grades). Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-146 — PASS

- **Test Case:** Existing username is rejected in PIM "Create Login Details"
- **Category:** Validation
- **Feature:** Dependencies
- **Steps performed:** PIM Add Employee: switched Create Login Details on, typed "Admin", cancelled
- **Observed:** 
- **Expected:** "Username already exists" under Username.
- **Actual:** ✔ "Username already exists"
- **Status:** PASS
- **Evidence:** Confirmed (M2-R3 pim-add-username-form). Harness evidence: m4-manual-execution/evidence/run/

### TC-API-001 — PASS

- **Test Case:** Public version endpoint answers without a session
- **Category:** Positive
- **Endpoint Name:** API
- **Request:** GET /api/v2/core/public/version without a session
- **Response:** 200 — version 2.8.0
- **Expected:** 200 with data.version present (it was "2.8.0" in M2).
- **Actual:** ✔ 200 with data.version — 200, version 2.8.0
- **Status:** PASS
- **Evidence:** Confirmed (M1 EP; M2-AP). Harness evidence: m4-manual-execution/evidence/run/

  - **GET /core/public/version (no session):** HTTP 200

### TC-API-002 — FAIL

- **Test Case:** Admin endpoints return data for an Admin session
- **Category:** Positive
- **Endpoint Name:** API
- **Request:** GET 23 Admin endpoints with the Admin session
- **Response:** 22/23 OK
- **Expected:** Every call returns 200. Lists return {"data":[…],"meta":{"total":N}}; single records and settings return {"data":{…}}.
- **Actual:** ✘ All 23 return 200 with the documented envelope — /admin/subunits 200
- **Status:** FAIL
- **Evidence:** Confirmed (M2-R1, M2-R4). Harness evidence: m4-manual-execution/evidence/run/

  - **GET /admin/users:** HTTP 200
  - **GET /admin/job-titles:** HTTP 200
  - **GET /admin/pay-grades:** HTTP 200
  - **GET /admin/employment-statuses:** HTTP 200
  - **GET /admin/job-categories:** HTTP 200
  - **GET /admin/work-shifts:** HTTP 200
  - **GET /admin/organization:** HTTP 200
  - **GET /admin/locations:** HTTP 200
  - **GET /admin/subunits:** HTTP 200
  - **GET /admin/skills:** HTTP 200
  - **GET /admin/educations:** HTTP 200
  - **GET /admin/licenses:** HTTP 200
  - **GET /admin/languages:** HTTP 200
  - **GET /admin/memberships:** HTTP 200
  - **GET /admin/nationalities:** HTTP 200
  - **GET /admin/email-configuration:** HTTP 200
  - **GET /admin/email-subscriptions:** HTTP 200
  - **GET /admin/localization:** HTTP 200
  - **GET /admin/modules:** HTTP 200
  - **GET /admin/theme:** HTTP 200
  - **GET /admin/oauth-clients:** HTTP 200
  - **GET /admin/ldap-config:** HTTP 200
  - **GET /auth/openid-providers:** HTTP 200

### TC-API-003 — PASS

- **Test Case:** Admin endpoints reject requests without a session
- **Category:** Authorization
- **Endpoint Name:** API
- **Request:** GET the same 23 endpoints without a session
- **Response:** 
- **Expected:** Every call returns 401 with {"error":{"status":401,"message":"Session expired"}}.
- **Actual:** ✔ Every call returns 401 {"error":{"status":401,"message":"Session expired"}} — all 401
- **Status:** PASS
- **Evidence:** Confirmed (M2-AP unauthenticated-gets, 25 endpoints). Harness evidence: m4-manual-execution/evidence/run/

  - **GET /admin/users (no session):** HTTP 401
  - **GET /admin/job-titles (no session):** HTTP 401
  - **GET /admin/pay-grades (no session):** HTTP 401
  - **GET /admin/employment-statuses (no session):** HTTP 401
  - **GET /admin/job-categories (no session):** HTTP 401
  - **GET /admin/work-shifts (no session):** HTTP 401
  - **GET /admin/organization (no session):** HTTP 401
  - **GET /admin/locations (no session):** HTTP 401
  - **GET /admin/subunits (no session):** HTTP 401
  - **GET /admin/skills (no session):** HTTP 401
  - **GET /admin/educations (no session):** HTTP 401
  - **GET /admin/licenses (no session):** HTTP 401
  - **GET /admin/languages (no session):** HTTP 401
  - **GET /admin/memberships (no session):** HTTP 401
  - **GET /admin/nationalities (no session):** HTTP 401
  - **GET /admin/email-configuration (no session):** HTTP 401
  - **GET /admin/email-subscriptions (no session):** HTTP 401
  - **GET /admin/localization (no session):** HTTP 401
  - **GET /admin/modules (no session):** HTTP 401
  - **GET /admin/theme (no session):** HTTP 401
  - **GET /admin/oauth-clients (no session):** HTTP 401
  - **GET /admin/ldap-config (no session):** HTTP 401
  - **GET /auth/openid-providers (no session):** HTTP 401

### TC-API-004 — PASS

- **Test Case:** Paging with limit and offset returns disjoint pages and the full total
- **Category:** Positive
- **Endpoint Name:** API
- **Request:** GET two pages of /admin/nationalities
- **Response:** 
- **Expected:** Each page has 50 records, no id appears on both pages, and meta.total is the same full count on both.
- **Actual:** ✔ 50 records on each page — 50 / 50; ✔ No id on both pages; ✔ Same full meta.total on both — 193 / 193
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4 paging). Harness evidence: m4-manual-execution/evidence/run/

  - **Page 1 (offset 0):** HTTP 200
  - **Page 2 (offset 50):** HTTP 200

### TC-API-005 — PASS

- **Test Case:** Sorting by an allowed field works in both directions
- **Category:** Positive
- **Endpoint Name:** API
- **Request:** GET /admin/users sorted by u.userName ASC and DESC
- **Response:** 
- **Expected:** ASC lists usernames in ascending order and DESC in descending order, ignoring letter case.
- **Actual:** ✔ DESC is the exact reverse of ASC; ✔ ASC is ascending, ignoring letter case — abcde1793313111574, abcdefghij1234567890abcdefg1793313142073, Admin, ess312473687, FMLName, FMLName1
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4 sort, case-insensitive). Harness evidence: m4-manual-execution/evidence/run/

  - **ASC:** HTTP 200
  - **DESC:** HTTP 200

### TC-API-006 — PASS

- **Test Case:** User list filters return only matching records
- **Category:** Positive
- **Endpoint Name:** API
- **Request:** GET /admin/users with three filters
- **Response:** 
- **Expected:** username=Admin: one record, "Admin". userRoleId=1: every record has role Admin. status=false: every record has status false.
- **Actual:** ✔ username=Admin: one record "Admin" — 1; ✔ userRoleId=1: every record role Admin — 3 records; ✔ status=false: every record status false — 1 records
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4). Harness evidence: m4-manual-execution/evidence/run/

  - **username=Admin:** HTTP 200
  - **userRoleId=1:** HTTP 200
  - **status=false:** HTTP 200

### TC-API-007 — PASS

- **Test Case:** Unknown query parameter is rejected with 422 Invalid Parameter
- **Category:** Negative
- **Endpoint Name:** API
- **Request:** GET /admin/users?foo=bar
- **Response:** 
- **Expected:** 422 with {"error":{"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["foo"]}}}.
- **Actual:** ✔ 422 with Invalid Parameter and invalidParamKeys ["foo"] — 422 {"error":{"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["foo"]}}}
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4). Harness evidence: m4-manual-execution/evidence/run/

  - **?foo=bar:** HTTP 422

### TC-API-008 — PASS

- **Test Case:** Invalid sort field, sort order, negative limit and non-numeric id are rejected
- **Category:** Negative
- **Endpoint Name:** API
- **Request:** GET four invalid-parameter requests
- **Response:** 
- **Expected:** Each returns 422 "Invalid Parameter", with invalidParamKeys naming the offending parameter.
- **Actual:** ✔ /admin/job-categories?sortField=bad: 422 naming "sortField" — 422 {"invalidParamKeys":["sortField"]}; ✔ /admin/users?sortOrder=UP: 422 naming "sortOrder" — 422 {"invalidParamKeys":["sortOrder"]}; ✔ /admin/users?limit=-1: 422 naming "limit" — 422 {"invalidParamKeys":["limit"]}; ✔ /admin/users/abc: 422 naming "id" — 422 {"invalidParamKeys":["id"]}
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4). Harness evidence: m4-manual-execution/evidence/run/

  - **/admin/job-categories?sortField=bad:** HTTP 422
  - **/admin/users?sortOrder=UP:** HTTP 422
  - **/admin/users?limit=-1:** HTTP 422
  - **/admin/users/abc:** HTTP 422

### TC-API-009 — PASS

- **Test Case:** Unknown record id returns 404 Record Not Found
- **Category:** Negative
- **Endpoint Name:** API
- **Request:** GET two unknown ids
- **Response:** 
- **Expected:** Both return 404 with {"error":{"status":"404","message":"Record Not Found"}}.
- **Actual:** ✔ Id 999999 is not in use; ✔ /admin/users/999999: 404 Record Not Found — 404 {"error":{"status":"404","message":"Record Not Found"}}; ✔ /admin/job-titles/999999: 404 Record Not Found — 404 {"error":{"status":"404","message":"Record Not Found"}}
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4). Harness evidence: m4-manual-execution/evidence/run/

  - **/admin/users/999999:** HTTP 404
  - **/admin/job-titles/999999:** HTTP 404

### TC-API-010 — PASS

- **Test Case:** Username validation endpoint ignores letter case
- **Category:** Validation
- **Endpoint Name:** API
- **Request:** GET /admin/validation/user-name with three values
- **Response:** 
- **Expected:** Admin: {"valid":false}. admin: {"valid":false}. &lt;RUN&gt;_free: {"valid":true}.
- **Actual:** ✔ Admin: {"valid":false} — {"valid":false}; ✔ admin: {"valid":false} — {"valid":false}; ✔ QA_AI_1030free: {"valid":true} — {"valid":true}
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4). Harness evidence: m4-manual-execution/evidence/run/

  - **Admin:** HTTP 200
  - **admin:** HTTP 200
  - **QA_AI_1030free:** HTTP 200

### TC-API-011 — PASS

- **Test Case:** Uniqueness endpoint flags an existing job title
- **Category:** Validation
- **Endpoint Name:** API
- **Request:** GET /core/validation/unique (the query the Add Job Title form sends)
- **Response:** 
- **Expected:** Existing title: {"valid":false}. &lt;RUN&gt;_free: {"valid":true}.
- **Actual:** ✔ "Account Assistant": {"valid":false} — {"valid":false}; ✔ "QA_AI_1030free": {"valid":true} — {"valid":true}
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4 for the existing title); Source for the free value. Harness evidence: m4-manual-execution/evidence/run/

  - **Account Assistant:** HTTP 200
  - **QA_AI_1030free:** HTTP 200

### TC-API-012 — PASS

- **Test Case:** Settings endpoints do not return secrets
- **Category:** Negative
- **Endpoint Name:** API
- **Request:** GET three settings endpoints and inspected the field names
- **Response:** 
- **Expected:** No SMTP password in email-configuration. ldap-config has hasBindUserPassword but no password. oauth-clients has no client secret.
- **Actual:** ✔ No SMTP password in email-configuration — mailType, sentAs, smtpHost, smtpPort, smtpUsername, smtpAuthType, smtpSecurityType; ✔ ldap-config has hasBindUserPassword but no password — enable, hostname, port, encryption, ldapImplementation, bindAnonymously, bindUserDN, hasBindUserPassword, userLookupSettings, dataMapping, mergeLDAPUsersWithExistingSystemUsers, syncInterval; ✔ No client secret in oauth-clients — id, name, clientId, redirectUri, enabled, confidential
- **Status:** PASS
- **Evidence:** Confirmed (M2-R4). Harness evidence: m4-manual-execution/evidence/run/

  - **email-configuration:** HTTP 200
  - **ldap-config:** HTTP 200
  - **oauth-clients:** HTTP 200

### TC-ADM-041 — BLOCKED

- **Test Case:** Admin creates, renames and deletes a job title
- **Category:** Positive
- **Feature:** Job
- **Steps performed:** Click "Add" on Job Titles, enter the title and description, click "Save". Edit the new title, rename it to &lt;RUN&gt;_JobTitle_Ed and save. Delete it from the list and confirm. GET /api/v2/admin/job-titles/{id} with the id captured at creation.
- **Observed:** "Add Job Title" not shown within 30s
- **Expected:** After save: &lt;RUN&gt;_JobTitle is listed with its description.
After rename: only &lt;RUN&gt;_JobTitle_Ed is listed.
After delete: it is no longer listed. The GET result Needs confirmation for a soft-deleted title.
- **Actual:** Blocked: "Add Job Title" not shown within 30s
- **Status:** BLOCKED
- **Evidence:** Confirmed (form and list, M2-R1); Source (soft delete); success texts Need confirmation. Harness evidence: m4-manual-execution/evidence/run/

### TC-ADM-060 — BLOCKED

- **Test Case:** Admin creates, renames and deletes an employment status
- **Category:** Positive
- **Feature:** Job
- **Steps performed:** Admin &gt; Job &gt; Employment Status &gt; "Add": enter the name and save. Rename it to &lt;RUN&gt;_EmpStatus_Ed and save. Delete it and confirm.
- **Observed:** "Add Employment Status" not shown within 30s
- **Expected:** Listed after save; only the new name after rename; gone after delete.
- **Actual:** Blocked: "Add Employment Status" not shown within 30s
- **Status:** BLOCKED
- **Evidence:** Confirmed (form, M2-R1); Source (create, update, hard delete). Harness evidence: m4-manual-execution/evidence/run/

## Findings

No findings logged yet.

## Proposed requirement (PRD) updates

No PRD updates proposed in this run.

## Cleanup / follow-up

Nothing left needing cleanup.

