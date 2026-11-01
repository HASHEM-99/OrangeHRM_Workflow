# QA Execution Report — m3-test-design/test-data/test-cases.csv — 32 UI cases selected for automation (D-049)

**Environment:** OrangeHRM OS 5.9 public demo (shared; resets about 00:00 and 12:00 UTC); Playwright Test 1.64.1 + Chromium 156.0.8078.4 (revision 1248); executed by Claude Code in IntelliJ IDEA (connection recorded in environment.json) &middot; https://opensource-demo.orangehrmlive.com/
**Supplier:** OrangeHRM OS 5.9 (API 2.8.0)  **Credentials Selector:** Admin (.env) + run-generated QA_AI_ users
**Started:** 2026-10-31T17:49:57.157Z
**Project Type:** Mixed (29 UI, 3 API)
**WARNING type mismatch:** TC-ADM-014 declared ui, data says api (rendered as api)
**WARNING type mismatch:** TC-ADM-021 declared ui, data says api (rendered as api)
**WARNING type mismatch:** TC-ADM-034 declared ui, data says api (rendered as api)
**Ended:** 2026-10-31T18:00:56.127Z
**Status:** COMPLETE
**Prior runs:** none

## Summary

- Test cases logged: 32 of 32 planned
- Passed: 12
- Failed: 11
- Blocked: 9
- Failed test cases: TC-NAV-002, TC-NAV-003, TC-ADM-001, TC-ADM-002, TC-ADM-009, TC-ADM-012, TC-ADM-023, TC-ADM-041, TC-ADM-140, TC-ADM-143, TC-ADM-144
- Blocked test cases: TC-AUTH-004, TC-ADM-014, TC-ADM-021, TC-ADM-025, TC-ADM-030, TC-ADM-031, TC-ADM-032, TC-ADM-034, TC-ADM-148

## Test case results

### TC-AUTH-001 — PASS

- **Test Case:** Admin logs in with valid credentials
- **Category:** Positive
- **Feature:** Authentication
- **Steps performed:** Open https://opensource-demo.orangehrmlive.com/web/index.php/auth/login. Wait until the "Login" heading and the Username and Password fields are shown. Enter the Admin username and password. Click "Login".
- **Observed:** All assertions held.
- **Expected:** The Dashboard opens at /web/index.php/dashboard/index, and the logged-in user's name is shown in the header.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/auth.spec.ts; Playwright run 20261031T173300Z

### TC-AUTH-002 — PASS

- **Test Case:** Admin logs out from the user menu
- **Category:** Positive
- **Feature:** Authentication
- **Steps performed:** Click the user name in the top-right corner. Click "Logout".
- **Observed:** All assertions held.
- **Expected:** The login page is shown with the "Login" heading.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/auth.spec.ts; Playwright run 20261031T173300Z

### TC-AUTH-004 — BLOCKED

- **Test Case:** Disabled user cannot log in, and can again after being re-enabled
- **Category:** Negative
- **Feature:** Authentication
- **Steps performed:** As Admin, open Admin &gt; User Management &gt; Users and edit &lt;RUN&gt;_ess. Set Status to "Disabled" and click "Save". In the second browser context, log in as &lt;RUN&gt;_ess. Note the message shown. As Admin, edit &lt;RUN&gt;_ess again, set Status to "Enabled" and click "Save". In the second context, log in as &lt;RUN&gt;_ess again.
- **Observed:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Expected:** Step 3: login is refused, the login page stays open and shows "Account disabled" (exact text Needs confirmation).
Step 6: login succeeds and the Dashboard opens.
- **Actual:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

### TC-NAV-001 — PASS

- **Test Case:** Admin entry in the side panel opens System Users
- **Category:** Positive
- **Feature:** Navigation
- **Steps performed:** On the Dashboard, read the side panel entries. Click "Admin".
- **Observed:** All assertions held.
- **Expected:** The side panel lists Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz, in that order.
"Admin" opens /web/index.php/admin/viewSystemUsers with the heading "System Users".
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/navigation.spec.ts; Playwright run 20261031T173300Z

### TC-NAV-002 — FAIL

- **Test Case:** Admin top menu lists every Admin page
- **Category:** Positive
- **Feature:** Navigation
- **Steps performed:** Open each top-menu dropdown in turn and read its items: User Management, Job, Organization, Qualifications, Configuration. Read the single items Nationalities and Corporate Branding.
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** User Management: Users.
Job: Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts.
Organization: General Information, Locations, Structure.
Qualifications: Skills, Education, Licenses, Languages, Memberships.
Nationalities and Corporate Branding are direct items.
Configuration: Email Configuration, Email Subscriptions, Localization, Language Packages, Modules, Social Media Authentication, Register OAuth Client, LDAP Configuration.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/navigation.spec.ts; Playwright run 20261031T173300Z

