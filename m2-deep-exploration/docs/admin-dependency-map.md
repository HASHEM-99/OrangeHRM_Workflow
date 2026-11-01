# Admin Module Dependency Map

| | |
|---|---|
| Milestone | M2 |
| Date | 2026-10-29 |
| AUT | OrangeHRM OS 5.9 demo (API 2.8.0); source tag `v5.9` |
| Scope rule | Other modules appear here only as consumers or sources of Admin data (D-019). No relationship is listed without evidence. |

## How to read the confidence column

| Label | Meaning |
|---|---|
| **Proven (runtime)** | Observed on the demo in M2, read-only. The other module's page calls the Admin endpoint, or shows exactly the Admin-maintained values. |
| **Proven (source)** | Shown by the official v5.9 source (entity mapping, foreign key, service call, config read). It hasn't been exercised on the demo, usually because doing so would modify data (D-020). |
| **Partially proven** | The source suggests it, but a piece is missing (e.g. a migration that may have changed a foreign key, or behaviour inferred from naming) |

**Evidence keys:**
- **R1** `m2-deep-exploration/evidence/01-admin-pages/`
- **R3** `m2-deep-exploration/evidence/03-admin-dependencies/`
- **R5** `m2-deep-exploration/evidence/05-pim-job-salary-followup/` and `05b-…`
- **OC** `m2-deep-exploration/evidence/03-admin-dependencies/option-comparison.md`
- **DS** `m2-deep-exploration/evidence/source/admin-dependencies-source.md` (line-linked source citations)
- **AS** `m2-deep-exploration/evidence/source/admin-api-source-inventory.md`

I re-read these source claims myself before relying on them: user self-delete guard, organization email ≤30, work shift end > start, Admin/PIM module toggles forced true, PIM employee delete is a hard delete with `ohrm_user` ON DELETE CASCADE, and pay grade → salary ON DELETE CASCADE. All matched.

## 1. Overview

```mermaid
flowchart LR
  subgraph ADMIN[Admin module]
    U[System Users]
    JT[Job Titles]
    PG[Pay Grades]
    ES[Employment Status]
    JC[Job Categories]
    WS[Work Shifts]
    ORG[Org General Info]
    LOC[Locations]
    SU[Structure / Subunits]
    Q[Skills / Education / Licenses / Languages]
    MEM[Memberships]
    NAT[Nationalities]
    CB[Corporate Branding]
    EM[Email Config + Subscriptions]
    LZ[Localization]
    MOD[Modules]
    AUTHCFG[OAuth / Social auth / LDAP]
  end
  JT -->|runtime| PIM[PIM: list filter, Job tab]
  JT -->|runtime| REC[Recruitment: vacancy]
  JT -->|runtime| PERF[Performance: KPI]
  JT -->|runtime| DIR[Directory filter]
  ES -->|runtime| PIM
  JC -->|runtime| PIM
  SU -->|runtime| PIM
  SU -->|runtime| LV[Leave list filter]
  LOC -->|runtime| PIM
  LOC -->|runtime| DIR
  PG -->|runtime| SAL[PIM: Salary]
  Q -->|runtime| QUAL[PIM: Qualifications]
  MEM -->|runtime| PMEM[PIM: Memberships]
  NAT -->|runtime| PERS[PIM: Personal details]
  LZ -->|runtime| ALL[All date fields]
  CB -->|runtime| UI[Whole UI theme]
  U -->|runtime| PIMADD[PIM: Add Employee login]
  MOD -->|source| MENU[Menu, pages, APIs, widgets]
  EM -->|source| MAIL[Leave emails, password reset]
  WS -->|source| LVCALC[Leave duration]
  PIMDEL[PIM: delete employee] -->|source| U
  TERM[PIM: terminate] -->|source| U
  RT[PIM: Report-to] -->|source| ROLE[Supervisor role]
```

## 2. Admin → other modules (outbound)

