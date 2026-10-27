# Proposed Test Scope: UI and API (M1)

| | |
|---|---|
| Status | **Proposal**, awaiting the reviewer's decision |
| Date | 2026-10-24 |
| Based on | `docs/PRD.md` v0.1, `docs/application-inventory.md` |
| Per-requirement detail | `docs/requirements-traceability.md` (generated from `docs/rtm-scope.json`) |

The scope is shaped mostly by two facts about the environment. The demo only gives us an Admin login. And it's shared, so anything we create or change is visible to, and changeable by, strangers. Most of the valuable flows (adding users and employees, leave applications and approvals, password changes) are write operations. So the scope has two tiers: what we can test read-only today, and what becomes testable if you allow us to create and clean up our own data (Q-009).

## 1. Your decisions needed

| # | Decision | My recommendation |
|---|---|---|
| S-1 (Q-009) | May we create our own data on the demo (prefixed `QA_AI_`) and delete it afterwards? | **Yes, limited to:** one employee + one ESS user, one supervisor relationship between two of our own employees, one leave entitlement, and leave requests for those employees. No changes to configuration or other people's records. Without this, 16 UI requirements stay unexecutable. |
| S-2 (Q-008) | API under test: the demo's `/web/index.php/api/v2` (session cookie) instead of `api.orangehrm.com` | **Yes.** `api.orangehrm.com` returns 421 and has no documented link to OS 5.9. |
| S-3 | Depth for Time, Recruitment, Performance, Claim, Buzz | **Smoke only:** page loads, search filters, and the table renders. These have workflow state machines (C11) that need several roles and data to test properly. Better left for a later phase than tested shallowly as if covered. |
| S-4 | Admin configuration areas (Job, Organization, Qualifications, etc.) | **Out** for now. They're reference-data maintenance, and changing them affects every visitor. Reading them is harmless, but there's no requirement for them in the PRD yet. |
| S-5 | Browsers | **Chrome for manual execution (M4).** Chromium, Firefox, and WebKit in automation (M5), because the Playwright browsers are already installed. |

## 2. UI scope

| Area | In scope | Smoke / limited | Out | Test types |
|---|---|---|---|---|
| Authentication | Valid login; invalid credentials; empty-field validation; logout; session required (deep link without login); forgot-password page and its validation | Change password and policy checks: **only on our own user** (S-1) | Email delivery; changing the shared Admin's password | Positive, negative, validation, security-relevant (session) |
| Navigation | Side menu contents and order; side-menu search; top menus and dropdowns; user dropdown; "More" at narrow width | — | — | Regression, UI |
| Dashboard | Widgets present; Quick Launch targets | — | Widget data accuracy (other visitors change it constantly) | UI, integration (widget ↔ API) |
| Admin: Users | Search and reset filters; list and count | Add, edit, delete, validation (username length and uniqueness, password policy): **our own users only** (S-1) | Deleting anyone else's user | Positive, negative, boundary (5/40 characters), validation, authorization (can't delete self) |
| PIM | Employee search and filters (all seven); paging; sorting; record tabs (read) | Add employee with and without login; name and ID boundaries (30/10); photo type and size; termination: **own employee only** (S-1) | Data Import; Reports configuration; other people's records | Positive, negative, boundary, validation |
| Leave | Leave list filters; required status filter; My Leave; Apply Leave with no balance; configuration pages (view only) | Entitlement → apply → approve, reject, or cancel; assign (including over-balance warning); overlap; weekend and holiday exclusion: **own employees only** (S-1) | Changing the leave period, work week, or holidays (affects everyone) | Positive, negative, workflow, integration, boundary |
| My Info | Opens own record; tabs | Editing own details: no, because the shared Admin's own record belongs to everyone | — | UI |
| Directory | Search filters; card display | — | — | Positive |
| Maintenance | Access gate is shown; Cancel leaves it | — | Confirming access; purge; access records | Security-relevant |
| Time, Recruitment, Performance, Claim, Buzz | — | Smoke (S-3) | Workflows; posting to Buzz | Smoke |
| ESS and supervisor views | — | Only if S-1 is approved (we log in as our own ESS user and supervisor) | — | Authorization |

## 3. API scope

Base URL `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2`. Auth is the session cookie from a UI login (OAuth needs a registered client and browser consent, PRD §6).

| Category | In scope | Notes |
|---|---|---|
| Public | `GET /core/public/version` | No auth |
| Auth negatives | Protected GETs without a cookie → 401 "Session expired"; with an invalid cookie | Read-only |
| Read endpoints used by the in-scope UI | `admin/users`, `pim/employees` (with filter parameters), `pim/employees/{id}` and its tabs, `leave/leave-requests`, `leave/leave-types`, `leave/leave-periods`, `leave/workweek`, `leave/holidays`, `directory/employees`, `dashboard/*` | Schema, status codes, filters, and paging (`limit`/`offset`), and UI ↔ API consistency (e.g. the "Records Found" count vs `meta.total`). The parameter names and the meta structure are to be confirmed in M2. |
| Write endpoints | Create, update, and delete for our own employee, user, entitlement, and leave request | **Only with S-1.** Every create has a matching delete in the same test. |
| Out | `api.orangehrm.com`; OAuth flows; admin configuration writes; maintenance/purge endpoints | See PRD §8 |

**Tooling (D-003, provisional):** requests are organized in a Postman collection via the Postman MCP (after manual action M-2), and executed reproducibly with Playwright `APIRequestContext` (preferred, because it shares the login session and reporting with the UI tests) or Newman. To be confirmed at M2.

## 4. Test data strategy

- **Read-only tests** use whatever the demo shows. Assertions are relational, not literal. For example, "every row matches the filter" instead of "there are 98 employees". Names and counts change while we watch (PRD §1).
- **Created data** (only with S-1) uses a `QA_AI_<yyyymmddhhmm>_` prefix, so we can find and remove it. Each test creates what it needs and deletes it afterwards. Other people's records are never modified.
- **Credentials:** the demo's own Admin login (as shown on its login page), and passwords for users we create. These are kept in `.env` and never in files or evidence.

## 5. Risks to the scope

| Risk | Effect | Handling |
|---|---|---|
| The demo resets, or another visitor deletes or edits our data mid-test | False failures | Create data within the test. Classify such failures as environmental after checking. |
| Demo configuration differs from the installer defaults (password policy, leave settings) | Wrong expected results | Read the configuration pages in M2 before writing expected values (Q-012, Q-013) |
| Exact UI messages differ from the source strings | Assertion failures | Capture real texts in M2 |
| No ESS login without S-1 | Authorization scope reduced to Admin | Stated explicitly in the RTM ("In (needs Q-009)") |
