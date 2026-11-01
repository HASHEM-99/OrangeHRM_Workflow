# Requirements Traceability Matrix (initial)

| | |
|---|---|
| Generated from | `m1-exploration-prd/docs/PRD.md` + `m2-deep-exploration/docs/rtm-scope.json` (v0.2 (M2)) by `node m2-deep-exploration/scripts/build-rtm.mjs` |
| Status | v0.2 proposal: Admin-only scope (D-019), awaiting the reviewer (M2) |
| Last generated | 2026-10-29 |

Don't edit this file by hand. To change a scope decision, edit `m2-deep-exploration/docs/rtm-scope.json` and regenerate. Test case and result columns stay empty until M3 and M4.

**Scope values (UI / API):**
- **In**: in scope for test design
- **Out (D-019)**: outside the Admin-only scope; kept for reference (D-023)
- **—**: not applicable

**Execution status (Exec), per D-023:**
- **Ready**: executable now, read-only
- **Blocked (Dn)**: needs data group Dn from `m2-deep-exploration/docs/test-data-proposal.md`
- **Unverified**: source-only, and not executable on the shared demo without changing global settings (not proposed)
- **n/a**: out of scope

## Summary

| | Count |
|---|---|
| Requirements | 96 |
| In scope (UI or API) / Out (D-019) | 62 / 34 |
| Exec: Ready / Blocked / Unverified | 39 / 14 / 9 |
| In-scope requirements with an API check | 49 |
| Requirements whose only source is NC (wholly unverified) | 1 |
| Requirements with NC parts in the acceptance criteria | 19 |

## Requirements

