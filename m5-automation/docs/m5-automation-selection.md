# M5 Automation Selection

| | |
|---|---|
| Generated | 2026-10-31T20:28:19Z by `m5-automation/scripts/select-cases.mjs` (rerun it to reproduce) |
| Source | `m3-test-design/test-data/test-cases.csv`, last modified 2026-10-31T20:28:19Z, read only |
| Criteria (D-047, D-049) | **Priority = High AND Valid in Scope = Yes AND Needs Automation = Yes AND not an API test case.** Test Phase is not a criterion. |
| API rule (D-049) | The reviewer asked that "Test Type must not be API", but the `Test Type` column only holds `Authorization`, `Boundary`, `Integration`, `Negative`, `Positive`, `Validation`. The reviewer chose to identify API test cases by the **`TC-API-` ID prefix**. The `Interface` column is not a criterion, so TC-ADM cases whose Interface is `API` or `UI + API` stay selected. |
| Skill | `qa-playwright-automation`, step 2, **gate G1**: the reviewer approves this list before implementation |

## 1. Summary

| | Count |
|---|---|
| Test cases in the CSV | **149** |
| Match Priority, Valid in Scope and Needs Automation | 33 |
| … of which API test cases (`TC-API-`), excluded | 5 |
| **Selected (all four conditions)** | **28** |
| Excluded | **121** |
| Values needing review | **0** |

## 2. Selected test cases (28)

