# Traceability Matrix: Requirements → Test Cases (M3)

| | |
|---|---|
| Generated | 2026-10-31 by `node m3-test-design/scripts/build-test-cases.mjs` (do not edit by hand) |
| Sources | `m1-exploration-prd/docs/PRD.md` v0.2, `m2-deep-exploration/docs/rtm-scope.json`, `m3-test-design/test-data/test-cases.csv` |
| Coverage | 62 of 62 in-scope requirements have at least one test case |
| Test cases | 149 |

Chain: Requirement → Test Case → Execution result (M4) → Defect (M4) → Automation spec (M5). Execution and Defect come from `m4-manual-execution/reports/manual-execution-results.csv` (P passed, F failed, B blocked, NE not executed).

## 1. In-scope requirements

| Requirement | Title | Exec status (M2) | Test cases | Valid in Scope = Yes | Execution | Defect | Automation spec |
|---|---|---|---|---|---|---|---|
| REQ-AUTH-001 | A user with valid credentials can log in | Ready | TC-AUTH-001 | 1 of 1 | TC-AUTH-001 P | — | — |
| REQ-AUTH-003 | Login is refused for disabled users and terminated employees | Blocked (D3, D4) | TC-AUTH-004, TC-AUTH-005 | 1 of 2 | TC-AUTH-004 P, TC-AUTH-005 NE | — | — |
| REQ-AUTH-005 | A logged-in user can log out | Ready | TC-AUTH-002 | 1 of 1 | TC-AUTH-002 P | — | — |
| REQ-AUTH-006 | Protected pages and API endpoints require a session | Ready | TC-AUTH-003, TC-API-003 | 1 of 2 | TC-AUTH-003 NE, TC-API-003 P | — | — |
| REQ-AUTH-009 | New passwords are checked against the password policy | Ready | TC-ADM-015, TC-ADM-016, TC-ADM-017, TC-ADM-018, TC-ADM-020, TC-ADM-021, TC-ADM-147 | 5 of 7 | TC-ADM-015 P, TC-ADM-016 P, TC-ADM-017 P, TC-ADM-018 P, TC-ADM-020 NE, TC-ADM-021 P, TC-ADM-147 NE | — | — |
| REQ-NAV-001 | The side panel lists the modules available to the user | Ready | TC-NAV-001, TC-ADM-030 | 2 of 2 | TC-NAV-001 P, TC-ADM-030 P | — | — |
| REQ-NAV-003 | Each module shows its top menu with the items listed in the inventory (§4.3), with dropdown sub-items | Ready | TC-NAV-002, TC-NAV-003 | 2 of 2 | TC-NAV-002 P, TC-NAV-003 P | — | — |
| REQ-ADM-001 | Admin can search system users | Ready | TC-ADM-001, TC-ADM-002, TC-ADM-004, TC-ADM-006 | 4 of 4 | TC-ADM-001 F, TC-ADM-002 P, TC-ADM-004 P, TC-ADM-006 P | — | — |
| REQ-ADM-002 | The users list shows the key fields and a record count | Ready | TC-ADM-001 | 1 of 1 | TC-ADM-001 F | — | — |
| REQ-ADM-003 | Admin can add a system user | Blocked (D3) | TC-ADM-009, TC-ADM-012 | 2 of 2 | TC-ADM-009 P, TC-ADM-012 P | — | — |
| REQ-ADM-004 | Add User validates its fields | Ready | TC-ADM-010, TC-ADM-011, TC-ADM-013, TC-ADM-014, TC-ADM-015, TC-ADM-016, TC-ADM-017, TC-ADM-018, TC-ADM-019, TC-ADM-020, TC-ADM-021, TC-ADM-022, TC-ADM-023, TC-API-010 | 13 of 14 | TC-ADM-010 P, TC-ADM-011 P, TC-ADM-013 P, TC-ADM-014 P, TC-ADM-015 P, TC-ADM-016 P, TC-ADM-017 P, TC-ADM-018 P, TC-ADM-019 P, TC-ADM-020 NE, TC-ADM-021 P, TC-ADM-022 P, TC-ADM-023 P, TC-API-010 P | — | — |
| REQ-ADM-005 | Admin can edit and delete users, within BR-004 | Blocked (D3) | TC-ADM-001, TC-ADM-024, TC-ADM-025, TC-ADM-026, TC-ADM-027, TC-ADM-028, TC-ADM-029 | 4 of 7 | TC-ADM-001 F, TC-ADM-024 P, TC-ADM-025 P, TC-ADM-026 NE, TC-ADM-027 NE, TC-ADM-028 NE, TC-ADM-029 P | — | — |
| REQ-ADM-006 | Only Enabled users can log in | Blocked (D3, D4) | TC-AUTH-004 | 1 of 1 | TC-AUTH-004 P | — | — |
| REQ-ADM-010 | The User Role filter and the Add/Edit User role field offer only the assignable roles | Ready | TC-ADM-004, TC-ADM-007 | 2 of 2 | TC-ADM-004 P, TC-ADM-007 P | — | — |
| REQ-ADM-011 | The username search filter is an exact match | Ready | TC-ADM-002, TC-ADM-003, TC-API-006 | 3 of 3 | TC-ADM-002 P, TC-ADM-003 P, TC-API-006 P | — | — |
| REQ-ADM-012 | Status filter and Status field use Enabled/Disabled | Ready | TC-ADM-005, TC-API-006 | 2 of 2 | TC-ADM-005 P, TC-API-006 P | — | — |
| REQ-ADM-013 | User list values are displayed safely | Ready | TC-ADM-008 | 1 of 1 | TC-ADM-008 B | — | — |
| REQ-ADM-020 | Admin can list, add, edit and delete job titles | Blocked (D1) | TC-ADM-040, TC-ADM-041 | 2 of 2 | TC-ADM-040 P, TC-ADM-041 P | — | — |
| REQ-ADM-021 | Job title fields are validated | Ready | TC-ADM-042, TC-ADM-043, TC-ADM-044, TC-ADM-110, TC-API-014 | 5 of 5 | TC-ADM-042 P, TC-ADM-043 P, TC-ADM-044 P, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-022 | Deleting a job title is a soft delete | Blocked (D1, D6) | TC-ADM-041, TC-ADM-045, TC-ADM-046 | 1 of 3 | TC-ADM-041 P, TC-ADM-045 NE, TC-ADM-046 NE | — | — |
| REQ-ADM-023 | Admin can manage pay grades and their currency ranges | Blocked (D1) | TC-ADM-050, TC-ADM-051, TC-ADM-052, TC-ADM-056, TC-ADM-110, TC-API-014 | 6 of 6 | TC-ADM-050 P, TC-ADM-051 P, TC-ADM-052 P, TC-ADM-056 P, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-024 | Pay grade name length is consistent between UI and API | Ready | TC-ADM-053, TC-ADM-054, TC-ADM-055 | 0 of 3 | TC-ADM-053 NE, TC-ADM-054 NE, TC-ADM-055 NE | — | — |
| REQ-ADM-025 | Admin can manage employment statuses | Ready | TC-ADM-060, TC-ADM-061, TC-ADM-062, TC-ADM-110, TC-API-014 | 5 of 5 | TC-ADM-060 P, TC-ADM-061 P, TC-ADM-062 P, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-026 | Admin can manage job categories | Ready | TC-ADM-063, TC-ADM-064, TC-ADM-065, TC-ADM-110, TC-API-014 | 5 of 5 | TC-ADM-063 P, TC-ADM-064 P, TC-ADM-065 P, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-027 | Admin can manage work shifts | Ready | TC-ADM-066, TC-ADM-067, TC-ADM-068, TC-ADM-069, TC-ADM-110, TC-ADM-153, TC-API-014 | 6 of 7 | TC-ADM-066 P, TC-ADM-067 P, TC-ADM-068 P, TC-ADM-069 P, TC-ADM-110 P, TC-ADM-153 NE, TC-API-014 P | — | — |
| REQ-ADM-030 | Admin can view and edit the organization's general information | Unverified | TC-ADM-070, TC-ADM-071, TC-ADM-072 | 1 of 3 | TC-ADM-070 P, TC-ADM-071 NE, TC-ADM-072 NE | — | — |
| REQ-ADM-031 | Admin can manage locations | Ready | TC-ADM-073, TC-ADM-074, TC-ADM-075, TC-ADM-076, TC-ADM-077, TC-ADM-110 | 6 of 6 | TC-ADM-073 P, TC-ADM-074 P, TC-ADM-075 P, TC-ADM-076 P, TC-ADM-077 P, TC-ADM-110 P | — | — |
| REQ-ADM-032 | Location name uniqueness is enforced consistently | Ready | TC-ADM-078, TC-ADM-079 | 0 of 2 | TC-ADM-078 NE, TC-ADM-079 NE | — | — |
| REQ-ADM-033 | Admin can manage the company structure (subunits) | Blocked (D1, D6) | TC-ADM-080, TC-ADM-081, TC-ADM-082, TC-ADM-083, TC-ADM-084, TC-ADM-152, TC-API-014 | 5 of 7 | TC-ADM-080 P, TC-ADM-081 F, TC-ADM-082 P, TC-ADM-083 F, TC-ADM-084 NE, TC-ADM-152 NE, TC-API-014 P | DEF-001 | — |
| REQ-ADM-040 | Admin can manage skills | Ready | TC-ADM-090, TC-ADM-091, TC-ADM-092, TC-ADM-110, TC-API-014 | 5 of 5 | TC-ADM-090 P, TC-ADM-091 P, TC-ADM-092 P, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-041 | Admin can manage education levels | Ready | TC-ADM-093, TC-ADM-094, TC-ADM-095, TC-ADM-110, TC-API-014 | 5 of 5 | TC-ADM-093 P, TC-ADM-094 P, TC-ADM-095 P, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-042 | Admin can manage licenses | Ready | TC-ADM-096, TC-ADM-097, TC-ADM-098, TC-ADM-110, TC-API-014 | 5 of 5 | TC-ADM-096 P, TC-ADM-097 P, TC-ADM-098 P, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-043 | Admin can manage languages | Ready | TC-ADM-099, TC-ADM-100, TC-ADM-101, TC-ADM-110, TC-API-014 | 5 of 5 | TC-ADM-099 P, TC-ADM-100 P, TC-ADM-101 P, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-044 | Admin can manage memberships | Ready | TC-ADM-102, TC-ADM-103, TC-ADM-104, TC-ADM-105, TC-ADM-110, TC-API-014 | 4 of 6 | TC-ADM-102 P, TC-ADM-103 NE, TC-ADM-104 P, TC-ADM-105 NE, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-045 | Admin can manage nationalities | Ready | TC-ADM-106, TC-ADM-107, TC-ADM-108, TC-ADM-109, TC-ADM-110, TC-API-014 | 6 of 6 | TC-ADM-106 P, TC-ADM-107 P, TC-ADM-108 P, TC-ADM-109 P, TC-ADM-110 P, TC-API-014 P | — | — |
| REQ-ADM-050 | Corporate Branding sets the theme for the whole UI | Unverified | TC-ADM-120, TC-ADM-121 | 1 of 2 | TC-ADM-120 P, TC-ADM-121 NE | — | — |
| REQ-ADM-051 | Email configuration controls outgoing mail | Unverified | TC-ADM-122, TC-ADM-123, TC-API-012 | 1 of 3 | TC-ADM-122 NE, TC-ADM-123 NE, TC-API-012 P | — | — |
| REQ-ADM-052 | Email subscriptions enable leave notifications per type | Unverified | TC-ADM-123, TC-ADM-124 | 1 of 2 | TC-ADM-123 NE, TC-ADM-124 P | — | — |
| REQ-ADM-053 | Localization sets the language and the date format for all pages | Ready | TC-ADM-125, TC-ADM-126 | 1 of 2 | TC-ADM-125 P, TC-ADM-126 NE | — | — |
| REQ-ADM-054 | Language packages can be listed, added and customised | Unverified | TC-ADM-127, TC-ADM-128 | 1 of 2 | TC-ADM-127 P, TC-ADM-128 NE | — | — |
| REQ-ADM-055 | Module configuration enables or disables modules | Unverified | TC-ADM-129, TC-ADM-130, TC-ADM-131 | 1 of 3 | TC-ADM-129 P, TC-ADM-130 NE, TC-ADM-131 NE | — | — |
| REQ-ADM-056 | Admin can register OAuth clients | Unverified | TC-ADM-132, TC-ADM-133, TC-API-012 | 2 of 3 | TC-ADM-132 P, TC-ADM-133 NE, TC-API-012 P | — | — |
| REQ-ADM-057 | Admin can configure social media (OpenID) providers | Unverified | TC-ADM-134, TC-ADM-135 | 1 of 2 | TC-ADM-134 P, TC-ADM-135 NE | — | — |
| REQ-ADM-058 | Admin can configure LDAP | Unverified | TC-ADM-136, TC-API-012 | 1 of 2 | TC-ADM-136 NE, TC-API-012 P | — | — |
| REQ-ADM-060 | Only Admin can access Admin screens | Blocked (D3, D5) | TC-ADM-029, TC-ADM-030, TC-ADM-031, TC-ADM-035 | 4 of 4 | TC-ADM-029 P, TC-ADM-030 P, TC-ADM-031 P, TC-ADM-035 P | — | — |
| REQ-ADM-061 | Non-Admin roles have at most read access to a few Admin APIs | Blocked (D3, D5) | TC-ADM-032, TC-ADM-033, TC-ADM-034, TC-ADM-035 | 4 of 4 | TC-ADM-032 P, TC-ADM-033 P, TC-ADM-034 P, TC-ADM-035 P | — | — |
| REQ-ADM-062 | Admin reference data appears in the consuming modules | Ready | TC-ADM-140, TC-ADM-141, TC-ADM-142, TC-ADM-143, TC-ADM-144, TC-ADM-145 | 6 of 6 | TC-ADM-140 P, TC-ADM-141 P, TC-ADM-142 P, TC-ADM-143 P, TC-ADM-144 F, TC-ADM-145 P | DEF-001 | — |
| REQ-ADM-063 | Deleting Admin reference data has the documented effect on employee records | Blocked (D6) | TC-ADM-045, TC-ADM-149, TC-ADM-150, TC-ADM-151, TC-ADM-152, TC-ADM-153 | 0 of 6 | TC-ADM-045 NE, TC-ADM-149 NE, TC-ADM-150 NE, TC-ADM-151 NE, TC-ADM-152 NE, TC-ADM-153 NE | — | — |
| REQ-ADM-064 | A disabled user, or a user whose employee is terminated, can't log in | Blocked (D3, D4) | TC-AUTH-004, TC-AUTH-005 | 1 of 2 | TC-AUTH-004 P, TC-AUTH-005 NE | — | — |
| REQ-ADM-065 | Deleting an employee in PIM removes their system users | Blocked (D3) | TC-ADM-148 | 1 of 1 | TC-ADM-148 P | — | — |
| REQ-ADM-066 | Usernames are unique across Admin and PIM "Create Login Details" | Ready | TC-ADM-146 | 1 of 1 | TC-ADM-146 P | — | — |
| REQ-API-001 | The public version endpoint is available without authentication | Ready | TC-API-001 | 1 of 1 | TC-API-001 P | — | — |
| REQ-API-002 | Protected endpoints reject unauthenticated calls | Ready | TC-API-003 | 1 of 1 | TC-API-003 P | — | — |
| REQ-API-003 | Endpoints return data for an authenticated session | Ready | TC-NAV-003, TC-API-002 | 2 of 2 | TC-NAV-003 P, TC-API-002 F | — | — |
| REQ-API-005 | Every Admin endpoint requires a session | Ready | TC-ADM-032, TC-API-003 | 2 of 2 | TC-ADM-032 P, TC-API-003 P | — | — |
| REQ-API-006 | Admin list endpoints support paging, sorting and filters | Ready | TC-API-004, TC-API-005, TC-API-006 | 3 of 3 | TC-API-004 P, TC-API-005 P, TC-API-006 P | — | — |
| REQ-API-007 | Invalid or unknown parameters are rejected | Ready | TC-API-007, TC-API-008 | 2 of 2 | TC-API-007 P, TC-API-008 P | — | — |
| REQ-API-008 | Unknown ids return 404 | Ready | TC-API-009 | 1 of 1 | TC-API-009 P | — | — |
| REQ-API-009 | The uniqueness endpoints answer consistently with the UI | Ready | TC-ADM-044, TC-API-010, TC-API-011 | 3 of 3 | TC-ADM-044 P, TC-API-010 P, TC-API-011 P | — | — |
| REQ-API-010 | API create/update enforce the same rules as the UI | Blocked (D1) | TC-ADM-014, TC-ADM-021, TC-ADM-054, TC-ADM-055, TC-ADM-079, TC-ADM-105, TC-API-014, TC-API-015 | 3 of 8 | TC-ADM-014 P, TC-ADM-021 P, TC-ADM-054 NE, TC-ADM-055 NE, TC-ADM-079 NE, TC-ADM-105 NE, TC-API-014 P, TC-API-015 NE | — | — |
| REQ-API-011 | Settings endpoints don't return secrets | Ready | TC-API-012 | 1 of 1 | TC-API-012 P | — | — |
| REQ-API-012 | The error envelope is consistent | Ready | TC-API-013 | 0 of 1 | TC-API-013 NE | — | — |

