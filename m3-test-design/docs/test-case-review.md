# Test Case Review: Admin Module (M3)

| | |
|---|---|
| Version | 1.2 (2026-10-29): Regression phase added (D-036), TC-ADM-148 gated (D-037) |
| Suite | `m3-test-design/test-data/test-cases.csv`: **149 test cases**, built by `node m3-test-design/scripts/build-test-cases.mjs` from `m3-test-design/scripts/test-cases-source.mjs` |
| Standard | `m3-test-design/docs/test-design-standards.md` (on top of the generic skill `qa-test-design-standard`); 20 columns unchanged |
| Status | **For review.** Nothing was executed, and no demo data was created or changed. Classifications and M3 approval are not execution authorization (D-038). |

## 1. Counts

### Test Phase (Smoke and Edge Case per D-032; Regression per D-036)
| Smoke | Edge Case | Regression | Needs Review | Total |
|---|---|---|---|---|
| 13 | 98 | 38 | 0 | 149 |

### Valid in Scope
| Yes | No | Needs Review |
|---|---|---|
| 113 | 2 | 34 |

### Needs Automation
| Yes | No | Needs Review |
|---|---|---|
| 104 | 30 | 15 |

### Combined: what M4 and M5 would pick up (once M4 is approved)
| Valid in Scope / Needs Automation | Count | Meaning |
|---|---|---|
| Yes / Yes | **103** | Manual in M4, then automated in M5 |
| Yes / No | 9 | M4 manual only |
| Yes / Needs Review | 1 | M4 manual. The automation decision comes after the first run (TC-ADM-035). |
| Needs Review / any | 34 | Not executed until decided (§4) |
| No / No | 2 | Not executed |

## 2. Test Phase classification

| Phase | Definition | Cases |
|---|---|---|
| Smoke | Critical checks of the main Admin functionality and essential workflows after a build (unchanged) | 13: login and logout, Admin side panel and top menu, every Admin page loading, users list, exact search, Add User form, create, edit and delete our user, job title lifecycle, Admin API with a session |
| Edge Case | Boundaries, unusual inputs, negative scenarios, validation rules, less common situations (unchanged) | 98 |
| Regression | Routine positive functional and integration checks that protect existing behaviour but aren't critical smoke (D-036) | 38, see below |

**The 38 Regression cases** are the ones previously left as Needs Review. Each fits the new definition, and each carries its reason in Comments:

| Group | Cases |
|---|---|
| Reference-data CRUD (12) | TC-ADM-050, 060, 063, 066, 073, 081, 090, 093, 096, 099, 102, 107 |
| List behaviour (10) | TC-ADM-004, 005, 006, 040, 074, 106; TC-API-001, 004, 005, 006 |
| Read-only content of configuration and reference pages (9) | TC-ADM-070, 080, 120, 122, 124, 127, 129, 132, 134 |
| Cross-module consistency and propagation (7) | TC-ADM-125, 140, 141, 142, 143, 144, 145 |

No case was left without a phase, and no case was moved between Smoke and Edge Case in this round.

**Consistency fix:** TC-NAV-003 had **Test Type** "Regression" while its Test Phase is Smoke. Its Test Type is now "Positive", so "Regression" appears only as a Test Phase (standard §1, column 5).

**New builder checks:**
- Regression cases must have Test Type Positive or Integration, and a reason in Comments.
- Boundary, negative and validation cases can't be put in Regression.

## 3. Execution exclusions and gates

M4 executes only `Valid in Scope = Yes`, and only after M4 is approved (D-038).

**24 cases are excluded.** The builder fails if any of them is marked Yes.

| Reason | Cases |
|---|---|
| Global settings changes (D7) | TC-ADM-072, 121, 123, 126, 128, 130, 131, 133, 135, 136 |
| Global settings forms put into edit mode, even unsaved | TC-ADM-071, 122 |
| Default Admin account (D8) | TC-ADM-027 |
| Destructive delete-in-use (D-029, Q-021) | TC-ADM-045, 149, 150, 151, 152, 153 |
| Unapproved plan steps | TC-ADM-026, 028, TC-API-015, TC-ADM-046 (also out of scope) |
| Open expected behaviour (Q-022) | TC-AUTH-005 |

