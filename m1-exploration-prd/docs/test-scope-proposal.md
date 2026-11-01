# Proposed Test Scope: Admin Module (UI and API)

| | |
|---|---|
| Version | **v0.2 (M2)**. Replaces v0.1 (M1), which proposed a multi-module scope. |
| Status | **Proposal**, awaiting the reviewer's decision |
| Date | 2026-10-29 |
| Based on | Reviewer instruction R1.2 (D-019 Admin only, D-020 no data changes, D-021 API, D-023 keep blocked requirements); `m1-exploration-prd/docs/PRD.md` v0.2; `m2-deep-exploration/docs/exploration-findings.md`; `m2-deep-exploration/docs/admin-dependency-map.md` |
| Per-requirement detail | `m1-exploration-prd/docs/requirements-traceability.md` (generated from `m2-deep-exploration/docs/rtm-scope.json` v0.2) |

## 1. What is in scope

**The Admin module**:
- every page under the Admin menu
- its API endpoints
- its validations and business rules
- its proven dependencies with other modules

Other modules are only touched where they **consume or affect** Admin data, and only at the point of contact. For example, we check that the PIM Job tab lists Admin job titles, but we don't test the PIM Job tab itself.

| Area | In scope | Not in scope |
|---|---|---|
| User Management | Search and filters (exact username, role, status, employee); list and counts; Add/Edit User validation (username 5–40 and unique, case-insensitive; password policy as configured on the demo; confirm password; employee selection); edit/delete rules (soft delete, no self-delete); role options | The default Admin account (never edited or deleted) |
| Job | Job titles (incl. soft delete, spec file), pay grades + currencies (min < max), employment status, job categories, work shifts (end > start) | — |
| Organization | Locations, Structure (tree, root protection, subtree delete), General Information (**view only**) | Saving General Information (global, D7) |
| Qualifications, Nationalities | Skills, Education, Licenses, Languages, Memberships, Nationalities: list, validation, CRUD on our own data | — |
| Configuration and branding | **View and read-only API checks only:** current state, field rules, no secrets returned | Changing Corporate Branding, Email, Subscriptions, Localization, Language packages, Modules, OAuth, Social auth, LDAP. They are global for every visitor. Their requirements stay documented as **Unverified** (D-023). |
| Access control | Admin-only access to Admin screens and write APIs; non-Admin read access to a few Admin APIs | Needs an ESS login: **Blocked** until data group D3/D5 is approved |
| Dependencies (other modules) | Admin values shown in PIM (list filters, Job, Salary, Qualifications, Memberships, Personal Details), Recruitment vacancy, Performance KPI, Directory, Leave List filter, Dashboard distribution widgets; PIM "Create Login Details" username uniqueness; date format everywhere | Testing those modules' own features |
| Inbound effects | PIM employee delete removes users; termination blocks login; Report-to makes a Supervisor | Executing these needs our own employee (D3). Until then they're Blocked. |
| API | `/web/index.php/api/v2/admin/*`, `/auth/openid-providers`, `/core/validation/*`, `/core/public/version`: auth, paging, sort, filters, 401/404/422 behaviour, settings responses, UI/API rule consistency | `api.orangehrm.com` (commercial API, excludes Open Source: §4); OAuth flows; write calls to global settings |

## 2. Execution tiers

| Tier | What | Needs | Requirements |
|---|---|---|---|
| **T0: read-only (ready now)** | List pages, filters, sorting, paging, form layout, client-side validation (typing only), role options, dependency dropdowns, API GETs and negative GETs, unauthenticated checks | Admin login only | 39 marked **Ready** in the RTM |
| **T1: own data** | Create/edit/delete reference data; server-side validation; propagation of new/renamed/deleted records; user lifecycle; role gating; delete-in-use effects | Approval of data groups D1–D6 (`m2-deep-exploration/docs/test-data-proposal.md`) | 14 marked **Blocked (Dn)** |
| **T2: global settings** | Branding, email, localization, modules, OAuth, social auth, LDAP, organization info | Not proposed on the shared demo. It would need a private OrangeHRM instance (e.g. the official Docker image). | 9 marked **Unverified** |

## 3. Browser and tooling strategy (D-022)

**Reviewer decision R2.2 (Q-017):** Chrome for manual testing and Chromium for the main automation suite are **approved**. The Firefox/WebKit smoke subset below was not part of the approval, so it is **not planned** unless the reviewer approves it separately.

| Activity | Proposal | Why |
|---|---|---|
| M4 manual execution | **Chrome** (Playwright MCP, isolated profile, headed), 1920×1080 | Same setup as M1/M2 evidence. Wide enough to show all Admin top-menu items without "More". |
| M5 automation | **Chromium as the primary project.** Firefox and WebKit run **only a small Admin smoke subset** (login → Admin menu → Users list → one add-form validation). | The Admin module has no browser-specific features. Cross-browser value is mainly rendering and menu behaviour. A full matrix on a shared, slow demo triples run time and flakiness for little extra coverage. |
| Viewport | One narrower check (1366×768), where Admin menu items collapse into "More" (NFR-003) | The Admin top menu is the widest in the app (7 entries) |
| API tests | Playwright `APIRequestContext` reusing the logged-in storage state (D-003, still provisional) | The same session-cookie auth the UI uses (D-021). One reporting stack. |
| Postman | Optional for the reviewer. The Postman MCP still needs login (M-2), so it's not on the critical path. | — |

## 4. API under test (D-021)

**Verified in M2:** `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2`, with the session cookie from a UI login. Evidence: 401 for 25 endpoints without a session; 200/404/422 with one; 37 Admin pages backed by it. See `m2-deep-exploration/docs/api-endpoint-inventory.md`.

**`https://api.orangehrm.com` (from the brief): not suitable.** It returned 421 on 2026-10-24. On 2026-10-29 it serves the documentation of the **commercial** OrangeHRM API. It states: *"intended for OrangeHRM Professional and Enterprise versions. OrangeHRM Open Source will not be supported by these APIs."* Its endpoints return 404 on the demo. It's kept in the docs as a reference.

## 5. Test data

No data has been created. The scenarios that need data, the minimal data set, the safety rules and the cleanup are in `m2-deep-exploration/docs/test-data-proposal.md`. **Reviewer approval is needed per data group.**

## 6. Risks to the scope

| Risk | Effect | Handling |
|---|---|---|
| The shared data changes during runs (users 11 → 20, job titles 32 → 35 in about 35 minutes; F-03) | Count- and name-based assertions fail | Assert relationships, not literals (e.g. "the dropdown equals the API list fetched at the same moment"). Our own data is identified by its `QA_AI_` prefix. |
| Visitors change global settings (branding already customised; F-02) | Visual or config-dependent checks fail | Read the current setting first, and assert against it |
| The demo's configuration differs from the source defaults (password policy; F-01) | Wrong expected results | Expected results come from M2 observations, not source defaults |
| Source vs UI differences (F-18, F-19) | Unclear expected result | Reviewer decisions Q-019, Q-020 before M3 test cases are finalised |
| Data-loss behaviour on delete (RR-01/02) | Possibly by design | Reviewer decision Q-021 |
| The demo is slow at times (5 s+ navigations) | Timeouts and false failures | Web-first waits; no fixed sleeps in automation; reruns are distinguished from failures |
