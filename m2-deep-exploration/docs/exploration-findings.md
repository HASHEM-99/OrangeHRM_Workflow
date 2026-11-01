# Exploration Findings: Admin Module (M2)

| | |
|---|---|
| Milestone | M2: detailed UI and API exploration |
| Date | 2026-10-29, about 12:25–14:30 UTC |
| Scope | **Admin module only** (D-019). Other modules were visited only to evidence a dependency. |
| Data rule | **Read-only.** Forms were opened and typed into, never saved. No POST, PUT or DELETE was sent (D-020). |
| Account | Admin (the credentials shown on the demo login page) |
| AUT | OrangeHRM OS 5.9, API 2.8.0 |
| Tools | Playwright MCP 0.0.83 (Chrome, isolated, headed): direct tools in the session (D-024) + `project/scripts/mcp-run.mjs` plans `m2-deep-exploration/plans/m2-*.json`. Official source at tag `v5.9`, analysed by two research agents with line-linked citations, and spot-checked by me (§9). |

Related deliverables:
- `m2-deep-exploration/docs/api-endpoint-inventory.md`
- `m2-deep-exploration/docs/admin-dependency-map.md`
- `m2-deep-exploration/docs/test-data-proposal.md`
- `m1-exploration-prd/docs/test-scope-proposal.md` (v0.2)
- `m2-deep-exploration/api-examples/`

## 1. Evidence index

| Key | Folder | What it holds |
|---|---|---|
| R1 | `m2-deep-exploration/evidence/01-admin-pages/` | All **37** Admin pages (lists, add forms, configuration): snapshot, full-page screenshot, API calls, and response bodies. Summary: `admin-page-summary.md`. |
| R2 | `m2-deep-exploration/evidence/02-admin-validation/` | **62** client-side validation cases on Admin add forms. Table: `validation-results.md`. |
| R3 | `m2-deep-exploration/evidence/03-admin-dependencies/` | Pages in PIM, Directory, Recruitment, Performance, Leave and Dashboard that consume Admin data; dropdown options; login branding. Comparison: `option-comparison.md`. |
| R4 | `m2-deep-exploration/evidence/04-api-gets/` | 48 authenticated GET probes (paging, sort, filters, errors, settings). Table: `api-get-results.md`. |
| R5 | `m2-deep-exploration/evidence/05-…`, `05b-…` | PIM Job tab and Salary dropdowns on another employee (116), opened only |
| AP | `m2-deep-exploration/evidence/api-probes/` | 26 unauthenticated GETs; `api.orangehrm.com` re-check and summary |
| SRC | `m2-deep-exploration/evidence/source/` | v5.9 route files, `admin-api-source-inventory.md`, `admin-dependencies-source.md` |

## 2. Admin module structure (Confirmed, R1)

| Area | Pages (route) | List columns / form fields observed | Records on 2026-10-29 |
|---|---|---|---|
| **User Management** | Users `/admin/viewSystemUsers`; Add/Edit `/admin/saveSystemUser[/id]` | Filters: Username, User Role, Employee Name (autocomplete), Status. Columns: Username, User Role, Employee Name, Status, Actions (delete 🗑 and edit ✎ icons, confirmed visually). Form: User Role\*, Employee Name\*, Status\*, Username\*, Password\*, Confirm Password\*. | 11 at 12:31 → **20** at 13:05 (API) |
| **Job** | Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts (list + add pages) | Job Title form: Job Title\*, Job Description, Job Specification (file), Note. Pay Grade: Name\*. Employment Status: Name\*. Job Category: Name\*. Work Shift: Shift Name\*, From, To (`hh:mm`), Duration Per Day (computed), Assigned Employees. | Titles 32→35; pay grades 6; statuses 7→6; categories 9; shifts 2 |
| **Organization** | General Information (view with an edit toggle), Locations (list + add), Structure (tree) | General: Organization Name\*, Number of Employees (read-only), Registration Number, Tax ID, Phone, Fax, Email, Address 1/2, City, State, Zip, Country, Notes. Location form: Name\*, City, State/Province, Zip, Country\*, Phone, Fax, Address, Notes. Location list filters Name, City, Country, and shows "Number of Employees". | Locations 4; subunits 16 |
| **Qualifications** | Skills, Education, Licenses, Languages, Memberships | Skill: Name\*, Description. Education: **Level\*** (not "Name"). Others: Name\*. | 24 / 5 / 6 / 6 / 6 |
| **Nationalities** | `/admin/nationality` | Paged list (4 pages). Form: Name\*. | 193 |
| **Corporate Branding** | `/admin/addTheme` | Primary/Secondary colours, font colours, gradient 1/2 (all \*), Client Logo, Client Banner, Login Banner, social-media-images toggle. Buttons: Reset to Default, Preview, Publish. | Theme `custom` (§6) |
| **Configuration** | Email Configuration; Email Subscriptions; Localization; Language Packages; Modules; Social Media Authentication ("Provider List"); Register OAuth Client ("OAuth Client List"); LDAP Configuration | Email: Mail Sent As\*, Sending Method, Path to Sendmail. Localization: Language, Date Format. Modules: toggles. LDAP: Host\*, Port\*, Encryption, Implementation, DN\*, Password\*, Base DN\*, Search Scope, User Name Attribute\*, User Search Filter\*, Unique ID Attribute, Sync Interval\*. | Email `sendmail`; 5 subscriptions (all disabled); `en_US` + `Y-d-m`; 9 language packs; all 11 modules on; 0 social providers; 1 OAuth client; LDAP off |

