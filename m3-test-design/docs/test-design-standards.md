# Test Design Standards: OrangeHRM Admin (M3)

| | |
|---|---|
| Version | 1.0 (2026-10-29) |
| Baseline | Generic skill `qa-test-design-standard` (D-033). This document adds the project's conventions. Where they differ, this document wins. |
| Scope | Admin module only (D-019). Other modules only to verify an Admin dependency. |
| Inputs | `m1-exploration-prd/docs/PRD.md` v0.2, `m2-deep-exploration/docs/rtm-scope.json`, `m2-deep-exploration/docs/exploration-findings.md`, `m2-deep-exploration/docs/admin-dependency-map.md`, `m2-deep-exploration/docs/api-endpoint-inventory.md`, `m3-test-design/docs/test-data-plan.md` (approved A1–A11, D-031) |
| Output | `m3-test-design/test-data/test-cases.csv`, built from `m3-test-design/scripts/test-cases-source.mjs` by `node m3-test-design/scripts/build-test-cases.mjs` |

## 1. CSV columns

The columns appear in this order. Columns 1–12 are the standard set from the baseline. Columns 13–15 are project additions. Columns 16–18 are the classification columns the reviewer asked for (D-032). Columns 19–20 are kept for the reviewer. **No column replaces another.**

| # | Column | Content | Rules |
|---|---|---|---|
| 1 | Test Case ID | `TC-<AREA>-NNN` | Areas: `AUTH`, `NAV`, `ADM`, `API`. Stable once published; deprecated, never reused. |
| 2 | Title | The behaviour checked | Specific, e.g. "Username longer than 40 characters is rejected" |
| 3 | Area | Admin sub-area or endpoint group | e.g. User Management, Job, Organization, Qualifications, Configuration, Access Control, Dependencies, API |
| 4 | Requirement IDs | `REQ-…` IDs, separated by `;` | At least one. Every ID must exist in the PRD. |
| 5 | Test Type | One of: Positive, Negative, Boundary, Validation, Authorization, Integration, Regression | The main technique or angle. Since D-036, regression intent is expressed by **Test Phase = Regression**; the Test Type value "Regression" stays allowed by the baseline but isn't used. |
| 6 | Priority | High / Medium / Low | Starts from the requirement's PRD priority. Raised only for security or data-integrity risk, with the reason in Comments. |
| 7 | Preconditions | State needed before step 1 | Name the account and any data that must exist |
| 8 | Test Data | Exact values, or the rule to generate them | Our data uses the `<RUN>` prefix (§3). Visitor data is read at run time and never hard-coded (F-03). |
| 9 | Test Steps | Numbered steps, one action each | Includes waiting for content where the SPA needs it (NFR-002) |
| 10 | Expected Result | An observable outcome | Exact message, URL, status code, field value or list content. Unknown parts say "Needs confirmation". |
| 11 | Expected Result Basis | Label + reference | `Confirmed` (observed in M1/M2, with the evidence key), `Documented` (official user guide), `Source` (official v5.9 source, not yet seen at runtime), `Needs confirmation`. **`Assumption` is not allowed as the basis of an expected result.** |
| 12 | Comments | Reasons for classifications, risks, notes | Required for every `No` and `Needs Review` |
| 13 | Interface | UI, API, or UI + API | — |
| 14 | Related Items | BR, NFR, DEP, RR, F, Q, plan step IDs | Traceability to findings and risks |
| 15 | Data Dependency | `None (read-only)`, `None (typing only, never saved)`, or the plan step and approval item, e.g. `Plan D1 1.1–1.6 (A1)` | Tells M4 what data must exist and whether it's approved |
| 16 | Valid in Scope | Yes / No / Needs Review | §4.1 |
| 17 | Needs Automation | Yes / No / Needs Review | §4.2 |
| 18 | Test Phase | Smoke / Edge Case / Regression / Needs Review | §4.3 |
| 19 | Reviewer Decision | Empty until the reviewer fills it | **Never overwritten by Claude** |
| 20 | Reviewer Comments | Empty until the reviewer fills it | **Never overwritten by Claude** |

**CSV format:**
- UTF-8, comma-separated, with every field quoted (RFC 4180)
- steps and multi-part results on separate lines inside the quoted field
- the header row is exactly the 20 names above

## 2. Writing rules

- **One primary objective per test case.** A value and its boundary neighbour (e.g. 40 and 41 characters) count as one objective. A state change and its reversal (disable, then enable) also count as one.
- **Write for another tester.** Use the real menu path and labels as observed (e.g. "Admin > Job > Job Titles", the "Add" button).
- **Expected results come only from:**
  - the PRD requirement
  - an M2 finding
  - the official source
  - a reviewer decision

  If none of these fixes the result, the case says so and is flagged (§4).