| # | Test case | Title | Interface | Test Phase | Requirements | Data dependency | M4 result |
|---|---|---|---|---|---|---|---|
| 1 | TC-AUTH-001 | Admin logs in with valid credentials | UI | Smoke | REQ-AUTH-001 | None (read-only) | Passed |
| 2 | TC-AUTH-002 | Admin logs out from the user menu | UI | Smoke | REQ-AUTH-005 | None (read-only) | Passed |
| 3 | TC-AUTH-004 | Disabled user cannot log in, and can again after being re-enabled | UI | Edge Case | REQ-AUTH-003; REQ-ADM-006; REQ-ADM-064 | Plan D4.1–4.2 (A6) | Passed |
| 4 | TC-NAV-001 | Admin entry in the side panel opens System Users | UI | Smoke | REQ-NAV-001 | None (read-only) | Passed |
| 5 | TC-NAV-002 | Admin top menu lists every Admin page | UI | Smoke | REQ-NAV-003 | None (read-only) | Passed |
| 6 | TC-NAV-003 | Every Admin page opens and loads its data | UI + API | Smoke | REQ-NAV-003; REQ-API-003 | None (read-only) | Passed |
| 7 | TC-ADM-001 | System Users page shows its filters, columns and record count | UI + API | Smoke | REQ-ADM-001; REQ-ADM-002; REQ-ADM-005 | None (read-only) | Failed |
| 8 | TC-ADM-002 | Searching by an exact username returns only that user | UI | Smoke | REQ-ADM-001; REQ-ADM-011 | None (read-only) | Passed |
| 9 | TC-ADM-009 | Add User form shows the six required fields | UI | Smoke | REQ-ADM-003 | None (typing only, never saved) | Passed |
| 10 | TC-ADM-010 | Username shorter than 5 characters is rejected | UI | Edge Case | REQ-ADM-004 | None (typing only, never saved) | Passed |
| 11 | TC-ADM-011 | Username longer than 40 characters is rejected | UI | Edge Case | REQ-ADM-004 | None (typing only, never saved) | Passed |
| 12 | TC-ADM-012 | Admin creates an ESS user for our own employee | UI | Smoke | REQ-ADM-003 | Plan D3 3.1–3.2 (A5) | Passed |
| 13 | TC-ADM-013 | Existing username is flagged whatever its letter case | UI | Edge Case | REQ-ADM-004 | None (typing only, never saved) | Passed |
| 14 | TC-ADM-015 | Password shorter than 7 characters is rejected by the form | UI | Edge Case | REQ-ADM-004; REQ-AUTH-009 | None (typing only, never saved) | Passed |
| 15 | TC-ADM-016 | Password without a number is rejected by the form | UI | Edge Case | REQ-ADM-004; REQ-AUTH-009 | None (typing only, never saved) | Passed |
| 16 | TC-ADM-017 | Password containing a space is rejected by the form | UI | Edge Case | REQ-ADM-004; REQ-AUTH-009 | None (typing only, never saved) | Passed |
| 17 | TC-ADM-023 | Saving an empty Add User form flags every required field | UI | Edge Case | REQ-ADM-004 | None (an empty form cannot create a record) | Passed |
| 18 | TC-ADM-025 | Admin deletes our ESS user | UI + API | Smoke | REQ-ADM-005 | Plan D3 3.7 (A5) | Passed |
| 19 | TC-ADM-030 | ESS user has no Admin entry in the side panel | UI | Edge Case | REQ-ADM-060; REQ-NAV-001 | Plan D5.1 (A8) | Passed |
| 20 | TC-ADM-031 | ESS user is denied Admin pages opened by URL | UI | Edge Case | REQ-ADM-060 | Plan D5.2 (A8) | Passed |
| 21 | TC-ADM-041 | Admin creates, renames and deletes a job title | UI | Smoke | REQ-ADM-020; REQ-ADM-022 | Plan D1 1.1, 1.4–1.6 (A1) | Passed |
| 22 | TC-ADM-044 | Existing job title is flagged as already existing | UI | Edge Case | REQ-ADM-021; REQ-API-009 | None (typing only, never saved) | Passed |
| 23 | TC-ADM-140 | Job title options in PIM, Recruitment, Performance and Directory match Admin's list | UI + API | Regression | REQ-ADM-062 | None (read-only) | Passed |
| 24 | TC-ADM-141 | Employment status, job category, sub unit and location options match Admin | UI + API | Regression | REQ-ADM-062 | None (read-only) | Passed |
| 25 | TC-ADM-142 | Pay grade, skill, membership and nationality options in PIM match Admin | UI + API | Regression | REQ-ADM-062 | None (read-only) | Passed |
| 26 | TC-ADM-143 | New, renamed and deleted job title is reflected in the other modules | UI | Regression | REQ-ADM-062 | Plan D2 (A4) with D1 (A1) | Passed |
| 27 | TC-ADM-144 | New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave | UI | Regression | REQ-ADM-062 | Plan D2 (A4) with D1 (A1) | Failed (DEF-001) |
| 28 | TC-ADM-148 | Deleting our employee in PIM removes their system user from Admin | UI + API | Edge Case | REQ-ADM-065 | Plan C5 (A5) | Passed |

Test Phase of the selection: Smoke 11, Edge Case 12, Regression 5. Interface: UI 21, UI + API 7.

## 3. Excluded test cases (121)

**By failing condition** (a case can fail more than one):

| Condition not met | Cases |
|---|---|
| Priority is not High | 104 |
| Valid in Scope is not Yes | 36 |
| Needs Automation is not Yes | 49 |
| API test case (`TC-API-`) | 15 |

**By combination:**

| Priority · Valid in Scope · Needs Automation · API | Cases |
|---|---|
| Priority Low · Valid Yes · Automation Yes · not API | 32 |
| Priority Medium · Valid Yes · Automation Yes · not API | 26 |
| Priority Low · Valid Needs Review · Automation No · not API | 11 |
| Priority Medium · Valid Needs Review · Automation No · not API | 8 |
| Priority Medium · Valid Yes · Automation Yes · API (TC-API-) | 8 |
| Priority Low · Valid Yes · Automation No · not API | 7 |
| Priority High · Valid Needs Review · Automation Needs Review · not API | 6 |
| Priority High · Valid Yes · Automation Yes · API (TC-API-) | 5 |
| Priority High · Valid Yes · Automation No · not API | 4 |
| Priority Medium · Valid Needs Review · Automation Needs Review · not API | 3 |
| Priority Low · Valid Needs Review · Automation Needs Review · not API | 3 |
| Priority Medium · Valid Yes · Automation No · not API | 2 |
| Priority High · Valid Needs Review · Automation Yes · not API | 1 |
| Priority High · Valid Yes · Automation Needs Review · not API | 1 |
| Priority Medium · Valid No · Automation No · not API | 1 |
| Priority Low · Valid No · Automation No · not API | 1 |
| Priority Low · Valid Needs Review · Automation Needs Review · API (TC-API-) | 1 |
| Priority Medium · Valid Needs Review · Automation Needs Review · API (TC-API-) | 1 |

