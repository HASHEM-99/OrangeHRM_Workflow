# Application Inventory: OrangeHRM OS 5.9 (public demo)

| | |
|---|---|
| Milestone | M1, high-level exploration |
| Explored on | 2026-10-24, 16:00–16:20 UTC |
| Explored as | Admin (the credentials shown on the demo login page) |
| Method | Playwright MCP 0.0.83, Chrome, isolated profile, headed, driven by `project/scripts/mcp-run.mjs` (D-013). Read-only: navigation, opening menus, and Escape only. Nothing was saved, submitted, or deleted. |
| Evidence | `m1-exploration-prd/evidence/01-login-dashboard/`, `m1-exploration-prd/evidence/02-module-tour/`, `m1-exploration-prd/evidence/03-menus/`, `m1-exploration-prd/evidence/04-forms-view-only/` (forms opened, nothing filled or saved), `m1-exploration-prd/evidence/api-probes.txt` |
| Reusable plans | `m1-exploration-prd/plans/m1-01` to `m1-04*.json` |

**Labels used below:**
- **Observed**: seen on the demo, with the evidence path given
- **Documented**: from an official doc or source, with a URL
- **Inferred**: a reasoned conclusion, not yet verified

Counts and names are point-in-time. The demo is shared, and other visitors change its data while we use it (see §6).

## 1. Environment

| Item | Value | Status | Evidence |
|---|---|---|---|
| Product and version | OrangeHRM OS 5.9 (login page footer) | Observed | `m0-project-setup/evidence/playwright-mcp-login-snapshot.yml`, `m1-exploration-prd/evidence/api-probes.txt` |
| REST API version | `2.8.0`, from `GET /web/index.php/api/v2/core/public/version` (no login needed) | Observed | `m1-exploration-prd/evidence/api-probes.txt` |
| UI | A single-page app. Content renders after the page load event, so snapshots taken too early are empty (EXP-001). | Observed | `project/logs/experiment-log.md` |
| URL pattern | `/web/index.php/<module>/<page>`, e.g. `/pim/viewEmployeeList` | Observed | `m1-exploration-prd/evidence/02-module-tour/module-summary.md` |
| Session | Cookie `orangehrm`, with `path=/web; secure; HttpOnly; SameSite=Lax` | Observed | `m1-exploration-prd/evidence/api-probes.txt` |
| Date input placeholder | `yyyy-dd-mm` (Leave, Performance, Claim, My Info). This depends on the localization setting, not the browser. | Observed. The tie to Admin > Configuration > Localization is Inferred. | `m1-exploration-prd/evidence/02-module-tour/*-snapshot.md` |

## 2. Login page

Observed elements:
- heading "Login"
- the demo credentials printed on the page
- **Username** and **Password** text boxes
- **Login** button
- a **"Forgot your password?"** link
- social links (LinkedIn, Facebook, Twitter, YouTube)
- footer "OrangeHRM OS 5.9" and "OrangeHRM, Inc"

Validation messages, invalid-login behavior, and the forgot-password flow were **not exercised** in M1. They're planned for M2.

The forms reached from the login page and the main modules were opened without filling or saving anything (E4). Their fields are listed in the PRD:
- Forgot Password: Username, Cancel, Reset Password
- Add User
- Add Employee, with and without Create Login Details
- Apply Leave: for Admin it shows "No Leave Types with Leave Balance"
- Assign Leave
- My Leave
- Change Password
- Vacancies

Evidence: `m0-project-setup/evidence/playwright-mcp-login-snapshot.yml`

## 3. Roles

| Role | Status | Notes |
|---|---|---|
| Admin | Observed | The demo account. Its User Role column shows "Admin". It sees all 12 side-menu modules. |
| ESS (Employee Self Service) | Observed in data only | Four ESS users are listed under Admin > User Management (`m1-exploration-prd/evidence/02-module-tour/11-admin-snapshot.md`). **We have no ESS credentials.** What ESS sees has not been verified (Q-010). |
| Supervisor | Not observed | Usually derived from the "Report-to" relationship in OrangeHRM. **Inferred, not verified.** |