| # | Admin entity / setting | Consumer (module: feature) | Mechanism | Evidence | Confidence |
|---|---|---|---|---|---|
| DEP-01 | Job Titles | PIM: Employee List "Job Title" filter | The page calls `GET /api/v2/admin/job-titles`. The options equal that response (34/34). | R3 `*-pim-list-network.md`, OC | **Proven (runtime)** |
| DEP-02 | Job Titles | PIM: employee Job tab "Job Title" | Options embedded by the page (no list call). They match Admin titles. | R5 `*-pim-job-116-jobtitle-options.md` | **Proven (runtime)** |
| DEP-03 | Job Titles | Recruitment: Add Vacancy "Job Title" | Calls `GET /api/v2/admin/job-titles`. Identical 34 options. | R3, OC | **Proven (runtime)** |
| DEP-04 | Job Titles | Performance: Add KPI "Job Title" | Calls `GET /api/v2/admin/job-titles`. Identical 34 options. | R3, OC | **Proven (runtime)** |
| DEP-05 | Job Titles | Directory: "Job Title" filter | Embedded options. Identical 34. | R3, OC | **Proven (runtime)** |
| DEP-06 | Job Titles (specification file) | PIM Job tab requests `GET /admin/job-titles/{id}/specification` | It returned **404** when the title has no specification. Read access for ESS is granted in source. | R3 `*-pim-job-network.md`; DS §2.3 | **Proven (runtime)** for the call. See finding F-11. |
| DEP-07 | Employment Status | PIM: Employee List filter; Job tab | List filter calls `GET /admin/employment-statuses`. The Job tab embeds the options (6). | R3, R5, OC | **Proven (runtime)** |
| DEP-08 | Job Categories | PIM: Job tab "Job Category" | Embedded. 9 options = Admin's 9. | R5 | **Proven (runtime)** |
| DEP-09 | Subunits (structure) | PIM: Employee List "Sub Unit" (16, includes the root); Job tab (15, excludes the root); Leave List filter (15, excludes the root) | List filter calls `GET /admin/subunits`. Others embed. Names match the flattened tree. | R3, R5, OC | **Proven (runtime)** |
| DEP-10 | Locations | PIM: Job tab "Location"; Directory: "Location" filter | Embedded. 4 = Admin's 4. | R3, R5, OC | **Proven (runtime)** |
| DEP-11 | Locations, Subunits | Dashboard: employee distribution widgets | `GET /api/v2/dashboard/employees/locations` and `/subunit` | R3 `*-dashboard-network.md`; DS (ChartDao) | **Proven (runtime)** for the calls. Data linkage proven (source). |
| DEP-12 | Pay Grades | PIM: Salary "Pay Grade" | Embedded. 6 = Admin's 6, same names. | R5b | **Proven (runtime)** |
| DEP-13 | Pay Grade currency min/max | PIM: salary amount validation | Service check against the grade's range | DS (EmployeeSalaryComponentAPI) | Proven (source) |
| DEP-14 | Skills | PIM: Qualifications > Skills | Options = Admin skills minus the skills the employee already has (Java and JavaScript on employee 7) | R3, OC | **Proven (runtime)** |
| DEP-15 | Memberships | PIM: Memberships | 6 = Admin's 6, identical | R3, OC | **Proven (runtime)** |
| DEP-16 | Nationalities | PIM: Personal Details "Nationality" | 193 options = Admin total 193 | R3, OC | **Proven (runtime)** (count) |
| DEP-17 | Education, Licenses, Languages | PIM: Qualifications sections | FK from employee qualification rows | DS | Proven (source). Runtime pending, because only the Skills form was opened. |
| DEP-18 | Work Shifts | Leave: duration and "work shift length exceeded"; employee shift assignment | Service uses hours per day and start/end times | DS | Proven (source) |
| DEP-19 | Localization: date format | Every date input and display | `GET /admin/localization` → `dateFormat: "Y-d-m"`. Every date placeholder seen in Admin, PIM, Leave, Performance and Claim is `yyyy-dd-mm`. The source passes `dateFormat` to every page. | R1 body; M1 E2/E4; DS | **Proven (runtime)**, by correlation plus source |
| DEP-20 | Localization: language | UI strings, email templates | Config key | DS | Proven (source) |
| DEP-21 | Corporate Branding | Whole UI theme (colours, logo, banner); login banner | `GET /admin/theme` → custom colours. The header gradient on every page uses `primaryGradientStartColor` `#60ff0b` → `#2d17f3`. | R1 `*-body-admin_theme.md`; R1 screenshots | **Proven (runtime)** (visual) |
| DEP-22 | Modules toggles | Side menu, `/module` pages, `/api/v2/<module>` (403), Dashboard Leave/Time/Buzz widgets, mobile OAuth client | Module status flag | DS; R1 `*-body-admin_modules.md` (all 11 enabled; menu shows all) | Proven (source). Runtime only for "all enabled → all visible". |
| DEP-23 | Email Configuration + Subscriptions | Leave notification emails; password reset email | `mailType` must be configured. Each notification must be enabled. | R1: `sendmail`, all 5 leave notifications **disabled**; DS | Proven (source). Current demo state recorded. |
| DEP-24 | Organization: name | Company Structure root node name | Saving the organization renames the level-0 subunit | DS | Proven (source). Runtime state consistent: both are "OrangeHRM". |
| DEP-25 | Social auth providers | Login page provider buttons | Active providers are listed | DS; R1: 0 providers | Proven (source) |
| DEP-26 | OAuth clients | Mobile app / API clients; tied to Modules > Mobile | Service | DS; R1: 1 client (`orangehrm_mobile_app`) | Proven (source) |
| DEP-27 | LDAP | Login chain; employee/user creation by sync | Config + service | DS; R1: LDAP disabled | Proven (source) |
| DEP-28 | System Users (usernames) | PIM: Add Employee → Create Login Details | Typing an existing username ("Admin") shows **"Username already exists"** | R3 `*-pim-add-username-form.md` | **Proven (runtime)** |

