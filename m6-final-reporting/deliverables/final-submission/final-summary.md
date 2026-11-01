# Final QA Summary: OrangeHRM Admin Module

|  |  |
|---|---|
| Project | AI-assisted QA workflow for the OrangeHRM open-source demo (Admin module) |
| Application under test | https://opensource-demo.orangehrmlive.com/ (OrangeHRM OS 5.9 public demo, shared) |
| API under test | https://opensource-demo.orangehrmlive.com/web/index.php/api/v2 (session cookie; D-021, D-025) |
| Scope | Admin module only (D-019); other modules only for their dependency on Admin |
| Period | 2026-10-24 to 2026-11-01 |
| Roles | Reviewer (HASHEM): reviewer and decision-maker. Claude (Claude Code): AI agent that prepared and executed the work. Contributions are attributed only as the records show them (§9). |
| Status | M0 to M5 approved; **M6 in progress, awaiting final sign-off (F2)**. Details in §1. |
| Companion deliverables | `final-qa-report.html`, `implementation-summary.xlsx`, `workflow-diagram.html` (same folder, same data model) |

## 1. Milestones

| Milestone | Status | As recorded | Review rounds | Approved on |
|---|---|---|---|---|
| M0 Project setup | **Approved** | Closed (D-012) | R0.1, R0.2 | 2026-10-24 |
| M1 Application exploration and PRD | **Approved** | Accepted as the basis, with a scope change to Admin only (R1.2) | R1.1 | 2026-10-29 |
| M2 Detailed UI and API exploration (Admin) | **Approved** | Approved (subject to final file review) | R2.1, R2.2 | 2026-10-29 |
| M3 Test design and review | **Approved** | Approved by execution instruction (D-040) | R3.0, R3.1, R3.2, R3.3, R3.4 | 2026-10-30 |
| M4 Manual execution | **Approved** | Approved with corrections (R4.2): 107 Passed, 5 Failed, 1 Blocked of 113; DEF-001 open; 3 expected results corrected (D-041) | R4.0, R4.1, R4.2, R4.3, R4.4 | 2026-10-30 |
| M5 Playwright automation and healing | **Approved** | Approved (R5.29, D-068): G1/G2 approved, G3 given per run; 14 runs (four full runs + healing reruns); healing EXP-012 to EXP-035 at approval, EXP-036 and EXP-037 (classification only) added in M6 (R6.2); latest full run 20261101T134209Z: 25 Passed, 3 Failed of 28. Committed locally as a0ff90b on branch m2-m5-qa-work (R5.28). Open items carried forward (see below). | R5.0, R5.1, R5.2, R5.3, R5.4, R5.5, R5.6, R5.7, R5.8, R5.9, R5.10, R5.11, R5.12, R5.13, R5.14, R5.15, R5.16, R5.17, R5.18, R5.19, R5.20, R5.21, R5.22, R5.23, R5.24, R5.25, R5.26, R5.27, R5.28, R5.29, R5.30, R5.31 | 2026-11-01 |
| M6 Final reporting | **In progress** | In progress (R6.0 to R6.3): F1 approved (D-071); deliverables generated in m6-final-reporting/deliverables/final-submission/, awaiting final sign-off (F2) | R6.0, R6.1, R6.2, R6.3, R6.4 | — |

M6 stays **In progress** until the reviewer signs off (F2). Per-milestone detail, including how each was implemented, is in `implementation-summary.xlsx` (sheet "Milestone Summary").

## 2. Headline figures

| Figure | Value | Source |
|---|---|---|
| Requirements in the PRD | **96** | `m1-exploration-prd/docs/PRD.md (m2-deep-exploration/scripts/build-rtm.mjs --check)` |
| Requirements in scope (Admin) | **62** | `m2-deep-exploration/docs/rtm-scope.json` |
| In-scope requirements covered by test cases | **62** | `m3-test-design/scripts/build-test-cases.mjs --check` |
| Test cases designed | **149** | `m3-test-design/test-data/test-cases.csv` |
| Test cases Valid in Scope = Yes | **113** | `m3-test-design/test-data/test-cases.csv` |
| M4: test cases executed | **113** | `m4-manual-execution/reports/manual-execution-results.csv` |
| M4: Passed | **107** | `m4-manual-execution/reports/manual-execution-results.csv` |
| M4: Failed | **5** | `m4-manual-execution/reports/manual-execution-results.csv` |
| M4: Blocked | **1** | `m4-manual-execution/reports/manual-execution-results.csv` |
| M4: Not Executed (by design) | **36** | `m4-manual-execution/reports/manual-execution-results.csv` |
| M5: test cases automated | **28** | `m5-automation/docs/m5-automation-selection.md` |
| M5 latest result: Passed | **25** | `m5-automation/reports/automation-results.csv` |
| M5 latest result: Failed | **3** | `m5-automation/reports/automation-results.csv` |
| M5: automated runs | **14** | `m5-automation/reports/<runId>/summary.json` |
| Healing experiments (M5) | **26** | `m5-automation/docs/healing-experiments.md` |
| Confirmed application defects | **1** | `project/defects.md` |
| Open questions and manual actions (decision log) | **14** | `project/logs/decision-log.md` |

