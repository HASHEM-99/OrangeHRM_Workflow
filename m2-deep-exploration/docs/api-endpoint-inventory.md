# API Endpoint Inventory: Admin Module

| | |
|---|---|
| Milestone | M2 |
| Date | 2026-10-29 |
| API under test | `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2` (OrangeHRM OS 5.9, API 2.8.0). Primary per D-021, now verified (§1). |
| Not the API under test | `https://api.orangehrm.com`. See §1.3. |

**Status labels:**
- **Observed**: called on the demo in M2, with the status recorded
- **Source**: documented in the v5.9 source, with a line link in `m2-deep-exploration/evidence/source/admin-api-source-inventory.md` (AS)
- **Not exercised**: write methods. They were not sent, because demo data must not change (D-020).

## 1. Verification of the API under test

### 1.1 Authentication (Observed)

| Check | Result | Evidence |
|---|---|---|
| Auth mechanism used by the UI | Session cookie `orangehrm` (`HttpOnly; Secure; SameSite=Lax`, path `/web`), set at login. No bearer token is used by the UI. | M1 `m1-exploration-prd/evidence/api-probes.txt`; every UI call in R1 |
| No session | All 25 protected Admin-related GETs return **401** `{"error":{"status":401,"message":"Session expired"}}` | `m2-deep-exploration/evidence/api-probes/unauthenticated-gets.txt` |
| Public endpoint | `GET /core/public/version` → 200 `{"data":{"version":"2.8.0"}}` | same |
| With an Admin session | All 37 Admin pages' calls and 48 direct GETs returned the expected 200/404/422 | `m2-deep-exploration/evidence/01-admin-pages/*-network.md`, `m2-deep-exploration/evidence/04-api-gets/api-get-results.md` |
| OAuth2 (alternative) | Authorization-code + refresh-token grants only (source). One client is registered: `orangehrm_mobile_app` (public, not confidential). Using OAuth for tests would mean registering a client in shared Admin config (D7, not proposed). | AS; `04-api-gets` oauth-clients |

### 1.2 Response envelope and errors (Observed)

| Case | Status | Body |
|---|---|---|
| List | 200 | `{"data":[…],"meta":{"total":N},"rels":[]}` |
| Single / settings | 200 | `{"data":{…},"meta":[],"rels":[]}` |
| Unknown parameter (`?foo=bar`) | **422** | `{"error":{"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["foo"]}}}`. The source helper is named "Unexpected Parameter", but the **demo text is "Invalid Parameter"**. |
| Bad `sortField`, `sortOrder=UP`, `limit=-1`, non-numeric id | 422 | `invalidParamKeys` names the offending parameter |
| Unknown id | 404 | `{"error":{"status":"404","message":"Record Not Found"}}` |
| No session | 401 | `"Session expired"` |

Note that `status` is a **string** inside `error` ("422") but a number for 401 (`401`). This inconsistency is recorded as finding F-09.

### 1.3 `api.orangehrm.com` (from the brief)

| Date | Result |
|---|---|
| 2026-10-24 | 421 Misdirected Request on every path |
| 2026-10-29 | 200. It's an **apiDoc site** documenting 252 endpoints of the **commercial** OrangeHRM API. It states: *"This documentation is intended for OrangeHRM Professional and Enterprise versions. OrangeHRM Open Source will not be supported by these APIs."* Its paths (`/api/systemUsers`, `/api/job-titles`…), grants (`password`, `client_credentials`) and token endpoint (`/oauth/issueToken`) all return **404 on the demo**. |

**Conclusion:** documented and kept as a reference, but **not suitable** as the API under test. Details: `m2-deep-exploration/evidence/api-probes/api-orangehrm-com-summary.md`. The raw downloads were deleted because the page publishes sandbox client credentials.

## 2. Admin endpoints

Methods are from the route files (AS). "UI page" is the Admin page whose load calls the endpoint (R1). "Observed" means the GET status seen in M2.

