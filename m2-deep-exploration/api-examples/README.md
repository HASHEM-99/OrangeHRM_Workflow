# Sanitized API examples (M2)

These are real request/response pairs captured on 2026-10-29 from the OrangeHRM OS 5.9 demo (API 2.8.0). They are all **GET** requests. No write request has been sent (D-020).

- **Auth:** the requests ran inside a logged-in Admin browser session. The session cookie is **not** included. To replay them, log in first and send the `orangehrm` cookie, or use Playwright `APIRequestContext` with a stored login state.
- **Sanitizing:** no headers other than `Accept`, no cookies, no tokens. Lists are trimmed to 2 records. Names in the bodies are public demo data entered by the demo's visitors.
- **Source of truth:** `m2-deep-exploration/evidence/04-api-gets/` (full bodies, capped at 6 KB) and `m2-deep-exploration/docs/api-endpoint-inventory.md`.

| File | Shows |
|---|---|
| `admin-users-list-paged.json` | List envelope (`data`, `meta.total`, `rels`), `limit`/`offset` |
| `admin-users-filter-username.json` | Exact-match username filter |
| `admin-users-no-session-401.json` | 401 "Session expired" without a session |
| `admin-users-unknown-param-422.json` | 422 "Invalid Parameter" with `invalidParamKeys` |
| `admin-users-bad-sortorder-422.json` | 422 for `sortOrder=UP` |
| `admin-users-not-found-404.json` | 404 "Record Not Found" |
| `admin-username-validation-existing.json` | `{"valid":false}` for an existing username |
| `admin-username-validation-case-insensitive.json` | `admin` is also reported as taken |
| `core-validation-unique-jobtitle.json` | Generic uniqueness endpoint |
| `admin-job-titles-sorted-desc.json` | `sortField`/`sortOrder` |
| `admin-pay-grades-list.json` | Pay grades with nested currencies |
| `admin-work-shifts-list.json` | Work shifts with times and hours per day |
| `admin-subunits-tree.json` | Company structure as a tree (`children`) |
| `admin-localization.json` | `dateFormat: "Y-d-m"` (drives every date placeholder) |
| `admin-modules.json` | Module toggles |
| `admin-email-configuration.json` | Mail settings (no password returned) |
