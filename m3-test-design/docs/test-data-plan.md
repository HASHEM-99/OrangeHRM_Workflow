# Test Data Plan: Admin Module (D1–D6)

| | |
|---|---|
| Version | 1.0 (2026-10-29); §9 addendum A12 proposed 2026-10-30, **not approved** |
| Status | **For review. Nothing has been created, modified, or deleted** (D-020 still applies). |
| Requested by | Reviewer, R2.2 (Q-016): "show me the details of each group, the records and relationships to be created, the Admin scenarios they support, and the cleanup plan" |
| Builds on | `m2-deep-exploration/docs/test-data-proposal.md` (M2). This plan replaces its §3–§4 with exact records, steps and cleanup. The proposal's rules (§2) still apply. |
| When it runs | Only after approval, and only inside the milestone that executes tests (M4 manual, then M5 automation). Approving this plan doesn't start execution. |

**Expected-result labels used below:**
- **Obs**: already observed on the demo in M2 (evidence named)
- **Src**: from the official v5.9 source. Not yet seen at runtime.
- **NC**: needs confirmation. The plan records what happens and doesn't decide pass/fail.

## 1. What this plan covers and what it never touches

| Covered | Never touched |
|---|---|
| New records whose names start with `QA_AI_`, created and removed by us in the same session | Any existing record: other visitors' employees, users, job titles, pay grades, and so on |
| Our own employee(s) in PIM, created only so that Admin users and Admin dependencies can be tested | The default `Admin` user (D8) |
| Read-only visits to other modules to see Admin data appear or disappear (D2) | Global settings: Organization info, Localization, Modules, Email config and subscriptions, Corporate Branding, Language packages, OAuth clients, Social auth, LDAP (D7) |
| | File uploads (job specification, employee photo, branding images) |
| | Password reset, leave requests, or anything else that could send email |
| | Recruitment vacancies and Performance KPIs (we only open their dropdowns) |

**Existing data we only reference (read-only):**
- the Company Structure root **OrangeHRM** (id 1), as the parent of our new sub units
- master lists we pick from without editing:
  - currency (from `/admin/pay-grades/{id}/currencies/allowed`)
  - country (for the location)
  - PIM termination reasons
  - language fluency and competency
  - pay frequency

Adding a child under the root adds a node to the tree that every visitor sees. It doesn't change the root itself.

## 2. Common rules