The 4 requirements covered only by test cases that are not Valid in Scope = Yes: REQ-ADM-024, REQ-ADM-032, REQ-ADM-063, REQ-API-012.

## 3. Test design

| Classification | Counts |
|---|---|
| Test Phase | Smoke 13, Edge Case 98, Regression 38 |
| Valid in Scope | Yes 113, Needs Review 34, No 2 |
| Needs Automation | Yes 100, Needs Review 15, No 34 |
| Priority | High 45, Medium 49, Low 55 |

## 4. Manual execution (M4)

113 test cases executed (Valid in Scope = Yes, D-040): **107 Passed, 5 Failed, 1 Blocked**. 36 were not executed by design. The results are kept as executed:
- Failed on DEF-001 (2): TC-ADM-081, TC-ADM-144.
- Failed on an inaccurate expected result (3): TC-ADM-001, TC-ADM-083, TC-API-002. The expected results were corrected after execution, with the original results preserved (D-041).
- Blocked: TC-ADM-008 (no suitable test data; Q-028).

**Notes added later, with no status changed (D7, R6.2):**
- **TC-ADM-023:** its M4 Passed was a false pass. The check counted the form's "* Required" legend.
- **TC-ADM-110:** its M4 result is marked **Needs confirmation**.

Sources: [`m4-manual-execution/reports/manual-execution-results.csv`](../../../m4-manual-execution/reports/manual-execution-results.csv), [`m4-manual-execution/reports/index.html`](../../../m4-manual-execution/reports/index.html), [`m4-manual-execution/docs/m4-execution-summary.md`](../../../m4-manual-execution/docs/m4-execution-summary.md).

## 5. Automation (M5)

28 UI test cases automated with Playwright + TypeScript, 14 runs (all recorded as executed in IntelliJ IDEA). The latest result per case comes from run `20261101T134209Z`: **25 Passed, 3 Failed**.

| Failed case | Status | Classification (explains the result; does not change it) |
|---|---|---|
| TC-ADM-144 | Failed | Application defect DEF-001 (EXP-036). The sub unit rename returns HTTP 422 and the dialog keeps loading; confirmed from this run's own evidence. |
| TC-ADM-148 | Failed | Environment: the shared demo was reset during the run (EXP-037). Not rerun; the result stays Failed and the behaviour is unverified by M5. |
| TC-ADM-023 | Failed | Open question Q-031, not a confirmed defect. Observed: saving an empty Add User form shows "Passwords do not match" under Confirm Password instead of "Required". The expected result is unchanged; whether it is correct still needs confirmation. |

Sources: [`m5-automation/reports/automation-results.csv`](../../../m5-automation/reports/automation-results.csv), [`m5-automation/reports/automation-execution.html`](../../../m5-automation/reports/automation-execution.html), [`m5-automation/docs/m5-automation-summary.md`](../../../m5-automation/docs/m5-automation-summary.md).

## 6. Defects

| ID | Title | Status | Fix status | Severity | Reproduced in M5 |
|---|---|---|---|---|---|
| DEF-001 | Renaming a sub unit that was created without Unit Id and Description never saves, and the dialog hangs | Confirmed: reproduced 5 times (runs 4, 7, 8, a dedicated investigation, and M5 automation TC-ADM-144, run 20261031T184619Z, EXP-017) | Open: not fixed. Kept as a confirmed application defect (reviewer, R4.2). It is marked fixed only after TC-ADM-081 and TC-ADM-144 pass on a new build of the demo, verified by re-execution with evidence. Reproduction steps, request and response, and the source analysis stay below unchanged. | Medium. A core Admin edit fails silently, with no error and an indefinite spinner. Workaround: fill Unit Id and Description, or edit through the API with strings. | EXP-027 (20261031T184619Z), EXP-029 (20261101T123748Z), EXP-035 (20261101T131208Z), EXP-036 (20261101T134209Z) |

