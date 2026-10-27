# Requirements Traceability Matrix (initial)

| | |
|---|---|
| Generated from | `docs/PRD.md` v0.1 + `docs/rtm-scope.json` by `node scripts/build-rtm.mjs` |
| Status | Proposed scope, awaiting the reviewer's decision (M1) |
| Last generated | 2026-10-24 |

Don't edit this file by hand. To change a scope decision, edit `docs/rtm-scope.json` and regenerate. Test case and result columns stay empty until M3 and M4.

**Scope values:**
- **In**: proposed for test design and execution
- **In (needs Q-009)**: in scope, but executable only if we may create our own test data
- **Smoke**: page-level, read-only checks only
- **Out**: not tested, with the reason in `docs/test-scope-proposal.md`

## Summary

| | Count |
|---|---|
| Requirements | 50 |
| UI In / In (needs Q-009) / Smoke / Out | 24 / 16 / 6 / 0 |
| Requirements with a proposed API check | 21 |
| Requirements whose only source is NC (wholly unverified) | 1 |
| Requirements with NC parts in the acceptance criteria | 13 |

## Requirements

| Req ID | Area | Summary | Source | Priority | UI scope | API scope | Depends on | Test cases (M3) | Result (M4) |
|---|---|---|---|---|---|---|---|---|---|
| REQ-AUTH-001 | AUTH | A user with valid credentials can log in | Obs | High | In | — | — | | |
| REQ-AUTH-002 | AUTH | Login is refused for wrong credentials | Src | High | In | — | — | | |
| REQ-AUTH-003 | AUTH | Login is refused for disabled users and terminated employees | Src | Medium | In (needs Q-009) | — | Q-009 | | |
| REQ-AUTH-004 | AUTH | Username and Password are mandatory on the login form | NC | High | In | — | — | | |
| REQ-AUTH-005 | AUTH | A logged-in user can log out | Obs + Doc | High | In | — | — | | |
| REQ-AUTH-006 | AUTH | Protected pages and API endpoints require a session | Obs | High | In | In | — | | |
| REQ-AUTH-007 | AUTH | A user can request a password reset by username | Obs (page) + Src (rules) | Medium | In | — | Page + validation only; email out of scope | | |
| REQ-AUTH-008 | AUTH | A logged-in user can change their password | Obs (form) + Src | Medium | In (needs Q-009) | — | Q-009 (never on the shared Admin) | | |
| REQ-AUTH-009 | AUTH | New passwords are checked against the password policy | Src | Medium | In (needs Q-009) | In (needs Q-009) | Q-009, Q-013 | | |
| REQ-NAV-001 | NAV | The side panel lists the modules available to the user | Obs | High | In | — | — | | |
| REQ-NAV-002 | NAV | The side panel has a Search box | Obs (presence) | Low | In | — | — | | |
| REQ-NAV-003 | NAV | Each module shows its top menu with the items listed in the inventory (§4.3), with drop... | Obs | Medium | In | — | — | | |
| REQ-NAV-004 | NAV | The user dropdown offers About, Support, Change Password, Logout | Obs | Medium | In | — | — | | |
| REQ-DASH-001 | DASH | The dashboard shows the user's widgets after login | Obs | Medium | In | In | — | | |
| REQ-DASH-002 | DASH | Quick Launch offers shortcuts | Obs (presence) | Low | In | — | — | | |
| REQ-ADM-001 | ADM | Admin can search system users | Obs + Doc | High | In | In | — | | |
| REQ-ADM-002 | ADM | The users list shows the key fields and a record count | Obs | Medium | In | In | — | | |
| REQ-ADM-003 | ADM | Admin can add a system user | Obs (form) + Doc | High | In (needs Q-009) | In (needs Q-009) | Q-009 | | |
| REQ-ADM-004 | ADM | Add User validates its fields | Obs (\*) + Src | High | In (needs Q-009) | In (needs Q-009) | Q-009, Q-013 | | |
| REQ-ADM-005 | ADM | Admin can edit and delete users, within BR-004 | Obs (controls) + Src | Medium | In (needs Q-009) | — | Q-009 (only our own users) | | |
| REQ-ADM-006 | ADM | Only Enabled users can log in | Doc + Src | Medium | In (needs Q-009) | — | Q-009; executed via REQ-AUTH-003 | | |
| REQ-PIM-001 | PIM | Admin can search the employee list | Obs + Doc | High | In | In | — | | |
| REQ-PIM-002 | PIM | The employee list is tabular, paged, and sortable | Obs + Doc | Medium | In | In | — | | |
| REQ-PIM-003 | PIM | Admin can add an employee | Obs (form) + Doc | High | In (needs Q-009) | In (needs Q-009) | Q-009 | | |
| REQ-PIM-004 | PIM | Employee name and ID are validated | Obs (\*, pre-fill) + Doc + Src | High | In (needs Q-009) | In (needs Q-009) | Q-009 | | |
| REQ-PIM-005 | PIM | Employee photo is restricted by type and size | Doc + Src | Low | In (needs Q-009) | — | Q-009 | | |
| REQ-PIM-006 | PIM | Login details can be created together with the employee | Obs + Doc | Medium | In (needs Q-009) | — | Q-009 | | |
| REQ-PIM-007 | PIM | An employee record is organized in tabs | Obs | Medium | In | In | — | | |
| REQ-PIM-008 | PIM | Admin can terminate an employee | Doc + Src | Medium | In (needs Q-009) | — | Q-009 (only our own employee) | | |
| REQ-LEAVE-001 | LEAVE | Admin can filter the leave list | Obs | High | In | In | — | | |
| REQ-LEAVE-002 | LEAVE | Leave statuses follow BR-005 | Doc + Src | High | In | — | — | | |
| REQ-LEAVE-003 | LEAVE | An employee can apply for leave only against leave types where they have a balance | Obs (no-balance case) + Doc | High | In | — | No-balance case now; full form needs Q-009 | | |
| REQ-LEAVE-004 | LEAVE | Applied leave follows the balance and overlap rules | Src + Doc | High | In (needs Q-009) | In (needs Q-009) | Q-009, Q-012 | | |
| REQ-LEAVE-005 | LEAVE | Admin can assign leave to an employee | Obs (form) + Src | High | In (needs Q-009) | — | Q-009 | | |
| REQ-LEAVE-006 | LEAVE | Admin and supervisors can approve, reject, or cancel leave | Doc | High | In (needs Q-009) | — | Q-009, Q-011 | | |
| REQ-LEAVE-007 | LEAVE | Users can view their own leave | Obs | Medium | In | — | — | | |
| REQ-LEAVE-008 | LEAVE | Admin can add leave entitlements | Src | Medium | In (needs Q-009) | — | Q-009 | | |
| REQ-LEAVE-009 | LEAVE | Admin configures leave period, leave types, work week, and holidays | Doc + Src | Low | Smoke | In | Read-only: view configuration, don't change it | | |
| REQ-MYINFO-001 | MYINFO | **My Info** opens the logged-in user's own employee record | Obs | Medium | In | In | — | | |
| REQ-DIR-001 | DIR | Directory lists employees with search | Obs | Low | In | In | — | | |
| REQ-TIME-001 | TIME | Admin can look up an employee's timesheet and see timesheets pending action | Obs + Src | Low | Smoke | — | — | | |
| REQ-REC-001 | REC | Admin can search candidates and vacancies | Obs + Src | Low | Smoke | — | — | | |
| REQ-PERF-001 | PERF | Admin can search employee performance reviews | Obs + Doc | Low | Smoke | — | — | | |
| REQ-CLAIM-001 | CLAIM | Admin can search employee claims | Obs + Src | Low | Smoke | — | — | | |
| REQ-BUZZ-001 | BUZZ | Users can read the Buzz feed and sort it | Obs | Low | Smoke | — | Read-only: no posting | | |
| REQ-MAINT-001 | MAINT | Maintenance is protected by admin re-authentication | Obs + Src | Medium | In | — | Gate only: Cancel, never Confirm | | |
| REQ-API-001 | API | The public version endpoint is available without authentication | Obs (EP) | Medium | — | In | — | | |
| REQ-API-002 | API | Protected endpoints reject unauthenticated calls | Obs (EP) | High | — | In | — | | |
| REQ-API-003 | API | Endpoints return data for an authenticated session | Obs (status codes only) | High | — | In | — | | |
| REQ-API-004 | API | API validation matches UI validation | Src C7 (rules); behavior NC | Medium | — | In (needs Q-009) | Q-009 | | |

## Business rules and non-functional requirements

These are covered through the requirements that reference them. M3 maps them to test cases directly.

| ID | Summary | Source | Referenced by |
|---|---|---|---|
| BR-001 | A user can log in only if their account is Enabled, they are linked to an employee, and... | Src C1; "must be Enabled to log in" Doc H2 | REQ-AUTH-003, REQ-ADM-006 |
| BR-002 | Default password policy: at least 8 characters, at least one each of upper-case, lower-... | Src C2, C3 | REQ-AUTH-008, REQ-AUTH-009, REQ-ADM-004, REQ-PIM-006 |
| BR-003 | Usernames are 5–40 characters and unique | Src C6 | REQ-ADM-004, REQ-PIM-006 |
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