| Rule | Detail |
|---|---|
| Run id | `QA_AI_<MMDD><letter>`, e.g. `QA_AI_1102a`. Written as `<RUN>` below. Every name starts with it. |
| Own data only | We edit or delete only records we created in the same session, identified by **id** (captured at creation), never by name alone |
| Pre-delete guard | Before deleting a reference record that our employee uses, check that nobody else uses it (e.g. the location's `noOfEmployees` = 1, or the PIM list filtered by our job title shows only our employee). **If another visitor has started using our record, don't delete it: stop and ask the reviewer.** Deleting it would change their data. |
| Request bodies | UI first. For API-only steps, the body is the one the UI sent for the same action (captured on the first run) with one field changed. **No invented payloads.** |
| Credentials | The ESS user's password is generated at the start of the run, kept in memory by the runner, and redacted from evidence like the demo password. It's never written to a file. |
| One thing at a time | One delete per step, then observe. No bulk create or delete. |
| Pre-run checks (read-only) | (1) `GET /admin/validation/user-name?userName=<RUN>_ess` returns `valid:true`. This also confirms that underscores are accepted. (2) A sweep for `QA_AI_` leftovers in every list used (§6.3). |
| Stop conditions | A failed cleanup, an unexpected 5xx on a write, our record changed by someone else, or a guard failure. **Stop and report. No blind retries.** |

## 3. Records to be created

### 3.1 Inventory

| Rec | Group | Entity (endpoint) | Name and values | Created via | Linked to | Removed in |
|---|---|---|---|---|---|---|
| R-01 | D1 | Job title (API-04) | `<RUN>_JobTitle`, description `QA_AI test record`, no spec file | Admin UI | — | D1 step |
| R-02 | D1 | Pay grade (API-07/08) | `<RUN>_PayGrade` + one currency from the allowed list, min 1000 / max 2000 | Admin UI | — | D1 step |
| R-03 | D1 | Employment status (API-09) | `<RUN>_EmpStatus` | Admin UI | — | D1 step |
| R-04 | D1 | Job category (API-10) | `<RUN>_JobCat` | Admin UI | — | D1 step |
| R-05 | D1 | Work shift (API-11) | `<RUN>_Shift`, 09:00–17:00, no employees | Admin UI | — | D1 step |
| R-06 | D1 | Location (API-14) | `<RUN>_Location`, one country from the list, no phone/address | Admin UI | — | D1 step |
| R-07 | D1 | Sub unit (API-15) | `<RUN>_Unit` | Admin UI | child of root (id 1) | D1 step |
| R-08 … R-13 | D1 | Skill, Education, License, Language, Membership, Nationality (API-16…21) | `<RUN>_Skill`, `<RUN>_Edu`, `<RUN>_License`, `<RUN>_Lang`, `<RUN>_Member`, `<RUN>_Nation` | Admin UI | — | D1 step |
| R-14 | D1 (F-18) | Pay grade | 51 characters, `<RUN>_PG51_` padded with `x` | API POST | — | D1 step |
| R-15 | D1 (F-18) | Pay grade | 61 characters (one over the database column, §5.1) | API POST | — | D1 step, if created |
| R-16 | D1 (F-18) | Membership | 51 characters | API POST | — | D1 step |
| R-17 | D1 (F-18) | Membership | 100 characters | API POST | — | D1 step |
| R-18 | D1 (F-19) | Location | same name as R-06 (our own record) | API POST | — | D1 step, if created |
| R-20 | D3 | Employee (PIM) | First `QA_AI_<MMDD><letter>`, Last `Employee`. No photo, no login details on the add form. **Employee Id (from 2026-11-01, D-065):** a run-specific `QA` + 5 base-36 characters derived from the run id (e.g. `QAFNZC8`), typed over the auto-filled Id (EXP-033, EXP-034). | PIM UI | — | final cleanup (PIM delete) |
| R-21 | D3 | System user (API-01/02) | `<RUN>_ess`, role **ESS**, status Enabled, generated password | Admin UI | employee R-20 | D3 step (Admin delete, soft) |
| R-22 | D3 | System user | `<RUN>_ess2`, ESS, Enabled | Admin UI | employee R-20 | final cleanup (removed by the PIM delete of R-20) |
| R-23 | D5b (optional) | Employee (PIM) | First `QA_AI_<MMDD><letter>`, Last `Subordinate` | PIM UI | R-20 is its supervisor (Report-to, Direct) | D5b step (PIM delete) |
| R-30 | D6 | Pay grade + currency range | `<RUN>_D6_PayGrade` | Admin UI | salary row on R-20 | D6 step |
| R-31 … R-35 | D6 | Skill, Education, License, Language, Membership | `<RUN>_D6_…` | Admin UI | qualification/membership rows on R-20 | D6 step |
| R-36 … R-39 | D6 | Location, Employment status, Job category, Nationality | `<RUN>_D6_…` | Admin UI | Job tab / Personal details of R-20 | D6 step |
| R-40 | D6 | Job title | `<RUN>_D6_JobTitle` | Admin UI | Job tab of R-20 | D6 step (soft delete) |
| R-41 | D6 | Work shift | `<RUN>_D6_Shift`, 09:00–17:00 | Admin UI | assigned employee R-20 | D6 step |
| R-42, R-43 | D6 | Sub units | `<RUN>_D6_Parent` (under root), `<RUN>_D6_Child` (under R-42) | Admin UI | R-20's sub unit = R-43 | D6 step (delete R-42) |

R-19 is not used. No employee data except R-20 and R-23 is ever created.

**Volume:**
- **D1:** 18 records. Each one lives only for its own step, a few minutes.
- **D3/D4/D5:** 1 employee and 2 users, plus 1 more employee if D5b is approved.
- **D6:** 14 records.
- **Peak:** about 16 `QA_AI_` records exist at the same time, during D6.

### 3.2 Relationships

```mermaid
flowchart LR
  ROOT[(Existing root unit<br/>OrangeHRM, id 1<br/>read-only)]
  R07[R-07 Unit] --> ROOT
  R42[R-42 D6 Parent] --> ROOT
  R43[R-43 D6 Child] --> R42
  R20[R-20 QA_AI Employee]
  R21[R-21 user ESS] --> R20
  R22[R-22 user ESS] --> R20
  R23[R-23 Subordinate<br/>optional D5b] -->|Report-to| R20
  R20 -->|sub unit| R43
  R20 -->|Job tab| R36[R-36 Location]
  R20 -->|Job tab| R37[R-37 Emp. status]
  R20 -->|Job tab| R38[R-38 Job category]
  R20 -->|Job tab| R40[R-40 Job title]
  R20 -->|Personal| R39[R-39 Nationality]
  R20 -->|Salary| R30[R-30 Pay grade]
  R20 -->|Qualifications| R31[R-31..35 Skill, Edu,<br/>License, Lang, Membership]
  R41[R-41 Work shift] -->|empNumbers| R20
```

D1 records (R-01…R-18) are standalone: nothing links to them, and they're deleted before D3 starts.

### 3.3 Run order

1. **Pre-run checks:** read-only sweep and username check (§2).
2. **D1 + D2:** record by record. Create (1.1) → D2 look → rename (1.4) → D2 look → delete (1.5) → D2 look. Then 1.7–1.13.
3. **D3, first part:** create the employee and user, then the checks on them (3.1–3.6).
4. **D5:** ESS access, then D5b if approved.
5. **D6:** delete-in-use, while R-20 is still active.
6. **D4.1–4.2:** disable and re-enable R-21.
7. **D3, second part:** delete R-21 (3.7), then create R-22 (3.8).
8. **D4.3:** terminate R-20, then log in as R-22.
9. **Final cleanup and sweep:** C5, then §6.3.

## 4. Groups in detail

Each step lists the requirement it supports, the expected result and its basis, and the evidence to save. **No step has an expected result that isn't already observed, in source, or marked NC.**

### D1: Reference data CRUD (R-01 … R-18)

**Purpose:** server-side behaviour that read-only checks can't reach: create, edit, uniqueness on save, delete, and the F-18/F-19 discrepancies.

For each of R-01 … R-13, in turn:

| Step | Action | Supports | Expected (basis) |
|---|---|---|---|
| 1.1 | Create in the Admin UI | REQ-ADM-020, 023, 025–027, 031, 033, 040–045 | Success toast. The record appears in the list. (Src for the toast text. Obs for the list layout.) |
| 1.2 | Try to create a second record with the **same name** (our own), in the UI | REQ-ADM-021, 025, 026, 040–045 | "Already exists" before save (Obs, M2-R2) |
| 1.3 | Same duplicate through the API (body as captured in 1.1) | REQ-API-010 | Rejected (Src: unique rule). Status and message: NC. **If it's accepted, a duplicate exists: delete it by id and record the finding.** |
| 1.4 | Edit: rename to `<name>_Ed` | same REQs, REQ-ADM-062 (via D2) | Saved. The list shows the new name (Src) |
| 1.5 | Delete in the UI (confirmation dialog) | same REQs | Disappears from the list. Job title: soft delete (Src). Others: hard delete (Src). |
| 1.6 | `GET` the record's id | REQ-API-008 | 404 "Record Not Found" (Obs for unknown ids). For a soft-deleted job title: NC. |

Entity-specific steps:

| Step | Record | Action | Supports | Expected (basis) |
|---|---|---|---|---|
| 1.7 | R-02 | Add a currency with min 2000 / max 1000; then min > 999,999,999.99; then 3 decimals | REQ-ADM-023 | Each rejected (Src). Messages: NC. |
| 1.8 | R-05 | Set To = From, then To earlier than From | REQ-ADM-027 | "To time should be after from time" (Obs, typing only) and not saved (Src) |
| 1.9 | R-07 | Delete the leaf unit | REQ-ADM-033 | Removed. Root untouched (Src). |
| 1.10 | R-14 | API create of a pay grade with a 51-char name; then open its Edit page in the UI and press Save with no changes | REQ-ADM-024, REQ-API-010 | **NC (Q-019).** Record whether the API accepts it, and whether the UI then refuses to re-save it ("Should not exceed 50 characters"). |
| 1.11 | R-15 | API create of a pay grade with a 61-char name | REQ-ADM-024 | **NC (Q-019).** The API allows 100 but the column is 60 (§5.1). Possible outcomes: rejected, error, or truncated. Recorded as observed. If a record exists, delete it by id. |
| 1.12 | R-16, R-17 | API create of memberships with 51 and 100 chars; then UI Edit → Save | REQ-ADM-044, REQ-API-010 | **NC (Q-019)**, as in 1.10 |
| 1.13 | R-18 | API create of a location with R-06's exact name, while R-06 exists | REQ-ADM-032, REQ-API-010 | **NC (Q-020).** Record whether the duplicate is created. If so, delete R-18 by id. |

**Cleanup:** every record is deleted in its own step (1.5, or by id for R-14 to R-18). The step ends with a list check that no `<RUN>_` name remains.

### D2: Propagation to other modules (no extra records)

Runs **between** D1 steps 1.1 and 1.5, while each record exists. It is read-only in the other modules: open the page or dropdown, look, then Escape. Nothing is saved.

| Record | Where to look (dependency) | After create (1.1) | After rename (1.4) | After delete (1.5) |
|---|---|---|---|---|
| R-01 Job title | PIM list filter (DEP-01), PIM Job tab of an existing employee, dropdown only (DEP-02), Recruitment Add Vacancy (DEP-03), Performance Add KPI (DEP-04), Directory filter (DEP-05) | Listed (Obs for the mechanism) | New name | Gone from new selections (Src) |
| R-03 Employment status | PIM list filter, Job tab (DEP-07) | Listed | New name | Gone |
| R-04 Job category | Job tab (DEP-08) | Listed | New name | Gone |
| R-06 Location | Job tab, Directory filter (DEP-10) | Listed | New name | Gone |
| R-07 Sub unit | PIM list filter, Job tab, Leave list filter (DEP-09) | Listed | New name | Gone |
| R-02 Pay grade | PIM Salary "Pay Grade" (DEP-12) | Listed | New name | Gone |
| R-08 Skill | PIM Qualifications > Skills (DEP-14) | Listed | New name | Gone |
| R-09/10/11 | PIM Qualifications: Education, License, Language (DEP-17, runtime not yet seen) | Listed (Src) | New name | Gone |
| R-12 Membership | PIM Memberships (DEP-15) | Listed | New name | Gone |
| R-13 Nationality | PIM Personal Details (DEP-16) | Listed | New name | Gone |

- **Supports:** REQ-ADM-062 and regression risk RR-06.
- **Existing employees:** "Job tab of an existing employee" means opening the dropdown only. The form is never saved. This is the same read-only technique used in M2 (employee 116).
- **Cleanup:** none needed.

### D3: Our employee and system user lifecycle (R-20, R-21, R-22)

| Step | Action | Supports | Expected (basis) |
|---|---|---|---|
| 3.1 | Create employee R-20 in PIM > Add Employee, with "Create Login Details" **off** | prerequisite | Saved. Opens R-20's Personal Details (Src). Record the `empNumber`. |
| 3.2 | Create user R-21: ESS, Enabled, `<RUN>_ess`, linked to R-20 | REQ-ADM-003 | Saved. Listed with role ESS, employee name R-20, status Enabled (Obs for columns). |
| 3.3 | Create users with weak passwords **through the API** (body from 3.2, new username each time): 6 characters; no number; contains a space; 65 characters | REQ-ADM-004, REQ-AUTH-009, Q-013 | Rejected (Src policy + F-01 limits). Message: NC. **If a user is created, record it as a finding and delete it by id.** |
| 3.4 | Add User with username `<RUN>_ESS` (R-21's name in a different case), in the UI and through the API | REQ-ADM-004, REQ-API-009 | "Already exists" (Obs, F-07, case-insensitive). The API attempt is rejected (Src). |
| 3.5 | Search the users list by username, role and status | REQ-ADM-001, 011, 012 | Exact username match returns R-21 (Obs for "Admin") |
| 3.6 | Edit R-21: change the password with "Change Password" ticked, then save | REQ-ADM-005 | Saved. Logging in with the new password works (Src). |
| 3.7 | *(after D5, D6, D4.1–4.2)* Delete R-21 in Admin | REQ-ADM-005 | Gone from the list (soft delete, Src). Logging in as R-21 is refused (Src). Message: NC. |
| 3.8 | Create user R-22 on R-20 (`<RUN>_ess2`) | prerequisite for 4.3 and REQ-ADM-065 | Saved |

**Cleanup:**
- R-21 is removed in 3.7.
- R-22 and R-20 are removed in the final cleanup (§6.1), which is also the REQ-ADM-065 check.

### D4: Effect of user status and termination on login (R-21, R-22, R-20)

| Step | Action | Supports | Expected (basis) |
|---|---|---|---|
| 4.1 | Edit R-21 → status **Disabled**. Log in as R-21 in a separate browser context. | REQ-ADM-006, REQ-AUTH-003, REQ-ADM-064, RR-10 | Login refused (Src, BR-001). Message: NC. |
| 4.2 | Edit R-21 → **Enabled**. Log in as R-21. | same | Login works (Src) |
| 4.3 | *(after 3.8)* Terminate R-20 in PIM > Job > Terminate Employment, using an existing termination reason and today's date. Log in as R-22. Then view R-22 in Admin > Users. | REQ-ADM-064, REQ-AUTH-003, RR-12 | Login refused, with "Employee is terminated" or similar (Src; text NC). **R-22 still shows Enabled** in Admin (Src, DEP-32). |

**Separate approval asked for 4.3**, because it uses the PIM termination feature on our own employee.

**Update (R3.1 review):** the expected result of 4.3 is open (Q-022: the user guide and the source disagree). The source prediction above is not the expected business behaviour. The matching test case TC-AUTH-005 is excluded from execution until Q-022 is answered.

**Cleanup:**
- R-21 ends Enabled and is then deleted in 3.7.
- The termination disappears with R-20 in the final cleanup.

### D5: Role-based access (R-21 as ESS)

Runs right after 3.6, while R-21 is Enabled and R-20 is not terminated. It uses a **separate browser context**, so the Admin session isn't replaced.

| Step | Action | Supports | Expected (basis) |
|---|---|---|---|
| 5.1 | Log in as R-21. Read the side menu. | REQ-ADM-060 | No **Admin** menu item (Src, DS §2.2) |
| 5.2 | Open `/admin/viewSystemUsers`, `/admin/viewJobTitleList`, `/admin/localization` directly | REQ-ADM-060 | Access denied (Src). How it's shown (page, redirect, message): NC. |
| 5.3 | As ESS, GET `/admin/users`, `/admin/job-titles`, `/admin/educations`, `/core/data-groups` | REQ-ADM-061, REQ-API-005 | Users and job titles denied, status NC. Educations allowed (Src). `data-groups` shows the ESS permissions (Obs for the Admin shape). |
| 5.4 | As ESS, POST `/admin/job-titles` with `<RUN>_EssWrite` (body from 1.1) | REQ-ADM-061 | Denied (Src). **If it's created, it's a high-severity finding. Delete it by id as Admin.** |
| 5.5 *(optional)* | As Admin, change R-21's role ESS → Admin, log in as R-21, check the menu; then change it back to ESS and check again | RR-10, REQ-ADM-005 | The Admin menu appears, then disappears (Src) |

**5.5 is optional:** for a few minutes, an extra Admin account exists, with a password only the runner knows.

**D5b (optional, separate approval):** Supervisor role (REQ-ADM-060/061 for Supervisor).
1. Create R-23 and give it supervisor R-20 under Report-to (method "Direct").
2. Log in as R-21. Supervisor is computed from Report-to (Src, DEP-33).
3. Expected:
   - still no Admin menu (Src)
   - GET `/admin/job-titles`, `/admin/employment-statuses`, `/admin/subunits` allowed read-only (Src, DS §2.3)
   - `/admin/users` denied (Src)
   - statuses: NC
4. **Cleanup:** delete R-23 in PIM. This is a hard delete and removes the Report-to link (Src).

**Cleanup for D5:** none of its own, apart from the 5.4 contingency and D5b.

### D6: Delete-in-use effects on our employee (Q-021, high risk)

The reviewer classed this as **high-risk behaviour that needs further verification** (R2.2). So the design is:

- **Only dedicated records:** R-30 to R-43 are created for D6 alone, and they're used only by R-20. Nothing in D1 is reused.
- **Pre-delete guard** (§2) before every delete: if anyone else uses the record, stop.
- **Before and after:** each sub-step captures R-20's affected data (API GET + PIM screenshot) immediately before and after the Admin delete. It also records any warning shown in the delete dialog.
- **No verdict:** each result is recorded as an **observation**, not Passed/Failed, until the reviewer answers Q-021 (intended behaviour or issue).
- Runs while R-20 is active (before 4.3).

| Step | Setup on R-20 (PIM, our employee only) | Admin delete | Observe on R-20 | Source prediction (Src) | Supports |
|---|---|---|---|---|---|
| 6.1 | Salary component `<RUN>_Salary` with pay grade R-30, a currency, an amount inside the range, and a pay frequency | R-30 | `GET /pim/employees/{n}/salary-components` and the Salary tab | Salary row deleted (cascade) | REQ-ADM-063, RR-01 |
| 6.2 | Add R-31 skill, R-32 education, R-33 license, R-34 language, R-35 membership | each, one at a time | `GET …/skills`, `…/educations`, `…/licenses`, `…/languages`, `…/memberships` and the tabs | Rows deleted (cascade) | REQ-ADM-063, RR-02 |
| 6.3 | Job tab: location R-36, employment status R-37, job category R-38. Personal Details: nationality R-39. | each, one at a time | `GET …/job-details`, `…/personal-details` and the tabs | Field cleared | REQ-ADM-063, RR-04 |
| 6.4 | Job tab: job title R-40 | R-40 | Job tab. The Admin list. A new employee's Job-tab dropdown (open only). | Still shown on R-20; hidden from new selections (soft delete) | REQ-ADM-022, RR-05 |
| 6.5 | Job tab: sub unit R-43 (child of R-42) | **R-42 (the parent)** | Structure tree; R-20's sub unit; PIM and Leave sub-unit filters | R-43 deleted with R-42; R-20's sub unit cleared | REQ-ADM-033, 063, RR-03 |
| 6.6 | Work shift R-41 with R-20 in Assigned Employees | R-41 | `GET /pim/employees/{n}/work-shift` | Assignment removed, default shift returned | REQ-ADM-063, DEP-18 |

The endpoints are from the official v5.9 PIM routes (`m2-deep-exploration/evidence/source/orangehrmPimPlugin-routes.yaml`), all GET.

**Not covered in 6.4, because it would need Recruitment or Performance data:** the vacancy "Please Select An Active Job Title" rule and the effect on KPIs. They stay source-only and Unverified.

**Cleanup:** every D6 reference record is deleted *by* the step itself. Rows on R-20 that the source predicts won't cascade (e.g. a soft-deleted job title still on the Job tab) disappear with R-20 in the final cleanup.

## 5. Discrepancies that need a product decision (Q-019, Q-020)

No expected value is assumed for either one. The PRD now marks both as **NC**, and D1 steps 1.10–1.13 only record what happens.

### 5.1 Q-019: name length for Pay Grade and Membership (F-18)

| Layer | Pay Grade name | Membership name | Evidence |
|---|---|---|---|
| UI (Vue form) | 50 | 50 | Obs (M2-R2) + `AddPayGrade.vue#L94`, `SaveQualificationMembership.vue#L92` |
| API validation | 100 | 100 | Src: `PayGradeAPI.php#L46`, `MembershipAPI.php#L44` |
| Database column | **60** (`varchar(60) default null unique`) | 100 (`varchar(100) not null`) | Src: [PayGrade.php#L44](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/entity/PayGrade.php#L44), [Membership.php#L44](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/entity/Membership.php#L44); installer `V3_3_3/dbscript-1.sql` L383 and L970 |

The database values come from the base installer schema and the v5.9 entities. Later migrations weren't searched for column changes.

**What needs deciding:** a single expected maximum for each field, which the UI and API should then both enforce. The decision belongs to the product owner or requirement author, because neither the official user guide nor the source states which layer is correct. Until then:
- **REQ-ADM-024/044:** the expected result is NC, and the test records the actual limits.
- **For Pay Grade:** any API value from 61 to 100 characters is above the column size. What the server does with it (rejection, error, or truncation) is unknown until step 1.11. That outcome can be reported as a defect candidate in its own right, whatever the decision on 50 vs 100.

### 5.2 Q-020: Location name uniqueness (F-19)

| Layer | Behaviour | Evidence |
|---|---|---|
| UI | Shows "Already exists" for an existing name | Obs (M2-R2 `location-name-existing`) |
| API validation | No uniqueness rule on `name` | Src: `LocationAPI.php` (AS) |
| Database column | `name varchar(110) not null`, with no unique key in the base schema | Src: `V3_3_3/dbscript-1.sql` L324. [Location.php#L49](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/entity/Location.php#L49). Later migrations not searched. |

**What needs deciding:** the business rule, i.e. whether two locations may share a name.
- **If yes:** the UI check is the outlier.
- **If no:** the API and database don't protect the rule.

Until then, REQ-ADM-032 is NC, and step 1.13 records whether the API creates a duplicate.

## 6. Cleanup plan

### 6.1 Order (reverse of creation)

| # | When | What | How | Verify |
|---|---|---|---|---|
| C1 | End of every D1 step | That step's record (and R-14…R-18 by id) | Admin UI delete, or API DELETE by id | List search for `<RUN>_` is empty. GET by id returns 404. |
| C2 | End of every D6 step | That step's Admin record | It's the step's own action | As C1 |
| C3 | End of D5b | R-23 | PIM delete | PIM search for `QA_AI_` shows only R-20 |
| C4 | Step 3.7 | R-21 | Admin delete (soft) | Not listed in Admin > Users. Login refused. |
| C5 | Final | R-20 (terminated only if 4.3 ran, which waits for Q-022), with R-22 still linked; **ownership gate first** | PIM > Employee List > delete R-20 | (a) R-20 not in PIM (current or past). (b) **R-22 gone from Admin > Users** (this is REQ-ADM-065's check; Src predicts a hard delete). (c) Run the sweep. |
| C6 | Contingency | Anything created unexpectedly (1.3, 1.11, 3.3, 3.4, 5.4) | DELETE by id as Admin, immediately | GET by id returns 404 |

**C5 ownership and dependency gate (D-037).** Before deleting R-20, confirm read-only that:
- R-20's empNumber and R-22's user id equal the ids captured when this run created them
- R-22 is the only user linked to R-20
- R-20 has no supervisors or subordinates

If any of this can't be established, skip the step (Not Executed) and ask the reviewer. Approving the plan or the test case isn't an authorization to delete; execution needs M4 approval.

### 6.2 If cleanup fails

1. Try once more by id.
2. If it still fails, **stop the run**. Record the leftover (entity, id, name, reason) in the execution log, and report it to the reviewer before doing anything else.
3. Never delete by name pattern, and never touch a record whose id we didn't capture.

### 6.3 Final sweep (read-only)

Check every list touched for `QA_AI_`:
- Admin: users (search by username), job titles, pay grades, employment statuses, job categories, work shifts, locations (name filter), structure tree, the five qualification lists, nationalities (all pages)
- PIM employee list, current and past employees

The result is saved as `m4-manual-execution/evidence/test-data-sweep-<RUN>.md` (the M4 folder, since the plan runs then).

### 6.4 Residue that can't be removed through the UI or API (accepted risk)

| Residue | Why | Visible to visitors? |
|---|---|---|
| Soft-deleted job titles R-01 and R-40, and soft-deleted user R-21 | Delete is a flag in the database (Src) | No. They're hidden from lists and selections. R-40 also stays referenced by R-20 until C5. |
| Used employee ids and record ids | Auto-increment | Only as gaps in numbering |
| Rows changed or removed by D6 on R-20 | That's the scenario under test. All of them belong to R-20, which is deleted in C5. | No, after C5 |

The demo is reset periodically (CLAUDE.md), and that would clear any residue. The reset interval is unknown (Assumption: not relied on).

## 7. Approval checklist

Approval can be partial. Every row stays **Blocked** in the RTM until it's approved.

| # | Item | Records | Recommendation |
|---|---|---|---|
| A1 | D1 steps 1.1–1.9 (CRUD, duplicates, edit, delete, entity rules) | R-01…R-13 | Approve |
| A2 | D1 steps 1.10–1.12 (F-18: API creates over the UI limit, including 61 chars over the database column) | R-14…R-17 | Approve. Without it, Q-019 can't be evidenced at runtime. |
| A3 | D1 step 1.13 (F-19: API duplicate of our own location) | R-18 | Approve |
| A4 | D2 propagation, read-only in other modules | none | Approve |
| A5 | D3 employee + users, including the API weak-password and duplicate attempts (3.3, 3.4) | R-20, R-21, R-22 | Approve |
| A6 | D4.1–4.2 disable/enable login | R-21 | Approve |
| A7 | D4.3 terminate our own employee (PIM) | R-20, R-22 | Approve |
| A8 | D5.1–5.4 ESS access (UI and API, including one denied write) | R-21 | Approve |
| A9 | D5.5 temporary role change ESS → Admin → ESS | R-21 | Optional |
| A10 | D5b Supervisor role via a second employee | R-23 | Optional |
| A11 | D6.1–6.6 delete-in-use on dedicated records only | R-30…R-43 | Approve. This is the only safe way to evidence Q-021. |
| — | D7 global settings, D8 default Admin | — | **Not requested.** They stay Blocked (D-023). |

## 8. What stays blocked or unverified even with full approval

| Item | Why |
|---|---|
| Global settings (REQ-ADM-030, 050–058) | D7 is not requested |
| Default Admin protection and "demo mode" (REQ-ADM-005 part, Q-018) | D8 is not requested |
| Job specification file (REQ-ADM-020 part) | No file uploads |
| Vacancy rejection and KPI effect after a job title delete (REQ-ADM-022 part) | Would need Recruitment/Performance data (outside Admin scope) |
| Email-triggered behaviour (DEP-23) | Email is disabled on the demo, and we don't send mail |
| Purge of a terminated employee (DEP-35) | Maintenance purge needs Admin re-authentication and is irreversible. Not proposed. |

## 9. Addendum (2026-10-30): proposed step A12 for TC-ADM-008. **NOT APPROVED.**

TC-ADM-008 stays **Blocked** (reviewer, R4.2). This section is the proposal the reviewer asked to see **before** any test user is created. Nothing here has been created. Approving it would also need a test design change: the case's precondition currently says "visitor data, not created by us".

### 9.1 Why own data is needed

- M4 found no system user whose employee name contains HTML-like text (run 1, Blocked).
- F-05's visitor employee `<script>alert(1)</script>` has no system user. Linking a user to someone else's employee would change their data, so that is **not proposed**.

### 9.2 Proposed records (R-50, R-51)

| Rec | Entity | Field | Proposed value | Length |
|---|---|---|---|---|
| R-50 | Employee (PIM, Add Employee UI) | First Name | `QA_AI_<MMDD><letter>_<b>B</b>` (e.g. `QA_AI_1031a_<b>B</b>`) | 20 of max 30 (REQ-PIM-004) |
| | | Middle Name | `M&amp;M` (a literal entity, to catch double decoding) | 7 |
| | | Last Name | `<i id="qaai_probe">I</i>` | 24 of max 30 |
| R-51 | System user (Admin > Add User UI) | Username | `<RUN>_ess008` (plain text, no markup) | ≥ 5 |
| | | Role / Status | **ESS / Disabled.** Nobody needs to log in as this user, and Disabled removes any login risk. | |
| | | Password | Generated at run time, held in memory, redacted (§2) | |
| | | Employee | R-50, selected through the Employee Name autocomplete | |

**Why these values are inert:**
- no `<script>`, no event handler (`on…=`), no `href`/`src`, no URL, no CSS
- if escaping ever failed, the worst visible effect would be bold or italic text and one harmless `<i>` element with a unique id
- nothing would execute or load, for us or for another visitor

### 9.3 Expected security behaviour

**Basis:** Confirmed for other Admin lists and dropdowns (F-04). The Vue UI renders the text, it doesn't inject it as HTML.

| Where | Expected |
|---|---|
| System Users list, Employee Name column | Shows the stored characters **literally**, e.g. `QA_AI_1031a_<b>B</b> <i id="qaai_probe">I</i>` (first + last name, as the list shows other names). Not bold or italic. No element is created. |
| Employee Name autocomplete (System Users filter, and the Add User form) | The suggestion shows the same literal characters |
| Middle name `M&amp;M` | Shown as the 7 characters `M&amp;M`, not decoded to `M&M` (Needs confirmation: whether the list shows the middle name at all) |
| Page | No dialog, no navigation, no new console error caused by the name |
| API `GET /admin/users?username=<RUN>_ess008` | Returns the employee name. **Observed in M4:** the API returns text HTML-encoded (`&` → `&amp;`), so the raw JSON is expected to contain `&lt;b&gt;`. Pass criterion: after decoding once, the value equals the input exactly. The API form is supporting evidence; the case verdict rests on the UI. |

**Verdicts:**
- **PASS:** both UI places show the literal text and no probe element exists.
- **FAIL:** any formatting, any `#qaai_probe` element, or any script effect. A failure is investigated before it's called a defect.

### 9.4 Verification steps

1. **Pre-checks (read-only):**
   - `GET /admin/validation/user-name?userName=<RUN>_ess008` returns `valid:true`
   - a `QA_AI_` sweep (§6.3) is clean
   - the time is not within 30 minutes of a demo reset (00:00 and 12:00 UTC)
2. **Create R-50** in PIM > Add Employee (no photo, login details off). Capture `empNumber` from the response or URL.
3. **Create R-51** in Admin > Add User (ESS, Disabled, R-50). Capture the user id from the response.
   - Step 3 already checks the Add User autocomplete: screenshot the suggestion.
4. **Execute TC-ADM-008 as designed:**
   - **Users list:** filter by username `<RUN>_ess008`. Read the Employee Name cell's text and compare it to the input. Screenshot it.
   - **Autocomplete:** type `QA_AI_<MMDD>` into the filter's Employee Name field and read the suggestion text. Screenshot it.
5. **Read-only DOM checks** on both pages:
   - `document.querySelector('#qaai_probe') === null`
   - the name cell has no `b` or `i` child elements
   - These run through `browser_evaluate` as **reads only**; nothing on the page is changed.
6. **API read and console:**
   - Record the `GET` from §9.3, redacted as usual.
   - Save the console messages.
7. **Cleanup (by id only, reverse order):**
   - delete user R-51 (Admin UI)
   - delete employee R-50 (PIM UI)
   - run the final sweep of users and employees for `QA_AI_`
   - If the sweep isn't clean: stop and report (§6.2).

### 9.5 Risks

| Risk | Mitigation |
|---|---|
| The names are visible to other visitors for the few minutes the records exist | Inert values (§9.2), a short window, immediate cleanup |
| A demo reset mid-run, or another visitor edits or deletes our records | Reset window avoided. Stop condition (§2). A reset also removes the records. |
| User R-51 stays soft-deleted in the database | Same accepted residue as R-21 (§6.4); not visible |
| The case would need test design changes (precondition, data, Automation No) | To be reviewed together with A12 |

### 9.6 Approval needed

| # | Item | Records | Recommendation |
|---|---|---|---|
| A12 | Create R-50 and R-51 with exactly the values in §9.2, run §9.4, and clean up | R-50, R-51 | The reviewer decides. If it isn't approved, TC-ADM-008 stays Blocked (test data). |

## 10. Addendum (2026-10-31): M5 automated runs. **Approved** (R5.0, D-051)

- **Q-025:** repeated automated runs of the 13 M5 data cases are approved, under the existing rules:
  - only approved `QA_AI_` records
  - tracked by id
  - cleanup only of the current run's records
  - no existing business data modified or deleted
  - cleanup verified and reported (teardown + final sweep)
- **Q-030:** a separate job title **R-01b** `<RUN>_JobTitle143` (renamed to `_Ed`, then deleted) is approved for TC-ADM-143. Same handling as R-01 (soft-deleted residue accepted, §6.4).
- **Records used by M5:** plan v0.3 §5 and `m5-automation/docs/m5-g3-run-checklist.md` §3. R-02, R-05 and R-08–R-13 aren't used by M5.