Every Admin page loaded with a 200 from its API (R1 network logs). Two plan steps reported errors: a slow post-login navigation, which still reached the Dashboard, and a wrong wait text on Social Auth (its heading is "Provider List"). Neither affected the evidence (EXP-007).

## 3. Client-side validation (Confirmed, R2)

All 62 cases were typed only and never submitted. The full per-case table, generated by `node m2-deep-exploration/scripts/extract-validation.mjs`, is `m2-deep-exploration/evidence/02-admin-validation/validation-results.md`. The column "API limit (source)" is from AS. **UI ≠ API** marks a mismatch.

| Form | Field | Rule observed in the UI (exact message) | API limit (source) | Notes |
|---|---|---|---|---|
| Add User | Username | <5 chars: "Should be at least 5 characters"; >40: "Should not exceed 40 characters"; existing (also "admin" in lower case, via API): "Already exists"; cleared: "Required". 5 and 40 chars: no message. | 5–40, unique | ✔ |
| Add User | Password | "Should have at least **7** characters"; "Your password must contain minimum 1 number"; "Your password should not contain spaces"; >64: "Should not exceed 64 characters". Strength label shown: Very Weak / Weak / Better / Strongest. "Abcdefg1" (no special char) → **no policy message**, label "Weak". | ≤64 + policy | Policy differs from the installer default (8, special required). F-01. |
| Add User | Confirm Password | "Passwords do not match" | — | ✔ |
| Add User | Employee Name | No match: "Invalid" | accessible employee | ✔ |
| Job Title | Job Title / Description / Note | >100 / >400 / >400: "Should not exceed … characters"; existing: "Already exists" | 100 / 400 / 400 | Type-and-clear shows no "Required" (F-12) |
| Pay Grade | Name | 100 and 101 chars: "Should not exceed **50** characters"; existing (not captured, no plain name) | **100** | **UI ≠ API** (F-18) |
| Employment Status | Name | >50: "Should not exceed 50 characters"; 50: none; existing: "Already exists" | 50 | ✔ |
| Job Category | Name | >50: message; 50: none; existing: "Already exists" | 50 | ✔ |
| Work Shift | Shift Name; From/To | >50: message; existing: "Already exists"; From 05:00 PM, To 09:00 AM: "To time should be after from time". Defaults From 09:00 AM, To 05:00 PM. | 50; end > start | ✔ (no overnight shifts, consistent with source) |
| Location | Name, Zip, Phone | Name >100: message; existing: "**Already exists**"; Zip >30: message; Phone with letters: "Allows numbers and only + - / ( )" | Name 100, **no uniqueness rule**; zip 30; phone regex | **UI ≠ API** on uniqueness (F-19) |
| Skill | Name, Description | >120 / >400: message; 120: none; existing: "Already exists" | 120 / 400 | ✔ |
| Education | **Level** | >100: message; 100: none; existing: "Already exists" | 100 | ✔ |
| License | Name | >100: message; 100: none | 100 | Existing-name case not generated (no plain name was found in the list) |
| Language | Name | >120: message; 120: none; existing: "Already exists"; cleared: "Required" | 120 | ✔ |
| Membership | Name | 100 and 101 chars: "Should not exceed **50** characters"; existing: "Already exists" | **100** | **UI ≠ API** (F-18) |
| Nationality | Name | >100: message; 100: none; existing: "Already exists" | 100 | ✔ |

