# Product Requirements Document: OrangeHRM OS 5.9 (public demo)

| | |
|---|---|
| Version | 0.1, draft for review (M1) |
| Date | 2026-10-24 |
| AUT | https://opensource-demo.orangehrmlive.com/, OrangeHRM OS 5.9, REST API 2.8.0 |
| Based on | Read-only exploration as Admin (`docs/application-inventory.md`), official Starter help articles, and the official source at tag v5.9 |
| Owner / reviewer | Claude (QC) / project reviewer |

This PRD reverse-documents an existing product for test design. It doesn't define new features. Each requirement says where it comes from, so the reviewer can see what we saw ourselves and what we took from documentation.

## How to read this document

**Source** column:

| Value | Meaning |
|---|---|
| **Obs** | Observed on the demo during M1. Evidence path given. |
| **Doc** | Stated in an official OrangeHRM help article |
| **Src** | Read in the official v5.9 source code. This is how the product is built, but the demo's configuration may differ. |
| **NC** | Needs confirmation. Plausible, but not verified. Not to be used as an expected result until confirmed. |

Where a message text comes from source code rather than the screen, the acceptance criterion says "(text per Src, confirm in M2)". Translation strings can be changed per installation, so the exact wording is only a candidate until we see it.

**Priority** is proposed by QC based on business impact and how often the feature is used. The reviewer may change it.

### References