| Req ID | Area | Summary | Source | Priority | UI scope | API scope | Exec | Depends on / reason | Test cases (M3) | Result (M4) |
|---|---|---|---|---|---|---|---|---|---|---|
| REQ-AUTH-001 | AUTH | A user with valid credentials can log in | Obs | High | In | — | Ready | Precondition for every Admin test (Admin login) | | |
| REQ-AUTH-002 | AUTH | Login is refused for wrong credentials | Src | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-AUTH-003 | AUTH | Login is refused for disabled users and terminated employees | Src | Medium | In | — | Blocked (D3, D4) | Effect of the Admin user status on login; needs our own user | | |
| REQ-AUTH-004 | AUTH | Username and Password are mandatory on the login form | NC | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-AUTH-005 | AUTH | A logged-in user can log out | Obs + Doc | High | In | — | Ready | Session end for Admin tests | | |
| REQ-AUTH-006 | AUTH | Protected pages and API endpoints require a session | Obs | High | In | In | Ready | Admin pages and APIs require a session | | |
| REQ-AUTH-007 | AUTH | A user can request a password reset by username | Obs (page) + Src (rules) | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-AUTH-008 | AUTH | A logged-in user can change their password | Obs (form) + Src | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-AUTH-009 | AUTH | New passwords are checked against the password policy | Src | Medium | In | In | Ready | Password policy applied by Add/Edit User (client check observed, F-01). Save-time check: Blocked (D3). | | |
| REQ-NAV-001 | NAV | The side panel lists the modules available to the user | Obs | High | In | — | Ready | Admin menu entry visible for Admin (and hidden for ESS: Blocked, D5) | | |
| REQ-NAV-002 | NAV | The side panel has a Search box | Obs (presence) | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-NAV-003 | NAV | Each module shows its top menu with the items listed in the inventory (§4.3), with drop... | Obs | Medium | In | — | Ready | Admin top menu and dropdowns only | | |
| REQ-NAV-004 | NAV | The user dropdown offers About, Support, Change Password, Logout | Obs | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-DASH-001 | DASH | The dashboard shows the user's widgets after login | Obs | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-DASH-002 | DASH | Quick Launch offers shortcuts | Obs (presence) | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-ADM-001 | ADM | Admin can search system users | Obs + Doc | High | In | In | Ready | — | | |
| REQ-ADM-002 | ADM | The users list shows the key fields and a record count | Obs | Medium | In | In | Ready | — | | |
| REQ-ADM-003 | ADM | Admin can add a system user | Obs (form) + Doc | High | In | In | Blocked (D3) | Create needs our own employee and user | | |
| REQ-ADM-004 | ADM | Add User validates its fields | Obs (M2) + Src | High | In | In | Ready | Client-side validation is Ready (observed). Save-time validation: Blocked (D3). | | |
| REQ-ADM-005 | ADM | Admin can edit and delete users, within BR-004 | Obs + Src | Medium | In | In | Blocked (D3) | Edit/delete only on our own user; demo mode Q-018 | | |
| REQ-ADM-006 | ADM | Only Enabled users can log in | Doc + Src | Medium | In | — | Blocked (D3, D4) | Via REQ-AUTH-003 | | |
| REQ-ADM-010 | ADM | The User Role filter and the Add/Edit User role field offer only the assignable roles | Obs (M2) + Src | Medium | In | — | Ready | — | | |
| REQ-ADM-011 | ADM | The username search filter is an exact match | Obs (exact) + Src | Medium | In | In | Ready | — | | |
| REQ-ADM-012 | ADM | Status filter and Status field use Enabled/Disabled | Obs (M2) | Medium | In | In | Ready | — | | |
| REQ-ADM-013 | ADM | User list values are displayed safely | Obs (M2, other Admin lists) | Medium | In | — | Ready | Uses existing visitor data (F-04/F-05); nothing injected by us | | |
| REQ-ADM-020 | ADM | Admin can list, add, edit and delete job titles | Obs (M2) | High | In | In | Blocked (D1) | List/view Ready; add/edit/delete need D1 | | |
| REQ-ADM-021 | ADM | Job title fields are validated | Obs (M2) + Src | High | In | In | Ready | Client-side Ready; server-side Blocked (D1) | | |
| REQ-ADM-022 | ADM | Deleting a job title is a soft delete | Src | Medium | In | In | Blocked (D1, D6) | — | | |
| REQ-ADM-023 | ADM | Admin can manage pay grades and their currency ranges | Obs (list/form) + Src | Medium | In | In | Blocked (D1) | min < max needs a save | | |
| REQ-ADM-024 | ADM | Pay grade name length is consistent between UI and API | Obs (M2) + Src | Medium | In | In | Ready | UI limit observed. API limit needs a create (D1). Expected result: Q-019. | | |
| REQ-ADM-025 | ADM | Admin can manage employment statuses | Obs (M2) + Src | Medium | In | In | Ready | Client-side Ready; CRUD Blocked (D1) | | |
| REQ-ADM-026 | ADM | Admin can manage job categories | Obs (M2) + Src | Low | In | In | Ready | Client-side Ready; CRUD Blocked (D1) | | |
| REQ-ADM-027 | ADM | Admin can manage work shifts | Obs (M2) + Src | Medium | In | In | Ready | Client-side Ready; CRUD Blocked (D1) | | |
| REQ-ADM-030 | ADM | Admin can view and edit the organization's general information | Obs (view) + Src | Low | In | In | Unverified | Editing is a global setting (D7, not proposed); view Ready | | |
| REQ-ADM-031 | ADM | Admin can manage locations | Obs (M2) + Src | Medium | In | In | Ready | Client-side Ready; CRUD Blocked (D1) | | |
| REQ-ADM-032 | ADM | Location name uniqueness is enforced consistently | Obs + Src | Low | In | In | Ready | UI check observed. API duplicate needs D1. Expected result: Q-020. | | |
| REQ-ADM-033 | ADM | Admin can manage the company structure (subunits) | Obs (tree) + Src | Medium | In | In | Blocked (D1, D6) | Tree view Ready; create/delete need D1/D6 | | |
| REQ-ADM-040 | ADM | Admin can manage skills | Obs (M2) + Src | Low | In | In | Ready | Client-side Ready; CRUD Blocked (D1) | | |
| REQ-ADM-041 | ADM | Admin can manage education levels | Obs (M2) + Src | Low | In | In | Ready | Client-side Ready; CRUD Blocked (D1) | | |
| REQ-ADM-042 | ADM | Admin can manage licenses | Obs (M2) + Src | Low | In | In | Ready | Client-side Ready; CRUD Blocked (D1) | | |
| REQ-ADM-043 | ADM | Admin can manage languages | Obs (M2) + Src | Low | In | In | Ready | Client-side Ready; CRUD Blocked (D1) | | |
| REQ-ADM-044 | ADM | Admin can manage memberships | Obs (M2) + Src | Low | In | In | Ready | UI limit observed; Q-019 | | |
| REQ-ADM-045 | ADM | Admin can manage nationalities | Obs (M2) + Src | Low | In | In | Ready | Client-side Ready; CRUD Blocked (D1) | | |
| REQ-ADM-050 | ADM | Corporate Branding sets the theme for the whole UI | Obs (M2) + Src | Low | In | In | Unverified | Global setting (D7, not proposed). Current state view Ready. Visitors have customised it (F-02). | | |
| REQ-ADM-051 | ADM | Email configuration controls outgoing mail | Obs (M2) + Src | Low | In | In | Unverified | Global setting; saving can send real mail (D7, not proposed) | | |
| REQ-ADM-052 | ADM | Email subscriptions enable leave notifications per type | Obs (M2) + Src | Low | In | In | Unverified | Global setting (D7, not proposed) | | |
| REQ-ADM-053 | ADM | Localization sets the language and the date format for all pages | Obs (M2) | Medium | In | In | Ready | Current-format effect observable read-only. Changing the format: Unverified (D7). | | |
| REQ-ADM-054 | ADM | Language packages can be listed, added and customised | Obs (list) + Src | Low | In | In | Unverified | Global setting (D7, not proposed); list view Ready | | |
| REQ-ADM-055 | ADM | Module configuration enables or disables modules | Obs (state) + Src | Medium | In | In | Unverified | Global setting (D7, not proposed). Admin/PIM-only-true is checkable by API validation only with a PUT: not proposed. | | |
| REQ-ADM-056 | ADM | Admin can register OAuth clients | Obs (list) + Src | Low | In | In | Unverified | Global setting (D7, not proposed); list view Ready | | |
| REQ-ADM-057 | ADM | Admin can configure social media (OpenID) providers | Obs (list) + Src | Low | In | In | Unverified | Global setting (D7, not proposed); list view Ready | | |
| REQ-ADM-058 | ADM | Admin can configure LDAP | Obs (form) + Src | Low | In | In | Unverified | Global setting (D7, not proposed); form view Ready | | |
| REQ-ADM-060 | ADM | Only Admin can access Admin screens | Src | High | In | — | Blocked (D3, D5) | Needs an ESS login | | |
| REQ-ADM-061 | ADM | Non-Admin roles have at most read access to a few Admin APIs | Src | High | — | In | Blocked (D3, D5) | Needs an ESS session | | |
| REQ-ADM-062 | ADM | Admin reference data appears in the consuming modules | Obs (current values, M2) + Src | High | In | — | Ready | Current values Ready (proven). New/renamed/deleted propagation: Blocked (D2). | | |
| REQ-ADM-063 | ADM | Deleting Admin reference data has the documented effect on employee records | Src | High | In | In | Blocked (D6) | Expected behaviour: Q-021 | | |
| REQ-ADM-064 | ADM | A disabled user, or a user whose employee is terminated, can't log in | Src | High | In | — | Blocked (D3, D4) | Termination case needs our own employee | | |
| REQ-ADM-065 | ADM | Deleting an employee in PIM removes their system users | Src (re-checked) | Medium | In | — | Blocked (D3) | Delete our own employee, then check the user is gone | | |
| REQ-ADM-066 | ADM | Usernames are unique across Admin and PIM "Create Login Details" | Obs (M2) | Medium | In | — | Ready | Observed in M2 (read-only) | | |
| REQ-PIM-001 | PIM | Admin can search the employee list | Obs + Doc | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-PIM-002 | PIM | The employee list is tabular, paged, and sortable | Obs + Doc | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-PIM-003 | PIM | Admin can add an employee | Obs (form) + Doc | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-PIM-004 | PIM | Employee name and ID are validated | Obs (\*, pre-fill) + Doc + Src | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-PIM-005 | PIM | Employee photo is restricted by type and size | Doc + Src | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-PIM-006 | PIM | Login details can be created together with the employee | Obs + Doc | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-PIM-007 | PIM | An employee record is organized in tabs | Obs | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-PIM-008 | PIM | Admin can terminate an employee | Doc + Src | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-LEAVE-001 | LEAVE | Admin can filter the leave list | Obs | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-LEAVE-002 | LEAVE | Leave statuses follow BR-005 | Doc + Src | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-LEAVE-003 | LEAVE | An employee can apply for leave only against leave types where they have a balance | Obs (no-balance case) + Doc | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-LEAVE-004 | LEAVE | Applied leave follows the balance and overlap rules | Src + Doc | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-LEAVE-005 | LEAVE | Admin can assign leave to an employee | Obs (form) + Src | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-LEAVE-006 | LEAVE | Admin and supervisors can approve, reject, or cancel leave | Doc | High | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-LEAVE-007 | LEAVE | Users can view their own leave | Obs | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-LEAVE-008 | LEAVE | Admin can add leave entitlements | Src | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-LEAVE-009 | LEAVE | Admin configures leave period, leave types, work week, and holidays | Doc + Src | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-MYINFO-001 | MYINFO | **My Info** opens the logged-in user's own employee record | Obs | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-DIR-001 | DIR | Directory lists employees with search | Obs | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-TIME-001 | TIME | Admin can look up an employee's timesheet and see timesheets pending action | Obs + Src | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-REC-001 | REC | Admin can search candidates and vacancies | Obs + Src | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-PERF-001 | PERF | Admin can search employee performance reviews | Obs + Doc | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-CLAIM-001 | CLAIM | Admin can search employee claims | Obs + Src | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-BUZZ-001 | BUZZ | Users can read the Buzz feed and sort it | Obs | Low | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-MAINT-001 | MAINT | Maintenance is protected by admin re-authentication | Obs + Src | Medium | Out (D-019) | — | n/a | Not Admin (D-019); kept for reference (D-023) | | |
| REQ-API-001 | API | The public version endpoint is available without authentication | Obs (EP) | Medium | — | In | Ready | Public smoke endpoint | | |
| REQ-API-002 | API | Protected endpoints reject unauthenticated calls | Obs (EP) | High | — | In | Ready | Superseded for Admin by REQ-API-005; kept | | |
| REQ-API-003 | API | Endpoints return data for an authenticated session | Obs (status codes only) | High | — | In | Ready | Admin endpoints return data with a session | | |
| REQ-API-004 | API | API validation matches UI validation | Src C7 (rules); behavior NC | Medium | — | Out (D-019) | n/a | PIM example; replaced for Admin by REQ-API-010 | | |
| REQ-API-005 | API | Every Admin endpoint requires a session | Obs (M2-AP) | High | — | In | Ready | — | | |
| REQ-API-006 | API | Admin list endpoints support paging, sorting and filters | Obs (M2-R4) + Src | High | — | In | Ready | — | | |
| REQ-API-007 | API | Invalid or unknown parameters are rejected | Obs (M2-R4) | Medium | — | In | Ready | — | | |
| REQ-API-008 | API | Unknown ids return 404 | Obs (M2-R4) | Medium | — | In | Ready | — | | |
| REQ-API-009 | API | The uniqueness endpoints answer consistently with the UI | Obs (M2-R4) | Medium | — | In | Ready | — | | |
| REQ-API-010 | API | API create/update enforce the same rules as the UI | Src; NC at runtime | High | — | In | Blocked (D1) | Needs API creates; F-18, F-19 | | |
| REQ-API-011 | API | Settings endpoints don't return secrets | Obs (M2-R4) | High | — | In | Ready | — | | |
| REQ-API-012 | API | The error envelope is consistent | Obs (M2) | Low | — | In | Ready | Candidate issue F-09 | | |