UI limits on every other Admin form were compared with the API limits from source (`m2-deep-exploration/evidence/source/admin-ui-length-rules.txt`). Organization, Location fields, Subunit, Email configuration and subscribers, OAuth client and Social provider all **match**. Only Pay Grade and Membership differ.

"Required" via type-and-clear appeared only on Username and Language. On the other forms it didn't trigger, so required-field behaviour is **unverified** until a Save is allowed (F-12).

## 4. API behaviour (Confirmed, R4/AP)

Details are in `m2-deep-exploration/docs/api-endpoint-inventory.md`. Main points:

- **Auth:** session cookie. 401 "Session expired" for all 25 protected GETs without it. The public version endpoint returns 200 (2.8.0).
- **Strict parameters:** unknown or invalid parameters → **422 "Invalid Parameter"** with `invalidParamKeys`. Unknown id → 404 "Record Not Found".
- **Paging and sorting:** `limit`/`offset` give disjoint pages. Sorting by username DESC is case-insensitive ("TAmiano10" sits between "user_…" and "swarmm0user").
- **Username uniqueness is case-insensitive:** `GET /admin/validation/user-name?userName=admin` → `{"valid":false}` (because "Admin" exists).
- **The username filter is an exact match** in source (`u.userName = :userName`). `username=Admin` returned exactly 1 user. A partial-match probe wasn't run. Needs confirmation in M3/M4.
- **Settings responses don't leak secrets:** no SMTP password field; LDAP returns only `hasBindUserPassword`; the OAuth list has no secret.

## 5. Dependencies

The full map, with confidence labels and regression risks RR-01…RR-14, is in `m2-deep-exploration/docs/admin-dependency-map.md`. Summary:

- **Proven at runtime (read-only):**
  - job titles in PIM, Recruitment, Performance and Directory
  - employment statuses, job categories, subunits and locations in the PIM Job tab and filters, Leave and Directory
  - pay grades in PIM Salary
  - skills and memberships in PIM
  - nationalities in PIM Personal Details
  - the date format everywhere
  - branding everywhere
  - usernames shared between Admin and PIM "Create Login Details"
- **Proven in source only (they would need data changes):** delete effects (cascade, SET NULL, soft delete); PIM employee delete hard-deleting users; termination blocking login; Report-to creating the Supervisor role; module toggles hiding menus, pages and APIs; email configuration driving leave mail.
- **Assignable roles are only Admin and ESS** (runtime). Supervisor and the others are computed (source).

## 6. Findings

Labels: **Obs** = an observation that matters for test design. **Risk** = an environmental or testability risk. **Candidate issue** = possibly a defect. That last label is **not** reported as a defect until it's investigated in M4 (CLAUDE.md quality rules).