**TC-ADM-148** keeps Valid in Scope = Yes (D-037). It is **not authorization to delete.** Its first four steps are a read-only gate:
1. R-20's empNumber matches the id captured at creation in this run, and its name carries this run's prefix.
2. The only user linked to R-20 is R-22, with the id captured at creation.
3. R-20 has no supervisors or subordinates.
4. If any of this can't be established, the case is recorded as Not Executed (skipped) and you're asked. Nothing is deleted.

The builder fails if a cleanup case lacks this gate. The precondition no longer requires R-20 to be terminated, because the termination step (4.3, TC-AUTH-005) waits for Q-022. The data plan C5 carries the same gate.

## 4. Cases that still need your decision

| Decision | Cases | Status |
|---|---|---|
| Q-022: user status and message after termination | TC-AUTH-005 | Open. Not assumed. Excluded. |
| Q-019: name length (UI 50 / API 100 / pay grade column 60) | TC-ADM-053, 054, 055, 103, 105 | Open. Valid in Scope Needs Review. |
| Q-020: location name uniqueness | TC-ADM-078, 079 | Open. Needs Review. |
| Q-021: employee data removed when a record in use is deleted | TC-ADM-045, 149–153 | Open. Excluded. |
| Q-013: special character in passwords | TC-ADM-020 | Open. Needs Review. |
| F-09: error status type | TC-API-013 | Open. Needs Review. |
| Behaviour not yet observed | TC-AUTH-003 (UI without a session), TC-ADM-084 (root unit delete control) | Needs Review. Allow an observation run in M4, or keep excluded. |
| Extra plan steps | TC-ADM-026, 028, TC-API-015 | Excluded until approved |
| Typing on global settings forms | TC-ADM-071, 122 | Excluded until approved |
| Global settings, default Admin | 10 D7 cases, TC-ADM-027 | Excluded (private instance only) |

**Resolved in this round:** Q-023 (Regression added, D-036) and TC-ADM-148 (kept Yes, gated, D-037).

## 5. Requirements with unclear expected behaviour or incomplete coverage

All 62 in-scope requirements have at least one test case. **None was excluded from coverage.** Open behaviour is kept as Needs Review cases rather than dropped.

**Unclear expected behaviour:**

| Requirement | Open item |
|---|---|
| REQ-ADM-024, REQ-ADM-044 | Q-019 |
| REQ-ADM-032 | Q-020 |
| REQ-ADM-063 | Q-021 |
| REQ-ADM-064 | Q-022, termination part |
| REQ-ADM-004 / REQ-AUTH-009 | Q-013 |
| REQ-ADM-005 | Q-018 demo mode; bulk delete |
| REQ-API-012 | F-09 |
| REQ-AUTH-006 | UI behaviour without a session |

**No executable case until a decision is made:** REQ-ADM-024, REQ-ADM-032, REQ-ADM-063, REQ-API-012.

**Only partly executable on the shared demo:**

| Requirement | Executable now | Not executable now |
|---|---|---|
| REQ-ADM-030, 050–058 | Read-only views | Changes (D7) |
| REQ-ADM-022 | Soft delete on our employee | Vacancy part (Recruitment, out of scope) |
| REQ-ADM-033 | Tree and CRUD | Root delete guard |
| REQ-API-010 | Duplicates, F-18, F-19 | Other API limits (unapproved step) |
| REQ-ADM-062 | Propagation | Education, License and Language runtime propagation (source only so far) |

## 6. Final validation

| Check | Result |
|---|---|
| Test Phase values | Only Smoke, Edge Case, Regression (Needs Review allowed as a fallback, 0 used) |
| CSV structure | 20 columns, names and order unchanged; 149 rows, every row 20 fields; valid RFC 4180 quoting |
| CSV vs source | Classifications, titles, requirement IDs, types and expected results identical for all 149 cases |
| Snapshot vs source | Identical (`m3-test-design/test-data/test-cases.generated.json`) |
| Traceability matrix | 149 test-case rows matching the CSV classifications; 62/62 requirements covered |
| Builder checks | Pass: IDs, titles, allowed values, requirement IDs, coverage, reasons, no Assumption basis, no vague results, exclusions, Regression rules, cleanup gate |
| Reviewer edits | None found in the CSV (no KEPT values on rebuild) |