## 4. Navigation

### 4.1 Side panel (Admin view, in display order)

Observed links: Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz. There is also a **Search** box that filters the menu.

Evidence: `m1-exploration-prd/evidence/01-login-dashboard/10-dashboard-snapshot.md`

### 4.2 Header

- **Upgrade** button, which links to `orangehrm.com/open-source/upgrade-to-advanced`
- the user's name and avatar, which open a dropdown with **About**, **Support**, **Change Password**, **Logout**
- a help (?) button

Evidence: `m1-exploration-prd/evidence/03-menus/*-user-dropdown.md`

### 4.3 Top menus per module (captured at 1920×1080)

At narrower widths, some items collapse into **More**.

| Module | Top-menu items. Dropdown contents are shown as `Menu ▸ items`. |
|---|---|
| Admin | User Management ▸ Users · Job ▸ Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts · Organization ▸ General Information, Locations, Structure · Qualifications ▸ Skills, Education, Licenses, Languages, Memberships · Nationalities · Corporate Branding · Configuration ▸ Email Configuration, Email Subscriptions, Localization, Language Packages, Modules, Social Media Authentication, Register OAuth Client, LDAP Configuration |
| PIM | Configuration ▸ Optional Fields, Custom Fields, Data Import, Reporting Methods, Termination Reasons · Employee List · Add Employee · Reports |
| Leave | Apply · My Leave · Entitlements ▸ Add Entitlements, Employee Entitlements, My Entitlements · Reports ▸ Leave Entitlements and Usage Report, My Leave Entitlements and Usage Report · Configure ▸ Leave Period, Leave Types, Work Week, Holidays · Leave List · Assign Leave |
| Time | Timesheets ▸ My Timesheets, Employee Timesheets · Attendance ▸ My Records, Punch In/Out, Employee Records, Configuration · Reports ▸ Project Reports, Employee Reports, Attendance Summary · Project Info ▸ Customers, Projects |
| Recruitment | Candidates · Vacancies |
| Performance | Configure ▸ KPIs, Trackers · Manage Reviews ▸ Manage Reviews, My Reviews, Employee Reviews · My Trackers · Employee Trackers |
| Claim | Configuration ▸ Events, Expense Types · Submit Claim · My Claims · Employee Claims · Assign Claim |
| My Info, Directory, Dashboard, Buzz, Maintenance | No top menu |

Evidence: `m1-exploration-prd/evidence/03-menus/*-menu-*.md`

## 5. Module landing pages

Each module link opens the page listed here. "API calls" are the `/api/v2/` requests the page made on load, all returning 200.