| ID | Type | Finding | Evidence |
|---|---|---|---|
| F-01 | Obs | **The demo's password policy differs from the installer defaults:** minimum **7** characters (default 8). A password without a special character ("Abcdefg1") gets no policy message, only a "Weak" strength label (the default requires 1 special character). Messages seen: "Should have at least 7 characters", "Your password must contain minimum 1 number", "Your password should not contain spaces", "Should not exceed 64 characters". Answers part of Q-013. Whether "Weak" passwords are accepted on save is **unverified**. | R2 `user-password-*` |
| F-02 | Risk | **Global settings have been changed by other visitors.** Corporate Branding is a custom theme (`#15f4e9`, `#d91442`, gradient `#60ff0b`→`#2d17f3`), visible on every page. Any test asserting default branding would fail for environmental reasons. | R1 `*-body-admin_theme.md`, screenshots |
| F-03 | Risk | **Admin data changes during a session.** Users went from 11 to 20, job titles from 32 to 35, and an employment status was deleted, all within about 35 minutes. The Admin employee's display name changed again ("manda Don", "John Doe"), because visitors edit employee 7. | R1 vs R4; OC |
| F-04 | Obs | Visitors have stored **HTML-like values** (`<b>QA & O'Neil swarmm0</b>`, `Desc <i>x</i>`) in job titles, locations, skills and memberships. Admin lists **and** every consuming dropdown render them as literal text (escaped), not markup. | R1 `job-titles.png`, snapshots; R3 options |
| F-05 | Obs | An employee named `<script>alert(1)</script>` exists (visitor data). It's listed in PIM without triggering a dialog during our runs. Admin shows employee names in the Users list and Employee Name autocomplete, so this is a ready-made encoding check for M3. | R3 `*-pim-list-body-pim_employees.md` |
| F-06 | Obs | **Assignable user roles are only Admin and ESS**, in both the filter and Add User. This confirms PRD assumption A-004 (Supervisor is derived). | R3 role options |
| F-07 | Obs | **Username uniqueness is case-insensitive** (API) and shown as "Already exists" as you type (UI). PIM "Create Login Details" uses the same check ("Username already exists"). | R4 `username-check-case`; R2; R3 |
| F-08 | Obs | **The Localization date format `Y-d-m` drives the `yyyy-dd-mm` placeholders** in all modules. An unusual format (day before month after the year) on a shared demo is a test-data trap: dates like 2026-03-04 are ambiguous. | R1 localization body; M1/M2 placeholders |
| F-09 | Candidate issue (low) | **Inconsistent error envelope type:** `error.status` is the string `"422"`/`"404"` but the number `401` for "Session expired". API clients that compare types strictly would behave differently. | R4; AP |
| F-10 | Obs | The source's error text "Unexpected Parameter" doesn't appear. The demo returns **"Invalid Parameter"** for unknown parameters. Expected results must use the demo text. | R4 `users-unknown-param` |
| F-11 | Candidate issue (low) | The PIM Job tab requests `GET /admin/job-titles/23/specification` and gets **404** when the title has no specification file. This is noisy, but the UI isn't affected (no visible error seen). | R3 `*-pim-job-network.md` |
| F-12 | Obs | Typing then clearing **Job Title** doesn't show "Required" (Username does). It may validate on Save only. **Unverified** without submitting. | R2 `jobtitle-required` |
| F-13 | Obs | Sub-unit dropdowns differ by module: the PIM Employee List filter **includes** the root "OrangeHRM"; the PIM Job tab and Leave List **exclude** it. This is consistent within each module. | OC; R5 |
| F-14 | Obs | The PIM Skills form lists only the skills the employee doesn't have yet. Admin skills = PIM options + assigned skills. | OC |
| F-15 | Obs | All five leave email subscriptions are **disabled**, and mail is `sendmail` (`admin@mail.com`). Email-dependent behaviour can't be observed on this demo. | R1 bodies |
| F-16 | Obs | 9 language packages are active. The Organization record (`OrangeHRM`, email `info@orangehrm.com`) matches the structure root name, consistent with DEP-24. | R4 |
| F-18 | Candidate issue (medium) | **UI and API disagree on name length for Pay Grade and Membership:** the UI limits names to **50** characters (`AddPayGrade.vue#L94`, `EditPayGrade.vue#L109`, `SaveQualificationMembership.vue#L92`, `EditQualificationMembership.vue#L100`), while the API accepts **100** (`PayGradeAPI.php#L46`, MembershipAPI). A record created through the API with 51–100 characters could then not be re-saved in the UI. Confirmed in the UI (R2) and in source. Runtime proof needs an API create (D1). **Added in R2.2:** the Pay Grade database column is `varchar(60)` ([PayGrade.php#L44](https://github.com/orangehrm/orangehrm/blob/v5.9/src/plugins/orangehrmAdminPlugin/entity/PayGrade.php#L44), installer `V3_3_3/dbscript-1.sql` L383), so API values of 61–100 characters exceed the column. Membership's column is 100. Expected limit: NC (Q-019). | R2; `m2-deep-exploration/evidence/source/admin-ui-length-rules.txt`; AS |
| F-19 | Candidate issue (low) | **Location name uniqueness is enforced only in the UI.** The form says "Already exists" for "Canadian Regional HQ", but the Location API has no uniqueness rule (AS). Duplicates can be created through the API (Src). The base schema has no unique key on `ohrm_location.name` (`V3_3_3/dbscript-1.sql` L324; later migrations not searched). Expected rule: NC (Q-020). Runtime proof needs an API create (D1). | R2 `location-name-existing`; AS |
| F-17 | Risk | **`api.orangehrm.com` now serves the commercial API docs** (200). On 2026-10-24 it returned 421. It explicitly excludes Open Source, and none of its paths exist on the demo. | AP |

## 7. Blocked or unverified (D-023)

| Item | Reason | Unblocked by |
|---|---|---|
| Server-side validation on save (uniqueness, min < max salary, end > start time, password "strong" requirement) | Needs a save | Data group D1 (`m2-deep-exploration/docs/test-data-proposal.md`) |
| Delete behaviour (soft vs hard, cascades) at runtime | Needs deletes | D1 + D6 |
| Admin → PIM propagation of **new or renamed** records | Needs a create | D2 |
| ESS/Supervisor denied Admin pages and APIs | No ESS login | D3 + D5 |
| Disabled user can't log in; terminated employee's user can't log in | Needs our own user and employee | D3 + D4 |
| Global configuration behaviour (modules, localization, branding, email, OAuth, LDAP) | Changing it affects every visitor | **Not proposed** (D7). Source-documented only. |
| Default-admin protection ("demo mode") | Would require deleting or editing the shared Admin | Not proposed (D8). Q-018. |
| Education, Licenses, Languages options in PIM Qualifications | Not captured (only Skills opened) | A small read-only follow-up, if wanted |

## 8. Experiments and issues during exploration

Logged as EXP-005 to EXP-009 in `project/logs/experiment-log.md`:
- the PIM Job tab is read-only on the Admin's own record, so it was re-captured on employee 116
- an ambiguous "Add" selector on the Salary page
- the Education field label is "Level"
- my scripted edit broke the regex escaping and the validation generator, and both were fixed before running
- the `api.orangehrm.com` status changed between milestones

## 9. Source claims I re-checked personally

These were checked against the official v5.9 source. All matched:
- user self-delete and demo-mode guard (`UserService::getUndeletableUserIds`)
- organization email ≤30
- work shift `endTime` > `startTime`
- `admin`/`pim` module toggles accept only `true` (`Rules::TRUE_VAL`)
- PIM `deleteEmployees` hard delete + `ohrm_user.emp_number` ON DELETE CASCADE
- pay grade → `hs_hr_emp_basicsalary` ON DELETE CASCADE

The rest of the agents' citations are line-linked but not individually re-read. This is stated wherever they're used.

## 10. M3 follow-up findings (read-only, EXP-010)

Details and evidence are in `m3-test-design/docs/needs-review-decision-brief.md` §1.

| ID | Type | Finding |
|---|---|---|
| F-20 | Obs | **The demo runs in demo mode** (login page `:is-demo-mode="true"`; `unselectable-ids = [1, 1]`). The default admin can't be deleted, and edits to installer-created users are silently skipped (Src). |
| F-21 | Obs | Admin pages without a session redirect to `/auth/login` |
| F-22 | Candidate issue (low) | On System Users the protected row has no checkbox but **still shows the trash icon**. Clicking it shows a "cannot be deleted" toast (Src). |
| F-23 | Obs | The demo's **server-side** password check accepts a password without a special character. The v5.4 installer default requires one, so the demo's policy is configured differently (extends F-01). |
| F-24 | Candidate issue (low) | An unknown API route returns 404 **without a JSON error body** (extends F-09) |
| F-25 | Risk | No Admin delete checks whether the record is in use, and the dialog is generic ("The selected record will be permanently deleted…"). Relevant to Q-021. |
| F-26 | Doc | The official API docs give membership name maxLength 100. Pay grade has no documented limit. Uniqueness is documented for subunits but not for locations. |
| F-27 | Doc vs Src | Termination: the user guide says the user account is disabled; the source leaves the status unchanged and refuses login (Q-022) |