DEF-001's root cause is documented from the v5.9 source ([`project/defects.md`](../../../project/defects.md), addendum D6).

## 7. Healing

26 experiments (EXP-012 to EXP-037), each with evidence, classification and decision. Every code change was made under H1 or H2 approval, and no assertion or expected result was weakened.

| Outcome | Experiments |
|---|---|
| Accepted code fix | 12: EXP-012, EXP-013, EXP-014, EXP-015, EXP-016, EXP-017, EXP-018, EXP-019, EXP-020, EXP-025, EXP-026, EXP-034 |
| Unresolved as recorded | 2: EXP-021, EXP-024 |
| Referred to the reviewer | 1: EXP-022 |
| Environment, no code change | 6: EXP-023, EXP-028, EXP-030, EXP-031, EXP-032, EXP-037 |
| Application defect, classification only | 4: EXP-027, EXP-029, EXP-035, EXP-036 |
| Investigation (led to a fix) | 1: EXP-033 |

Methodology: [`m5-automation/docs/healing-process.md`](../../../m5-automation/docs/healing-process.md). Log: [`m5-automation/docs/healing-experiments.md`](../../../m5-automation/docs/healing-experiments.md).

## 8. Consistency check

The read-only check (`m6-final-reporting/scripts/consistency-check.mjs`) found **19 OK, 0 DIFF** across the PRD, test cases, M4 results, defects, the M5 selection, specs and results, and the traceability matrix. Evidence: [`m6-final-reporting/evidence/consistency-check-20261101-after-r6.2.txt`](../../evidence/consistency-check-20261101-after-r6.2.txt).

## 9. Contributions

Attributed only as the records show them. The reviewer's decisions are cited by their record IDs.

| Milestone | Reviewer (HASHEM) | Claude (Claude Code) | External |
|---|---|---|---|
| M0 | Set the setup direction and tool choices: Chrome with a fresh, visible profile; Postman hosted US with browser login; git init without commits; install the IntelliJ plugin if missing (R0.1; D-001 to D-011). Closed M0 and supplied the PRD writing rules (R0.2, D-012; m1-exploration-prd/prompts/01-prd-writing-rules.md). | Prepared and verified the setup and documents listed under outputs (R0.1, R0.2 submissions). | Claude Code, Playwright MCP, Postman MCP, IntelliJ IDEA (tools). |
| M1 | Accepted M1 as the basis with a scope change to the Admin module only (R1.2, D-019); no demo data changes without approval (D-020); API under test to be the demo's own API after verification (D-021). Supplied the PRD writing rules (m1-exploration-prd/prompts/01-prd-writing-rules.md). | Explored, wrote the inventory, PRD and scope proposal, and created the two skills (R1.1). | OrangeHRM public demo and official documentation. |
| M2 | Approved the exploration findings, dependency analysis and updated PRD, subject to final file review (R2.2). Decided Q-016 to Q-021: data only after an exact plan (D-030), Chrome for manual and Chromium for automation (D-026), no assumptions on open product rules (D-028), deletion of related employee data treated as high risk (D-029). | Ran the exploration, wrote the deliverables and proposals (R2.1). | OrangeHRM v5.9 source on GitHub (static reading). |
| M3 | Defined the classification columns and their rules (R3.0, D-032) and requested the generic test design skill (D-033). Requested changes twice (R3.1, R3.2), approved the Regression phase (Q-023, D-036) and the data plan items A1 to A11 (D-031). Approved M3 through the execution instruction (D-040). | Designed, classified and reviewed the suite and revised it after each review (R3.1 to R3.4). | — |
| M4 | Gave the execution instruction: execute only Valid in Scope = Yes cases and report with the generate-qa-report skill (R4.0, D-040). Approved the results with corrections: DEF-001 kept as a confirmed defect, three expected results corrected, TC-ADM-008 kept Blocked, report metadata corrected through a wrapper, reports kept separate with an index (R4.2; D-041, D-042, D-043, D-045). | Built the harness, executed, investigated failures and reported (R4.0, R4.1). | generate-qa-report skill by its original author, vendored unchanged (D-039). |
| M5 | Set the selection criteria and scope (D-047, D-049, D-059 to D-061) and separated automation from healing (D-050). Approved the selection and plan (G1, G2: R5.0, D-051), every run (G3), every healing change (H1/H2) and the environments (VS Code for development, IntelliJ for execution and healing reruns, D-053). Reported observations that became open questions Q-031 and Q-032 (D-062); decided the run-specific Employee Id fix (D-065) and the classification notes (D-070). Approved M5 (R5.29, R5.31). | Implemented the suite and report pipeline, prepared every run and healing proposal, investigated and documented failures (R5.0 to R5.31). | Playwright (framework); generate-qa-report renderers (vendored). |
| M6 | Started M6 (R5.31), decided D1 to D7 (R6.2) and F1-1 to F1-5 (R6.3), including the output folder m6-final-reporting/deliverables/final-submission/ and the attribution name. | Planned, checked consistency, applied the approved notes, generated and verified the deliverables (R6.0 to R6.3). | — |

