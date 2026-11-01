# M5 Automation Selection

| | |
|---|---|
| Generated | 2026-10-30T19:54:35Z by `scripts/m5/select-cases.mjs` (rerun it to reproduce) |
| Source | `test-data/test-cases.csv`, last modified 2026-10-30T19:12:02Z, read only |
| Criteria (D-047) | **Priority = High AND Valid in Scope = Yes AND Needs Automation = Yes.** Test Phase is not a criterion. |
| Skill | `qa-playwright-automation`, step 2, **gate G1**: the reviewer approves this list before implementation |

## 1. Summary

| | Count |
|---|---|
| Test cases in the CSV | **149** |
| Match all three conditions | **37** |
| Excluded | **112** |
| Values needing review | **0** |

## 2. Selected test cases (37)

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
| 14 | TC-ADM-014 | API rejects a username that differs only in letter case | API | Edge Case | REQ-ADM-004; REQ-API-010 | Plan D3 3.4 (A5) | Passed |
| 15 | TC-ADM-015 | Password shorter than 7 characters is rejected by the form | UI | Edge Case | REQ-ADM-004; REQ-AUTH-009 | None (typing only, never saved) | Passed |
| 16 | TC-ADM-016 | Password without a number is rejected by the form | UI | Edge Case | REQ-ADM-004; REQ-AUTH-009 | None (typing only, never saved) | Passed |
| 17 | TC-ADM-017 | Password containing a space is rejected by the form | UI | Edge Case | REQ-ADM-004; REQ-AUTH-009 | None (typing only, never saved) | Passed |
| 18 | TC-ADM-021 | API rejects passwords that break the policy | API | Edge Case | REQ-ADM-004; REQ-AUTH-009; REQ-API-010 | Plan D3 3.3 (A5) | Passed |
| 19 | TC-ADM-023 | Saving an empty Add User form flags every required field | UI | Edge Case | REQ-ADM-004 | None (an empty form cannot create a record) | Passed |
| 20 | TC-ADM-025 | Admin deletes our ESS user | UI + API | Smoke | REQ-ADM-005 | Plan D3 3.7 (A5) | Passed |
| 21 | TC-ADM-030 | ESS user has no Admin entry in the side panel | UI | Edge Case | REQ-ADM-060; REQ-NAV-001 | Plan D5.1 (A8) | Passed |
| 22 | TC-ADM-031 | ESS user is denied Admin pages opened by URL | UI | Edge Case | REQ-ADM-060 | Plan D5.2 (A8) | Passed |
| 23 | TC-ADM-032 | ESS session is denied the Admin users and job titles APIs | API | Edge Case | REQ-ADM-061; REQ-API-005 | Plan D5.3 (A8) | Passed |
| 24 | TC-ADM-034 | ESS session cannot create a job title through the API | API | Edge Case | REQ-ADM-061 | Plan D5.4 (A8) | Passed |
| 25 | TC-ADM-041 | Admin creates, renames and deletes a job title | UI | Smoke | REQ-ADM-020; REQ-ADM-022 | Plan D1 1.1, 1.4–1.6 (A1) | Passed |
| 26 | TC-ADM-044 | Existing job title is flagged as already existing | UI | Edge Case | REQ-ADM-021; REQ-API-009 | None (typing only, never saved) | Passed |
| 27 | TC-ADM-140 | Job title options in PIM, Recruitment, Performance and Directory match Admin's list | UI + API | Regression | REQ-ADM-062 | None (read-only) | Passed |
| 28 | TC-ADM-141 | Employment status, job category, sub unit and location options match Admin | UI + API | Regression | REQ-ADM-062 | None (read-only) | Passed |
| 29 | TC-ADM-142 | Pay grade, skill, membership and nationality options in PIM match Admin | UI + API | Regression | REQ-ADM-062 | None (read-only) | Passed |
| 30 | TC-ADM-143 | New, renamed and deleted job title is reflected in the other modules | UI | Regression | REQ-ADM-062 | Plan D2 (A4) with D1 (A1) | Passed |
| 31 | TC-ADM-144 | New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave | UI | Regression | REQ-ADM-062 | Plan D2 (A4) with D1 (A1) | Failed (DEF-001) |
| 32 | TC-ADM-148 | Deleting our employee in PIM removes their system user from Admin | UI + API | Edge Case | REQ-ADM-065 | Plan C5 (A5) | Passed |
| 33 | TC-API-002 | Admin endpoints return data for an Admin session | API | Smoke | REQ-API-003 | None (read-only) | Failed |
| 34 | TC-API-003 | Admin endpoints reject requests without a session | API | Edge Case | REQ-API-005; REQ-API-002; REQ-AUTH-006 | None (read-only) | Passed |
| 35 | TC-API-004 | Paging with limit and offset returns disjoint pages and the full total | API | Regression | REQ-API-006 | None (read-only) | Passed |
| 36 | TC-API-012 | Settings endpoints do not return secrets | API | Edge Case | REQ-API-011; REQ-ADM-051; REQ-ADM-056; REQ-ADM-058 | None (read-only) | Passed |
| 37 | TC-API-014 | API rejects duplicate names for reference data | API | Edge Case | REQ-API-010; REQ-ADM-021; REQ-ADM-023; REQ-ADM-025; REQ-ADM-026; REQ-ADM-027; REQ-ADM-033; REQ-ADM-040; REQ-ADM-041; REQ-ADM-042; REQ-ADM-043; REQ-ADM-044; REQ-ADM-045 | Plan D1 1.3 (A1) | Passed |