- **Visitor data changes** (F-03). Steps read existing names and counts at run time, and compare with the API response captured at the same moment (EXP-009).
- **Read-only form checks** type into the form and leave with **Cancel**. They never press Save.
- **API steps** use the logged-in browser session (same-origin requests). Write requests reuse the body the UI sent for the same action, with one field changed. No body is invented.
- **Credentials** are never written in the CSV. "Admin credentials" means the ones shown on the demo login page. Our users' passwords are generated at run time and redacted.

## 3. Test data conventions

- `<RUN>` = `QA_AI_<MMDD><letter>`, e.g. `QA_AI_1102a`.
- Record names (R-01 … R-43) and steps are defined in `m3-test-design/docs/test-data-plan.md`, approved A1–A11 (D-031). It is used only in M4/M5. **M3 creates nothing.**
- **Never used:** existing records (except as read-only references), global settings (D7) and the default Admin account (D8).

## 4. Classification rules

### 4.1 Valid in Scope

| Value | When |
|---|---|
| Yes | The case traces to an in-scope requirement (Admin, or one of the cross-cutting requirements kept for Admin), its expected result has a basis, and it can run on the shared demo within the approved data plan |
| No | The case needs work outside the Admin scope (D-019) or outside the approved data plan, e.g. Recruitment vacancy data, or PIM forms that are not an Admin dependency |
| Needs Review | Any of these: the expected behaviour is unclear (NC, conflicting sources, an open Q-item); the case needs a global setting (D7) or the default Admin (D8), which aren't approved; the case needs a write step that isn't in the approved plan; the data-loss behaviour that the reviewer classed as high risk (D-029, Q-021) |

**Excluded from execution (R3.1 review).** M4 runs only `Valid in Scope = Yes`, so these cases are never `Yes`. The builder enforces this.

| Exclusion | How it's recognised |
|---|---|
| Global settings | Data Dependency "D7 (not approved)", or a case that switches a global settings form into edit mode or changes a selection on it, even without saving ("global page") |
| Default Admin account | Data Dependency "D8" |
| Destructive delete-in-use | Data Dependency "Plan D6.x" (D-029, Q-021) |
| Unapproved plan steps | Data Dependency "Not in the approved plan", "Out of plan", or "extended" |
| Open expected behaviour that must not be assumed | Related Items "Q-022" |

Read-only views of configuration pages (no edit mode, no selection change) stay executable.

### 4.2 Needs Automation

| Value | When |
|---|---|
| Yes | Deterministic, repeatable on the shared demo (our own `QA_AI_` data or stable reads), and valuable for regression |
| No | Visual or subjective checks; one-off investigations of a discrepancy; depends on uncontrolled visitor data; touches a global page where a scripted slip could change the shared configuration; or a short-lived extra Admin account |
| Needs Review | The expected result is still open (automation would encode a guess), or setup cost against value can't be judged before the first manual run |

### 4.3 Test Phase

Three phases are defined: Smoke and Edge Case (D-032), plus Regression (D-036, approved from Q-023). The Smoke and Edge Case definitions are unchanged.

| Value | When |
|---|---|
| Smoke | The small set that proves the Admin module is usable after a build: login and logout, Admin navigation, every Admin page loading, the users list, search and the user create/delete workflow, the job title lifecycle, and the Admin API answering with a session |
| Edge Case | Boundaries, invalid input, validation messages, duplicates, negative and authorization checks, and less common or complex situations (delete-in-use, cascades, termination, UI/API discrepancies) |
| Regression | Routine positive functional and integration checks that protect existing behaviour but aren't critical smoke checks: CRUD of lower-priority reference data; standard list behaviour (filter, sort, reset, paging); read-only content of configuration and reference pages; cross-module consistency and propagation of Admin data. Test Type must be Positive or Integration (builder check), and Comments give the reason. |
| Needs Review | Fallback when a case fits none of the three, with the reason in Comments. Currently unused. |

### 4.4 Priority

| Value | Meaning |
|---|---|
| High | Login, access control, user lifecycle, data integrity (cascades, uniqueness), and anything that affects every other module |
| Medium | Main Admin reference data and API contract details |
| Low | Low-use reference data and read-only views of global settings |

## 5. Coverage rules

- Every in-scope requirement in `m2-deep-exploration/docs/rtm-scope.json` has at least one test case. The builder checks this and fails if one is missing.
- Requirements kept for reference but out of scope (D-019, D-023) get no test cases. Two `Valid in Scope = No` cases are included on purpose, to show where the boundary was drawn.
- The traceability matrix `m3-test-design/docs/traceability-matrix.md` is generated from the CSV.

## 6. Review

`m3-test-design/docs/test-case-review.md` holds:
- the self-review against the skill checklist
- the counts per classification
- every `Needs Review` case
- the open questions

The reviewer's decisions are entered in columns 19–20. The builder preserves them, and also preserves any value the reviewer changes in columns 16–18 (they are reported as KEPT, not overwritten). A value counts as a reviewer change when it differs from what the builder last wrote, which is recorded in `m3-test-design/test-data/test-cases.generated.json`. Don't edit that file by hand.