## 10. Open items, limitations, and what was not executed or verified

| Item | Kind | Summary | State | Note |
|---|---|---|---|---|
| Q-003 | Open question / manual action | HTML report example for manual execution | Open (D-011) |  |
| Q-006 | Open question / manual action | IntelliJ's marketplace connection reset when it was launched from the agent session. Does it also fail when the reviewer launches IntelliJ normally? | Open |  |
| Q-007 | Open question / manual action | Does the reviewer accept the install-from-disk method used for the Claude Code IntelliJ plugin (EXP-002)? | Open |  |
| M-2 | Open question / manual action | Approve postman, then log in through /mcp (US hosted, browser login) | Open |  |
| M-4 | Open question / manual action | Confirm the project skills are listed in the / menu | Open |  |
| Q-009 | Open question / manual action | May we create and clean up our own QA_AI_ test data on the shared demo? | Deferred (D-020): data proposal in M2 |  |
| Q-013 | Open question / manual action | Which password policy is configured on the demo (A-001)? | Partly answered (F-01: min 7, number, no spaces; special character not required in the UI check). Save-time behaviour needs D3. |  |
| Q-019 | Open question / manual action | F-18: the expected name limit for pay grade and membership. UI 50, API 100, Pay Grade database column 60. | Open: no assumption (D-028). Expected result NC. Runtime data via plan steps 1.10–1.12. |  |
| Q-020 | Open question / manual action | F-19: should location names be unique? The UI says yes; the API and base schema don't enforce it. | Open: no assumption (D-028). Expected result NC. Runtime data via plan step 1.13. |  |
| Q-021 | Open question / manual action | Is silent deletion of employee salary/qualification rows on master-data delete intended? | Open: high risk (D-029). Safe test proposed (plan D6), awaiting approval. |  |
| Q-022 | Open question / manual action | After an employee is terminated, should their system user still show "Enabled" in Admin (source, DEP-32), or be disabled (user guide H6, BR-011)? Login is refused in both. | Open |  |
| Q-028 | Open question / manual action | Approve data step A12 (m3-test-design/docs/test-data-plan.md §9) to unblock TC-ADM-008? | Open: nothing created |  |
| Q-031 | Open question / manual action | TC-ADM-023 (healing EXP-022, run 20261031T184619Z): after the recordLabel fix (EXP-013) let the test reach this assertion for the first time, saving an empty Add User form shows "Passwords do not match" under Confirm Password, not "Required" as the test design expects. Is "Passwords do not match" the correct behaviour for two empty password fields (test design correction needed, as with D-041), or is this itself unexpected app behaviour worth a defect? Not touched in healing (expectation/requirement question, not an automation issue). | Open: test not changed, still reported Failed against the original expected result. 2026-10-31: reviewer confirmed the app shows "Passwords do not match" ("might not be an application bug, although I would normally expect Required") and chose to leave Q-031 open; shown in the automation report as an open question, not a confirmed defect (D-062) 2026-11-01 (R5.21, D-065): still open, no expected-result change and no defect until the expected behaviour is confirmed against the requirement or by the product owner. |  |
| Q-032 | Open question / manual action | TC-NAV-002 (healing EXP-021, run 20261031T184619Z): Shell.topMenuItems() closes each Admin top-menu dropdown by clicking the same tab again, and the dropdown stays open. Reviewer observation (2026-10-31): a second click on the same menu does not close it; it closes only when another dropdown menu or an empty area of the screen is clicked. EXP-021's read-only checks found that clicking the breadcrumb and pressing Escape did not close it either, and that clicking a different tab opened a second menu without removing the first; the difference is not yet explained. Is the same-menu behaviour intended (then the test must close the menu another way), or a UI defect, and which interaction reliably closes it? | Automation issue: Resolved (2026-11-01, R6.4): EXP-025 (Accepted, R5.8) closes each menu with an outside click on the breadcrumb, and TC-NAV-002 Passed in run 20261101T091932Z. Product question: Open. Whether clicking the same menu tab should close its dropdown (intended behaviour or a UI defect) is still unanswered; it is not a confirmed defect (D-062). Original status: Open: test not changed, reported Failed; shown as an open question, not a confirmed defect (D-062). 2026-10-31: EXP-025 confirmed the reviewer's observation read-only (same-tab click never closes; outside click and another tab do, after a 300–800 ms transition, which explains EXP-021). Automation fix applied after H2 (EXP-025); 3 verification reruns blocked by the demo (EXP-028); rerun 20261101T091932Z Passed, EXP-025 Accepted (2026-11-01). Only the product question remains open | Automation issue resolved (EXP-025); the product question stays open |
| DEF-001 | Defect (open, not fixed) | Renaming a sub unit that was created without Unit Id and Description never saves, and the dialog hangs | Open: not fixed. Kept as a confirmed application defect (reviewer, R4.2). It is marked fixed only after TC-ADM-081 and TC-ADM-144 pass on a new build of the demo, verified by re-execution with evidence. Reproduction steps, request and response, and the source analysis stay below unchanged. | M5 reproductions: EXP-027 (20261031T184619Z), EXP-029 (20261101T123748Z), EXP-035 (20261101T131208Z), EXP-036 (20261101T134209Z) |
| TC-ADM-148 | Not verified by M5 | Failed in the latest run because the shared demo was reset mid-run; not rerun (D4) | Failed (classified: environment, EXP-037) | Behaviour last verified in M4 (Passed) |
| TC-ADM-110 (M4) | Needs confirmation | M4 check would also pass on the "* Required" legend | M4 Passed, marked Needs confirmation (D7) | m4-manual-execution/reports/manual-execution-results.csv Notes |
| TC-ADM-023 (M4) | Historical false pass | M4 Passed counted the "* Required" legend; M5 fails on the same point (Q-031) | M4 Passed kept, note added (D7) |  |
| EXP-032 | Needs confirmation | Cause of a 403 during TC-ADM-143 (environment; resolved on rerun) | Needs confirmation |  |
| Teardown 401 | Known limitation | An unreadable list (HTTP 401) counts as "already deleted" in the teardown | Not fixed (no further runs; D-069) | m5-automation/docs/m5-automation-summary.md §7 |
| M4 not executed | Not executed (by design) | 36 test cases not Valid in Scope = Yes (34 Needs Review, 2 No) | Not Executed | D-038, D-040 |
| M4 blocked | Not executed (blocked) | TC-ADM-008: no suitable test data; proposal A12 not approved | Blocked | Q-028 |
| API cases | Not automated (by decision) | TC-API-* cases and TC-ADM-014, 021, 032, 034 stay manual | Manual only | D-049, D-059 to D-061 |
| Git | Pending | master not yet fast-forwarded to m2-m5-qa-work; record updates since a0ff90b are uncommitted | Pending reviewer approval | R5.30 |