Test Phase of the selection: Smoke 12, Edge Case 19, Regression 6. Interface: UI 21, UI + API 7, API 9.

## 3. Excluded test cases (112)

**By failing condition** (a case can fail more than one):

| Condition not met | Cases |
|---|---|
| Priority is not High | 104 |
| Valid in Scope is not Yes | 36 |
| Needs Automation is not Yes | 45 |

**By combination:**

| Priority · Valid in Scope · Needs Automation | Cases |
|---|---|
| Priority Medium · Valid Yes · Automation Yes | 34 |
| Priority Low · Valid Yes · Automation Yes | 32 |
| Priority Low · Valid Needs Review · Automation No | 11 |
| Priority Medium · Valid Needs Review · Automation No | 8 |
| Priority Low · Valid Yes · Automation No | 7 |
| Priority High · Valid Needs Review · Automation Needs Review | 6 |
| Priority Medium · Valid Needs Review · Automation Needs Review | 4 |
| Priority Low · Valid Needs Review · Automation Needs Review | 4 |
| Priority Medium · Valid Yes · Automation No | 2 |
| Priority High · Valid Needs Review · Automation Yes | 1 |
| Priority High · Valid Yes · Automation Needs Review | 1 |
| Priority Medium · Valid No · Automation No | 1 |
| Priority Low · Valid No · Automation No | 1 |

**High priority but excluded** (for visibility; not selected under the criteria):

| Test case | Title | Valid in Scope | Needs Automation |
|---|---|---|---|
| TC-AUTH-003 | Admin page opened without a session does not show Admin data | Needs Review | Yes |
| TC-AUTH-005 | User of a terminated employee cannot log in | Needs Review | Needs Review |
| TC-ADM-035 | Supervisor still has no Admin access, and only read access to three Admin APIs | Yes | Needs Review |
| TC-ADM-045 | Deleted job title stays on our employee but leaves new selections | Needs Review | Needs Review |
| TC-ADM-149 | Deleting a pay grade in use: effect on our employee's salary record | Needs Review | Needs Review |
| TC-ADM-150 | Deleting qualifications and a membership in use: effect on our employee | Needs Review | Needs Review |
| TC-ADM-151 | Deleting a location, employment status, job category and nationality in use: effect on our employee | Needs Review | Needs Review |
| TC-ADM-152 | Deleting a parent sub unit removes its child and our employee's sub unit | Needs Review | Needs Review |

## 4. Missing, invalid or ambiguous values

None. Every row has a unique, non-blank Test Case ID, and every Priority, Valid in Scope and Needs Automation value is one of the expected values, with no case or space variants.

## 5. Change from the previous M5 scope (D-044, superseded by D-047)

The previous criteria (Valid in Scope = Yes AND Test Phase = Smoke) gave 13 cases.
- Still selected: 12
- No longer selected: TC-ADM-024 (Priority Medium)
- Newly selected: 25