## Business rules and non-functional requirements

These are covered through the requirements that reference them. M3 maps them to test cases directly.

| ID | Summary | Source | Referenced by |
|---|---|---|---|
| BR-001 | A user can log in only if their account is Enabled, they are linked to an employee, and... | Src C1; "must be Enabled to log in" Doc H2 | REQ-AUTH-003, REQ-ADM-006, REQ-ADM-064 |
| BR-002 | Default password policy: at least 8 characters, at least one each of upper-case, lower-... | Src C2, C3 | REQ-AUTH-008, REQ-AUTH-009, REQ-PIM-006 |
| BR-003 | Usernames are 5–40 characters and unique | Src C6 | REQ-PIM-006 |
| BR-004 | A user can't delete their own account. In demo mode, the default admin can't be deleted... | Src C6 | REQ-ADM-005 |
| BR-005 | Leave statuses: Rejected, Cancelled, Pending Approval, Scheduled, Taken. Applied leave ... | Doc H10; Src C9 | REQ-LEAVE-002, REQ-LEAVE-004 |
| BR-006 | Non-working days in the work week, and holidays, are not counted as leave days | Doc H7; Src C9 | REQ-LEAVE-004 |
| BR-007 | Leave balance = entitlement − (scheduled + taken). Pending leave is also deducted if th... | Src C10 | REQ-LEAVE-008 |
| BR-008 | An employee applying for leave can't exceed their balance. An admin assigning leave can... | Src C9 | REQ-LEAVE-004, REQ-LEAVE-005 |
| BR-009 | Overlapping leave requests for the same employee are rejected | Src C9 | REQ-LEAVE-004 |
| BR-010 | Supervisors act only on their own subordinates' leave and timesheets. Admins act on eve... | Doc H3, H10 | REQ-LEAVE-006 |
| BR-011 | On the termination date, the employee drops out of the "current employees" list and the... | Doc H6 | REQ-PIM-008 |
| BR-012 | Maintenance functions require the admin to re-enter their password. That access is drop... | Obs E2 `59-maintenance-snapshot.md`; Src C12 | REQ-MAINT-001 |
| NFR-001 | The session cookie is `HttpOnly`, `Secure`, and `SameSite=Lax`, scoped to `/web` | Obs | — |
| NFR-002 | Each page's content loads asynchronously after navigation. Tests must wait for content,... | Obs | — |
| NFR-003 | The top menu adapts to width: items move under **More** at narrower viewports | Obs | — |
| NFR-004 | Date fields use the format shown in their placeholder (`yyyy-dd-mm` on this demo). The ... | Obs; link to Localization is NC | — |
| NFR-005 | Supported browsers: Chrome was used in M1. Other browsers are **NC**. | Obs (Chrome only) | — |