## 2. Out-of-scope requirements (D-019, kept for reference per D-023)

| Requirement | Title | Test cases |
|---|---|---|
| REQ-AUTH-002 | Login is refused for wrong credentials | — (intentionally none) |
| REQ-AUTH-004 | Username and Password are mandatory on the login form | — (intentionally none) |
| REQ-AUTH-007 | A user can request a password reset by username | — (intentionally none) |
| REQ-AUTH-008 | A logged-in user can change their password | — (intentionally none) |
| REQ-NAV-002 | The side panel has a Search box | — (intentionally none) |
| REQ-NAV-004 | The user dropdown offers About, Support, Change Password, Logout | — (intentionally none) |
| REQ-DASH-001 | The dashboard shows the user's widgets after login | — (intentionally none) |
| REQ-DASH-002 | Quick Launch offers shortcuts | — (intentionally none) |
| REQ-PIM-001 | Admin can search the employee list | — (intentionally none) |
| REQ-PIM-002 | The employee list is tabular, paged, and sortable | — (intentionally none) |
| REQ-PIM-003 | Admin can add an employee | — (intentionally none) |
| REQ-PIM-004 | Employee name and ID are validated | — (intentionally none) |
| REQ-PIM-005 | Employee photo is restricted by type and size | — (intentionally none) |
| REQ-PIM-006 | Login details can be created together with the employee | — (intentionally none) |
| REQ-PIM-007 | An employee record is organized in tabs | — (intentionally none) |
| REQ-PIM-008 | Admin can terminate an employee | — (intentionally none) |
| REQ-LEAVE-001 | Admin can filter the leave list | — (intentionally none) |
| REQ-LEAVE-002 | Leave statuses follow BR-005 | — (intentionally none) |
| REQ-LEAVE-003 | An employee can apply for leave only against leave types where they have a balance | — (intentionally none) |
| REQ-LEAVE-004 | Applied leave follows the balance and overlap rules | — (intentionally none) |
| REQ-LEAVE-005 | Admin can assign leave to an employee | — (intentionally none) |
| REQ-LEAVE-006 | Admin and supervisors can approve, reject, or cancel leave | — (intentionally none) |
| REQ-LEAVE-007 | Users can view their own leave | — (intentionally none) |
| REQ-LEAVE-008 | Admin can add leave entitlements | — (intentionally none) |
| REQ-LEAVE-009 | Admin configures leave period, leave types, work week, and holidays | — (intentionally none) |
| REQ-MYINFO-001 | **My Info** opens the logged-in user's own employee record | — (intentionally none) |
| REQ-DIR-001 | Directory lists employees with search | — (intentionally none) |
| REQ-TIME-001 | Admin can look up an employee's timesheet and see timesheets pending action | — (intentionally none) |
| REQ-REC-001 | Admin can search candidates and vacancies | — (intentionally none) |
| REQ-PERF-001 | Admin can search employee performance reviews | — (intentionally none) |
| REQ-CLAIM-001 | Admin can search employee claims | — (intentionally none) |
| REQ-BUZZ-001 | Users can read the Buzz feed and sort it | — (intentionally none) |
| REQ-MAINT-001 | Maintenance is protected by admin re-authentication | — (intentionally none) |
| REQ-API-004 | API validation matches UI validation | — (intentionally none) |

