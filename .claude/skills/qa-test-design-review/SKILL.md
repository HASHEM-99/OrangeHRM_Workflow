---
name: qa-test-design-review
description: Milestone 3 for this project. Generate, validate and self-review the Admin test suite (m3-test-design/test-data/test-cases.csv with Valid in Scope, Needs Automation and Test Phase), the traceability matrix and the test case review, from the approved PRD, findings and test data plan. Use it to create or revise the M3 suite after review feedback. Design only; no execution.
argument-hint: "[revise]"
disable-model-invocation: true
---

# Test Design and Review (Milestone 3)

## Purpose
Turn the approved requirements and M2 findings into a traceable, reviewable test suite for the Admin module. This skill applies the project standard (`m3-test-design/docs/test-design-standards.md`) on top of the generic baseline skill `qa-test-design-standard`. **It designs tests only.** Execution belongs to M4 and M5.

## Required inputs
| Input | Location | Required state |
|---|---|---|
| Requirements | `m1-exploration-prd/docs/PRD.md`, `m2-deep-exploration/docs/rtm-scope.json` | M2 approved (review-log R2.2) |
| Findings | `m2-deep-exploration/docs/exploration-findings.md`, `m2-deep-exploration/docs/admin-dependency-map.md`, `m2-deep-exploration/docs/api-endpoint-inventory.md`, `m2-deep-exploration/evidence/` | Approved |
| Test data plan | `m3-test-design/docs/test-data-plan.md` | Approved items recorded (D-031) |
| Project standard | `m3-test-design/docs/test-design-standards.md` | Current version |
| Reviewer decisions | `project/logs/decision-log.md` (D-019 scope, D-028/D-029 open behaviour, D-032 classification) | Read before any change |

Stop and ask if M2 isn't approved, or if a decision the suite depends on is missing.

## Expected outputs
| Output | Location | Format |
|---|---|---|
| Test case source | `m3-test-design/scripts/test-cases-source.mjs` | JS data, one object per test case |
| Test suite | `m3-test-design/test-data/test-cases.csv` | 20 columns per the standard, RFC 4180, UTF-8 |
| Traceability matrix | `m3-test-design/docs/traceability-matrix.md` | Generated |
| Review | `m3-test-design/docs/test-case-review.md` | Counts, coverage, Needs Review list, questions, self-review |

## Instructions
1. Read `project/progress.md` and confirm that M3 is approved to start or to be revised.
2. Load `qa-test-design-standard`, then read `m3-test-design/docs/test-design-standards.md`. The project standard wins where they differ.
3. Read each in-scope requirement in the PRD and the matching findings. Note anything unclear or contradictory, and give it a Q-ID.
4. Edit `m3-test-design/scripts/test-cases-source.mjs`:
   - add or update cases
   - **never renumber or delete a published ID**; deprecate it instead
5. Run `node m3-test-design/scripts/build-test-cases.mjs --check`, and fix every ERROR. The builder checks:
   - unique IDs and titles
   - allowed values
   - known requirement IDs
   - coverage of every in-scope requirement
   - a reason for each No and Needs Review
   - no `Assumption` basis and no vague results
6. Run `node m3-test-design/scripts/build-test-cases.mjs` to write the CSV and the matrix. Read every `KEPT` line: these are reviewer edits in the CSV, which win over the source. Align the source with them, never the other way round.
7. Update `m3-test-design/docs/test-case-review.md`: counts, coverage, Needs Review list, questions, assumptions, self-review.
8. Update `project/progress.md`, `project/logs/review-log.md` and the decision log (new Q-IDs), then report using the six-item milestone report. Then STOP.

## Rules specific to this stage
- **No execution:** no Save, POST, PUT or DELETE, and no test runs. Exploration in M3 is limited to reading evidence and docs.
- **No invented expected results:** they come from the PRD, the findings, the source or a reviewer decision. Open behaviour stays "Needs confirmation" and makes the case `Valid in Scope = Needs Review`.
- **Data needs:** every case that needs data names its plan step and approval item. Anything outside the approved plan is `Needs Review` or `No`.
- **Reviewer columns** (Reviewer Decision, Reviewer Comments), and any classification value the reviewer changed in the CSV, are never overwritten.
- **Other modules** appear only to verify an Admin dependency (D-019).

## Quality checklist (self-review before reporting)
- [ ] `build-test-cases.mjs --check` passes, with 0 errors
- [ ] Every in-scope requirement is covered, and requirements covered only by Needs Review cases are listed
- [ ] Each case has one primary objective, concrete steps and an observable expected result with its basis
- [ ] There are no duplicate scenarios across UI and API cases (each layer checks something different)
- [ ] The Smoke set is small and covers the essential Admin workflows only
- [ ] Every No and Needs Review has a reason, and destructive or shared-data cases are flagged
- [ ] New questions are logged, and the counts in the review match the builder output