**High priority but excluded** (for visibility; not selected under the criteria):

| Test case | Title | Valid in Scope | Needs Automation | Reason |
|---|---|---|---|---|
| TC-AUTH-003 | Admin page opened without a session does not show Admin data | Needs Review | Yes | Valid in Scope |
| TC-AUTH-005 | User of a terminated employee cannot log in | Needs Review | Needs Review | Valid in Scope, Needs Automation |
| TC-ADM-014 | API rejects a username that differs only in letter case | Yes | No | Needs Automation |
| TC-ADM-021 | API rejects passwords that break the policy | Yes | No | Needs Automation |
| TC-ADM-032 | ESS session is denied the Admin users and job titles APIs | Yes | No | Needs Automation |
| TC-ADM-034 | ESS session cannot create a job title through the API | Yes | No | Needs Automation |
| TC-ADM-035 | Supervisor still has no Admin access, and only read access to three Admin APIs | Yes | Needs Review | Needs Automation |
| TC-ADM-045 | Deleted job title stays on our employee but leaves new selections | Needs Review | Needs Review | Valid in Scope, Needs Automation |
| TC-ADM-149 | Deleting a pay grade in use: effect on our employee's salary record | Needs Review | Needs Review | Valid in Scope, Needs Automation |
| TC-ADM-150 | Deleting qualifications and a membership in use: effect on our employee | Needs Review | Needs Review | Valid in Scope, Needs Automation |
| TC-ADM-151 | Deleting a location, employment status, job category and nationality in use: effect on our employee | Needs Review | Needs Review | Valid in Scope, Needs Automation |
| TC-ADM-152 | Deleting a parent sub unit removes its child and our employee's sub unit | Needs Review | Needs Review | Valid in Scope, Needs Automation |
| TC-API-002 | Admin endpoints return data for an Admin session | Yes | Yes | API case (TC-API-) |
| TC-API-003 | Admin endpoints reject requests without a session | Yes | Yes | API case (TC-API-) |
| TC-API-004 | Paging with limit and offset returns disjoint pages and the full total | Yes | Yes | API case (TC-API-) |
| TC-API-012 | Settings endpoints do not return secrets | Yes | Yes | API case (TC-API-) |
| TC-API-014 | API rejects duplicate names for reference data | Yes | Yes | API case (TC-API-) |

## 4. Missing, invalid or ambiguous values

None. Every row has a unique, non-blank Test Case ID, and every Priority, Valid in Scope and Needs Automation value is one of the expected values, with no case or space variants.

**Rule ambiguity, resolved by the reviewer (D-049):** the `Test Type` column has no `API` value. API test cases are identified by the `TC-API-` prefix.

## 5. Change from previous M5 scopes

| Scope | Criteria | Cases | Not selected now |
|---|---|---|---|
| D-044 (superseded by D-047) | Valid = Yes AND Smoke | 13 | TC-ADM-024, TC-API-002 |
| D-047 (amended by D-049) | High AND Valid = Yes AND Automation = Yes | 33 | TC-API-002, TC-API-003, TC-API-004, TC-API-012, TC-API-014 |
| **D-049 (current)** | D-047 AND the ID doesn't start with `TC-API-` | **28** | — |