| Module | Landing page (redirect target) | What the page shows | API calls on load | Evidence (`m1-exploration-prd/evidence/02-module-tour/`) |
|---|---|---|---|---|
| Dashboard | `/dashboard/index` | Widgets: Time at Work (punch status, today's and this week's hours), My Actions (e.g. "(1) Pending Self Review", "(1) Candidate to Interview"), Quick Launch (Assign Leave, Leave List, Timesheets, Apply Leave, My Leave, My Timesheet), Buzz Latest Posts, and further widgets below the fold | `dashboard/employees/time-at-work`, `dashboard/employees/action-summary`, `dashboard/shortcuts`, `buzz/feed`, `dashboard/employees/leaves`, `dashboard/employees/subunit`, `dashboard/employees/locations` | `../01-login-dashboard/10-dashboard-snapshot.md` |
| Admin | `/admin/viewSystemUsers` | System Users search (Username, User Role, Employee Name, Status), Reset/Search, **Add**, and a table with columns Username, User Role, Employee Name, Status, Actions. "(5) Records Found". | `admin/users` | `11-admin-snapshot.md` |
| PIM | `/pim/viewEmployeeList` | Employee Information search (Employee Name, Employee Id, Employment Status, Include [Current Employees Only], Supervisor Name, Job Title, Sub Unit), **Add**, and a paged table with columns Id, First (& Middle) Name, Last Name, Job Title, Employment Status, Sub Unit, Supervisor, Actions. "(98) Records Found", 2 pages. | `pim/employees`, `admin/employment-statuses`, `admin/job-titles`, `admin/subunits` | `17-pim-snapshot.md` |
| Leave | `/leave/viewLeaveList` | Leave List filter (From Date, To Date, Show Leave with Status\* (required), Leave Type, Employee Name, Sub Unit), and a table with columns Date, Employee Name, Leave Type, Leave Balance (Days), Number of Days, Status, Comments, Actions. "No Records Found" with the default filter. | `leave/employees/leave-requests`, `leave/leave-periods`, `leave/workweek`, `leave/leave-types`, `leave/holidays` | `23-leave-snapshot.md` |
| Time | `/time/viewEmployeeTimesheet` | Select Employee (Employee Name\*, View), and Timesheets Pending Action (Employee Name, Timesheet Period, Actions), "(3) Records Found" | `time/employees/timesheets/list` | `29-time-snapshot.md` |
| Recruitment | `/recruitment/viewCandidates` | Candidates search (Job Title, Vacancy, Hiring Manager, Status, Candidate Name, Keywords, Date of Application From/To, Method of Application), **Add**, and a paged table with columns Vacancy, Candidate, Hiring Manager, Date of Application, Status, Actions. "(60) Records Found". | `recruitment/candidates`, `admin/job-titles`, `recruitment/vacancies`, `recruitment/hiring-managers`, `recruitment/candidates/statuses`, `leave/workweek`, `leave/holidays` | `35-recruitment-snapshot.md` |
| My Info | `/pim/viewPersonalDetails/empNumber/7` | Tabs: Personal Details, Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, Memberships. The Personal Details form includes Employee Full Name\*, Employee Id, Other Id, Driver's License Number, License Expiry Date, Nationality, Marital Status, Date of Birth, Gender, plus Custom Fields (Blood Type, Test_Field) and Attachments. | `pim/employees/7/personal-details`, `pim/employees/7`, `pim/employees/7/custom-fields`, `pim/employees/7/screen/personal/attachments`, `pim/employees`, `leave/workweek`, `leave/holidays` | `41-my-info-snapshot.md` |
| Performance | `/performance/searchEvaluatePerformanceReview` | Employee Reviews search (Employee Name, Job Title, Sub Unit, Include, Review Status, From/To Date), and a table with columns Employee, Job Title, Sub Unit, Review Period, Due Date, Review Status, Actions. "No Records Found". | `performance/employees/reviews`, `admin/job-titles`, `admin/subunits`, `leave/workweek`, `leave/holidays` | `47-performance-snapshot.md` |
| Directory | `/directory/viewDirectory` | Search (Employee Name, Job Title, Location), then employee cards. "(100) Records Found". | `directory/employees` | `53-directory-snapshot.md` |
| Maintenance | `/maintenance/purgeEmployee` | An **Administrator Access** screen asking for Username and Password, with Cancel and Confirm. Module content is hidden until re-authentication. **Not submitted.** | none before confirmation | `59-maintenance-snapshot.md` |
| Claim | `/claim/viewAssignClaim` | Employee Claims search (Employee Name, Reference Id, Event Name, Status, From/To Date, Include), **Assign Claim**, and a table with columns Reference Id, Employee Name, Event Name, Description, Currency, Submitted Date, Status, Amount, Actions ("View Details"). "(3) Records Found". | `claim/employees/requests`, `claim/events`, `leave/workweek`, `leave/holidays` | `65-claim-snapshot.md` |
| Buzz | `/buzz/viewBuzz` | Post box ("What's on your mind?", Post, Share Photos, Share Video), and sort tabs Most Recent / Most Liked / Most Commented Posts | `buzz/feed`, `buzz/anniversaries` | `71-buzz-snapshot.md` |

Screenshots of each page are in the same folders (`<module>.png`).

## 6. Data volatility on the shared demo (Observed)