## 3. Other modules → Admin (inbound)

| # | Source of change | Effect on Admin | Mechanism | Evidence | Confidence |
|---|---|---|---|---|---|
| DEP-31 | PIM: **delete employee** | Linked system users are **hard-deleted** (and rows referencing them cascade) | `EmployeeDao::deleteEmployees` (DQL delete); `ohrm_user.emp_number` FK **ON DELETE CASCADE** | DS; re-checked: [EmployeeDao.php#L414-L421](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmPimPlugin/Dao/EmployeeDao.php#L414-L421), [dbscript-1.sql#L1738-L1740](https://github.com/orangehrm/orangehrm/blob/v5.9/installer/Migration/V3_3_3/dbscript-1.sql#L1738-L1740) | Proven (source) |
| DEP-32 | PIM: **terminate employee** | The user stays in Admin > Users with an unchanged status, but **can't log in** ("Employee is terminated") or reset their password | AuthenticationService check | DS | Proven (source) |
| DEP-33 | PIM: **Report-to** | A user gains or loses the **Supervisor** role (computed, not assignable). This changes their menus and data scope. | BasicUserRoleManager | DS; runtime: assignable roles are only **Admin** and **ESS** in both the Add User and filter dropdowns | Role list **Proven (runtime)**. Computation proven (source). |
| DEP-34 | PIM: employee records | Add/Edit User "Employee Name" autocomplete. The user list's Employee Name column shows PIM names. | `empNumber` must be an accessible employee | DS; R1 users body (`employee` object) | Proven (runtime) for display. Rule proven (source). |
| DEP-35 | Maintenance: purge (terminated) employee | Linked users are destroyed | Purge strategy | DS | Proven (source) |
| DEP-36 | Installer (no UI) | **Password policy** used by Add/Edit User | `auth.password_policy.*` is written only by migration. No Admin screen edits it. | DS | Proven (source). Runtime behaviour is captured in the validation pass. |

## 4. Delete and update behaviour of Admin records (regression-relevant)

| Admin record | Delete type | Effect on referencing data | Guard | Evidence | Confidence |
|---|---|---|---|---|---|
| System user | **Soft** (`deleted=1`) | The user disappears from lists and can't log in | Can't delete own user. In demo mode, can't delete or edit the default admin (edits silently skipped). | AS, DS; re-checked UserService | Proven (source). Demo mode on this server: **unknown** (Q-018). |
| Job title | **Soft** (`is_deleted`) | Employees keep it, and the Job tab still shows it. Vacancy save is rejected ("Please Select An Active Job Title"). KPIs remain. | None | DS | Proven (source) |
| Pay grade | Hard | **Employee salary rows are deleted** (FK CASCADE) | None | DS; re-checked dbscript-1.sql | Proven (source) |
| Skill / Education / License / Language / Membership | Hard | **Employee qualification and membership rows are deleted** (CASCADE) | None | DS | Proven (source) |
| Employment status / Job category / Location / Nationality | Hard | The employee field is cleared (SET NULL / link removed) | None | DS | Proven (source) |
| Subunit | Hard, **whole subtree** | Employees in the subtree lose their sub unit | Root (id 1) can't be deleted | AS, DS | Proven (source) |
| Work shift | Hard | Employee assignments are removed, and leave falls back to defaults | None | DS | Proven (source) |
| OAuth client | Hard | — | The mobile client can't be deleted or updated | AS | Proven (source) |
| OpenID provider | Soft (`status=false`) | — | — | DS | Proven (source) |
| Language package | Soft (`added=REMOVED`) | — | Admin delete permission is **false** in seed data | AS | Partially proven (a later migration might change the permission) |

## 5. Roles and access to Admin

| Fact | Evidence | Confidence |
|---|---|---|
| Assignable roles in Admin > Users are **Admin** and **ESS** only | R3 `*-admin-adduser-role-options.md`, `*-admin-users-role-options.md` | **Proven (runtime)** |
| Supervisor, ProjectAdmin, Interviewer, HiringManager and Reviewer are computed roles | DS §2.1 | Proven (source) |
| ESS and Supervisor can't open any Admin screen (all `module: admin` screens are Admin-only) | DS §2.2 | Proven (source). Runtime needs an ESS login (data group D5 in `m2-deep-exploration/docs/test-data-proposal.md`). |
| ESS/Supervisor have read-only access to a few Admin APIs (education and job specification for ESS; job title, employment status and subunit for Supervisor). No write access. | DS §2.3 | Proven (source). Runtime: same dependency on D5. |
| Every Admin GET returns 401 without a session | `m2-deep-exploration/evidence/api-probes/unauthenticated-gets.txt` (25 endpoints) | **Proven (runtime)** |

## 6. Regression risks

Only risks that follow from a proven dependency are listed. "Trigger" is the Admin change. "Check" is where the effect must be verified.

| ID | Trigger | Check | Based on | Severity if broken |
|---|---|---|---|---|
| RR-01 | Delete a pay grade | PIM Salary rows of employees on that grade **disappear** without warning | DEP-12, §4 | High (silent data loss) |
| RR-02 | Delete a skill / education / license / language / membership | PIM Qualifications/Memberships rows disappear | DEP-14/15/17, §4 | High (silent data loss) |
| RR-03 | Delete a subunit with children | The whole subtree and employees' sub-unit assignments go. Filters in PIM, Leave and Dashboard change. | DEP-09/11, §4 | High |
| RR-04 | Delete a location / employment status / job category / nationality | Employee fields are blanked. Directory and Dashboard counts change. | DEP-07/08/10/16, §4 | Medium |
| RR-05 | Delete (soft) a job title in use | Job tab still shows it. Vacancy edit is rejected. It's hidden from new selections. | DEP-01–05, §4 | Medium |
| RR-06 | Add or rename any reference record | Appears and updates in every consuming dropdown (DEP-01–17) | §2 | Medium (broad but shallow) |
| RR-07 | Change the Localization date format | Every date input placeholder and display, in all modules | DEP-19 | High (global) |
| RR-08 | Change Corporate Branding | Whole UI and login appearance | DEP-21 | Low (cosmetic, global) |
| RR-09 | Disable a module | Menu, pages, APIs (403) and Dashboard widgets for that module | DEP-22 | High (global) |
| RR-10 | Disable or delete a user; change their role | Login denied; menus change (Admin ↔ ESS) | DEP-28, §5 | High |
| RR-11 | PIM: delete an employee | **Admin users vanish (hard delete)**, unlike Admin's own soft delete | DEP-31 | High (inbound) |
| RR-12 | PIM: terminate an employee | Their user can't log in but still looks "Enabled" in Admin | DEP-32 | Medium (misleading state) |
| RR-13 | Change Email configuration or subscriptions | Leave and password-reset emails sent or stopped | DEP-23 | Medium (not verifiable on the demo) |
| RR-14 | Edit the Organization name | Root of the Company Structure is renamed | DEP-24 | Low |

## 7. Not proven / not found

| Item | Status |
|---|---|
| Whether this demo runs in "demo mode" (protecting the default admin) | Unknown (Q-018) |
| Effective FK actions in the live database (installer scripts only) | Not observable read-only |
| Education, Licenses, Languages options in PIM at runtime | Not captured (only Skills was opened). Low risk: same pattern. |
| Password policy edit UI | Not found in source. None seen in the Admin menus (M1 E3). |
| Performance review job title/subunit snapshot behaviour after an Admin delete | Not found (DS §4) |
| KPI → job title FK option name `onCascade` | Partially proven anomaly (DS §4). Irrelevant while job titles are soft-deleted. |
