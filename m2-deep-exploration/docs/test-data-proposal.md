# Test Data Proposal: Admin Module (M2)

| | |
|---|---|
| Status | **Proposal. Nothing has been created, modified, or deleted** (D-020). |
| Date | 2026-10-29 |
| Decision needed | Reviewer approval of the approach (§4) and of each data group (§3). Approval can be partial. |
| Superseded in part | R2.2: the reviewer asked for exact records, scenarios and cleanup before approving. §3–§4 are detailed in **`m3-test-design/docs/test-data-plan.md`**, which is the version for approval. The rules in §2 still apply. |

## 1. Why data is needed

Most Admin requirements are about creating, editing, and deleting reference data or users. That data then shows up in other modules. Read-only checks cover list pages, filters, form layout, and client-side validation (M2 has done this). They can't cover:

- server-side validation and error responses (uniqueness on save, the API's "Unexpected Parameter", min < max salary)
- what actually happens on save, edit, and delete, including soft versus hard deletes
- the dependency effects in `m2-deep-exploration/docs/admin-dependency-map.md`: a new job title appearing in the PIM Job tab, a disabled user being unable to log in, a deleted employment status disappearing from the PIM filter
- authorization: an ESS user being denied Admin pages and APIs, which needs an ESS login we don't have

On the shared demo, other visitors are also creating and changing records, sometimes with HTML in the names (see `m2-deep-exploration/docs/exploration-findings.md` §6). Our data must be unmistakably ours, independent of theirs, and removable.

## 2. Safe approach (proposed)

| Rule | Detail |
|---|---|
| Own data only | Never edit or delete a record we didn't create in the same run. Existing demo records are used read-only, as references (e.g. picking an existing employee in a dropdown). |
| Naming | Every created value starts with `QA_AI_` + run id, e.g. `QA_AI_1029a_JobTitle`. The run id is `MMDD` + letter. Usernames have no underscore restriction; still to be verified. |
| Create → verify → delete in one test | Each test owns its data and removes it in teardown, even on failure. Long-lived shared fixtures are avoided. |
| Inventory before and after | List the entity before the run and after cleanup, and record any `QA_AI_` leftovers in the execution log |
| API for setup and cleanup, UI for the behavior under test | Faster and less flaky setup, and cleanup that doesn't depend on the UI. Uses only endpoints verified in `m2-deep-exploration/docs/api-endpoint-inventory.md`. |
| Never touch | Organization General Information, Localization, Modules, Email configuration, Email subscriptions, Corporate Branding, Language packages, OAuth clients, Social auth providers, LDAP, and the default Admin user. These are global for every visitor (§5). |
| Volume | Minimal: one record per scenario, no bulk creation |
| Passwords | Generated per run and kept in `.env` (git-ignored). Never written to evidence. |
| Stop conditions | If cleanup fails, or a `QA_AI_` record can't be found to delete, stop and report. Don't retry blindly. |

## 3. Data groups and the scenarios that need them

| Group | Data to create | Scenarios it unlocks (REQ) | Why it's needed | Risk to other visitors | Recommendation |
|---|---|---|---|---|---|
| D1 Reference data CRUD | One record each of: job title, pay grade (+1 currency), employment status, job category, work shift, location, skill, education, license, language, membership, nationality, subunit (under an existing unit) | REQ-ADM-020–027, 031–033, 040–045, REQ-API-010: create, edit, delete; server-side uniqueness; min < max salary; end > start time; UI/API limits (F-18, F-19) | Server-side rules and delete behavior can't be observed read-only | Low. The records appear in other visitors' dropdowns for minutes. | **Approve** |
| D2 Admin → other-module propagation | Same records as D1 (no extra data) | REQ-ADM-062: the new job title appears in the PIM Job tab, Recruitment vacancy, and Performance KPI dropdowns; the location appears in the Directory filter; and so on (DEP-01–17) | Proves the dependencies in the map at runtime. Read-only in the other modules. | Low | **Approve** |
| D3 System user lifecycle | One employee `QA_AI_…` (PIM add, no photo) + one ESS user linked to it | REQ-ADM-003/004/005, REQ-ADM-065, REQ-AUTH-009: create, edit, disable, delete user; the username uniqueness check on save; password policy on save (Q-013) | User CRUD needs an employee to link to. Linking to someone else's employee would modify their record. | Low to medium. The new employee shows in PIM and Directory until cleanup. | **Approve** |
| D4 Login effect of user status | D3's user, with status Disabled and then Enabled | REQ-AUTH-003, REQ-ADM-006, REQ-ADM-064: a disabled user can't log in | Needs our own user's credentials | Low | **Approve** with D3 |
| D5 Role-based access | D3's ESS user | REQ-ADM-060/061: ESS can't see the Admin menu or open `/admin/*` pages; Admin write APIs are denied for an ESS session | No ESS credentials exist. This is the only way to test role gating. | Low | **Approve** with D3 |
| D6 Delete-in-use effects | D1 record assigned to D3's employee (e.g. our job title on our employee's Job tab), then the record deleted | REQ-ADM-022, 063; regression risks RR-01 to RR-05: what the employee shows after its job title, employment status, location, or work shift is deleted | The source shows soft delete for job titles and hard delete for most others (see the map). The runtime effect is unknown. | Low, because only our own records are used | **Approve** (highest regression value) |
| D7 Global settings | Changing Localization, Modules, Corporate Branding, Email config, OAuth, LDAP, Organization info | REQ-ADM-030, 050–058 | Would change the demo for every visitor, and could break it (e.g. disabling a module, changing the date format, sending email) | **High** | **Do not approve**. View-only checks (already done) plus source-based requirements. Keep these documented as Blocked (D-023). |
| D8 Default Admin user | Editing or deleting `Admin` | REQ-ADM-005 self-delete guard | Deleting is blocked by design (self, and demo mode). Attempting it is still risky. | High | **Do not approve**. The self-delete guard can be checked on D3's user logged in as itself, if ESS could reach the screen (it can't). So it stays source-only. |

## 4. Proposed execution order (when approved)

1. D1 + D2: reference data CRUD and propagation, record by record. Each is cleaned up immediately.
2. D3 → D4 → D5: our employee and user, the status effect, then role gating. Cleanup: delete the user, then the employee.
3. D6: delete-in-use. Assign our reference record to our employee, delete the record, observe, then clean up.

## 5. Residual risks even with this approach

| Risk | Mitigation |
|---|---|
| A visitor edits or deletes our `QA_AI_` record mid-test | Detect it (the record changed unexpectedly). Classify it as environmental and rerun once. |
| The demo resets during a run and removes our data | The same, plus an inventory before and after |
| Cleanup leaves orphans (e.g. a hard delete fails on in-use data) | The teardown order is reversed creation, and leftovers are reported |
| An email is triggered (e.g. user creation or leave), if email is configured | The email configuration was only viewed. The real mail type is recorded in the findings. No test data uses real email addresses. |