### TC-NAV-003 — FAIL

- **Test Case:** Every Admin page opens and loads its data
- **Category:** Positive
- **Feature:** Navigation
- **Steps performed:** /admin/viewSystemUsers shows "System Users" → /admin/viewJobTitleList shows "Job Titles" → /admin/viewPayGrades shows "Pay Grades" → /admin/employmentStatus shows "Employment Status" → /admin/jobCategory shows "Job Categories" → /admin/workShift shows "Work Shifts" → /admin/viewOrganizationGeneralInformation shows "General Information" → /admin/viewLocations shows "Locations" → /admin/viewCompanyStructure shows "Organization Structure" → /admin/viewSkills shows "Skills" → /admin/viewEducation shows "Education" → /admin/viewLicenses shows "Licenses" → /admin/viewLanguages shows "Languages" → /admin/membership shows "Memberships" → /admin/nationality shows "Nationalities" → /admin/addTheme shows "Corporate Branding" → /admin/listMailConfiguration shows "Email Configuration"
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: getByRole('heading', { name: 'Email Configuration', exact: true }).first() Expected: visible Timeout: 30000ms Error: element(s) not found Call log:
- **Expected:** Each page shows its own heading and content, with no error message.
Every /api/v2/admin/* call made by the page returns 200.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: getByRole('heading', { name: 'Email Configuration', exact: true }).first() Expected: visible Timeout: 30000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/navigation.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-001 — FAIL

- **Test Case:** System Users page shows its filters, columns and record count
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Open Admin &gt; User Management &gt; Users. Wait for the "System Users" heading. Read the filter area, the buttons, the column headers and the record label. Compare the record count with meta.total in the page's GET /api/v2/admin/users response.
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** Filters: Username, User Role, Employee Name ("Type for hints..."), Status. Buttons: Reset, Search, Add.
Columns: Username, User Role, Employee Name, Status, Actions. Every row has the delete (trash) and edit (pencil) icons. Every row shows a selection checkbox except the logged-in user's own row, which is not selectable.
The label reads "(n) Records Found", where n equals meta.total.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-002 — FAIL

- **Test Case:** Searching by an exact username returns only that user
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Type "Admin" in the Username filter. Click "Search".
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** "(1) Record Found" is shown, with one row: Username "Admin", User Role "Admin".
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-009 — FAIL

- **Test Case:** Add User form shows the six required fields
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** Click "Add". Read the heading, the fields and the buttons. Click "Cancel".
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** URL /web/index.php/admin/saveSystemUser, heading "Add User".
Fields: User Role*, Employee Name*, Status*, Username*, Password*, Confirm Password*.
Buttons: Cancel, Save. Cancel returns to System Users.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-010 — PASS

- **Test Case:** Username shorter than 5 characters is rejected
- **Category:** Boundary
- **Feature:** User Management
- **Steps performed:** Type "abcd" in Username and move focus away. Replace it with "qaaib". Click "Cancel".
- **Observed:** All assertions held.
- **Expected:** "abcd": "Should be at least 5 characters" under Username.
"qaaib": no message.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-011 — PASS

- **Test Case:** Username longer than 40 characters is rejected
- **Category:** Boundary
- **Feature:** User Management
- **Steps performed:** Type the 40-character username and move focus away. Add one more character (41). Click "Cancel".
- **Observed:** All assertions held.
- **Expected:** 40 characters: no message.
41 characters: "Should not exceed 40 characters".
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-012 — FAIL

- **Test Case:** Admin creates an ESS user for our own employee
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** On System Users, click "Add". Select User Role "ESS". Type R-20's first name in Employee Name and pick the suggestion. Select Status "Enabled". Enter the username, password and confirmation. Click "Save". Search for &lt;RUN&gt;_ess.
- **Observed:** Failed: Error: expect(page).toHaveURL(expected) failed Expected pattern: /\/pim\/viewPersonalDetails\/empNumber\/\d+$/ Received string:  "https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee" Timeout: 45000ms Call log:   - Expect "toHaveURL" with timeout 45000ms
- **Expected:** A success message appears (text Needs confirmation) and the System Users list opens.
The search returns one row: &lt;RUN&gt;_ess, ESS, R-20's name, Enabled.
- **Actual:** Failed: Error: expect(page).toHaveURL(expected) failed Expected pattern: /\/pim\/viewPersonalDetails\/empNumber\/\d+$/ Received string:  "https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee" Timeout: 45000ms Call log:   - Expect "toHaveURL" with timeout 45000ms
- **Status:** FAIL
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-013 — PASS

- **Test Case:** Existing username is flagged whatever its letter case
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Type "Admin" in Username and wait for the check. Replace it with "admin" and wait for the check. Click "Cancel".
- **Observed:** All assertions held.
- **Expected:** Both values show "Already exists" under Username.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-014 — BLOCKED

- **Test Case:** API rejects a username that differs only in letter case
- **Category:** Negative
- **Endpoint Name:** User Management
- **Request:** POST /api/v2/admin/users with the captured body, username changed to &lt;RUN&gt;_ESS. GET /api/v2/admin/users?username=&lt;RUN&gt;_ESS.
- **Response:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Expected:** The POST is rejected (status and message Needs confirmation; not 200). No second user exists.
- **Actual:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-015 — PASS

- **Test Case:** Password shorter than 7 characters is rejected by the form
- **Category:** Boundary
- **Feature:** User Management
- **Steps performed:** Type "Abcde1" in Password. Replace it with "Abcdef1". Click "Cancel".
- **Observed:** All assertions held.
- **Expected:** 6 characters: "Should have at least 7 characters".
7 characters: no length message.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-016 — PASS

- **Test Case:** Password without a number is rejected by the form
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Type "abcdefgh" in Password. Click "Cancel".
- **Observed:** All assertions held.
- **Expected:** "Your password must contain minimum 1 number" under Password.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-017 — PASS

- **Test Case:** Password containing a space is rejected by the form
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Type "Abc def1!x" in Password. Click "Cancel".
- **Observed:** All assertions held.
- **Expected:** "Your password should not contain spaces" under Password.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-021 — BLOCKED

- **Test Case:** API rejects passwords that break the policy
- **Category:** Negative
- **Endpoint Name:** User Management
- **Request:** POST /api/v2/admin/users with the captured body, changing the username and the password to the first value. Repeat for the other three passwords. GET /api/v2/admin/users and search for &lt;RUN&gt;_pw.
- **Response:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Expected:** All four requests are rejected (status and message Needs confirmation; not 200). No &lt;RUN&gt;_pw user exists.
- **Actual:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-023 — FAIL

- **Test Case:** Saving an empty Add User form flags every required field
- **Category:** Validation
- **Feature:** User Management
- **Steps performed:** Click "Save" without entering anything. Read the messages under each field. Open System Users and confirm the user count is unchanged.
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** The form stays open. "Required" appears under User Role, Employee Name, Status, Username, Password and Confirm Password. No user is created.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/system-users.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-025 — BLOCKED

- **Test Case:** Admin deletes our ESS user
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** On System Users, click the trash icon on the &lt;RUN&gt;_ess row. Read the confirmation dialog and confirm. Search for &lt;RUN&gt;_ess. GET /api/v2/admin/users?username=&lt;RUN&gt;_ess. In a second context, try to log in as &lt;RUN&gt;_ess.
- **Observed:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Expected:** A confirmation dialog is shown (text Needs confirmation).
After confirming, the search shows "No Records Found" and the API returns meta.total 0.
Login as &lt;RUN&gt;_ess is refused.
- **Actual:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-030 — BLOCKED

- **Test Case:** ESS user has no Admin entry in the side panel
- **Category:** Authorization
- **Feature:** Access Control
- **Steps performed:** After login, read the side panel entries.
- **Observed:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Expected:** "Admin" is not in the side panel.
- **Actual:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-031 — BLOCKED

- **Test Case:** ESS user is denied Admin pages opened by URL
- **Category:** Authorization
- **Feature:** Access Control
- **Steps performed:** Open each URL directly in the address bar. Wait for the page to settle.
- **Observed:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Expected:** None of the Admin pages shows its content (no System Users list, no Job Titles list, no Localization form). How the denial is shown Needs confirmation.
- **Actual:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-032 — BLOCKED

- **Test Case:** ESS session is denied the Admin users and job titles APIs
- **Category:** Authorization
- **Feature:** Access Control
- **Steps performed:** Send each GET from the ESS session.
- **Observed:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Expected:** Neither request returns 200 with data. Status and message Need confirmation.
- **Actual:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-034 — BLOCKED

- **Test Case:** ESS session cannot create a job title through the API
- **Category:** Authorization
- **Endpoint Name:** Access Control
- **Request:** POST /api/v2/admin/job-titles from the ESS session with the captured body and title &lt;RUN&gt;_EssWrite. As Admin, search the Job Titles list for &lt;RUN&gt;_EssWrite.
- **Response:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Expected:** The POST is denied (status Needs confirmation; not 200). No job title &lt;RUN&gt;_EssWrite exists.
- **Actual:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-041 — FAIL

- **Test Case:** Admin creates, renames and deletes a job title
- **Category:** Positive
- **Feature:** Job
- **Steps performed:** Click "Add" on Job Titles, enter the title and description, click "Save". Edit the new title, rename it to &lt;RUN&gt;_JobTitle_Ed and save. Delete it from the list and confirm. GET /api/v2/admin/job-titles/{id} with the id captured at creation.
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** After save: &lt;RUN&gt;_JobTitle is listed with its description.
After rename: only &lt;RUN&gt;_JobTitle_Ed is listed.
After delete: it is no longer listed. The GET result Needs confirmation for a soft-deleted title.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/data/10-job-title.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-044 — PASS

- **Test Case:** Existing job title is flagged as already existing
- **Category:** Validation
- **Feature:** Job
- **Steps performed:** Type an existing job title exactly as listed. Click "Cancel".
- **Observed:** All assertions held.
- **Expected:** "Already exists" under Job Title.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/job-titles.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-140 — FAIL

- **Test Case:** Job title options in PIM, Recruitment, Performance and Directory match Admin's list
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** PIM Employee List filter: Job Title → Job tab (employee 303): Job Title → Recruitment Add Vacancy: Job Title → Performance Add KPI: Job Title
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** Every dropdown offers exactly the Admin job titles.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/dependencies.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-141 — PASS

- **Test Case:** Employment status, job category, sub unit and location options match Admin
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** PIM Employee List filter: Employment Status → Job tab: Employment Status → Job tab: Job Category → PIM Employee List filter: Sub Unit → Job tab: Sub Unit → Leave List filter: Sub Unit → Job tab: Location → Directory filter: Location
- **Observed:** All assertions held.
- **Expected:** Each dropdown offers exactly the Admin values. The PIM list Sub Unit filter includes the root; the Job tab and Leave filter exclude it.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/dependencies.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-142 — PASS

- **Test Case:** Pay grade, skill, membership and nationality options in PIM match Admin
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** Salary &gt; Add: Pay Grade → Qualifications &gt; Skills &gt; Add: Skill → Memberships &gt; Add: Membership → Personal Details: Nationality
- **Observed:** All assertions held.
- **Expected:** Pay grades, memberships and nationalities match exactly. Skills match Admin skills minus the ones the employee already has.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/readonly/dependencies.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-143 — FAIL

- **Test Case:** New, renamed and deleted job title is reflected in the other modules
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** after create: PIM Employee List filter Job Title → after create: Job tab (employee 303) Job Title → after create: Recruitment Add Vacancy Job Title → after create: Performance Add KPI Job Title
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** After create: offered in all five. After rename: offered under the new name only. After delete: no longer offered.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/data/10-job-title.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-144 — FAIL

- **Test Case:** New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** empStatus
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** Each record is offered after create, offered under its new name after rename, and gone after delete.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first() Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/data/20-reference-propagation.spec.ts; Playwright run 20261031T173300Z

### TC-ADM-148 — BLOCKED

- **Test Case:** Deleting our employee in PIM removes their system user from Admin
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** Ownership gate (read-only): GET /api/v2/pim/employees/{R-20}. Confirm the empNumber equals the id captured at creation and the first name is this run's QA_AI_&lt;MMDD&gt;&lt;letter&gt;. GET /api/v2/admin/users?empNumber={R-20}. Confirm the only user is &lt;RUN&gt;_ess2 and its id equals the one captured at creation. Dependency gate (read-only): GET /api/v2/pim/employees/{R-20}/supervisors and /subordinates. Confirm both are empty (R-23 from D5b already deleted). If any gate check fails or can't be established: stop, record the case as Not Executed (skipped), and ask the reviewer. Don't delete. Note R-22 in Admin &gt; Users. In PIM, delete R-20 and confirm. Search for &lt;RUN&gt;_ess2 in Admin &gt; Users. GET /api/v2/admin/users?username=&lt;RUN&gt;_ess2.
- **Observed:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Expected:** Steps 1–3: R-20 and R-22 are confirmed as this run's own records, with no other user or link depending on them.
After the delete: R-20 is gone from PIM, the search shows "No Records Found", and the API total is 0.
- **Actual:** Blocked: prerequisite TC-ADM-012 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T173300Z

## Findings

No findings logged yet.

## Proposed requirement (PRD) updates

No PRD updates proposed in this run.

## Cleanup / follow-up

Nothing left needing cleanup.