## 3. Test case → requirements

| Test case | Title | Requirements | Valid in Scope | Needs Automation | Test Phase |
|---|---|---|---|---|---|
| TC-AUTH-001 | Admin logs in with valid credentials | REQ-AUTH-001 | Yes | Yes | Smoke |
| TC-AUTH-002 | Admin logs out from the user menu | REQ-AUTH-005 | Yes | Yes | Smoke |
| TC-AUTH-003 | Admin page opened without a session does not show Admin data | REQ-AUTH-006 | Needs Review | Yes | Edge Case |
| TC-AUTH-004 | Disabled user cannot log in, and can again after being re-enabled | REQ-AUTH-003, REQ-ADM-006, REQ-ADM-064 | Yes | Yes | Edge Case |
| TC-AUTH-005 | User of a terminated employee cannot log in | REQ-ADM-064, REQ-AUTH-003 | Needs Review | Needs Review | Edge Case |
| TC-NAV-001 | Admin entry in the side panel opens System Users | REQ-NAV-001 | Yes | Yes | Smoke |
| TC-NAV-002 | Admin top menu lists every Admin page | REQ-NAV-003 | Yes | Yes | Smoke |
| TC-NAV-003 | Every Admin page opens and loads its data | REQ-NAV-003, REQ-API-003 | Yes | Yes | Smoke |
| TC-ADM-001 | System Users page shows its filters, columns and record count | REQ-ADM-001, REQ-ADM-002, REQ-ADM-005 | Yes | Yes | Smoke |
| TC-ADM-002 | Searching by an exact username returns only that user | REQ-ADM-001, REQ-ADM-011 | Yes | Yes | Smoke |
| TC-ADM-003 | Searching by a partial username returns no users | REQ-ADM-011 | Yes | Yes | Edge Case |
| TC-ADM-004 | Filtering by User Role lists only users with that role | REQ-ADM-001, REQ-ADM-010 | Yes | Yes | Regression |
| TC-ADM-005 | Filtering by Status Disabled lists only disabled users | REQ-ADM-012 | Yes | Yes | Regression |
| TC-ADM-006 | Reset clears the user filters and restores the full list | REQ-ADM-001 | Yes | Yes | Regression |
| TC-ADM-007 | User Role options are limited to Admin and ESS | REQ-ADM-010 | Yes | Yes | Edge Case |
| TC-ADM-008 | HTML-like text in user and employee names is shown as plain text | REQ-ADM-013 | Yes | No | Edge Case |
| TC-ADM-009 | Add User form shows the six required fields | REQ-ADM-003 | Yes | Yes | Smoke |
| TC-ADM-010 | Username shorter than 5 characters is rejected | REQ-ADM-004 | Yes | Yes | Edge Case |
| TC-ADM-011 | Username longer than 40 characters is rejected | REQ-ADM-004 | Yes | Yes | Edge Case |
| TC-ADM-012 | Admin creates an ESS user for our own employee | REQ-ADM-003 | Yes | Yes | Smoke |
| TC-ADM-013 | Existing username is flagged whatever its letter case | REQ-ADM-004 | Yes | Yes | Edge Case |
| TC-ADM-014 | API rejects a username that differs only in letter case | REQ-ADM-004, REQ-API-010 | Yes | No | Edge Case |
| TC-ADM-015 | Password shorter than 7 characters is rejected by the form | REQ-ADM-004, REQ-AUTH-009 | Yes | Yes | Edge Case |
| TC-ADM-016 | Password without a number is rejected by the form | REQ-ADM-004, REQ-AUTH-009 | Yes | Yes | Edge Case |
| TC-ADM-017 | Password containing a space is rejected by the form | REQ-ADM-004, REQ-AUTH-009 | Yes | Yes | Edge Case |
| TC-ADM-018 | Password longer than 64 characters is rejected by the form | REQ-ADM-004, REQ-AUTH-009 | Yes | Yes | Edge Case |
| TC-ADM-019 | Confirm Password must match Password | REQ-ADM-004 | Yes | Yes | Edge Case |
| TC-ADM-020 | Password without a special character is accepted by the form | REQ-ADM-004, REQ-AUTH-009 | Needs Review | Needs Review | Edge Case |
| TC-ADM-021 | API rejects passwords that break the policy | REQ-ADM-004, REQ-AUTH-009, REQ-API-010 | Yes | No | Edge Case |
| TC-ADM-022 | Employee Name that matches no employee is rejected | REQ-ADM-004 | Yes | Yes | Edge Case |
| TC-ADM-023 | Saving an empty Add User form flags every required field | REQ-ADM-004 | Yes | Yes | Edge Case |
| TC-ADM-024 | Admin changes the password of our ESS user | REQ-ADM-005 | Yes | Yes | Smoke |
| TC-ADM-025 | Admin deletes our ESS user | REQ-ADM-005 | Yes | Yes | Smoke |
| TC-ADM-026 | A user cannot delete their own account | REQ-ADM-005 | Needs Review | No | Edge Case |
| TC-ADM-027 | Default Admin account is protected from deletion and edits (demo mode) | REQ-ADM-005 | Needs Review | No | Edge Case |
| TC-ADM-028 | Several selected users are deleted together | REQ-ADM-005 | Needs Review | Needs Review | Edge Case |
| TC-ADM-029 | Changing our user's role from ESS to Admin and back changes the menu | REQ-ADM-005, REQ-ADM-060 | Yes | No | Edge Case |
| TC-ADM-030 | ESS user has no Admin entry in the side panel | REQ-ADM-060, REQ-NAV-001 | Yes | Yes | Edge Case |
| TC-ADM-031 | ESS user is denied Admin pages opened by URL | REQ-ADM-060 | Yes | Yes | Edge Case |
| TC-ADM-032 | ESS session is denied the Admin users and job titles APIs | REQ-ADM-061, REQ-API-005 | Yes | No | Edge Case |
| TC-ADM-033 | ESS session can read education levels | REQ-ADM-061 | Yes | Yes | Edge Case |
| TC-ADM-034 | ESS session cannot create a job title through the API | REQ-ADM-061 | Yes | No | Edge Case |
| TC-ADM-035 | Supervisor still has no Admin access, and only read access to three Admin APIs | REQ-ADM-060, REQ-ADM-061 | Yes | Needs Review | Edge Case |
| TC-ADM-040 | Job Titles list shows its columns and sorts by title | REQ-ADM-020 | Yes | Yes | Regression |
| TC-ADM-041 | Admin creates, renames and deletes a job title | REQ-ADM-020, REQ-ADM-022 | Yes | Yes | Smoke |
| TC-ADM-042 | Job title longer than 100 characters is rejected | REQ-ADM-021 | Yes | Yes | Edge Case |
| TC-ADM-043 | Job description and note longer than 400 characters are rejected | REQ-ADM-021 | Yes | Yes | Edge Case |
| TC-ADM-044 | Existing job title is flagged as already existing | REQ-ADM-021, REQ-API-009 | Yes | Yes | Edge Case |
| TC-ADM-045 | Deleted job title stays on our employee but leaves new selections | REQ-ADM-022, REQ-ADM-063 | Needs Review | Needs Review | Edge Case |
| TC-ADM-046 | Vacancy with a deleted job title cannot be saved again | REQ-ADM-022 | No | No | Edge Case |
| TC-ADM-050 | Admin creates a pay grade with a currency range, renames it and deletes it | REQ-ADM-023 | Yes | Yes | Regression |
| TC-ADM-051 | Currency minimum greater than maximum is rejected | REQ-ADM-023 | Yes | Yes | Edge Case |
| TC-ADM-052 | Currency amounts must be below 1,000,000,000 with at most two decimals | REQ-ADM-023 | Yes | Yes | Edge Case |
| TC-ADM-053 | Pay grade name length limit in the UI | REQ-ADM-024 | Needs Review | Needs Review | Edge Case |
| TC-ADM-054 | Pay grade with a 51-character name created through the API cannot be re-saved in the UI | REQ-ADM-024, REQ-API-010 | Needs Review | No | Edge Case |
| TC-ADM-055 | Pay grade with a 61-character name through the API (above the database column) | REQ-ADM-024, REQ-API-010 | Needs Review | No | Edge Case |
| TC-ADM-056 | Duplicate pay grade name is flagged as already existing | REQ-ADM-023 | Yes | Yes | Edge Case |
| TC-ADM-060 | Admin creates, renames and deletes an employment status | REQ-ADM-025 | Yes | Yes | Regression |
| TC-ADM-061 | Employment status name: 50 characters accepted, 51 rejected | REQ-ADM-025 | Yes | Yes | Edge Case |
| TC-ADM-062 | Existing employment status is flagged as already existing | REQ-ADM-025 | Yes | Yes | Edge Case |
| TC-ADM-063 | Admin creates, renames and deletes a job category | REQ-ADM-026 | Yes | Yes | Regression |
| TC-ADM-064 | Job category name: 50 characters accepted, 51 rejected | REQ-ADM-026 | Yes | Yes | Edge Case |
| TC-ADM-065 | Existing job category is flagged as already existing | REQ-ADM-026 | Yes | Yes | Edge Case |
| TC-ADM-066 | Admin creates, renames and deletes a work shift | REQ-ADM-027 | Yes | Yes | Regression |
| TC-ADM-067 | Work shift name: 50 characters accepted, 51 rejected | REQ-ADM-027 | Yes | Yes | Edge Case |
| TC-ADM-068 | Existing work shift name is flagged as already existing | REQ-ADM-027 | Yes | Yes | Edge Case |
| TC-ADM-069 | Work shift end time must be after the start time | REQ-ADM-027 | Yes | Yes | Edge Case |
| TC-ADM-070 | General Information shows the organization details as read-only until edit is switched on | REQ-ADM-030 | Yes | No | Regression |
| TC-ADM-071 | Organization email longer than 30 characters is flagged (no save) | REQ-ADM-030 | Needs Review | No | Edge Case |
| TC-ADM-072 | Saving the organization name renames the structure root | REQ-ADM-030 | Needs Review | No | Edge Case |
| TC-ADM-073 | Admin creates, renames and deletes a location | REQ-ADM-031 | Yes | Yes | Regression |
| TC-ADM-074 | Locations list filters by name, city and country | REQ-ADM-031 | Yes | Yes | Regression |
| TC-ADM-075 | Location name longer than 100 characters is rejected | REQ-ADM-031 | Yes | Yes | Edge Case |
| TC-ADM-076 | Location zip code longer than 30 characters is rejected | REQ-ADM-031 | Yes | Yes | Edge Case |
| TC-ADM-077 | Location phone accepts only digits and + - / ( ) | REQ-ADM-031 | Yes | Yes | Edge Case |
| TC-ADM-078 | Duplicate location name in the UI form | REQ-ADM-032 | Needs Review | Needs Review | Edge Case |
| TC-ADM-079 | Duplicate location name through the API | REQ-ADM-032, REQ-API-010 | Needs Review | No | Edge Case |
| TC-ADM-080 | Organization Structure shows the tree under the root | REQ-ADM-033 | Yes | Yes | Regression |
| TC-ADM-081 | Admin adds, renames and deletes a sub unit under the root | REQ-ADM-033 | Yes | Yes | Regression |
| TC-ADM-082 | Sub unit fields reject values over their limits (no save) | REQ-ADM-033 | Yes | Yes | Edge Case |
| TC-ADM-083 | Existing sub unit name is flagged as already existing | REQ-ADM-033 | Yes | Yes | Edge Case |
| TC-ADM-084 | Root unit of the structure cannot be deleted | REQ-ADM-033 | Needs Review | No | Edge Case |
| TC-ADM-090 | Admin creates, renames and deletes a skill | REQ-ADM-040 | Yes | Yes | Regression |
| TC-ADM-091 | Skill name over 120 and description over 400 characters are rejected | REQ-ADM-040 | Yes | Yes | Edge Case |
| TC-ADM-092 | Existing skill is flagged as already existing | REQ-ADM-040 | Yes | Yes | Edge Case |
| TC-ADM-093 | Admin creates, renames and deletes an education level | REQ-ADM-041 | Yes | Yes | Regression |
| TC-ADM-094 | Education level: 100 characters accepted, 101 rejected | REQ-ADM-041 | Yes | Yes | Edge Case |
| TC-ADM-095 | Existing education level is flagged as already existing | REQ-ADM-041 | Yes | Yes | Edge Case |
| TC-ADM-096 | Admin creates, renames and deletes a license | REQ-ADM-042 | Yes | Yes | Regression |
| TC-ADM-097 | License name: 100 characters accepted, 101 rejected | REQ-ADM-042 | Yes | Yes | Edge Case |
| TC-ADM-098 | Duplicate license name is flagged as already existing | REQ-ADM-042 | Yes | Yes | Edge Case |
| TC-ADM-099 | Admin creates, renames and deletes a language | REQ-ADM-043 | Yes | Yes | Regression |
| TC-ADM-100 | Language name: 120 characters accepted, 121 rejected | REQ-ADM-043 | Yes | Yes | Edge Case |
| TC-ADM-101 | Existing language is flagged as already existing | REQ-ADM-043 | Yes | Yes | Edge Case |
| TC-ADM-102 | Admin creates, renames and deletes a membership | REQ-ADM-044 | Yes | Yes | Regression |
| TC-ADM-103 | Membership name length limit in the UI | REQ-ADM-044 | Needs Review | Needs Review | Edge Case |
| TC-ADM-104 | Existing membership is flagged as already existing | REQ-ADM-044 | Yes | Yes | Edge Case |
| TC-ADM-105 | Memberships of 51 and 100 characters created through the API, then re-saved in the UI | REQ-ADM-044, REQ-API-010 | Needs Review | No | Edge Case |
| TC-ADM-106 | Nationalities list is paged and shows the full total | REQ-ADM-045 | Yes | Yes | Regression |
| TC-ADM-107 | Admin creates, renames and deletes a nationality | REQ-ADM-045 | Yes | Yes | Regression |
| TC-ADM-108 | Nationality name: 100 characters accepted, 101 rejected | REQ-ADM-045 | Yes | Yes | Edge Case |
| TC-ADM-109 | Existing nationality is flagged as already existing | REQ-ADM-045 | Yes | Yes | Edge Case |
| TC-ADM-110 | Saving a reference data form with an empty name is blocked | REQ-ADM-021, REQ-ADM-023, REQ-ADM-025, REQ-ADM-026, REQ-ADM-027, REQ-ADM-031, REQ-ADM-040, REQ-ADM-041, REQ-ADM-042, REQ-ADM-043, REQ-ADM-044, REQ-ADM-045 | Yes | Yes | Edge Case |
| TC-ADM-120 | Current Corporate Branding colours are applied to the header | REQ-ADM-050 | Yes | No | Regression |
| TC-ADM-121 | Publishing a new theme changes the look of every page | REQ-ADM-050 | Needs Review | No | Edge Case |
| TC-ADM-122 | SMTP fields appear only when an SMTP sending method is selected (no save) | REQ-ADM-051 | Needs Review | No | Regression |
| TC-ADM-123 | Email configuration and subscription changes control outgoing mail | REQ-ADM-051, REQ-ADM-052 | Needs Review | No | Edge Case |
| TC-ADM-124 | Email Subscriptions lists the five leave notification types and their state | REQ-ADM-052 | Yes | No | Regression |
| TC-ADM-125 | Date fields follow the Localization date format | REQ-ADM-053 | Yes | Yes | Regression |
| TC-ADM-126 | Changing the date format updates every date field | REQ-ADM-053 | Needs Review | No | Edge Case |
| TC-ADM-127 | Language Packages lists the active packages | REQ-ADM-054 | Yes | No | Regression |
| TC-ADM-128 | Adding, customising or deleting a language package | REQ-ADM-054 | Needs Review | No | Edge Case |
| TC-ADM-129 | Module Configuration shows a toggle for each optional module | REQ-ADM-055 | Yes | No | Regression |
| TC-ADM-130 | Disabling a module hides its menu, pages, APIs and widgets | REQ-ADM-055 | Needs Review | No | Edge Case |
| TC-ADM-131 | API refuses to disable the Admin or PIM module | REQ-ADM-055 | Needs Review | No | Edge Case |
| TC-ADM-132 | OAuth Client List shows the mobile app client | REQ-ADM-056 | Yes | No | Regression |
| TC-ADM-133 | Registering an OAuth client, and the mobile client being protected | REQ-ADM-056 | Needs Review | No | Edge Case |
| TC-ADM-134 | Social Media Authentication shows the provider list | REQ-ADM-057 | Yes | No | Regression |
| TC-ADM-135 | Active OpenID provider appears on the login page | REQ-ADM-057 | Needs Review | No | Edge Case |
| TC-ADM-136 | LDAP configuration rules (sync interval 1–23 hours) | REQ-ADM-058 | Needs Review | No | Edge Case |
| TC-ADM-140 | Job title options in PIM, Recruitment, Performance and Directory match Admin's list | REQ-ADM-062 | Yes | Yes | Regression |
| TC-ADM-141 | Employment status, job category, sub unit and location options match Admin | REQ-ADM-062 | Yes | Yes | Regression |
| TC-ADM-142 | Pay grade, skill, membership and nationality options in PIM match Admin | REQ-ADM-062 | Yes | Yes | Regression |
| TC-ADM-143 | New, renamed and deleted job title is reflected in the other modules | REQ-ADM-062 | Yes | Yes | Regression |
| TC-ADM-144 | New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave | REQ-ADM-062 | Yes | Yes | Regression |
| TC-ADM-145 | New, renamed and deleted pay grade, qualification, membership and nationality are reflected in PIM | REQ-ADM-062 | Yes | Yes | Regression |
| TC-ADM-146 | Existing username is rejected in PIM "Create Login Details" | REQ-ADM-066 | Yes | Yes | Edge Case |
| TC-ADM-147 | Password policy on PIM "Create Login Details" | REQ-AUTH-009 | No | No | Edge Case |
| TC-ADM-148 | Deleting our employee in PIM removes their system user from Admin | REQ-ADM-065 | Yes | Yes | Edge Case |
| TC-ADM-149 | Deleting a pay grade in use: effect on our employee's salary record | REQ-ADM-063 | Needs Review | Needs Review | Edge Case |
| TC-ADM-150 | Deleting qualifications and a membership in use: effect on our employee | REQ-ADM-063 | Needs Review | Needs Review | Edge Case |
| TC-ADM-151 | Deleting a location, employment status, job category and nationality in use: effect on our employee | REQ-ADM-063 | Needs Review | Needs Review | Edge Case |
| TC-ADM-152 | Deleting a parent sub unit removes its child and our employee's sub unit | REQ-ADM-033, REQ-ADM-063 | Needs Review | Needs Review | Edge Case |
| TC-ADM-153 | Deleting a work shift with our employee assigned removes the assignment | REQ-ADM-063, REQ-ADM-027 | Needs Review | Needs Review | Edge Case |
| TC-API-001 | Public version endpoint answers without a session | REQ-API-001 | Yes | Yes | Regression |
| TC-API-002 | Admin endpoints return data for an Admin session | REQ-API-003 | Yes | Yes | Smoke |
| TC-API-003 | Admin endpoints reject requests without a session | REQ-API-005, REQ-API-002, REQ-AUTH-006 | Yes | Yes | Edge Case |
| TC-API-004 | Paging with limit and offset returns disjoint pages and the full total | REQ-API-006 | Yes | Yes | Regression |
| TC-API-005 | Sorting by an allowed field works in both directions | REQ-API-006 | Yes | Yes | Regression |
| TC-API-006 | User list filters return only matching records | REQ-API-006, REQ-ADM-011, REQ-ADM-012 | Yes | Yes | Regression |
| TC-API-007 | Unknown query parameter is rejected with 422 Invalid Parameter | REQ-API-007 | Yes | Yes | Edge Case |
| TC-API-008 | Invalid sort field, sort order, negative limit and non-numeric id are rejected | REQ-API-007 | Yes | Yes | Edge Case |
| TC-API-009 | Unknown record id returns 404 Record Not Found | REQ-API-008 | Yes | Yes | Edge Case |
| TC-API-010 | Username validation endpoint ignores letter case | REQ-API-009, REQ-ADM-004 | Yes | Yes | Edge Case |
| TC-API-011 | Uniqueness endpoint flags an existing job title | REQ-API-009 | Yes | Yes | Edge Case |
| TC-API-012 | Settings endpoints do not return secrets | REQ-API-011, REQ-ADM-051, REQ-ADM-056, REQ-ADM-058 | Yes | Yes | Edge Case |
| TC-API-013 | Error status has the same type in every error response | REQ-API-012 | Needs Review | Needs Review | Edge Case |
| TC-API-014 | API rejects duplicate names for reference data | REQ-API-010, REQ-ADM-021, REQ-ADM-023, REQ-ADM-025, REQ-ADM-026, REQ-ADM-027, REQ-ADM-033, REQ-ADM-040, REQ-ADM-041, REQ-ADM-042, REQ-ADM-043, REQ-ADM-044, REQ-ADM-045 | Yes | Yes | Edge Case |
| TC-API-015 | API rejects over-length names and invalid ranges for reference data | REQ-API-010 | Needs Review | Needs Review | Edge Case |