## 11. Status vocabulary

| Status | Meaning | Set by |
|---|---|---|
| Approved | The reviewer approved it | An R- or D- entry with an approval |
| Completed, awaiting review | Delivered; review outcome not yet recorded | An R- entry with outcome "Pending" |
| In progress | Started, not delivered | M6 until final sign-off (F2) |
| Pending decision | Waiting on the reviewer | An open D-/Q- item or a "Pending" outcome |
| Planned | Defined, not started | Plan or brief only |
| Superseded / Deferred / Dropped | Replaced or not done, with the decision | The superseding D-ID |
| Open question | Q-NNN still open | Decision log, m5-automation/docs/m5-open-questions.json |
| Known limitation | Accepted, documented gap | M5 summary §7, D-069 |
| Passed / Failed / Blocked / Not Executed | Test execution status, kept as executed | Run results; a classification or note never changes it |

## 12. Index

| Deliverable | Path |
|---|---|
| Final QA report | `m6-final-reporting/deliverables/final-submission/final-qa-report.html` |
| Implementation summary (workbook) | `m6-final-reporting/deliverables/final-submission/implementation-summary.xlsx` |
| Workflow diagram | `m6-final-reporting/deliverables/final-submission/workflow-diagram.html` |
| Documentation index | [`project/README.md`](../../../project/README.md) |
| Scripts index | [`project/scripts/README.md`](../../../project/scripts/README.md) |
| Progress | [`project/progress.md`](../../../project/progress.md) |

---

_Generated 2026-11-01T16:44:00.742Z from m6-final-reporting/reports/model.json (fingerprint 459789019210) by m6-final-reporting/scripts/. Every figure comes from the project records; nothing was entered by hand._