- **Other visitors create data.** The System Users list contains users such as "Jobinsam@6742" and "FMLName1", which look like test data entered by others. Evidence: `11-admin-snapshot.md`.
- **The Admin account's display name changed during the session.** In a discarded first run at about 15:59 UTC, the header showed "John Doe". From 16:00 UTC it showed "manda user" (E1, E2). At about 16:18 UTC it showed "manday user" (`m1-exploration-prd/evidence/04-forms-view-only/*-leave-apply-snapshot.md`). The discarded run's files were overwritten after a redaction fix, so "John Doe" is recorded from the session transcript, not a saved file. **Conclusion:** names and counts must not be hard-coded as expected results.
- **Counts are snapshots, not facts.** PIM showed 98 current employees and Directory showed 100 records in the same session. These two numbers come from different filters (PIM defaults to current employees) and must not be compared without checking that.

## 7. API (from probes and official sources, details in `m1-exploration-prd/docs/PRD.md` §7)

| Finding | Status | Evidence |
|---|---|---|
| `https://api.orangehrm.com/` (the brief's URL) returns **421 Misdirected Request** on every path tried. The certificate is valid for `*.orangehrm.com`, so this is a server-side virtual-host/SNI mismatch. | Observed | `m1-exploration-prd/evidence/api-probes.txt` |
| The official v1 API docs (`orangehrm.github.io/orangehrm-api-doc`) describe `/api/v1` with OAuth2 `client_credentials`/`password` grants. That is the **OrangeHRM 4.x** API and does not match 5.9. | Documented (last updated 2021) | [orangehrm-api-doc](https://orangehrm.github.io/orangehrm-api-doc/) |
| 5.9 serves REST under `/web/index.php/api/v2/`. Routes are defined per plugin in `config/routes.yaml`. | Observed + Documented (source) | [routes.yaml (Admin)](https://github.com/orangehrm/orangehrm/blob/main/src/plugins/orangehrmAdminPlugin/config/routes.yaml) |
| Without a session, protected endpoints return `401 {"error":{"status":401,"message":"Session expired"}}`. | Observed | `m1-exploration-prd/evidence/api-probes.txt` |
| OAuth2 in 5.9 supports only the Authorization Code and Refresh Token grants. Clients are registered at Admin > Configuration > Register OAuth Client. | Documented (source) + menu Observed | [OAuthServer.php@v5.9](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmCoreOAuthPlugin/Server/OAuthServer.php), `m1-exploration-prd/evidence/03-menus/26-admin-menu-configuration.md` |
| No published official API reference for 5.x was found. | Inferred (search did not find one) | — |

## 8. Limitations found

| ID | Limitation | Impact |
|---|---|---|
| L-01 | Only Admin credentials are available | ESS and Supervisor behavior can't be verified unless a user is created (a write action, needs approval) or credentials are supplied |
| L-02 | The data is shared and changes during use | Expected results must avoid fixed names and counts. Approved test data needs a unique `QA_AI_` prefix. |
| L-03 | Maintenance requires re-entering the admin password, and its functions (purge employee or candidate records, access records) are destructive | Recommend keeping it out of scope beyond the access gate |
| L-04 | `api.orangehrm.com` is unreachable (421) | API testing can only target the demo's own `/api/v2` |
| L-05 | OAuth on 5.9 needs a client registered in Admin plus a browser consent step | Session-cookie auth is the practical option for API tests. Registering a client changes shared config and would need approval. |
| L-06 | Email, LDAP, and social login depend on external services the demo may not have configured | Not verifiable end-to-end |

## 9. Open questions raised by exploration

These are tracked in `m1-exploration-prd/docs/PRD.md` §9 and the decision log:
- **Q-008:** Is `api.orangehrm.com` intended to be in scope, or should the API scope be the demo's `/api/v2`?
- **Q-009:** May we create test data on the shared demo (e.g., an ESS user with the `QA_AI_` prefix), so ESS and supervisor flows can be tested?
- **Q-010:** Without ESS credentials, should ESS-specific requirements stay "Needs confirmation" and out of the M4 execution scope?