| Ref | Location |
|---|---|
| E0 | `evidence/m0/playwright-mcp-login-snapshot.yml` |
| E1 | `evidence/m1/01-login-dashboard/` |
| E2 | `evidence/m1/02-module-tour/` (see `module-summary.md`) |
| E3 | `evidence/m1/03-menus/` |
| E4 | `evidence/m1/04-forms-view-only/` (forms opened, nothing saved) |
| EP | `evidence/m1/api-probes.txt` |
| H1 | [How to log out](https://starterhelp.orangehrm.com/hc/en-us/articles/4417191955474) |
| H2 | [How to Add a User Account](https://starterhelp.orangehrm.com/hc/en-us/articles/360018588480) |
| H3 | [How to Add/Remove a Supervisor or Subordinates](https://starterhelp.orangehrm.com/hc/en-us/articles/360018590920) |
| H4 | [How to Add an Employee](https://starterhelp.orangehrm.com/hc/en-us/articles/360018588500) |
| H5 | [How to Filter the Employee List](https://starterhelp.orangehrm.com/hc/en-us/articles/360018657779) |
| H6 | [How to Terminate an Employee with a Future Date](https://starterhelp.orangehrm.com/hc/en-us/articles/360018657539) |
| H7 | [Configure your System to use Leave Module](https://starterhelp.orangehrm.com/hc/en-us/articles/360018660419) |
| H8 | [How to Apply for Leave](https://starterhelp.orangehrm.com/hc/en-us/articles/360018591360) |
| H9 | [How to Assign Leave](https://starterhelp.orangehrm.com/hc/en-us/articles/360018591400) |
| H10 | [How to Approve Leave as an Admin or Supervisor](https://starterhelp.orangehrm.com/hc/en-us/articles/360018659479) |
| H11 | [How to Create Performance Reviews](https://starterhelp.orangehrm.com/hc/en-us/articles/360018658059) |
| C1 | [AuthenticationService.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/AuthenticationService.php) |
| C2 | [V5_4_0/Migration.php](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V5_4_0/Migration.php) (default password policy) |
| C3 | [PasswordStrengthService.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/PasswordStrengthService.php), [ConfigService.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/Service/ConfigService.php) |
| C4 | [ResetPasswordService.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Service/ResetPasswordService.php) |
| C5 | [UpdatePasswordAPI.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Api/UpdatePasswordAPI.php) |
| C6 | [SaveSystemUser.vue](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmAdminPlugin/pages/systemUser/SaveSystemUser.vue), [UserService.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/Service/UserService.php) |
| C7 | [EmployeeService.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Service/EmployeeService.php), [EmployeeAPI.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Api/EmployeeAPI.php), [EmpPicture.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/entity/EmpPicture.php) |
| C8 | [EmployeeTerminationAPI.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Api/EmployeeTerminationAPI.php) |
| C9 | [Leave.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmLeavePlugin/entity/Leave.php), [LeaveApplicationService.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmLeavePlugin/Service/LeaveApplicationService.php), [LeaveAssignmentService.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmLeavePlugin/Service/LeaveAssignmentService.php), [LeaveAllocationServiceException.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmLeavePlugin/Exception/LeaveAllocationServiceException.php) |
| C10 | [LeaveBalance.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmLeavePlugin/Entitlement/LeaveBalance.php), [AddEntitlement.vue](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmLeavePlugin/pages/entitlements/AddEntitlement.vue), [SaveLeaveType.vue](https://github.com/orangehrm/orangehrm/blob/v5.9/src/client/src/orangehrmLeavePlugin/pages/leaveType/SaveLeaveType.vue) |
| C11 | [WorkflowStateMachine.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCorePlugin/entity/WorkflowStateMachine.php) |
| C12 | [AdministratorAccessSubscriber.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAuthenticationPlugin/Subscriber/AdministratorAccessSubscriber.php), [PurgeEmployeeController.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmMaintenancePlugin/Controller/PurgeEmployeeController.php) |
| C13 | [OAuthServer.php](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCoreOAuthPlugin/Server/OAuthServer.php), [Admin routes.yaml](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/config/routes.yaml) |

The help articles (H) are written for the OrangeHRM **Starter** edition (the open-source product) and don't state a version (A-002). A research agent collected the help and source facts. I re-checked a sample against the source: password policy defaults, username length 5–40, name lengths of 30, Employee ID length of 10, and the leave status codes. All matched. The rest are cited, but haven't been individually re-read by me.

## 1. Product overview

OrangeHRM OS is an open-source HR management system: employee records (PIM), user administration, leave, time and attendance, recruitment, performance, claims, an employee directory, and a social feed (Buzz). Version 5.x is a Vue single-page application on top of a PHP back end. The UI talks to a REST API under `/web/index.php/api/v2/`.

The public demo runs 5.9 with a single published Admin login. Everyone on the internet shares it. Other visitors create and change data while we use it: during M1, the Admin's display name changed twice in about 20 minutes ("John Doe" → "manda user" → "manday user"). The first name is from a run whose files were later overwritten. The other two are in E1/E2 and E4. That matters for test design. Expected results can't depend on specific names or counts, and anything we create can be changed by someone else.

## 2. Users and roles

| Role | What it is | Can we use it? |
|---|---|---|
| Admin | Manages the whole system (H2). The demo login is an Admin. All 12 modules are visible. | Yes (Obs, E1) |
| ESS | An employee who manages their own information (H2). Four ESS users exist in the demo data (E2 `11-admin-snapshot.md`). | **No credentials.** Requires creating a user (Q-009) |
| Supervisor | Not a user role. An employee becomes a supervisor when others report to them (PIM > Report-to). Supervisors handle their subordinates' leave and timesheets (H3). | Same as ESS |

Everything in §4 was observed from the Admin view unless stated otherwise. Requirements about what ESS or a supervisor can or can't see are NC until we can log in as one.

## 3. Business rules

These rules cut across modules. The functional requirements refer to them by ID.

| ID | Rule | Source |
|---|---|---|
| BR-001 | A user can log in only if their account is Enabled, they are linked to an employee, and that employee is not terminated. Otherwise login is refused with "Account disabled", "Employee is terminated", or "Invalid credentials". | Src C1; "must be Enabled to log in" Doc H2 |
| BR-002 | Default password policy: at least 8 characters, at least one each of upper-case, lower-case, number, and special character, no spaces, required strength "strong", maximum 64 characters. **The demo's actual policy is NC** (A-001). | Src C2, C3 |
| BR-003 | Usernames are 5–40 characters and unique | Src C6 |
| BR-004 | A user can't delete their own account. In demo mode, the default admin can't be deleted either. | Src C6 |
| BR-005 | Leave statuses: Rejected, Cancelled, Pending Approval, Scheduled, Taken. Applied leave starts as Pending Approval, and assigned leave starts as Scheduled. | Doc H10; Src C9 |
| BR-006 | Non-working days in the work week, and holidays, are not counted as leave days | Doc H7; Src C9 |
| BR-007 | Leave balance = entitlement − (scheduled + taken). Pending leave is also deducted if that setting is on. **The demo's setting is NC** (Q-012). | Src C10 |
| BR-008 | An employee applying for leave can't exceed their balance. An admin assigning leave can, after confirming a warning. | Src C9 |
| BR-009 | Overlapping leave requests for the same employee are rejected | Src C9 |
| BR-010 | Supervisors act only on their own subordinates' leave and timesheets. Admins act on everyone's. | Doc H3, H10 |
| BR-011 | On the termination date, the employee drops out of the "current employees" list and their user account is disabled | Doc H6 |
| BR-012 | Maintenance functions require the admin to re-enter their password. That access is dropped when the admin navigates to any other page. | Obs E2 `59-maintenance-snapshot.md`; Src C12 |

## 4. Functional requirements

### 4.1 Authentication and account (AUTH)

| ID | Requirement | Acceptance criteria | Source | Evidence | Priority |
|---|---|---|---|---|---|
| REQ-AUTH-001 | A user with valid credentials can log in | Entering a valid Username and Password and clicking **Login** opens `/dashboard/index`, with the user's name in the header | Obs | E1 `07-login-wait-dashboard.md`, `10-dashboard-snapshot.md` | High |
| REQ-AUTH-002 | Login is refused for wrong credentials | Login is not granted and an error is shown: "Invalid credentials" (text per Src, confirm in M2) | Src | C1 | High |
| REQ-AUTH-003 | Login is refused for disabled users and terminated employees | Per BR-001 (text per Src, confirm in M2). Needs a disabled or terminated user as test data (Q-009). | Src | C1 | Medium |
| REQ-AUTH-004 | Username and Password are mandatory on the login form | Submitting with either field empty doesn't log in, and the field is flagged. **NC:** the exact behavior and message were not observed. | NC | — | High |
| REQ-AUTH-005 | A logged-in user can log out | User dropdown → **Logout** returns to the login page. Afterwards, protected pages are not reachable without logging in again (NC: confirm in M2). | Obs + Doc | E3 `*-user-dropdown.md`; H1 | High |
| REQ-AUTH-006 | Protected pages and API endpoints require a session | Without a session, `GET /api/v2/pim/employees` returns 401 `{"error":{"status":401,"message":"Session expired"}}`. UI pages redirect to the login page (NC for UI pages: confirm in M2). | Obs | EP | High |
| REQ-AUTH-007 | A user can request a password reset by username | **Forgot your password?** opens `/auth/requestPasswordResetCode` with Username, **Cancel**, and **Reset Password**. No reset is sent if the user is disabled, has no employee, is terminated, or has no work email. Reset links expire after 1 day, and only the latest one is valid. Email delivery can't be verified on the demo (L-06). | Obs (page) + Src (rules) | E0; E4 `*-forgot-password-snapshot.md`; C4 | Medium |
| REQ-AUTH-008 | A logged-in user can change their password | User dropdown → **Change Password** opens `/pim/updatePassword` showing Username as plain text (not editable), Current Password\*, Password\*, Confirm Password\*, **Cancel**, **Save**. The current password must be correct, and the new one must satisfy BR-002. A mismatch shows "Passwords do not match" (text per Src, confirm in M2). | Obs (form) + Src | E4 `*-change-password-snapshot.md`; C3, C5 | Medium |
| REQ-AUTH-009 | New passwords are checked against the password policy | Passwords that break BR-002 are rejected with a message naming the broken rule, e.g. "Should have at least 8 characters" (text per Src, confirm in M2). Applies to Add User, Add Employee with login, and Change Password. | Src | C2, C3 | Medium |

Changing the shared Admin's password on the demo would lock other visitors out. REQ-AUTH-008 must only be executed against a user we created (Q-009).

### 4.2 Navigation and layout (NAV)

| ID | Requirement | Acceptance criteria | Source | Evidence | Priority |
|---|---|---|---|---|---|
| REQ-NAV-001 | The side panel lists the modules available to the user | Admin sees: Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz, in that order. Each opens its landing page (inventory §5). | Obs | E1 `10-dashboard-snapshot.md`; E2 | High |
| REQ-NAV-002 | The side panel has a Search box | The box is present. **NC:** the filtering behavior was not exercised. | Obs (presence) | E1 | Low |
| REQ-NAV-003 | Each module shows its top menu with the items listed in the inventory (§4.3), with dropdown sub-items | Example: Admin > Job opens a dropdown with Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts. At narrower widths, extra items move under **More**. | Obs | E3; E2 | Medium |
| REQ-NAV-004 | The user dropdown offers About, Support, Change Password, Logout | All four are shown in this order | Obs | E3 `*-user-dropdown.md` | Medium |

### 4.3 Dashboard (DASH)

| ID | Requirement | Acceptance criteria | Source | Evidence | Priority |
|---|---|---|---|---|---|
| REQ-DASH-001 | The dashboard shows the user's widgets after login | Visible: **Time at Work** (punch status, today's and this week's hours), **My Actions** (pending items with counts), **Quick Launch**, **Buzz Latest Posts**. The page also calls the leave-today, sub-unit, and location endpoints. The titles of those three widgets weren't captured below the fold (NC). | Obs | E1 `10-dashboard-snapshot.md`, `12-dashboard-network.md` | Medium |
| REQ-DASH-002 | Quick Launch offers shortcuts | Shown: Assign Leave, Leave List, Timesheets, Apply Leave, My Leave, My Timesheet. **NC:** each one's destination was not clicked in M1. | Obs (presence) | E1 | Low |

### 4.4 Admin: User Management (ADM)

| ID | Requirement | Acceptance criteria | Source | Evidence | Priority |
|---|---|---|---|---|---|
| REQ-ADM-001 | Admin can search system users | Filters: Username, User Role, Employee Name (autocomplete, "Type for hints..."), Status. **Search** filters the list. **Reset** clears the filters. | Obs + Doc | E2 `11-admin-snapshot.md`; H2 | High |
| REQ-ADM-002 | The users list shows the key fields and a record count | Columns: Username, User Role, Employee Name, Status, Actions. A "(n) Records Found" label matches the rows shown. | Obs | E2 `11-admin-snapshot.md` | Medium |
| REQ-ADM-003 | Admin can add a system user | **Add** opens `/admin/saveSystemUser` with User Role\*, Employee Name\*, Status\*, Username\*, Password\*, Confirm Password\*, **Cancel**, **Save**. Saving a valid form creates a user that appears in the list. | Obs (form) + Doc | E4 `*-admin-add-user-snapshot.md`; H2 | High |
| REQ-ADM-004 | Add User validates its fields | All six fields are required. Username must follow BR-003. Password must follow BR-002 and match Confirm Password. Employee Name must be an existing employee (selected from autocomplete; NC). | Obs (\*) + Src | E4; C6, C3 | High |
| REQ-ADM-005 | Admin can edit and delete users, within BR-004 | Each row has a selection checkbox and two icon-only buttons in Actions, with no accessible names. **NC:** which icon is edit and which is delete, the delete confirmation, and bulk delete via the checkboxes. The user's own account can't be deleted (Src). | Obs (controls) + Src | E2 `11-admin-snapshot.md`; C6 | Medium |
| REQ-ADM-006 | Only Enabled users can log in | Covered by BR-001. Tested through REQ-AUTH-003. | Doc + Src | H2; C1 | Medium |

Other Admin areas (Job, Organization, Qualifications, Nationalities, Corporate Branding, Configuration) exist (E3). Their behavior was not explored, and no requirements are written for them yet. See the scope proposal.

### 4.5 PIM (PIM)

| ID | Requirement | Acceptance criteria | Source | Evidence | Priority |
|---|---|---|---|---|---|
| REQ-PIM-001 | Admin can search the employee list | Filters: Employee Name, Employee Id, Employment Status, Include (default **Current Employees Only**), Supervisor Name, Job Title, Sub Unit. Filters can be combined. **Reset** clears them. | Obs + Doc | E2 `17-pim-snapshot.md`; H5 | High |
| REQ-PIM-002 | The employee list is tabular, paged, and sortable | Columns: Id, First (& Middle) Name, Last Name, Job Title, Employment Status, Sub Unit, Supervisor, Actions. A record count is shown, with paging when results exceed one page (98 records gave 2 pages). Column headers sort (Doc; sort direction behavior NC). | Obs + Doc | E2; H5 | Medium |
| REQ-PIM-003 | Admin can add an employee | **Add Employee** (`/pim/addEmployee`) has First Name, Middle Name, Last Name (Employee Full Name\*), Employee Id, a photo picker, **Cancel**, **Save**. Saving creates the employee and opens their record (NC: post-save page). | Obs (form) + Doc | E4 `*-pim-add-employee-snapshot.md`; H4 | High |
| REQ-PIM-004 | Employee name and ID are validated | First and Last Name are required, and Middle Name is optional. Each name is at most 30 characters. Employee Id is pre-filled with a generated value ("0395" was observed), can be edited, is at most 10 characters, and must be unique. | Obs (\*, pre-fill) + Doc + Src | E4; H4; C7 | High |
| REQ-PIM-005 | Employee photo is restricted by type and size | Accepted: .jpg/.jpeg, .png, .gif (also .jfif in Src), under 1 MB. Other files are rejected (message NC). | Doc + Src | H4; C7 | Low |
| REQ-PIM-006 | Login details can be created together with the employee | Turning on **Create Login Details** adds Username\*, Status, Password\*, Confirm Password\*. These follow BR-002 and BR-003. | Obs + Doc | E4 `*-pim-add-employee-with-login-snapshot.md`; H4 | Medium |
| REQ-PIM-007 | An employee record is organized in tabs | Tabs: Personal Details, Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, Memberships. Personal Details includes Custom Fields and Attachments sections. | Obs | E2 `41-my-info-snapshot.md` | Medium |
| REQ-PIM-008 | Admin can terminate an employee | Termination Reason and Date are required, the Note is optional (≤255 characters), and the date may be in the future. On the termination date, BR-011 applies. | Doc + Src | H6; C8 | Medium |

### 4.6 Leave (LEAVE)

| ID | Requirement | Acceptance criteria | Source | Evidence | Priority |
|---|---|---|---|---|---|
| REQ-LEAVE-001 | Admin can filter the leave list | Filters: From Date, To Date, Show Leave with Status\* (required), Leave Type, Employee Name, Sub Unit. Columns: Date, Employee Name, Leave Type, Leave Balance (Days), Number of Days, Status, Comments, Actions. "No Records Found" is shown when nothing matches. | Obs | E2 `23-leave-snapshot.md` | High |
| REQ-LEAVE-002 | Leave statuses follow BR-005 | The status filter offers the BR-005 statuses (NC: option list not opened in M1) | Doc + Src | H10; C9 | High |
| REQ-LEAVE-003 | An employee can apply for leave only against leave types where they have a balance | With no entitlement, **Apply Leave** shows "No Leave Types with Leave Balance" and no form. With a balance, the form offers Leave Type, From/To Date, Duration (full day, half day morning/evening, specify time), partial-day options for multi-day requests, and Comments (form per Doc, not yet observed). | Obs (no-balance case) + Doc | E4 `*-leave-apply-snapshot.md`; H8 | High |
| REQ-LEAVE-004 | Applied leave follows the balance and overlap rules | A request beyond the balance is refused (BR-008, "Leave Balance Exceeded" per Src). Overlapping requests are refused (BR-009). A new request becomes Pending Approval (BR-005). Non-working days and holidays are not counted (BR-006). | Src + Doc | C9; H7 | High |
| REQ-LEAVE-005 | Admin can assign leave to an employee | **Assign Leave** has Employee Name\*, Leave Type\*, Leave Balance (display), From Date\*, To Date\*, Comments, **Assign**. Assigned leave becomes Scheduled. Assigning beyond the balance shows a confirmation warning first (BR-008). | Obs (form) + Src | E4 `*-leave-assign-snapshot.md`; C9 | High |
| REQ-LEAVE-006 | Admin and supervisors can approve, reject, or cancel leave | Actions are available per request and in bulk. Supervisors see only their subordinates (BR-010). | Doc | H10 | High |
| REQ-LEAVE-007 | Users can view their own leave | **My Leave** (`/leave/viewMyLeaveList`) has From/To Date, Show Leave with Status\*, Leave Type, and the same columns as the Leave List | Obs | E4 `*-leave-my-leave-snapshot.md` | Medium |
| REQ-LEAVE-008 | Admin can add leave entitlements | Entitlement is required, numeric with up to 2 decimals, maximum 10000. The balance reflects BR-007. | Src | C10 | Medium |
| REQ-LEAVE-009 | Admin configures leave period, leave types, work week, and holidays | The period follows a calendar or financial year, and its end date is calculated. Leave type name is required, ≤50 characters. Work-week days are Full, Half, or Non-working. Holidays are Full or Half Day, optionally repeating annually. | Doc + Src | H7; C10 | Low |

**Q-011:** H9 says only Admin can assign leave, while H3 says supervisors can assign leave to subordinates. This needs confirmation before any supervisor test is written.

### 4.7 Other modules, at the depth seen in M1

These requirements cover what each page shows. Workflow rules from source are noted, but they weren't observed.

| ID | Requirement | Acceptance criteria | Source | Evidence | Priority |
|---|---|---|---|---|---|
| REQ-MYINFO-001 | **My Info** opens the logged-in user's own employee record | Opens `/pim/viewPersonalDetails/empNumber/<own id>` with the tabs from REQ-PIM-007 | Obs | E2 `41-my-info-snapshot.md` | Medium |
| REQ-DIR-001 | Directory lists employees with search | Filters: Employee Name, Job Title, Location. Employees are shown as cards with a record count. | Obs | E2 `53-directory-snapshot.md` | Low |
| REQ-TIME-001 | Admin can look up an employee's timesheet and see timesheets pending action | **Select Employee** (Employee Name\*) + **View**. A "Timesheets Pending Action" table with Employee Name, Timesheet Period, Actions. Timesheet actions are Submit, Approve, Reject, Reset, Modify (Src). | Obs + Src | E2 `29-time-snapshot.md`; C11 | Low |
| REQ-REC-001 | Admin can search candidates and vacancies | Candidates filters: Job Title, Vacancy, Hiring Manager, Status, Candidate Name, Keywords, Date of Application, Method of Application. Vacancies filters: Job Title, Vacancy, Hiring Manager, Status. Candidate workflow actions per Src: Shortlist, Reject, Schedule Interview, Mark Interview Passed/Failed, Offer Job, Decline Offer, Hire. | Obs + Src | E2 `35-recruitment-snapshot.md`; E4 `*-recruitment-vacancies-snapshot.md`; C11 | Low |
| REQ-PERF-001 | Admin can search employee performance reviews | Filters: Employee Name, Job Title, Sub Unit, Include, Review Status, From/To Date. Columns: Employee, Job Title, Sub Unit, Review Period, Due Date, Review Status, Actions. | Obs + Doc | E2 `47-performance-snapshot.md`; H11 | Low |
| REQ-CLAIM-001 | Admin can search employee claims | Filters: Employee Name, Reference Id, Event Name, Status, From/To Date, Include. Columns: Reference Id, Employee Name, Event Name, Description, Currency, Submitted Date, Status, Amount, Actions (**View Details**). Workflow per Src: Submit, Approve, Pay, Cancel, Reject. | Obs + Src | E2 `65-claim-snapshot.md`; C11 | Low |
| REQ-BUZZ-001 | Users can read the Buzz feed and sort it | Post box "What's on your mind?" with **Post**, **Share Photos**, **Share Video**. Sort options: Most Recent, Most Liked, Most Commented Posts. | Obs | E2 `71-buzz-snapshot.md` | Low |
| REQ-MAINT-001 | Maintenance is protected by admin re-authentication | Opening Maintenance shows **Administrator Access** (Username, Password, **Cancel**, **Confirm**) before any function is reachable. Access is dropped when the admin navigates elsewhere (BR-012). | Obs + Src | E2 `59-maintenance-snapshot.md`; C12 | Medium |

## 5. Non-functional requirements

Only items we can test or have observed are listed. There are no published performance targets, so none are set here.

| ID | Requirement | Source | Evidence |
|---|---|---|---|
| NFR-001 | The session cookie is `HttpOnly`, `Secure`, and `SameSite=Lax`, scoped to `/web` | Obs | EP |
| NFR-002 | Each page's content loads asynchronously after navigation. Tests must wait for content, not for the page load event. | Obs | `docs/logs/experiment-log.md` EXP-001 |
| NFR-003 | The top menu adapts to width: items move under **More** at narrower viewports | Obs | E2 vs E3 |
| NFR-004 | Date fields use the format shown in their placeholder (`yyyy-dd-mm` on this demo). The format comes from the localization setting, so tests must read it rather than assume it. | Obs; link to Localization is NC | E2, E4 |
| NFR-005 | Supported browsers: Chrome was used in M1. Other browsers are **NC**. | Obs (Chrome only) | E0–E4 |

## 6. API

The brief named `https://api.orangehrm.com/`. That host returns **421 Misdirected Request** on every path (EP). Nothing official links it to the open-source product. The API the demo actually uses is its own REST API:

| Item | Value | Source |
|---|---|---|
| Base URL | `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2` | Obs (E2 network logs) |
| Version | `GET /core/public/version` → `{"data":{"version":"2.8.0"}}`. No auth needed. | Obs (EP) |
| Auth: session | The `orangehrm` cookie from a UI login. The UI's own calls succeed with it (all 200 in E2). Without it: 401 "Session expired". | Obs (E2, EP) |
| Auth: OAuth2 | Authorization Code and Refresh Token grants only. A client has to be registered at Admin > Configuration > Register OAuth Client, and a user has to consent in the browser. | Src C13; menu Obs E3 |
| Legacy docs | `orangehrm.github.io/orangehrm-api-doc` documents `/api/v1` (OrangeHRM 4.x). **Not applicable to 5.9.** | Doc (dated 2021) |
| Endpoints seen | All are GETs made by the UI on page load, listed per module in `docs/application-inventory.md` §5. Request and response shapes are not documented yet (M2). | Obs |

| ID | Requirement | Acceptance criteria | Source | Priority |
|---|---|---|---|---|
| REQ-API-001 | The public version endpoint is available without authentication | `GET /api/v2/core/public/version` → 200 with `data.version` | Obs (EP) | Medium |
| REQ-API-002 | Protected endpoints reject unauthenticated calls | e.g. `GET /api/v2/pim/employees` with no session → 401, `error.message` = "Session expired" | Obs (EP) | High |
| REQ-API-003 | Endpoints return data for an authenticated session | With a valid session, the endpoints listed per module return 200 with a `data` payload. Structure to be documented in M2. | Obs (status codes only) | High |
| REQ-API-004 | API validation matches UI validation | e.g. creating an employee with a first name over 30 characters is rejected by the API as well as the UI. Write calls need approval (Q-009). | Src C7 (rules); behavior NC | Medium |

## 7. Assumptions

| ID | Assumption | Risk if wrong |
|---|---|---|
| A-001 | The demo uses the installer defaults for configurable rules (password policy, leave settings), unless observed otherwise | Validation tests expect the wrong limits. Mitigation: confirm in M2 before writing expected results. |
| A-002 | The Starter help articles describe OS 5.9 behavior | Doc-sourced requirements may be out of date. Every Doc-only requirement is treated as needing observation in M2. |
| A-003 | The demo's message texts match the v5.9 translation strings | Assertions on exact text fail. Mitigation: capture real texts in M2. |
| A-004 | Supervisor is a derived role (via Report-to), not a selectable User Role | Supervisor scenarios are set up wrongly. The User Role options will be checked in M2. |

## 8. Out of scope

| Item | Reason |
|---|---|
| `api.orangehrm.com` | Unreachable (421), and its relation to OS 5.9 is unknown (Q-008) |
| Performance, load, and security testing | Shared public demo. Not permitted by project rules. |
| Email delivery (password reset, leave notifications) | No mailbox access. The demo's email configuration is unknown. |
| LDAP, Social Media Authentication, OAuth client registration | External dependencies, and changes to shared configuration |
| Maintenance purge functions | Destructive, irreversible, and they affect other visitors' data. Only the access gate (REQ-MAINT-001) is proposed. |
| Admin configuration (Localization, Language Packages, Modules, Corporate Branding, Email settings) | Changing these alters the demo for everyone |
| PIM Data Import, file uploads beyond the photo check | Bulk changes to shared data |
| Upgrade/Advanced features (the **Upgrade** button) | Not part of OS |
| Mobile app | Not part of this AUT |

## 9. Open questions

| ID | Question | Needed by |
|---|---|---|
| Q-008 | Is `api.orangehrm.com` meant to be in scope, or is the demo's `/api/v2` the API under test? | M1 review |
| Q-009 | May we create our own test data on the demo (an ESS user and an employee with the `QA_AI_` prefix, plus entitlements), and delete it afterwards? Without it, ESS, supervisor, password-change, apply-leave, and approval scenarios can't be executed. | M1 review |
| Q-010 | If Q-009 is "no", should ESS and supervisor requirements stay in the PRD as "not executable" and be marked out of execution scope in M3? | M1 review |
| Q-011 | Who can assign leave: Admin only (H9) or also supervisors (H3)? | M2 |
| Q-012 | Does the demo deduct pending leave from the balance (BR-007)? | M2 |
| Q-013 | What password policy is configured on the demo (A-001)? It's readable in Admin without changing anything, so I'd check it in M2 unless told otherwise. | M2 |