| # | Endpoint | Methods | UI page | Observed (GET) | Key rules (source; ✔ = also seen in the UI or API) |
|---|---|---|---|---|---|
| API-01 | `/admin/users` | GET list, POST, DELETE (bulk `ids`) | User Management > Users | 200, paging/sort/filter ✔ | Filters `username` (exact match ✔ for "Admin"), `userRoleId` (1 = Admin 5 users, 2 = ESS 15 users), `empNumber`, `status`. sortField: `u.userName`, `u.status`, `r.name`, `e.firstName`, `e.lastName`, `r.displayName`. Soft-deleted users are not listed (✔ all `deleted:false`). |
| API-02 | `/admin/users/{id}` | GET, PUT | Edit User | 404 for unknown ✔, 422 for non-numeric ✔ | `username` 5–40 ✔ and unique ✔ (case-insensitive ✔). `password` ≤64 ✔ + policy. `userRoleId` assignable only (Admin/ESS ✔). `empNumber` accessible. `status` bool. Self-delete blocked. Default admin protected in demo mode. |
| API-03 | `/admin/validation/user-name` | GET | Add/Edit User (as you type) | 200 `{"valid":false}` for `Admin` and **`admin`**; `{"valid":true}` for a new name ✔ | `userName` ≤40; optional `userId` (for edit) |
| API-04 | `/admin/job-titles` | GET, POST, DELETE | Job > Job Titles | 200, sort ✔ | `title` required ≤100 ✔, unique ✔ (via `/core/validation/unique`). `description` ≤400, `note` ≤400. Spec file ≤200-character name. **Soft delete.** sortField `jt.jobTitleName`, `jt.jobDescription`. |
| API-05 | `/admin/job-titles/{id}` | GET, PUT | Edit Job Title | 404 unknown ✔ | Update with an existing spec needs a `currentJobSpecification` action (keep/delete/replace) |
| API-06 | `/admin/job-titles/{id}/specification` | GET (PUT/DELETE routed, not implemented) | — (called by PIM Job tab) | **404** when the title has no spec ✔ | — |
| API-07 | `/admin/pay-grades`, `/{id}` | GET, POST, DELETE; GET, PUT | Job > Pay Grades | 200 (6, with currencies) | `name` required ≤100 (UI: see validation table), unique. **Hard delete** (cascades salary rows). |
| API-08 | `/admin/pay-grades/{id}/currencies`, `/{currencyId}`, `/allowed` | GET, POST, DELETE; GET, PUT; GET | Edit Pay Grade | Not called (no edit page opened) | Salary numbers < 1,000,000,000, ≤2 decimals, min < max. The currency id is a code (`USD`). Adding an existing currency silently updates it. |
| API-09 | `/admin/employment-statuses`, `/{id}` | GET, POST, DELETE; GET, PUT | Job > Employment Status | 200 | `name` required ≤50, unique. Hard delete. sortField `es.name`. |
| API-10 | `/admin/job-categories`, `/{id}` | same | Job > Job Categories | 200; bad sortField → 422 ✔ | `name` ≤50, unique. Only sortField `jc.name` ✔. Hard delete. |
| API-11 | `/admin/work-shifts`, `/{id}` | same | Job > Work Shifts | 200 | `name` ≤50, unique. `startTime`/`endTime` required, **end > start** (no overnight shifts). `hoursPerDay` is sent by the client. `empNumbers[]`. Hard delete. |
| API-12 | `/admin/work-shifts/employees` | GET | Add/Edit Work Shift (assign) | 200, total 166 | `nameOrId` ≤100. Source notes the total comes from a different query than the rows (AS #15). Not checked. |
| API-13 | `/admin/organization` | GET, PUT | Organization > General Information | 200 | `name` required ≤100. **`email` ≤30** + format. Saving renames the structure root. |
| API-14 | `/admin/locations`, `/{id}` | GET, POST, DELETE; GET, PUT | Organization > Locations | 200 (4, includes `noOfEmployees`) | `name` ≤100, **no uniqueness rule**. `countryCode` ISO. Phone regex `^[0-9+\-/() ]+$`. zip/phone/fax ≤30. Filters `name`, `city`, `countryCode`. Hard delete. |
| API-15 | `/admin/subunits`, `/{id}` | GET, POST; GET, PUT, DELETE | Organization > Structure | 200 tree (16 nodes); `/1` root ✔ | `name` ≤100 unique, `unitId` ≤100, `description` ≤400. Delete one at a time. **Root id 1 protected.** **Subtree deleted.** |
| API-16 | `/admin/skills`, `/{id}` | GET, POST, DELETE; GET, PUT | Qualifications > Skills | 200 (24) | `name` ≤120 unique; `description` ≤400. Hard delete (cascades employee skills). |
| API-17 | `/admin/educations`, `/{id}` | same | Qualifications > Education | 200 (5) | `name` ≤100 unique (UI label "Level") |
| API-18 | `/admin/licenses`, `/{id}` | same | Qualifications > Licenses | 200 (6) | `name` ≤100 unique |
| API-19 | `/admin/languages`, `/{id}` | same | Qualifications > Languages | 200 (6) | `name` ≤120 unique |
| API-20 | `/admin/memberships`, `/{id}` | same | Qualifications > Memberships | 200 (6) | `name` ≤100 unique |
| API-21 | `/admin/nationalities`, `/{id}` | same | Nationalities | 200 (193, paged 50) | `name` ≤100 unique. Hard delete (blanks employee nationality). |
| API-22 | `/admin/email-configuration` | GET, PUT | Configuration > Email Configuration | 200: `sendmail`, no password field returned ✔ | `mailType` ∈ sendmail/smtp/smtps. Conditional SMTP fields. **A test email address sends real mail.** |
| API-23 | `/admin/email-subscriptions`, `/{id}` | GET; PUT | Configuration > Email Subscriptions | 200: 5 leave notifications, all `isEnabled:false` | `enabled` bool |
| API-24 | `/admin/email-subscriptions/{id}/subscribers`, `/{id}` | GET, POST, DELETE; GET, PUT | Subscribers page | Not called | `email` ≤100 unique per subscription, `name` ≤100 |
| API-25 | `/admin/localization` | GET, PUT | Configuration > Localization | 200 `{"language":"en_US","dateFormat":"Y-d-m"}` | Values must be from the supported lists. **Global.** |
| API-26 | `/admin/i18n/languages`, `/{id}`, `…/translations`, `/bulk`, `/errors`, `/import`, `/i18n/groups`, `/i18n/translation/{id}/validate` | GET, DELETE (permission false), PUT, POST import | Configuration > Language Packages | 200 (9 active) | Import xml/xlf. Translation ≤1000. |
| API-27 | `/admin/modules` | GET, PUT | Configuration > Modules | 200 (all 11 `true`) | `admin` and `pim` accept **only `true`** (re-checked in source). Others bool. Saving clears the menu cache and toggles the mobile OAuth client. |
| API-28 | `/admin/theme`, `/admin/theme/preview` | GET, PUT, DELETE; POST | Corporate Branding | 200: `name:"custom"`, colours changed by visitors | 6 colour variables. Image types and aspect ratios. DELETE resets to default. |
| API-29 | `/admin/oauth-clients`, `/{id}` | GET, POST, DELETE; GET, PUT | Configuration > Register OAuth Client | 200 (1: mobile app) | `name` ≤80 unique, `redirectUri` ≤2000. The mobile client is protected. No existence check on delete. |
| API-30 | `/auth/openid-providers`, `/{id}` | GET, POST, DELETE; GET, PUT | Configuration > Social Media Authentication | 200 (0) | `name` ≤40 unique among active. Soft delete. No existence check. |
| API-31 | `/admin/ldap-config`, `/admin/ldap-test-connection`, `/admin/ldap/user-sync` | GET, PUT; POST; GET, POST | Configuration > LDAP | 200 (`enable:false`); bind password not returned (`hasBindUserPassword`) ✔ | `syncInterval` 1–23; encryption none/tls/ssl |
| API-32 | `/core/validation/unique` | GET | Add forms (uniqueness as you type) | 200 `{"valid":false}` for an existing job title ✔ | `entityName` whitelist (21), `attributeName`, `value` ≤500 |
| API-33 | `/core/about` | GET | User menu > About | 200 (company, version 5.9, active employees) | — |
| API-34 | `/core/data-groups` | GET | (app shell) | 200: the session's permission matrix | Useful as an authorization oracle for role tests |

## 3. Endpoints consumed by other modules (evidence of dependency)

| Endpoint | Called by (outside Admin) | Evidence |
|---|---|---|
| `/admin/job-titles` | PIM Employee List; Recruitment Add Vacancy; Performance Add KPI | R3 network logs |
| `/admin/employment-statuses`, `/admin/subunits` | PIM Employee List | R3 |
| `/admin/job-titles/{id}/specification` | PIM Job tab | R3 (404) |
| `/dashboard/employees/locations`, `/dashboard/employees/subunit` | Dashboard widgets (they aggregate Admin locations and subunits) | R3 |

Directory, Leave List, the PIM Job tab, Salary, Qualifications, Memberships and Personal Details render Admin lists **without** calling `/api/v2/admin/*`. The options are embedded server-side. See `m2-deep-exploration/docs/admin-dependency-map.md`.

## 4. Sanitized examples

Sanitized request/response examples are in `m2-deep-exploration/api-examples/`. They are read-only GETs only, with no cookies or headers. See `m2-deep-exploration/api-examples/README.md`.
