# Review Log

One entry per review round. Reviewer comments are recorded verbatim or closely paraphrased, with the resulting changes.

## R0.1: M0 initial submission (2026-10-24)

**Submitted:**
- `CLAUDE.md`, `docs/project-plan.md`, `docs/tooling-and-mcp-setup.md`
- `.mcp.json`, the `qa-project-setup` skill, the skill template
- `evidence/m0/`

**Reviewer outcome:** Setup direction accepted, with instructions. **M0 is not yet closed.** Continue M0 only.

| # | Reviewer feedback | Action taken | Status |
|---|---|---|---|
| 1 | Proceed with the proposed setup, milestone table, risks, setup skill, and skill template. Keep the approval gates. | No structural change. Gates remain in `CLAUDE.md` and `project-plan.md`. | Done |
| 2 | Playwright: Chrome, a fresh profile, a visible window | Already configured this way (`--browser chrome --isolated`, headed). Documented as reviewer-confirmed. | Done |
| 3 | Postman: hosted US server and browser login. No credentials or tokens in files or logs. | Already configured with no secrets. Added a "stop and ask on region/auth mismatch" rule to the docs and the skill. | Done. OAuth login is pending (user action). |
| 4 | Keep D-001…D-007, documented and changeable. Not permanent if outside M0. | Decision log restructured with the statuses Accepted (M0) / Provisional / Approved, plus "re-confirm at". | Done |
| 5 | Q-001: `git init`, no commits or history changes without approval | `git init` done. Nothing staged or committed. Recorded as D-008. | Done |
| 6 | Q-002: US + browser login. If a different region or auth is needed, stop and ask. | Recorded as D-002 and in the skill. | Done |
| 7 | Q-003: report example will be supplied when needed | Recorded as D-011. Reminder added to the M4 plan. | Done |
| 8 | Q-004: check the Claude Code plugin in IntelliJ, and install it if missing | It was not installed. Installed it and verified the IDE loads it (EXP-002, D-009). | Done. The install method is for review. |
| 9 | Q-005: no docs. Start from official OrangeHRM API docs and project docs. No invented endpoints. Ask for credentials only if needed. | Recorded as D-010. Scheduled as the first API task of M1 (not started). | Recorded |

## R0.2: M0 resubmission (2026-10-24)

**Submitted:** updates from R0.1, IntelliJ plugin install evidence, `git init`.

**Reviewer outcome:** **M0 closed** (2026-10-24).

Reviewer's words: *"Close Milestone 0 and make these questions open in decision log and make it when we need it. Start in Milestone 1."*

**Action taken:** Q-003, Q-006, Q-007 and manual actions M-1 to M-4 were moved to the "Open questions and deferred actions" table in `decision-log.md`, each with the milestone that will raise it again (D-012). M1 started.

The reviewer also supplied writing rules for the PRD skill. They are saved verbatim in `prompts/01-prd-writing-rules.md`.

## R1.1: M1 submission (2026-10-24)

**Submitted:**
- `docs/application-inventory.md`, `docs/PRD.md`, `docs/requirements-traceability.md` (+ `docs/rtm-scope.json`), `docs/test-scope-proposal.md`
- the `qa-app-exploration` and `qa-prd-generation` skills
- `evidence/m1/`

**Self-review changes made before submission:**

| What | Why |
|---|---|
| REQ-ADM-005: "edit and delete icons" downgraded to "two unlabeled icon buttons", with the meaning marked NC | The snapshot shows buttons with no accessible names. Edit/delete was my assumption. |
| REQ-PIM-004: Employee Id pre-fill upgraded from Doc to Obs | The snapshot shows the value "0395" (E4) |
| REQ-AUTH-008: "Username (read-only)" → "plain text (not editable)" | The snapshot shows a paragraph, not an input |
| PRD §1 time span corrected from "15" to "about 20 minutes", and the provenance of "John Doe" stated | Timestamps 15:59–16:18. The first value is not in saved evidence. |
| RTM: "Source includes NC" metric split into "only source NC" (1) and "NC parts in acceptance criteria" (13) | The original label understated the unverified content |
| Agent-collected Doc/Src facts: re-checked a sample against v5.9 source (password policy, username 5–40, name 30, ID 10, leave status codes). All matched. | The rest are cited with URLs but not individually re-read. This is stated in the PRD. |

**Reviewer outcome:** Pending

**Reviewer outcome (R1.2, 2026-10-29):** M1 accepted as the basis, with a **scope change**. Approval to proceed to **M2 only**.

Reviewer's decisions:
- **Scope:** the target is the **Admin module only**. Other modules are explored only to understand their relationship with Admin. They get no independent coverage without an approved scope expansion. Relationships must be evidenced, not assumed. → D-019
- **S-1 / Q-009:** no creating, modifying, or deleting demo data yet. First identify the Admin scenarios that need data, explain what and why, propose a safe approach, and wait for approval. → D-020
- **S-2 / Q-008:** the primary API under test is the API the demo actually uses, after its endpoints and auth are verified. Keep `api.orangehrm.com` documented, with the reason it is or isn't suitable. → D-021
- **S-3 to S-5:** revise the scope and browser strategy for Admin-only. Don't test unrelated modules independently. → D-019, D-022
- **Q-010:** keep relevant requirements documented even if they can't be executed now. Mark them blocked or unverified, with the reason. → D-023
- **M2 deliverables requested:** findings, evidence, dependency map, updated traceability, risks, and unresolved questions. No test cases and no test execution.

## R2.1: M2 submission (2026-10-29)

**Submitted:**
- **Findings and inventories:** `docs/exploration-findings.md`, `docs/api-endpoint-inventory.md`, `docs/admin-dependency-map.md`
- **Proposals:** `docs/test-data-proposal.md`, `docs/test-scope-proposal.md` v0.2
- **Requirements:** `docs/PRD.md` v0.2 (Admin chapter §4.8, Admin API §6.1), `docs/rtm-scope.json` v0.2 → `docs/requirements-traceability.md`
- **Examples:** `api/examples/`
- **Skill:** `qa-deep-exploration`
- **Evidence:** `evidence/m2/`

**Self-review changes made before submission:**

| What | Why |
|---|---|
| Option-comparison "mismatches" re-analysed. All four explained (visitor changes, already-assigned skills, tree flattening). None reported as findings. | EXP-009. The first comparison used an earlier Admin list. |
| PRD Q-013 corrected: v0.1 said the password policy was "readable in Admin"; there is no such screen in OS 5.9 | Source (DS) + menus (M1 E3) |
| PRD A-001 marked wrong for the password policy; A-004 marked confirmed | F-01, F-06 |
| The source's error text "Unexpected Parameter" replaced by the observed "Invalid Parameter" in requirements | Demo text wins for expected results (F-10) |
| Pay Grade / Membership limit difference re-checked in the Vue source before reporting | F-18 is backed by runtime + two source files |
| Agent findings spot-checked against v5.9 source (6 claims, all matched). The rest are labelled as cited-not-re-read. | Findings §9 |
| Required-field behaviour via type-and-clear marked **Unverified** instead of asserting "no Required message" | It triggered on 2 of 12 forms. A save would be needed to know. |

**Reviewer outcome:** Reviewed. Not yet approved. See R2.2.

## R2.2: M2 review (2026-10-29)

**Reviewer's assessment:** the Admin exploration and dependency analysis are aligned with the project goal.

**Reviewer's decisions:**
- **Q-016:** D1–D6 may be used, but only after the reviewer has seen each group's records, relationships, Admin scenarios and cleanup plan. Nothing is created, modified or deleted until the exact plan is approved. Existing records and global settings need separate approval. → D-030
- **Q-017:** Chrome for manual testing, Chromium for the main automation suite. → D-026
- **Q-019:** don't assume 50 or 100. Document the discrepancy and the decision needed. → D-028
- **Q-020:** don't assume whether location names are unique. Document the UI/API discrepancy and the rule that needs confirming. → D-028
- **Q-021:** treat the deletion of related employee data as high-risk behaviour that needs further verification. No destructive scenarios on existing demo data. Propose a safe test on dedicated records and wait. → D-029
- **D-024, D-025:** approved, provided the tools stay within the Admin-only scope. → D-027
- Don't generate test cases until the test data plan and the M2 deliverables are explicitly approved.

**Changes made in response:**

| Change | File |
|---|---|
| New detailed plan: record inventory (R-01…R-43), relationships, run order, step-by-step scenarios with the expected-result basis, cleanup and sweep, residue, a per-item approval checklist (A1–A11) | `docs/test-data-plan.md` |
| F-18/F-19 re-checked in the v5.9 entities and installer schema. New fact: the Pay Grade name column is `varchar(60)`, between the UI's 50 and the API's 100. There's no unique key on the location name. | `docs/exploration-findings.md`; plan §5 |
| REQ-ADM-024, 032, 044 and 063: expected results changed to NC with their question ID. The earlier "one limit everywhere" proposal was removed as an assumption. | `docs/PRD.md` |
| PIM routes saved as the source for the D6 GET endpoints | `evidence/m2/source/orangehrmPimPlugin-routes.yaml` |
| The browser section notes the partial approval | `docs/test-scope-proposal.md` |
| The proposal points to the plan | `docs/test-data-proposal.md` |

**Reviewer outcome:** **Approved.** The exploration findings, Admin dependency analysis and updated PRD are approved, *"subject to the final review of the files"*. Test data plan approved A1–A11 (D-031). M3 started with added CSV columns (D-032).

## R3.0: M3 start (2026-10-29)

- **Reviewer instruction:** add Valid in Scope, Needs Automation and Test Phase to the test case CSV, keeping all standard columns. Classification rules → D-032.
- **Clarifications** (asked, then answered by the reviewer): Test Phase uses only Smoke and Edge Case (plus Needs Review); the test data plan is approved A1–A11.
- **Interrupted** by the reviewer before any M3 file was written. New request: create the generic skill `qa-test-design-standard` (D-033). Done.
- **Resumed** on the reviewer's instruction ("Start in M3 again now").

## R3.1: M3 submission (2026-10-29)

**Submitted:**
- `test-data/test-cases.csv`: 149 test cases, 20 columns
- `docs/test-design-standards.md`, `docs/traceability-matrix.md` (generated), `docs/test-case-review.md`
- skill `qa-test-design-review`; builder `scripts/build-test-cases.mjs` with source `scripts/m3/test-cases-source.mjs`
- `prompts/02-m3-test-design-instructions.md`

**Counts:**
| Column | Values |
|---|---|
| Test Phase | Smoke 12, Edge Case 97, Needs Review 40 |
| Valid in Scope | Yes 115, No 2, Needs Review 32 |
| Needs Automation | Yes 104, No 30, Needs Review 15 |

All 62 in-scope requirements are covered.

**Self-review changes:**

| Change | Why |
|---|---|
| TC-ADM-013 made UI-only | It duplicated the API check in TC-API-010 |
| Twelve required-field checks merged into TC-ADM-110 | Same rule on every form; avoids near-duplicates |
| TC-ADM-110 area set to "Reference Data" | Area must be a single value |
| Data breakdown in the review corrected (48 plan cases, 14 not approved or out of plan) | Arithmetic check |
| New Q-022 raised (BR-011 vs DEP-32) | Conflicting official sources; TC-AUTH-005 set to Needs Review |

**Checks:** builder validation passes with 0 errors. The CSV parses to 150 records × 20 fields. Reviewer edits survive a rebuild (tested). Nothing was executed and no demo data was touched.

**Reviewer outcome:** Changes requested. See R3.2.

## R3.2: M3 revision after review (2026-10-29)

**Reviewer requests:**
- reassess the 40 Test Phase = Needs Review cases and assign a category only where it genuinely fits
- recommend whether a third category is needed, without changing the scheme
- keep Q-022 open and don't assume the source behaviour (→ D-034)
- keep global-settings, default Admin, destructive deletion and unapproved-plan cases excluded from execution (→ D-035)
- report the counts, the open decisions, unclear requirements and consistency

**Changes:**

| Change | Files |
|---|---|
| TC-ADM-024 → Smoke; TC-ADM-029 → Edge Case. The 38 others stay Needs Review, each with a group reason (CRUD 12, lists 10, views 9, cross-module 7). | source, CSV |
| Q-023 raised: recommend a third value "Regression". Not applied. | decision log, review |
| TC-AUTH-005, REQ-ADM-064 and plan step 4.3 reworded: no source behaviour as the expected result (Q-022) | source, PRD, data plan |
| TC-ADM-071 and TC-ADM-122 → Valid in Scope Needs Review (they interact with global settings forms) | source |
| Builder: the exclusion rule (24 cases); a snapshot to tell reviewer edits from its own output; a clear error when the CSV is locked | `scripts/build-test-cases.mjs`, `test-data/test-cases.generated.json` |
| Standard §4.1, §4.3 and §6 updated; review rewritten (v1.1) | docs |

**Counts:**
| Column | Values |
|---|---|
| Test Phase | Smoke 13, Edge Case 98, Needs Review 38 |
| Valid in Scope | Yes 113, No 2, Needs Review 34 |
| Needs Automation | Yes 104, No 30, Needs Review 15 |

**Reviewer outcome:** Changes requested. See R3.3.

## R3.3: Regression phase and TC-ADM-148 gate (2026-10-29)

**Reviewer decisions:**
- Q-023 approved: add `Regression` (→ D-036)
- TC-ADM-148 stays Yes but is no authorization to delete; ownership and dependency gate first (→ D-037)
- open questions stay open
- no execution, data change, global setting change or deletion; classifications and M3 approval aren't execution authorization (→ D-038)

**Changes:**

| Change | Files |
|---|---|
| 38 cases → Test Phase Regression, each with its reason; Smoke and Edge Case unchanged | source, CSV, matrix |
| TC-NAV-003 Test Type Regression → Positive (avoids a name clash with the phase) | source, CSV |
| TC-ADM-148: read-only ownership and dependency gate (steps 1–4), no dependency on termination, explicit "not authorization" note | source, CSV, data plan C5 |
| Builder: Regression allowed; Regression only for Positive/Integration types with a reason; cleanup delete requires the gate | `scripts/build-test-cases.mjs` |
| Standard §1 (columns 5 and 18) and §4.3; review v1.2; prompt note; D-036–D-038; Q-023 answered | docs |

**Counts:**
| Column | Values |
|---|---|
| Test Phase | Smoke 13, Edge Case 98, Regression 38, Needs Review 0 |
| Valid in Scope | Yes 113, No 2, Needs Review 34 |
| Needs Automation | Yes 104, No 30, Needs Review 15 |

**Reviewer outcome:** Pending (final M3 review)

## R3.4: Read-only exploration of the Needs Review cases (2026-10-29)

- **Reviewer request:** "Explore the module again to determine if the test cases = need review is in scope or not and provide more info for the decisions needed. Do not execute the test cases yet."
- **Delivered:**
  - `docs/needs-review-decision-brief.md` (15 new facts, a recommendation per case)
  - `evidence/m3/` (three read-only runs, source and docs findings)
  - findings F-20 to F-27, EXP-010
  - Q-018 answered
- **No classification changed** and no test executed. The CSV, source file and matrix are unchanged.
- **Reviewer outcome:** Pending

## R4.0: M4 start (2026-10-30)

- **Reviewer instruction:** "Execute only the valid test cases … you need to use the 'valid in scope' column and generate QA Report with this skill … Add this skill to the skills of the project."
- **Interpretation, logged as D-040:** M3 is approved and execution is authorized for `Valid in Scope = Yes` only.
- **Skill:** `generate-qa-report` was reviewed and vendored unchanged (D-039). The M4 skill `qa-manual-execution` was created.
- **Harness debugged in dry runs** (`reports/m4/dryrun-*`, not reported):
  - row counting
  - icon-cell parsing and HTML-escaped API text
  - the MCP's 5-second wait cap
  - out-of-memory retry for the renderer
  - dropdown render timing
  - collapsed tree nodes
  - module switch count
  - OAuth client identity

  No expected result was changed.
- **Found in the dry runs (to report):**
  - TC-ADM-083: the dialog says "Organization unit name should be unique" (source), not "Already exists". This is a test design error.
  - TC-ADM-132: the client is listed by its name; the expected result quotes the id.
  - TC-API-002: `/admin/subunits` returns a tree with `meta: []`.
  - TC-ADM-001: the protected Admin row shows no checkbox (F-22).
- **Aborted official attempts, kept and labelled `aborted-*` in `reports/m4/`, not reported:**
  - `aborted-20261029-231216_*`: the dropdown option selector matched no element, which blocked TC-ADM-004 to 006. Root cause: `:text-is()` matches the smallest element, the span, not the option div. Fixed after a read-only probe.
  - `aborted-20261029-232000_*`: the visibility check passed TC-ADM-001 although the protected row's checkbox sits inside an opacity-0 wrapper, a false PASS. The check now inspects every ancestor element. The run was stopped so that no false PASS is reported.
- **Official run:** the slug is written to `reports/m4/` at start. Group A, then group B, then finish, in one chain.

## R4.1: M4 submission (2026-10-30)

**Delivered:**
- `reports/manual-execution-results.csv`
- four reporting runs rendered with `generate-qa-report` (`reports/m4/*.html` and `_TimeBreakdown.html`)
- `docs/defects.md` (DEF-001)
- `docs/m4-execution-summary.md` (run history and the source of each result)
- `docs/traceability-matrix.md` (Execution and Defect columns filled)
- evidence in `evidence/m4/`
- skills `qa-manual-execution` and `generate-qa-report`

**Results (113 executed):**
| Status | Count | Cases |
|---|---|---|
| Passed | 107 | |
| Failed | 5 | 2 caused by DEF-001; 3 with inaccurate expected results (TC-ADM-001, TC-ADM-083, TC-API-002) |
| Blocked | 1 | TC-ADM-008, no test data |

**Data safety:** only `QA_AI_` records were used, every sweep was clean, and no existing record, global setting or default Admin was touched.

**Reviewer outcome:** Approved with corrections (R4.2)

## R4.2: M4 review outcome (2026-10-30)

**Reviewer decision:** M4 execution results approved, subject to these corrections and clarifications:

| Item | Reviewer instruction | Done |
|---|---|---|
| DEF-001 | Keep it as a confirmed application defect, with the evidence, API request/response and source investigation preserved. Not fixed until verified on a new build. | Fix status "Open" added to `docs/defects.md` (D-045) |
| Corrected expected results | TC-ADM-001, TC-ADM-083, TC-API-002 approved for correction. Preserve the original results and document it as a test design correction. | Corrected in the source and CSV; original text in the comments; results CSV and index note the preserved results (D-041) |
| TC-ADM-008 | Keep Blocked. Show the proposed input, expected security behaviour and verification steps before creating any user. | Proposal A12 in `docs/test-data-plan.md` §9, **not approved**; nothing created (Q-028) |
| Report metadata | Correct "Environment: staging" through configuration or a wrapper, without modifying the skill | `scripts/m4/render-report.mjs` → `reports/m4/rendered/` (D-042). Skill unchanged. |
| Consolidation | Explain why the reports are separate. If not reliably supported, keep them separate with a clear index. | Not reliably supported (D-043). `reports/m4/index.html` built. |
| M5 scope | Automate Valid in Scope = Yes + Smoke; no implementation before the plan is approved | `docs/m5-automation-plan.md` (13 cases, D-044); questions Q-024 to Q-027 |
| History | Preserve all logs, evidence, historical results and traceability. Don't delete or overwrite earlier runs. | Nothing deleted. Originals untouched; new files only. |

**Reviewer outcome:** Pending (M5 plan approval, A12 decision)

## R4.3: M5 scope change and skill decision (2026-10-30)

**Reviewer decision (Q-029):**
1. **M5 scope** = Priority High AND Valid in Scope Yes AND Needs Automation Yes, replacing Valid Yes AND Smoke. Redo the M5 plan with `qa-playwright-automation`. Expected selection: 37.
2. In CLAUDE.md, `qa-playwright-automation` replaces the planned `qa-automation-healing`.

**Limit:** this approval covers documentation and the M5 plan only. No dependency installs, test data, implementation or test runs.

**Done:**
- **Selection:** `scripts/m5/select-cases.mjs` → `docs/m5-automation-selection.md`. 149 cases, **37 selected** (as expected), 112 excluded, no anomalous values.
- **Plan:** `docs/m5-automation-plan.md` v0.2. v0.1 is kept unchanged in `docs/archive/`.
- **Decisions:** D-044 marked superseded (text kept); D-046 approved; D-047 and D-048 added; Q-029 answered; Q-024 to Q-026 annotated; Q-030 added.
- **Skill references:** CLAUDE.md, `docs/project-plan.md` and `docs/tooling-and-mcp-setup.md` updated. The tooling doc's stale M3/M4 "Planned" rows are now "Created".

**Reviewer outcome:** Pending: G1 (the 37 cases), G2 (plan v0.2), Q-024 to Q-027, Q-030, M-3

## R4.4: UI-only scope and separate healing skill (2026-10-31)

**Reviewer decisions:**
1. **M5 automates UI test cases only.** A fourth AND condition, "Test Type must not be API", is added to the selection. The Test Type column has no API value, so I asked which rule to use. The reviewer chose: **exclude IDs starting with `TC-API-`** (D-049).
2. **Healing is removed from `qa-playwright-automation`**, and a separate reusable skill `qa-automation-healing` is created (D-050).

**Limit:** this approval covers the selection script, selection document, M5 plan, skills and project documentation only. No installs, test data, automation code, test runs or healing experiments.

**Done:**
- **Selection:** `scripts/m5/select-cases.mjs` rerun. 149 cases; 37 match the first three conditions; the 5 TC-API cases are excluded; **32 selected**; no anomalous values.
- **Selection document:** `docs/m5-automation-selection.md` regenerated. The 37-case version is kept in `docs/archive/m5-automation-selection-v1-37-cases.md`.
- **Plan:** `docs/m5-automation-plan.md` v0.3. v0.2 is kept in `docs/archive/`.
- **Automation skill:** `.claude/skills/qa-playwright-automation/SKILL.md` v2. Healing is removed; failure handoff and the API exclusion rule are added. v1 is kept in `docs/archive/qa-playwright-automation-SKILL-v1.md`.
- **Healing skill:** `.claude/skills/qa-automation-healing/SKILL.md` created.
- **Project docs:** CLAUDE.md (skills table and healing rule), `docs/project-plan.md`, `docs/tooling-and-mcp-setup.md`.
- **Decision log:** D-049 and D-050 added. D-046 and D-047 marked amended, D-048 superseded. Q-025 and Q-026 annotated.

**Reviewer outcome:** Pending: G1 (32 cases), G2 (plan v0.3), Q-024 to Q-027, Q-030, M-3

## R5.0: M5 approvals and implementation preparation (2026-10-31)

**Reviewer decisions:**
- G1 (32 UI cases) and G2 (plan v0.3) approved
- Q-024 (install, pinned), Q-025 (repeated data runs under the safety rules), Q-026 (Needs confirmation = documentation only), Q-027 (generate-qa-report + wrapper) and Q-030 (R-01b) approved
- M-3 to be verified before execution
- **G3 not approved:** no execution until explicitly approved
- No automatic healing; no commits or pushes

**Done:**
- **Installs:** `@playwright/test` 1.64.1, `typescript` 7.0.2, `@types/node` 26.6.5 (exact), Chromium 156.0.8078.4.
- **Config:** `package.json`, `package-lock.json`, `playwright.config.ts`, `tsconfig.json`.
- **Automation code** under `tests/`:
  - 5 support modules, 8 page-object files, entities and record names, fixtures
  - setup, data-setup and data-teardown
  - 8 spec files, with 32 tests
- **Scripts:** `scripts/m5/secret-scan.mjs`.
- **Docs:**
  - `docs/healing-process.md`
  - `docs/m5-g3-run-checklist.md`
  - data plan §10, plan v0.3 gate status, tooling doc M5 section
  - D-051 (approvals), D-052 (implementation decisions, proposed)

**Checks:**
- `tsc --noEmit` passes.
- `--list` shows 35 entries (32 test cases + 3 setup or teardown). The IDs are identical to the approved selection, with no `TC-API-` test.
- The static scan is clean.
- M-3: IntelliJ isn't running; only VS Code is connected.

**Reviewer outcome:** Pending: G3 (`docs/m5-g3-run-checklist.md`), M-3 or Option B, `.env` confirmation, D-052 review

## R5.1: M5 workflow clarification and gap fixes (2026-10-31)

**Reviewer decisions:**
- VS Code for development only. IntelliJ IDEA is the only environment for execution and healing.
- Scope unchanged (32 UI cases); skills kept separate.
- Gaps 1–5 approved. M4 screenshot masking approved: originals kept, redacted copies used, reports re-rendered, no results changed.
- D-052 confirmed approved.
- No G3, execution, healing, commit or push.

**Done:**
- G3 checklist v2 (IntelliJ only, step list, run log)
- report pipeline (`scripts/m5/`), validated on a listing
- masked screenshots
- `docs/healing-experiments.md`
- M4 redaction and re-render
- fixes: `package.json` module type, location of the raw results JSON
- D-053 to D-055

**Not in scope, flagged:** `evidence/m3/01-needs-review-exploration/nosession-users.png` (M3 evidence) also shows the demo credentials. It is not changed; awaiting a decision.

**Reviewer outcome:** Pending

## R5.2: D-054 approved, M3 redaction, final G3 preparation (2026-10-31)

**Reviewer decisions:**
- D-054 approved: raw `results.json` in the git-ignored `test-results/<runId>/`; only validated, credential-scanned outputs are published under `reports/`.
- M3 screenshot redaction approved (same method as M4).
- No G3, execution, healing, data change, commit or push. Execution and healing only in IntelliJ.

**Done:**
- `nosession-users.redacted.png` made, with the pixel diff limited to the credentials panel and inspected visually.
- Original kept and git-ignored; `REDACTION.md` notes for M3 and M4.
- Plan v0.3 §10 and the tooling doc updated for D-054. D-054 approved; D-055 marked done; D-056 added.
- The R5.1 flag above is resolved by D-056.

**Reviewer outcome:** Pending (G3 in IntelliJ)

## R5.3: G3 approved, first run executed, H1 approved (2026-10-31)

**Submitted:** final G3 confirmation for run `20261031T173300Z` (checklist §2 steps 5–8: IntelliJ connection and M-3 evidence, `.env` presence confirmed by boolean check only, `tsc`/`--list`/disk space/reset-window re-checks, 32-case selection verified against `docs/m5-automation-selection.md`).

**Reviewer decisions:**
- G3 approved: run the 32 approved test cases exactly as documented, with the approved data and cleanup rules, generating all required evidence and reports; no expectation or scope changes during execution.
- H1 approved: start the healing investigation for run `20261031T173300Z`.

**Done:**
- Run executed (checklist §2 steps 9–13): 35 entries (32 test cases + setup + data-setup + data-teardown). Result: 12 Passed, 11 Failed, 9 Blocked of 32.
- The `data-teardown` test's own final sweep check also failed: 15 `QA_AI_` admin-data reads returned HTTP 401 at cleanup time, so the clean-demo sweep for this run is **unconfirmed**.
- Secret scan: clean (`scripts/m5/secret-scan.mjs`). Failure handoff written: `reports/m5/20261031T173300Z/failure-handoff.md` (facts only; no root cause assigned, no test changed).
- Report built (`scripts/m5/build-report.mjs`): `reports/m5/20261031T173300Z/20261031T173300Z_Admin-M5-Automation.{md,html,jsonl}`, time breakdown, test-case CSV, manifest, `summary.json`; publication scan clean; indexes `reports/automation-results.csv` and `reports/automation-execution.html` updated.
- No new `DEF-` filed. TC-ADM-144 linked only as a pre-existing lead (DEF-001), per `docs/defects.md`.
- Recorded as D-057.

**Reviewer outcome:** G3 approved and executed; **H1 approved** — proceed to `/qa-automation-healing 20261031T173300Z` in IntelliJ.

## R5.4: TC-ADM-014 removed from automation (2026-10-31)

**Submitted:** an expanded breakdown of TC-ADM-014 (design, automation code, all 5 M5 runs, M4 result, blocking cause EXP-024, and open points: an API case selected by the D-049 prefix rule, an expected result still marked "Needs confirmation", and how to unblock it).

**Reviewer decision:** "I have decided that TC-ADM-014 should NOT be automated."

**Done:**
- `scripts/m3/test-cases-source.mjs`: TC-ADM-014 Needs Automation Yes → No; `node scripts/build-test-cases.mjs` regenerated `test-data/test-cases.csv`, `test-cases.generated.json` and `docs/traceability-matrix.md` (diff: only the TC-ADM-014 row and the generated date).
- `node scripts/m5/select-cases.mjs`: selection 32 → 31. `node scripts/m5/build-index.mjs`: index now 20 Passed, 4 Failed, 7 Blocked of 31.
- Test and unused `essUpper` name removed from the spec and `tests/data/entities.ts`. `tsc --noEmit` clean; `playwright test --list` shows 34 entries and no TC-ADM-014 (listing only, nothing executed).
- D-059 amendment notes added to `docs/m5-automation-plan.md` and `docs/m5-g3-run-checklist.md`. Earlier run reports left unchanged.
- Recorded as D-059.

**Reviewer outcome:** Decision applied. Follow-up asked: should TC-ADM-021 and TC-ADM-034 follow?

**Reviewer decision (follow-up):** "follow TC-ADM-014 and remove the row from the automation report".

**Done (follow-up):**
- TC-ADM-021 and TC-ADM-034: Needs Automation Yes → No in the source; CSV, snapshot and traceability matrix regenerated (diff: only those two rows). Selection 31 → 29.
- Both tests removed from `tests/specs/data/30-ess-user-lifecycle.spec.ts`, with the now-unused imports (`ReferenceListPage`, `ENTITIES`, `loadBody`) and names (`essWrite`, `pw`) in `tests/data/entities.ts`. `tsc --noEmit` clean; `--list` shows 32 entries, none of the three IDs.
- `reports/automation-results.csv`: the TC-ADM-014, TC-ADM-021 and TC-ADM-034 rows removed (33 → 30 records including the header). `reports/automation-execution.html` rebuilt: 20 Passed, 4 Failed, 5 Blocked of 29; none of the three listed. Per-run reports under `reports/m5/<runId>/` are left unchanged as historical records.
- Plan and G3 checklist amended; recorded as D-060.
- Correction to the earlier R5.4 submission: it said TC-ADM-021 and TC-ADM-034 were the other API-interface cases; **TC-ADM-032 is also Interface = API** and was missed. It stays automated pending the reviewer.

**Reviewer outcome:** Applied. Asked: TC-ADM-032 (Interface API) — keep or remove?

**Reviewer decision (second follow-up):** "come out like the others".

**Done (second follow-up):**
- TC-ADM-032: Needs Automation Yes → No in the source; CSV, snapshot and traceability matrix regenerated (diff: only that row). Selection 29 → 28; the selection now holds 21 UI and 7 UI + API cases, no API-only case.
- Test removed from `tests/specs/data/30-ess-user-lifecycle.spec.ts` (no imports became unused). `tsc --noEmit` clean; `--list` shows 31 entries, none of TC-ADM-014/021/032/034.
- Its row removed from `reports/automation-results.csv` (29 records including the header); `reports/automation-execution.html` rebuilt: 20 Passed, 4 Failed, 4 Blocked of 28. Per-run reports unchanged.
- Plan and G3 checklist amended; recorded as D-061.

**Reviewer outcome:** Applied.

## R5.5: TC-ADM-023 and TC-NAV-002 as open questions (2026-10-31)

**Reviewer requests:** (1) for TC-NAV-002, take into account that a dropdown does not close when the same menu is clicked again, only when another dropdown or an empty area is clicked; (2) treat that and TC-ADM-023's "Passwords do not match" as open questions, not confirmed defects; mark both Passed; document observed behaviour and open questions in the report without changing expected results or hiding observations.

**Response:**
- (1) Healing is reserved for `/qa-automation-healing`, which only the reviewer can start (IntelliJ, D-053). The observation is recorded in Q-032 and `docs/m5-open-questions.json` for that session. Note: it partly differs from EXP-021's checks (clicking the breadcrumb did not close the menu there).
- (2) Marking them Passed was declined: both ran and failed, and neither has passed a run (CLAUDE.md quality rules). Proposed instead: keep Failed, label as open questions, add an Open questions section. **Reviewer:** "go ahead, leave Q-031 open for now".

**Done:**
- Q-032 raised (TC-NAV-002); Q-031 updated with the reviewer's confirmation, still open.
- `docs/m5-open-questions.json` (new); `scripts/m5/lib.mjs`, `build-index.mjs`, `build-report.mjs` updated. `reports/automation-execution.html` rebuilt: 20 Passed, 4 Failed (2 open questions for review, 2 other), 4 Blocked of 28; new section shows each case's unchanged expected result, observed behaviour, reviewer observation, discrepancy, healing classification, open question and what is pending.
- `build-report.mjs` checked in `--validate` mode against run 20261031T184619Z with output to the scratchpad: both cases Failed with the open-question label, publication scan clean; real reports untouched.
- No test, expected result, or past run report changed. Recorded as D-062.

**Reviewer outcome:** Applied. Q-031 and Q-032 open.

## R5.6: EXP-026 prepared (not applied), TC-ADM-144 linked to DEF-001 (2026-10-31)

**Reviewer instruction:** record EXP-026; prepare the one-line `storageState` change without changing assertions, expected results or test logic; keep EXP-024 unchanged; link TC-ADM-144 to DEF-001 in the handoff and report and regenerate it. No test runs and no healing verification. Wait for H2 before applying the shared fixture change or rerunning the user chain. Execution only in IntelliJ.

**Done (in VS Code, nothing executed):**
- **EXP-026 (proposed, awaiting H2):** root cause for TC-AUTH-004. Inside a test, `browser.newContext()` inherits the `data` project's `storageState`, which is the Admin session (Playwright 1.64.1 source, `index.js` lines 122–126, 253, 333–334), so `loginInNewContext` starts logged in as Admin.
  - The patch `docs/healing-patches/EXP-026-loginInNewContext.patch` is **not applied**; `git apply --check` passes and `tests/fixtures/index.ts` is unchanged.
  - EXP-024 is byte-identical.
- **EXP-027 (accepted):** TC-ADM-144's remaining failure in run 20261031T184619Z is classified as application defect DEF-001. No code change.
- **Report pipeline:**
  - `failure-handoff.mjs` now shows each case's healing-log entries, and marks a defect as confirmed only when a healing entry classifies it as an application defect.
  - `build-report.mjs` gains `--run-only`, which regenerates an earlier run without overwriting the latest run's top-level CSV.
- **Run 20261031T184619Z regenerated:** new `failure-handoff.md` (it had none), plus the report, CSV and summary; previous files are in `_superseded/`. TC-ADM-144 is shown as an application defect (DEF-001). The regeneration also applied decisions recorded since the run was first reported:
  - D-059 to D-061: 4 cases that were Not Executed in this run were removed (28 selected).
  - D-062: open-question labels for TC-NAV-002 and TC-ADM-023.

  No status changed. `reports/automation-results.csv` is unchanged (checksum); the index is rebuilt.
- `tsc` passes.

**Reviewer outcome:** Pending: H2 for EXP-026 (apply the patch and rerun the user chain in IntelliJ)

## R5.7: EXP-025 applied after H2; verification blocked by the environment (2026-10-31)

**Session:** `/qa-automation-healing TC-NAV-002`, started by the reviewer in IntelliJ (`TERMINAL_EMULATOR=JetBrains-JediTerm`; each run's `environment.json` shows `executedInIntelliJ: true`).

**Investigation (H1, read-only):** two probes on the demo (menus opened and closed, nothing saved; the Admin session refreshed with the `setup` project only). Confirmed the reviewer's observation: a second click on the same tab never closes the menu; an outside click or another tab does, after a 300–800 ms transition, which explains EXP-021's readings. A dry run of the TC-NAV-002 loop with a breadcrumb click as the close action matched all 5 expected menu lists. Recorded as EXP-025 with evidence in `evidence/m5/healing/`.

**Reviewer decision:** "H2 approved for EXP-025".

**Done:**
- `tests/pages/Shell.ts:28`: close action changed from a second tab click to a breadcrumb click (one line plus a comment). Assertions unchanged (3 in `Shell.ts`, spec untouched); `tsc` passes; baseline kept for revert.
- Reruns of TC-NAV-002 only: `20261031T214603Z`, `20261031T214713Z`, `20261031T214959Z`. **All Failed in `users.goto()`, before the changed line**: the demo's `chunk-vendors.js` and `app.js` never arrived (traces), and direct downloads took up to 24 s against a 20 s limit. Recorded as **EXP-028** (environment, no code change). The third rerun was started only after downloads measured 4–8 s, and still stalled; no further reruns.
- EXP-025 decision: **Applied; not yet verified.** Reports, failure handoffs and summaries generated for the three runs (publication scan and secret scan clean); top-level CSV and index rebuilt (still 20 Passed, 4 Failed, 4 Blocked of 28). Q-032 and `docs/m5-open-questions.json` updated.
- Experiment IDs: EXP-026 and EXP-027 were taken by a parallel VS Code session (R5.6), so this session's environment entry is EXP-028.

**Reviewer outcome:** Pending: approval to rerun TC-NAV-002 when the demo is responsive (or to revert EXP-025); Q-032 product question.

## R5.8: TC-NAV-002 verified, EXP-025 Accepted (2026-11-01)

**Reviewer instruction:** "rerun TC-NAV-002 now".

**Done:**
- Pre-check at 09:19Z (away from the 00:00/12:00 UTC reset windows): demo scripts downloaded in 1.3–2.8 s, login page 0.37 s, so the EXP-028 condition had cleared.
- Rerun of TC-NAV-002 only, in IntelliJ: **`20261101T091932Z` Passed** (retry 0, 0 errors, 8.0 s). The step list confirms each of the 5 menus was closed with the breadcrumb click, passed `toHaveCount(0)` and matched its expected list; both direct items visible. Code identical to the reviewed EXP-025 diff.
- EXP-025 marked **Accepted**; evidence `evidence/m5/healing/TC-NAV-002-exp025-pass-steps-20261101T091932Z.txt`. Report, handoff (0 failures) and summary generated; publication and secret scans clean. Top-level CSV and index rebuilt: **21 Passed, 3 Failed, 4 Blocked of 28**.
- TC-NAV-002 no longer appears under "Open questions for review" (it is no longer Failed). Q-032 stays open as a product question only, in the decision log and `docs/m5-open-questions.json`.

**Reviewer outcome:** Pending: Q-032 product question (optional).

## R5.9: EXP-026 applied and verified (2026-11-01)

**Reviewer decision:** H2 for EXP-026, limited scope: apply the exact prepared patch to `tests/fixtures/index.ts`, nothing else; run `npx playwright test tests/specs/data/30-ess-user-lifecycle.spec.ts --retries=0` in IntelliJ; verify cleanup; record the outcome in EXP-026; stop if TC-AUTH-004 still fails; preserve history; do not work on the report parser yet; no commit or push.

**Done:**
- Patch line applied to `tests/fixtures/index.ts:62`. `git apply` first rewrote the LF file with CRLF endings (Windows autocrlf); restored from the baseline and the single line applied with LF, so the diff is one line and `git apply --reverse --check` passes. `tsc` passes. No other file changed.
- Run `20261101T092436Z` (IntelliJ): **9/9 Passed**, 0 retries: setup, data-setup (clean sweep, prefix `QA_AI_1101a`), TC-ADM-012, **TC-AUTH-004**, TC-ADM-030, TC-ADM-031, TC-ADM-025, TC-ADM-148, data-teardown ("nothing left to clean up", sweep clean).
- Cleanup verified independently (read-only): 0 `QA_AI_` users, 0 `QA_AI_` employees (current and past), run usernames free. Evidence in `evidence/m5/healing/`.
- Reviewed: TC-ADM-031's "landed on <path>" records mean the URL stayed while the page showed "Credential Required" (genuine ESS session); consistent with its expected result.
- EXP-026 **Accepted**; EXP-024 unchanged. Report, handoff and summary generated; scans clean. Index: 26 Passed, 2 Failed, 0 Blocked of 28. Earlier runs untouched.
- Not done (per instruction): report parser changes. Observed only: `build-report.mjs` did not copy this run's inline screenshots to `evidence/m5/20261101T092436Z/`.

**Reviewer outcome:** Pending review.

## R5.10: Report parser for combined healing entries; healing log repair (2026-11-01)

**Reviewer instruction:** "now fix the report parser for combined healing entries".

**Problem found:** `healingEntries()` split the log on `## ` headings only, so a combined group (`## EXP-013 to EXP-018`, `## EXP-019 and EXP-020`) was read as one entry: EXP-014 to EXP-018 and EXP-020 were dropped, and the group was attributed to its first test case.

**Healing log damage found and repaired (caused in this session):** while checking the parser, the EXP-025 and EXP-026 headings were missing. Cause: the scripted field updates made after the EXP-025 and EXP-026 reruns lost a backslash in the shell, so the pattern `^| Field |.*$` became an alternation that matched the empty string. Each "update" was inserted in front of the heading on one line instead of replacing the body row. Nothing was lost or duplicated: every value and both headings were on those two lines. A backup was taken (scratchpad), then a script (plain string operations, safety checks) moved each heading back to its own line and set each body field to its latest value. The diff against the backup touches only the EXP-025 and EXP-026 sections; EXP-024 and all other entries are byte-identical. Both entries now show their real final state (Accepted). Later edits used script files or the Edit tool instead of inline shell regexes.

**Done:**
- `scripts/m5/lib.mjs` `healingEntries()` rewritten (groups and sub-entries, per-entry fields, test case from the heading, warnings for structural problems). Tests: real log 17 entries (EXP-012 to EXP-028), no warnings; the damaged backup is reported (mid-line headings, index mismatches); synthetic log checks pass.
- Open-question label (D-062) scoped to the question's failing run onward (`openQuestionFor` in `lib.mjs`, used by `build-report.mjs` and `build-index.mjs`); without it, run 20261031T173300Z mislabelled TC-NAV-002 (EXP-018 there) and TC-ADM-023.
- Every run dry-run with `--validate` to the scratchpad and compared; regenerated with `--run-only` only where the output changed: 20261031T173300Z (cases now linked to EXP-012 to EXP-020 and EXP-023), 20261031T184619Z (EXP-025 decision), 20261031T190729Z and 20261031T192338Z (TC-AUTH-004 now shows EXP-026). Previous files kept in `_superseded/`. Counts in regenerated reports omit the cases removed by D-059 to D-061 (as in R5.6). No status changed; top-level CSV unchanged; publication and secret scans clean; index 26 Passed, 2 Failed of 28.
- Recorded as D-063.

**Observation (not changed):** EXP-026's Classification field still reads "(proposed)" although the entry is now Accepted; the regenerated reports for runs 190729Z/192338Z show that text.

**Reviewer outcome:** Pending review.

## R5.11: EXP-026 classification set to Confirmed (2026-11-01)

**Reviewer instruction:** "yes, update EXP-026 classification to Confirmed" (answers the R5.10 observation).

**Done:**
- `docs/healing-experiments.md`, EXP-026 Classification field only: "(proposed) … Not yet verified by a run" → "(Confirmed by run 20261101T092436Z; recorded as "proposed, not yet verified by a run" until then)". The earlier wording is quoted, not deleted. Heading, other fields and the index row unchanged (the index already read "Incorrect automation implementation"). Parser: 17 entries, no warnings.
- Regenerated with `--run-only` the two runs that show this field (TC-AUTH-004 Failed there): 20261031T190729Z and 20261031T192338Z. Previous files kept in each run's `_superseded/20261101T104204Z/`. Only TC-AUTH-004's classification text changed; no status changed; secret scans clean; index 26 Passed, 2 Failed of 28.
- **Slip, corrected:** a `build-report.mjs --validate` check without `--out` rewrote run 20261101T092436Z's own folder in place (no `_superseded` copy). The rewritten files were byte-identical in content (summary.json, CSVs, JSONL; only the generated timestamp differs), but the render manifest then said `validate: true`. Regenerated that run in its original (normal) mode: manifest back to `validate: false, runOnly: false`; top-level `reports/automation-results.csv` byte-identical to before.

**Reviewer outcome:** Pending review.

## R5.12: EXP-026 heading updated (2026-11-01)

**Reviewer instruction:** "yes, update the heading too" (follows R5.11).

**Done:** `docs/healing-experiments.md` EXP-026 heading: "(proposed root cause for EXP-024)" → "(root cause for EXP-024, confirmed by run 20261101T092436Z)". No other change. No document links to the heading; the report parser takes only the test case ID from it (still TC-AUTH-004; 17 entries, no warnings), so no report needed regenerating.

**Reviewer outcome:** Pending review.

## R5.13: Stale "Still open" notes in progress.md updated (2026-11-01)

**Reviewer instruction:** "update the stale "Still open" note in progress.md".

**Done (`docs/progress.md` only):**
- Current-milestone row: "Still open: EXP-021 … and EXP-024 … both Unresolved" replaced by a healing status that keeps both entries as recorded (Unresolved) and states that EXP-025 and EXP-026 later fixed and verified their causes; still open: EXP-022 / Q-031 (TC-ADM-023) and TC-ADM-144 on DEF-001 (EXP-027).
- Same row: "TC-AUTH-004 failing again blocks the rest of its serial chain" replaced by "no longer blocks … passed in run 20261101T092436Z (EXP-026)".
- Open-items "Still open" row: added Q-031 and Q-032, the only open questions it was missing per the decision log (Q-028 has its own row; Q-023 to Q-027, Q-029, Q-030 are answered).
- The healing log itself was not changed.

**Reviewer outcome:** Pending review.

## R5.14: progress.md updated, full-run G3 checklist prepared (2026-11-01)

**Reviewer instruction:** update `docs/progress.md` (28 in scope; 26 Passed, 2 Failed in the latest result per case; TC-ADM-144 = DEF-001; TC-ADM-023 = Q-031; EXP-026 verified; latest-per-case kept separate from individual runs) and prepare a G3 checklist for one full run of all 28 in IntelliJ. No runs, fixes, assertion, expected-result or scope changes, healing, commit or push.

**Done (VS Code; nothing executed):**
- **`docs/progress.md`:**
  - status rows rewritten
  - new section "M5: status" with separate tables for the latest result per case (and which run each comes from) and the individual runs
  - accepted healing fixes listed; known gaps added; "Waiting on the reviewer" and "Next steps" refreshed
  - M2, M4 and session notes unchanged
- **`docs/m5-g3-full-run-checklist.md`** (new, v1). The first run's `docs/m5-g3-run-checklist.md` v2 is kept unchanged.
- **Verified:**
  - selection 28 (`lib.mjs` and `--list` identical); TC-ADM-014, 021, 032, 034 excluded (Needs Automation No); 0 `TC-API-`
  - listing 31 entries (19 readonly, 9 data, 3 setup/teardown), 0 results, artifacts deleted; `tsc` passes
  - all five accepted code fixes present (EXP-012, 013–018, 019/020, 025, 026; EXP-026 patch reverse-check passes)
  - top-level CSV identical to run 20261101T092436Z's own CSV; 12 GB free
- **Found:**
  - `build-report.mjs` publishes no screenshots for any run (masked screenshots are inline `body` attachments; it copies only file attachments). The images are kept in each `results.json`.
  - TC-ADM-144's DEF-001 classification (EXP-027) is tied to run 20261031T184619Z, so a new run needs a classification note.
  - Q-031's label carries over automatically.
  - `DropdownProbe.ts` comment cites EXP-014 for the EXP-019/020 change (not changed).

**Reviewer outcome:** Pending. Decisions in the checklist §7: screenshot publication fix, Q-031, TC-ADM-144 post-run classification, G3.

## R5.15: Screenshot publication fixed (2026-11-01)

**Reviewer decisions:** fix `build-report.mjs` to publish the masked screenshots (no test code, fixture, assertion or expected-result changes; only confirmed-masked images; results.json and history preserved; validated safely; no accidental overwrite of the latest run's outputs or consolidated results; credential scan afterwards). Q-031 left unchanged. TC-ADM-144 classification only if the evidence matches DEF-001. G3 not approved yet.

**Done (VS Code; no test executed):**
- **New `scripts/m5/screenshot-check.mjs` (pixel check):**
  - It refuses an image whose grey credentials panel still contains text.
  - Negative tests: the two unredacted originals (M4 `TC-AUTH-002`, M3 `nosession-users`) were refused (662 text pixels each). Controls: three non-login images passed as clean.
- **`build-report.mjs`:**
  - candidates are inline PNG attachments from `maskedScreenshot()`, never Playwright's file-based `screenshot`
  - each must pass the pixel check; images are written to `evidence/m5/<runId>/`, or under `--out` with `--validate`
  - the report shows the published count; the manifest lists published and withheld images
- **Validation:** run 20261101T092436Z with `--validate --out` in the scratchpad gave 11 published (2 masked login pages, inspected visually) and 0 withheld. `reports/`, `evidence/` and the run's `results.json` checksums were unchanged by the validation.
- **Publication:**
  - All 10 runs were regenerated with `--run-only`; previous files are in each run's `_superseded/<stamp>/`.
  - 51 screenshots were published, 0 withheld. All 51 are byte-identical to a masked attachment in their `results.json`, and the pixel check re-run on every published file gives 48 clean and 3 masked login pages.
  - 51 image links in the reports resolve.
- **Unchanged:**
  - Statuses, classifications and defects are unchanged in all 10 runs, and the CSVs are unchanged apart from the Evidence column.
  - Run 20261031T182711Z also dropped 4 Not Executed rows: its report had never been regenerated after D-059 to D-061 (Not Executed 31 → 27; TC-NAV-003 still Passed). The index changed only in that row; final counts are still 26 Passed, 2 Failed.
  - `reports/automation-results.csv` is unchanged (checksum).
- **Scans:** the publication scan was clean for all 10 runs, and `secret-scan.mjs` was clean for all 10 runs' raw output.

**Remaining:** the top-level `reports/automation-results.csv` (unchanged on purpose) has no Evidence paths, unlike run 20261101T092436Z's regenerated CSV; the full run will replace it.

**Reviewer outcome:** Pending review

## R5.16: G3 approved for the full run; start deferred by the reset window (2026-11-01)

**Reviewer decision:** "G3 approved" (for `docs/m5-g3-full-run-checklist.md` v1: one run of all 28 cases in IntelliJ).

**Pre-run checks (§4, 11:44Z):** `npx tsc --noEmit` passes; 12 GB free. **Step 7 not met:** 11:44Z is within ±30 minutes of the 12:00 UTC demo reset, so the run was **not started**. Earliest start: 12:30Z. At start: run id, `record-environment.mjs` (must show `executedInIntelliJ: true`, else stop), `--list` (31 entries), then steps 9–13. No test executed, no data created.

**Reviewer outcome:** G3 approved; run pending (after 12:30Z).

## R5.17: Full run of all 28 executed (2026-11-01)

**Reviewer instruction:** "start the run" (after G3, R5.16). The first wait for 12:30Z was stopped by Claude Code for low system memory (nothing ran); restarted on the reviewer's instruction at 12:37Z.

**Pre-run (checklist §4):** run id `20261101T123748Z`; `record-environment.mjs`: `executedInIntelliJ: true`; `--list` 31 entries (listing folders deleted); 1 worker, 0 retries; 11 GB free; 12:37Z outside the reset window. **Risk noted:** 606 MB of 7.9 GB RAM free; no browser crash occurred.

**Run:** `M5_RUN_ID=20261101T123748Z npx playwright test`, 12:38–12:50Z, 11.6 min, log `reports/m5/20261101T123748Z/run.log`. **23 Passed, 5 Failed, 0 Blocked of 28** (31 entries: 26 passed, 5 failed, including setup, data-setup and data-teardown, which passed).
- **Expected:** TC-ADM-144 (DEF-001), TC-ADM-023 (Q-031, unchanged).
- **Unexpected, not investigated (no H1):** TC-ADM-001 and TC-ADM-002 (`page.waitForResponse` for the user list timed out after 20 s while `page.goto` of System Users was still loading; `SystemUsersPage.ts:17–18`; 12:41–12:42Z; Assumption to check: demo slowness as in EXP-023/EXP-028), TC-ADM-143 (after delete, "Add Vacancy" title not visible in 10 s; `DropdownProbe.ts:20`).
- TC-NAV-002 (EXP-025) and the whole user chain (EXP-026) passed.

**Data and cleanup:** pre-run sweep empty (12:44:38Z); prefix `QA_AI_1101a`; final sweep empty (12:49:51Z); `created-records.json` empty after teardown (the DEF-001 sub unit was removed by the teardown). **Observation:** the prefix `QA_AI_1101a` is the same as run 20261101T092436Z's, although the checklist §3 expected used prefixes to be skipped; no conflict occurred (TC-ADM-012 created its user normally). Not investigated or changed.

**Post-run:** `secret-scan.mjs` clean (38 files); `failure-handoff.mjs` (5 of 28); `build-report.mjs` (normal mode: top-level CSV replaced with this run's 28 rows, index rebuilt; publication scan clean; 33 masked screenshots published to `evidence/m5/20261101T123748Z/`).

**TC-ADM-144 (checklist §7 decision 3, approved conditionally in R5.15):** evidence matched DEF-001 on all four criteria (sub unit rename stage; dialog stayed loading; stored name unchanged; `PUT /api/v2/admin/subunits/17` → 422 in the local trace, extract deleted afterwards). Recorded as **EXP-029** (classification only, no code change). Report regenerated (previous files in `_superseded/20261101T125125Z/`); TC-ADM-144 now shows DEF-001.

**Updated:** `docs/progress.md`, checklist status, healing log (EXP-029 + index row; parser: 18 entries, no warnings). Index (latest per case, all from this run): 23 Passed, 5 Failed.

**Reviewer outcome:** Pending. H1 needed for TC-ADM-001, TC-ADM-002, TC-ADM-143.

## R5.18: H1 healing for TC-ADM-001, TC-ADM-002, TC-ADM-143 (2026-11-01)

**Reviewer decision:** "H1 approved for TC-ADM-001, TC-ADM-002 and TC-ADM-143" (run 20261101T123748Z).

**Investigation (evidence before any change; no code changed):**
- Baseline MD5s recorded (SystemUsersPage.ts, DropdownProbe.ts, both specs, support and fixtures); unchanged afterwards.
- **TC-ADM-001, TC-ADM-002 (EXP-030, EXP-031):** the local traces show the page document arrived but `app.js` (and `chunk-vendors.js`) never finished downloading, so the app never started and never requested the user list. Same signature as EXP-028. Classified **Test data or environment issue**.
- **TC-ADM-143 (EXP-032):** at the failing step (after delete, Recruitment Add Vacancy, 12:45:52Z) the page showed **"403 Module Forbidden"** for the Admin session; the same URL loaded normally at 12:45:28Z and 12:45:43Z in the same test. Read-only probe at 12:58Z (outside the runner): Add Vacancy opened 3 of 3 times; `GET /admin/modules` showed every module enabled. Classified **Test data or environment issue** (transient shared-demo state); the cause of the 403 is **Needs confirmation** (Assumption: a visitor's short configuration change). Application defect not established (one occurrence, not reproduced).
- Local trace extracts were deleted after use; curated evidence (URLs, statuses and timings only) in `evidence/m5/healing/`: `TC-ADM-001-002-exp030-031-network-20261101T123748Z.txt`, `TC-ADM-143-exp032-network-20261101T123748Z.txt`, `TC-ADM-143-exp032-probe.cjs`, `TC-ADM-143-exp032-probe-20261101T1258Z.json` (no credentials or cookies).

**Rerun (H1, affected tests only):** `20261101T130006Z`, 13:00Z, IntelliJ (`executedInIntelliJ: true`), started after script delivery measured 0.8–0.9 s; `--grep` for the three IDs, `--retries=0`. **3 of 3 Passed** (6 of 6 entries with setup, data-setup, teardown). Data: prefix `QA_AI_1101a`; sweeps before and after empty; nothing left. Secret scan clean; handoff 0 failures; report built with `--run-only`, so the top-level CSV stays the full run's 28 rows.

**Healing log:** EXP-030 and EXP-031 as a combined group with two sub-entries, EXP-032 single; index rows added; parser 21 entries, no warnings. Decision for all three: **No code change; resolved on rerun.**

**Reports:** full run 20261101T123748Z regenerated (previous files in `_superseded/20261101T130343Z/`); its 5 failures now show their classifications (EXP-029 to EXP-032, Q-031); the top-level CSV equals the full run's CSV. Index (latest per case): **26 Passed, 2 Failed of 28** (TC-ADM-144 DEF-001, TC-ADM-023 Q-031). Progress updated.

**Slip, no effect:** the first attempt to append the entries failed at shell parse time (nothing written, checked); the text was appended from a file instead.

**Reviewer outcome:** Pending review.

## R5.19: Third full run approved and started (2026-11-01)

**Reviewer instruction:** "Now run all test cases again". Recorded as G3 for one more full run of all 28 under `docs/m5-g3-full-run-checklist.md` (the skill requires a new G3 for each full run).

**Pre-run (checklist §4, 13:12Z):** run id `20261101T131208Z`; `executedInIntelliJ: true`; `tsc` passes; `--list` 31 entries (listing folders deleted); outside the reset windows; script delivery 0.9–1.0 s; free RAM 698 MB. **Free disk dropped to 3.9 GB** (11 GB at 12:37Z); a full run writes about 80 MB (last run: 37 MB test-results, 38 MB playwright-report, 1 MB report, 2.6 MB evidence), so the run went ahead. The space used elsewhere was not caused by this project's output.

**Reviewer outcome:** run in progress.

## R5.20: Third full run executed (2026-11-01)

**Run:** `20261101T131208Z`, 13:12–13:20Z, 7.3 min, IntelliJ. **20 Passed, 3 Failed, 5 Blocked of 28** (31 entries: 23 passed, 3 failed, 5 did not run; setup, data-setup and data-teardown passed).
- **TC-ADM-023:** Failed, Q-031 (unchanged).
- **TC-ADM-144:** Failed at the sub unit rename. Evidence matches DEF-001 on all four R5.15 criteria (rename stage; dialog stayed loading; stored name "QA_AI_1101a_Unit" unchanged; `PUT /api/v2/admin/subunits/18` → 422 in the local trace, extract deleted). **No healing entry written:** R5.15's conditional approval was for the previous run; asked the reviewer.
- **TC-ADM-012:** Failed in its precondition (`AddEmployeePage.create`, tests/pages/PimPages.ts:18): after Save the page stayed on `/pim/addEmployee` for 45 s. The page snapshot (error-context, local only; no trace for this spec) shows **"Employee Id already exists"** under the auto-filled Employee Id. Same symptom as EXP-023, which recorded no visible message. **Not investigated** (needs H1). No employee was created (teardown: `created-records.json` empty).
- **Blocked (5):** TC-AUTH-004, TC-ADM-030, 031, 025, 148 (prerequisite TC-ADM-012 failed in the serial chain).
- Passed again: TC-ADM-001, 002, 143 (EXP-030 to EXP-032), TC-NAV-002.

**Data:** pre-run sweep empty (13:15:55Z); prefix `QA_AI_1101a` (third reuse); final sweep empty (13:19:55Z); nothing left.

**Post-run:** secret scan clean (34 files); handoff 8 of 28; `build-report.mjs` normal mode (top-level CSV = this run's 28 rows; index rebuilt; publication scan clean; 22 masked screenshots published). Index (latest per case, all from this run): 20 Passed, 3 Failed, 5 Blocked.

**Reviewer outcome:** Pending. Needed: H1 for TC-ADM-012; approval for a DEF-001 classification note for TC-ADM-144 in this run.

## R5.21: "Fix the Failed cases and run all again": TC-ADM-012 investigated; fix and rerun held for decisions (2026-11-01)

**Reviewer instruction:** "Fix the Failed cases and run all test cases again" (after run 20261101T131208Z: TC-ADM-012, TC-ADM-144, TC-ADM-023 Failed; 5 Blocked).

**Taken as H1 for TC-ADM-012.** Investigated read-only (no code or data changed; `PimPages.ts` MD5 52b9c8f58899ca2e7e7b100505db2438 and the spec MD5 66e4dde4fe19337fbd7dee147f54fa56 unchanged):
- The failure snapshot shows "Employee Id already exists" under the auto-filled Id `0475`. Read-only probes (saved in `evidence/m5/healing/TC-ADM-012-exp033-*`): `0475` belongs to another visitor's employee (empNumber 275); 276–280 (`0476`–`0480`) were created by 13:23:46Z; the form then offered `0481`. The offered Id follows the highest empNumber, so concurrent forms get the same Id.
- Recorded as **EXP-033**, classified **Test data or environment issue** (race on the auto-filled Employee Id); decision **open**. Proposed fix option A, a run-specific Employee Id for R-20, changes approved test data, so it needs **H2**.

**Not fixed, by rule:**
- TC-ADM-144 is the application defect DEF-001; changing the test to pass would hide it. Its classification-only note for run 20261101T131208Z is still awaiting approval.
- TC-ADM-023 is Q-031; only the reviewer can correct the expected result or raise a defect.

**Full run not started:** it was requested after the fixes; held until the reviewer decides on EXP-033 option A (otherwise the same race can block the chain again).

**Reviewer outcome:** Pending: H2 for EXP-033 option A (or rerun without it); Q-031 decision; TC-ADM-144 note; then the full run.

## R5.22: R5.21 decisions applied: EXP-034 (H2), EXP-035, checklist v2; G3 pending (2026-11-01)

**Reviewer decisions (R5.21):** TC-ADM-012 H2 approved conditionally (verify 7 characters first; run-unique Id, not a reusable value; keep TC-ADM-148's Id retrieval and ownership checks; record as an H2 experiment). TC-ADM-023: leave failing, Q-031 open, no expected-result change, no defect. TC-ADM-144: classification-only DEF-001 note if the four criteria are supported. No full run until G3 in the IntelliJ session. No commit or push.

**Done:**
- **Length check first** (non-test, nothing saved): 7 and 10 characters accepted; 11+ → "Should not exceed 10 characters"; candidate `QAFNZC8` free (`evidence/m5/healing/TC-ADM-012-exp034-employee-id-length-*`).
- **EXP-034 applied** (3 files): `tests/data/entities.ts` `employeeIdFor(runId)` (`QA` + run start second since 2026-01-01 in base 36, 7 characters, unique per run until 2027-11); `tests/pages/PimPages.ts` `AddEmployeePage.create(first, last, employeeId)` waits for the auto-fill, types our Id, checks it, then saves; the lifecycle spec passes `employeeIdFor(runId())`. TC-ADM-148 unchanged. `tsc` pass; `--list` 31; unit check 9/9 (`…-employee-id-unit-check.*`). Decision: **applied, verification pending** (G3).
- **EXP-035:** TC-ADM-144 in run 20261101T131208Z matched DEF-001 on all four criteria (`PUT /api/v2/admin/subunits/18` → 422; evidence `TC-ADM-144-exp035-network-20261101T131208Z.txt`). Classification only, no change.
- Run 20261101T131208Z's report regenerated (previous files in `_superseded/20261101T133831Z/`); TC-ADM-012 → EXP-033/034, TC-ADM-144 → EXP-035 / DEF-001. Top-level CSV = that run.
- **D-065** recorded; Q-031 status updated (still open); data plan R-20 documents the Employee Id.
- **Checklist v2** (`docs/m5-g3-full-run-checklist.md`; v1 archived in `docs/archive/`).
- Healing log: 24 entries, no warnings.

**Not done (by instruction):** no full run, no other test change, no commit or push.

**Reviewer outcome:** Pending: review the diff and evidence; G3 in the IntelliJ session.

## R5.23: Final pre-run checks for G3 (checklist v2 §4, 2026-11-01 13:42Z)

**Reviewer instruction:** "Run the final pre-run checks for G3". Nothing executed against the suite; read-only checks only.

| Step | Result |
|---|---|
| 2. Run id / Employee Id | `20261101T134209Z` → `QAFO0Q9` |
| 3. Environment | `executedInIntelliJ: true` (`reports/m5/20261101T134209Z/environment.json`) |
| 4. Code and resources | `tsc` pass; `--list` 31 entries (folders deleted); disk 3.8 GB free; RAM 853 MB of 7.9 GB free. EXP-034 files: `PimPages.ts` 6da7f8f243806400db816620cff4a26c, `entities.ts` 5bc3eab40a80605e8d2c95c5f1dda0df, spec a685a6d9adf27063958758073eb26059 |
| 5. Time | 13:42Z, outside ±30 min of 00:00/12:00 UTC (next reset window opens 23:30Z) |
| 6. Demo script delivery | `app.js` 0.85–2.6 s, `chunk-vendors.js` 0.90–0.99 s |
| Extra (read-only GETs) | `QAFO0Q9` free (unique check valid); 0 `QA_AI_` employees (current and past); 0 `QA_AI_` users |

**Hard blockers:** none. **Reviewer outcome:** awaiting G3.

## R5.24: G3 approved; full run 20261101T134209Z started (2026-11-01)

**Reviewer decision:** "G3 approved" (after the R5.23 pre-run checks). Run started 13:51Z with run id `20261101T134209Z` (Employee Id `QAFO0Q9`), 9 minutes after the checks; script delivery rechecked before the start.

**Reviewer outcome:** run in progress.

## R5.25: Full run 20261101T134209Z executed; demo reset mid-run (2026-11-01)

**Run:** `20261101T134209Z` (G3, R5.24), 13:51–14:00Z, 9.1 min, IntelliJ; Employee Id `QAFO0Q9`. **25 Passed, 3 Failed, 0 Blocked of 28** (31 entries: 27 passed; failed: TC-ADM-023, TC-ADM-144, TC-ADM-148, data-teardown).
- **EXP-034 verified:** TC-ADM-012 passed with the run-specific Employee Id, and TC-AUTH-004, TC-ADM-030, 031, 025 passed after it. EXP-034 → **Accepted** (entry and index updated; run 20261101T131208Z's report regenerated with `--run-only`, previous files in `_superseded/`).
- **TC-ADM-023:** Failed, Q-031 open (unchanged).
- **TC-ADM-144:** Failed; matches DEF-001 on all four criteria (subunit stage; dialog stayed loading; name unchanged; `PUT /api/v2/admin/subunits/19` → 422 at 13:58:28Z). **No note written:** approval is per run; asked.
- **TC-ADM-148 and data-teardown:** **the shared demo was reset at about 14:00Z**, outside the documented 00:00/12:00 windows. TC-ADM-025 passed at 14:00:12Z; TC-ADM-148 then found the login page when opening Add User (14:00:12–14:00:32Z); the teardown's requests all returned 401 (14:00:33Z). Evidence (read-only, after a fresh login via the setup project only): employees 192 (13:24Z) → 95, highest empNumber 280+ → 166, 4 users (`evidence/m5/healing/run-20261101T134209Z-demo-reset-evidence-1402Z.json`). Not classified in the healing log (needs H1); strong environment evidence.

**Cleanup:** verified independently at 14:02Z: 0 `QA_AI_` employees, users, sub units, job titles, employment statuses, job categories, locations; no employee with Id `QAFO0Q9` (`evidence/m5/healing/run-20261101T134209Z-cleanup-check-1402Z.json`). R-20 and the DEF-001 sub unit were removed by the reset, not by the run. **Observation (not changed):** the teardown's `exists()` (tests/support/sweep.ts) treats an unreadable list (401) as "record gone" and untracks it, so `created-records.json` ended empty although nothing was deleted; the final sweep still failed visibly on the 401s.

**Secret scan:** 2 matches of the Admin password, both in TC-ADM-148's raw failure snapshot (`test-results/…/error-context.md` and its copy under `playwright-report/`): the page was the demo login page, which displays the demo credentials. Both folders are git-ignored and not published; the publication scan of `reports/m5/20261101T134209Z/` is clean (33 masked screenshots, 0 withheld).

**Post-run:** handoff 3 of 28; `build-report.mjs` normal mode (top-level CSV = this run; index rebuilt): latest per case **25 Passed, 3 Failed**.

**Slip, no effect:** a stray `cat` without input in one command hung it after the run-only regeneration had finished; the task was stopped, the empty temp file it created (`/tmp/x`) removed, and this entry appended afterwards.

**Reviewer outcome:** Pending: TC-ADM-144 DEF-001 note for this run; H1 (or a rerun of the lifecycle spec) for TC-ADM-148; whether to fix the teardown's 401 handling.

## R5.26: Project structure review; approved documentation and structure changes (2026-11-01)

**Submitted:** a read-only review of the project structure (folders, separation of concerns, naming, code organization, configuration, documentation, scalability) with prioritized recommendations H-1, H-2, M-1 to M-4, L-1 to L-8. Nothing was changed by the review.

**Reviewer decisions:** approved H-1, M-1, M-2, M-4, L-1, L-2, L-7, L-5, L-6 and H-2 partially (only the `tests/.auth/` ignore rule). Deferred L-4 (no changes under `tests/` until M5 is approved) and L-8. Not approved: any commit or push; committing raw M4 evidence, `_superseded/` backups or `.idea/`; any deletion, archiving or retention policy for raw run output (recommendation to be presented first). Rules: no moves, renames or deletions; preserve records, IDs and references; reconcile status figures with the actual run data; keep historical runs separate from the latest result per case. Recorded as D-066.

**Done (VS Code; no test run, the demo not opened, no commit):**
- **Status reconciled first:** run `20261101T134209Z` executed all 28 cases: 25 Passed, 3 Failed (TC-ADM-023, TC-ADM-144, TC-ADM-148). Its `summary.json`, `reports/automation-results.csv` (28 rows, all from this run) and `reports/automation-execution.html` agree with R5.25. All 14 runs record `executedInIntelliJ: true`.
- **H-1:**
  - `docs/progress.md`: the header is now a short snapshot. The earlier header text said "Latest result per case = this run: 20 Passed, 3 Failed, 5 Blocked" next to the correct 25/3; that came from run `20261101T131208Z`. Updated: the milestone tracker (14 runs, EXP-012 to EXP-035), the latest-per-case table (now from `20261101T134209Z`), the runs table (row for `20261101T134209Z`; the TC-ADM-012/EXP-033 detail moved from the header into run `20261101T131208Z`'s row), the healing list (EXP-034 accepted; EXP-035), the screenshot note, the session notes and next steps.
  - `docs/project-plan.md`: status, API (D-021, D-025) and module scope (D-019) updated, with the M0 wording kept. The M4 output is recorded as delivered (`reports/m4/`, index `reports/m4/index.html`, D-042/D-043) instead of the planned `reports/manual-execution.html`. M5 outputs, the records table (both experiment logs, session log, docs index) and risks R-02 and R-06 marked resolved.
  - `CLAUDE.md`: structure table updated (`docs/archive/`, `docs/healing-patches/`, `evidence/m5/healing/`, `reports/mN/`, `tests/` subfolders, `tests/.auth/`, both indexes).
- **M-1:** new `docs/README.md`: documents by stage and state; generated and machine-read files with their producer and reader.
- **M-2:** `CLAUDE.md` (`docs/logs/` row), `docs/project-plan.md` §5, and a pointer section appended at the end of `docs/logs/experiment-log.md` (existing entries unchanged). Other mentions of the experiment log are citations of EXP-001 to EXP-011 or the M0 setup skill's rule, and are still correct.
- **M-4:** `CLAUDE.md` skills section: `generate-qa-report` is used only through the two wrappers and never invoked directly (its description names another project's paths). The skill is unchanged (D-039).
- **L-1, L-2, L-7:** new `scripts/README.md`: each script's milestone, purpose, inputs and outputs, and whether it opens the demo; `scripts/m3/test-cases-source.mjs` described as the test-case catalogue; `test-data/` vs `tests/data/`.
- **L-5:** `.env.example`: the API comment now says the variable is optional and unused, and gives the confirmed API (D-021, D-025). Values not touched.
- **L-6:** `prompts/03-m4-manual-execution-instructions.md` (the M4 instruction) and `prompts/04-m5-automation-and-healing-instructions.md` (the four M5 instructions of 2026-10-30 and 2026-10-31). Both verbatim from the session transcript; all 621 source lines checked present. Notes on later changes are separated from the reviewer's text.
- **H-2 (partial):** `.gitignore` gains `tests/.auth/`. `git check-ignore -v`: before, a renamed file in `tests/.auth/` was not ignored; after, `storageState.admin.json`, a renamed file and the folder are all ignored by the new rule, and `tests/fixtures/index.ts`, `tests/data/entities.ts` and `tests/setup/auth.setup.ts` are not ignored.

**Unchanged:** test code, fixtures, Playwright configuration, test cases, expected results, scope, reports, evidence; no file moved, renamed or deleted.

**Observed, not changed (outside the approved items):**
- `.env.example` has an uncommitted change that fills in the demo username and password (the committed version has them empty), contrary to its own first line.
- The `docs/healing-experiments.md` index row for EXP-033 still reads "Open: awaiting reviewer", although EXP-034 resolved it.
- The `docs/tooling-and-mcp-setup.md` header still shows its M0 review status.

**Reviewer outcome:** Pending review; recommendation on the deferred repository and retention decisions presented separately.

## R5.27: Follow-up findings fixed; repository boundary prepared for the first commit (2026-11-01)

**Reviewer decisions:** `.env.example` credentials cleared; EXP-033 index updated (entry kept); tooling-doc status only if the records support it. Commit `evidence/m4/run/` after a complete secret scan (stop and report any finding); include `reports/m5/*/_superseded/`; include only five `.idea/` files after checking them; never commit, delete, move or archive raw run output while M5 is open. Prepare the boundary and report before any commit; **no commit or push**. Recorded as D-067.

**Done (VS Code; no test run, the demo not opened, no commit):**
- **`.env.example`:** `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD` are empty again; names and comments kept; the credential lines now equal the committed version. `.env` not touched.
- **`docs/healing-experiments.md`:** the EXP-033 index row now says it was resolved by EXP-034 (Accepted, verified in run 20261101T134209Z); the EXP-033 entry, including its original "Open" decision field, is unchanged.
- **`docs/tooling-and-mcp-setup.md`:** Status and Last-updated rows only. Records found: R0.2 (reviewer closed M0 after this resubmission) and D-012 (open items moved to the decision log, not resolved). The new status says the document's M0 review ended with the M0 closure, not with an approval of every item, and that the later skills table and M5 section were not part of that review.
- **`.gitignore`:** `.idea/` allowlist (`.idea/*` plus five exceptions) replaces the two `.idea` lines. `git check-ignore`: `.env`, `.env.local`, `tests/.auth/` (any file), `test-results/`, `playwright-report/`, `evidence/playwright-mcp/`, `node_modules/`, `.idea/workspace.xml`, `.idea/shelf/`, any other `.idea` file, `.claude/settings.local.json` and the two unredacted original screenshots are ignored; the five `.idea` files, `.env.example`, `evidence/m4/run/`, the `_superseded/` backups and the redacted screenshots are included.
- **`.idea` files checked:** no credentials; paths use `$PROJECT_DIR$`/`$MODULE_DIR$`. `misc.xml` names the local JDK `corretto-22` (language level 22).
- **Proposed first commit:** 8,868 files, 39.6 MB (8,853 new, 15 modified, 0 deleted); largest file 288 KB; none over 1 MB.
- **Secret scan of all 8,675 proposed text files** (patterns: generated passwords, session cookies, unredacted credentials-panel text, JSON password fields, Authorization/Cookie headers, JWT, Postman/GitHub/npm/AWS keys, private keys, credential env assignments, CSRF tokens, IDE auth tokens, user-home paths, e-mail addresses), plus a hash-based search for the demo Admin password in any context. `.env` was not read: loading it from an ad-hoc script was refused by the permission classifier, so the password was identified by its SHA-256 prefix (the public demo password) instead of by comparison with `.env`.
- **Images:** all 193 proposed images pixel-checked (`scripts/m5/screenshot-check.mjs`) and inspected visually on contact sheets; no embedded base64 images in reports.

**Findings (commit blocked until resolved):**
1. **`docs/logs/decision-log.md` line 114 (D-058)** contains the demo Admin password, quoting the login-page panel format. Only file with it; the existing commit is clean (237 text files checked).
2. **`evidence/m4/probe-checkbox|probe-country|probe-currency|probe-fixes|probe-select|probe-tree/00-run-summary.json`, line 2:** the plan path includes the local Windows user name (`C:/Users/<user>/AppData/Local/Temp/claude/…`).

**Checked, not sensitive:** the username "Admin" (also the role name and a test value), typed validation inputs in `evidence/m2/02-admin-validation/`, invalid passwords sent in negative API cases for `QA_AI_1030a_pw1–4` in the M4 reports, message texts such as "Confirm Password: Required", redaction regexes in scripts, demo e-mail addresses (@orangehrm.com, @mail.com). Two images flagged by the pixel check (`nosession-users.redacted.png`, `TC-AUTH-002_admin-logs-out_PASS.redacted.png`) are false positives: their panel shows the "[demo credentials redacted]" label. All 12 login-page images show the mask. Two empty files (`reports/m4/crashed-20261030-140037_…jsonl/.md`) are expected (crashed run, README alongside).

**Reviewer outcome:** Pending: decisions on findings 1 and 2; then commit approval.

## R5.28: Scan findings redacted; first M2–M5 commit approved (2026-11-01)

**Reviewer decisions:** "I approve the commit", with the open R5.27 findings resolved first: "Redact both, then commit".

**Done:**
- **Redaction-only edits** (the only exceptions to "never edit the history", both for secrets or personal data):
  - `docs/logs/decision-log.md` D-058 (line 114): the demo Admin password in the quoted login-panel format is replaced with `<REDACTED>`. Found by its SHA-256 prefix; the value was never typed or printed. Nothing else in the entry changed.
  - `evidence/m4/probe-{checkbox,country,currency,fixes,select,tree}/00-run-summary.json`, line 2: the Windows user name in the plan path is replaced with `<user>`. The JSON stays valid; nothing else changed.
- **Before the commit:** `git status --ignored` and the full R5.27 scan (patterns, hash search for the Admin password, user-home paths) re-run over every proposed file; result in the commit report.

**Reviewer outcome:** Commit approved (local only; no push).

## R5.29: M5 approved (2026-11-01)

**Reviewer decision:** "M5 is approved". Recorded as D-068.

**State at approval:** 28 UI cases automated; latest result per case **25 Passed, 3 Failed** (run `20261101T134209Z`: TC-ADM-023 Q-031; TC-ADM-144 DEF-001 criteria matched, note pending; TC-ADM-148 demo reset, not yet classified); 14 runs; healing EXP-012 to EXP-035; work committed locally as `a0ff90b` on branch `m2-m5-qa-work`.

**Carried forward, unchanged:** the open items listed in D-068. They were not decided by the approval.

**Done:** `docs/progress.md` (milestone tracker, header, waiting items) and `docs/project-plan.md` status updated. No test run, no code change, no file deleted, moved or archived, no commit.

**Presented:** the raw run-output cleanup proposal (D-067) and the L-4 proposal (D-066), both for decision. M6 not started.

**Reviewer outcome:** Pending: the two proposals; M6 start.

## R5.30: Pushed to GitHub (2026-11-01)

**Reviewer instruction:** "Push to this repo https://github.com/HASHEM-99/OrangeHRM_Workflow.git".

**Done:**
- The repository was checked before pushing: it existed and was empty (no refs), and it is private (the public API answers 404; access works with the stored credentials).
- Remote `origin` added. `master` (`6662575`, M0/M1) was pushed first, so it is GitHub's default branch, then `m2-m5-qa-work` (`a0ff90b`, M2–M5). `git ls-remote` matches the local commits. Q-014 (git remote) is resolved.
- Not pushed: the uncommitted approval records (R5.29, D-068, `progress.md`, `project-plan.md`) and this entry. `master` was not fast-forwarded. Nothing else changed.

**Reviewer outcome:** Pending: commit and push of the remaining doc changes; fast-forward of `master`.

## R5.31: Cleanup, L-4 and M5 summary decisions; M6 start (2026-11-01)

**Reviewer decisions:** "keep A, B and C as they are"; "for L-4 no more automation is planned"; "i want a written summary for M5"; "then approve M5 and start at M6". Recorded as D-069.

**Done:**
- Raw run output: nothing changed (all three groups kept).
- L-4 dropped. Following the R5.29 recommendation for the no-further-runs case, the teardown's 401 handling is documented as a known limitation, not fixed.
- New `docs/m5-automation-summary.md`, generated from the records: final results; 28-case traceability table built from `reports/automation-results.csv` and the spec files; the 14 runs; 24 healing experiments by outcome; design; data and cleanup; open items and known limitations; lessons. Linked from `docs/README.md`.
- M5 approval confirmed (D-068). M6 started: R6.0.

**Reviewer outcome:** Decisions applied.

## R6.0: M6 start (2026-11-01)

**Reviewer instruction:** "start at M6" (R5.31). Brief, Milestone 6: consolidate the results into a final QA summary, check that the PRD, exploration findings, test cases, execution results, defects and automation reports are consistent, create an Excel workbook of how each milestone was implemented (inputs, activities, tools, outputs, review status, evidence) and an HTML flowchart or sequence diagram of the reusable workflow. Outputs: `reports/implementation-summary.xlsx`, `reports/workflow-diagram.html`, `reports/final-qa-report.html`, `docs/final-summary.md`, and a separate final-reporting skill.

**Reviewer outcome:** In progress.

## R6.1: M6 started: skill, consistency check, plan (2026-11-01)

**Submitted for gate F1:**
- **Skill:** `.claude/skills/qa-final-reporting/SKILL.md` (template format; check, plan, build and verify steps; no application interaction; results never changed).
- **Consistency check (read-only):** `scripts/m6/consistency-check.mjs` plus the builders' `--check` modes; evidence `evidence/m6/consistency-check-20261101.txt`. 18 checks OK; 1 DIFF, which is a pending decision rather than an inconsistency: TC-ADM-144 has no DEF-001 in the M5 CSV until the run `20261101T134209Z` note is approved. An earlier draft of that evidence file was invalid: a lost regex escape made the requirement-ID check trivially true. It was found, fixed, sanity-tested (positive and negative sample) and regenerated before submission.
- **Plan:** `docs/m6-final-reporting-plan.md` v0.1: four deliverables built by scripts from one data model; verification; decisions D1–D7 (plan; workbook tooling without a new dependency; TC-ADM-144 DEF-001 note; TC-ADM-148 environment note under H1; Q-031; DEF-001 source detail; recording M4's TC-ADM-023 false pass).
- **Updated:** `CLAUDE.md` (M6 skill Created), `docs/progress.md`, `docs/README.md`, `scripts/README.md`.

No deliverable built, no test run, no commit.

**Reviewer outcome:** Pending F1.

## R6.2: F1 round 1: classification and documentation decisions applied; plan v0.2 (2026-11-01)

**Reviewer decisions:** D1 conditional (review the plan contents before final F1; no deliverable generation yet); D2 workbook = summary of how each milestone was implemented; D3, D4, D6, D7 approved; D5 Q-031 stays open. Additional requirement: an HTML flowchart or sequence diagram of how the reusable solution of each milestone works. Recorded as D-070.

**Done (VS Code; no test run, the demo not opened, no test-code change, no commit):**
- **D3:** before writing, all four DEF-001 criteria were checked against run `20261101T134209Z`'s own evidence:
  - results.json: the `subunit` step fails after its "after create" checks, with the dialog-loading message; stored name "QA_AI_1101a_Unit"
  - trace: `PUT /api/v2/admin/subunits/19` → 422 at 13:58:28Z; the bodies weren't recorded
  - New EXP-036 (classification only), evidence `evidence/m5/healing/TC-ADM-144-exp036-network-20261101T134209Z.txt`; the trace extract was deleted.
- **D4:** evidence checked:
  - the error-context page was the login page
  - the teardown read 401 on every list
  - the reset evidence: 192 → 95 employees, highest empNumber 280 → 166
  - New EXP-037 (environment, classification only, H1, no rerun, stays Failed); evidence `evidence/m5/healing/TC-ADM-148-exp037-failure-summary-20261101T134209Z.txt`.
  - D-053 restricts only test execution and healing reruns to IntelliJ, so classification-only notes were written here, as with EXP-035.
- **Run `20261101T134209Z` report regenerated** (normal mode; the newest run, so it also writes the top-level CSV and the index).
  - Previous files are in `reports/m5/20261101T134209Z/_superseded/20261101T155616Z/`, including the previous index.
  - results.json checksum unchanged. All 28 statuses unchanged (25 Passed, 3 Failed).
  - TC-ADM-144 → DEF-001 / EXP-036; TC-ADM-148 → environment / EXP-037; TC-ADM-023 → Q-031.
  - Publication scan clean. `secret-scan.mjs`: the same 2 raw, git-ignored matches as R5.25 (the login-page snapshot); none in the published folder.
- **Consistency check:** 19 of 19 OK (`evidence/m6/consistency-check-20261101-after-r6.2.txt`; the earlier file is kept). The check's detail text no longer says "pending" once the defect is present.
- **D6:** `docs/defects.md`: dated addendum with the v5.9 source path (files and line ranges), a clarification of the earlier "for update" bullet, and the later M5 reproductions. Earlier text and status unchanged.
- **D7:** `reports/manual-execution-results.csv`: only the Notes cells of TC-ADM-023 and TC-ADM-110 changed (diff: exactly those 2 lines; M4 counts unchanged). Addendum §6 in `docs/m4-execution-summary.md`. The M4 renderings and index were not regenerated.
- **M5 summary** updated from the records: 26 experiments, EXP-036/037, D6/D7 done.
- **Plan v0.2:** `docs/m6-final-reporting-plan.md` (v0.1 archived). It covers deliverables and filenames, sources, scripts, consistency, attribution, status vocabulary, the per-milestone flowcharts, and the remaining F1 points F1-1 to F1-5.

**Slip, reported:** one shell check (a grep for credentials in the new EXP-037 evidence file) put the public demo password literally into the command line shown in the session. It wasn't written to any file; later checks use the hash only.

**Reviewer outcome:** Pending final F1.

## R6.3: F1 approved; final deliverables generated and verified (2026-11-01)

**Reviewer decisions:** F1-1 plan v0.2 approved; F1-2 workbook with Node.js built-in modules only (stop and report if not reliable; no dependency); F1-3 all supporting sheets, Milestone Summary first; F1-4 flowcharts for every milestone plus sequence diagrams for M4 and M5; F1-5 attribution "Reviewer (HASHEM)". Output folder `deliverables/final-submission/`. Keep figures, results, classifications, statuses and contributions consistent; separate completed from pending and unverified work; no invented achievements; historical results unchanged; no tests, no commit or push. Recorded as D-071.

**Done (VS Code; no test run, the demo not opened, no commit or push):**
- **Before generation, D3–D7 re-verified against the records (12 checks, all OK):**
  - EXP-036 and EXP-037 entries and their evidence
  - the run's statuses (25 Passed, 3 Failed)
  - Q-031 open, with TC-ADM-023's expected result unchanged
  - the DEF-001 addendum, with the original status line intact
  - the M4 notes, with statuses still Passed
  - no change under `tests/` since `a0ff90b`; consistency check 0 DIFF
- **Scripts** (`scripts/m6/`):
  - `xlsx.mjs`: Office Open XML writer and reader on Node's built-in `zlib`; no dependency installed
  - `content.mjs`: curated narrative, every statement citing a record
  - `collect.mjs`: one data model, `reports/m6/model.json`
  - `common.mjs`: shared facts and wording
  - `build-final-summary.mjs`, `build-final-report.mjs`, `build-workbook.mjs`, `build-diagram.mjs`
  - `verify.mjs`, `build-all.mjs`
- **Feasibility check before building:** a probe workbook written by the built-in writer opened in Excel 16 (read-only): sheets, order, frozen header and a 5,000-character cell intact.
- **Deliverables** (`deliverables/final-submission/`): `final-summary.md`, `final-qa-report.html`, `implementation-summary.xlsx` (Milestone Summary, Milestone Steps, Deliverables, Test Results, Defects and Open Items, Decisions, About) and `workflow-diagram.html` (Part A end to end, Part B one flowchart per milestone, Part C sequence diagrams M4 and M5).
- **Verification** (`evidence/m6/verification-20261101.txt`):
  - the workbook read back cell by cell against the model; Excel 16 opened it read-only with the expected names, order and sizes
  - figures, per-case statuses, milestone statuses and the three M5 failure classifications identical across all four deliverables, which share one model fingerprint
  - every link and anchor resolves
  - rendering in headless Chromium: no console errors, no external requests, no text overflow, no horizontal scroll at 1280 or 390 px (screenshots in `evidence/m6/`)
  - secret scan clean; consistency check 0 DIFF
  - historical statuses unchanged since `a0ff90b`: all 149 M4 rows and all 14 runs
  - **Negative test:** one per-case status deliberately changed in the generated report made verification fail (1 of 28); the report was then rebuilt.
- **Record inconsistencies, reported rather than edited:** the decision log still lists Q-014 (remote added, R5.30), M-3 (resolved, R5.3) and Q-032's "reported Failed" text (TC-NAV-002 passes since EXP-025) as open. The deliverables show each with its later record.
- `docs/progress.md`: the M5 tracker row notes EXP-036/037 were added in M6; the M6 row and the header are updated.

**Reviewer outcome:** Pending final sign-off (F2).

## R6.4: Three stale decision-log entries updated (2026-11-01)

**Reviewer instruction:** update Q-014 (Resolved, R5.30), M-3 (Resolved, R5.3) and Q-032 (automation issue Resolved, EXP-025). Keep Q-032's product question open. Preserve the original records; update only the decision log and directly dependent indexes or status summaries.

**Verified against the records before editing:**
- **Q-014:** R5.30 added remote `origin` and pushed `master` and `m2-m5-qa-work`, and states "Q-014 (git remote) is resolved".
- **M-3:** R5.3 submitted the IntelliJ connection and M-3 evidence and approved G3; all 14 M5 runs record `executedInIntelliJ: true`.
- **Q-032:** EXP-025 is Accepted. Its outside click on the breadcrumb closes each menu, and TC-NAV-002 Passed in run `20261101T091932Z` (R5.8). R5.8 states that Q-032 "stays open as a product question only"; that question is tracked inside Q-032 itself, and `docs/m5-open-questions.json` already says "Open (product question only; automation verified)" (unchanged).

**Done:**
- `docs/logs/decision-log.md`: only the three Status cells changed. Each now starts with the resolution and its reference; the original status text follows unchanged after "Original status:". Other columns and lines are unchanged (diff: 3 lines).
- **Dependent updates:**
  - `scripts/m6/collect.mjs`: open items now also include an explicit "Product question: Open", so Q-032 stays listed. The temporary "Later record" notes were removed, because the log now records the resolutions.
  - `build-final-summary.mjs` and `build-final-report.mjs`: the "Later record" explanation is printed only when such items exist.
  - `docs/progress.md`: the F2 row and the "Still open" row.
- **The M6 deliverables were regenerated and re-verified** (`node scripts/m6/build-all.mjs`): open questions and manual actions 16 → 14 (Q-014, M-3 resolved; Q-032 still listed for its product question).

No test result, test case, application code or execution evidence changed. No test run, the demo not opened, no commit or push.

**Reviewer outcome:** Pending (F2 still pending).

## R6.5: qa-project-setup skill deleted (2026-11-01)

**Reviewer instruction:** "Delete the qa project setup skill". Recorded as D-072.

**Done:** checked first: one file, `SKILL.md` (6,497 bytes), committed in `6662575`, no uncommitted changes. Deleted `.claude/skills/qa-project-setup/`. Restore with `git checkout 6662575 -- .claude/skills/qa-project-setup`.

**Not changed (pending the reviewer's decision):**
- references in `CLAUDE.md` (skills table), `docs/project-plan.md`, `docs/tooling-and-mcp-setup.md`, `docs/m6-final-reporting-plan.md` and `scripts/m6/content.mjs`/`collect.mjs`
- the generated M6 deliverables, which still describe the skill as present

**Reviewer outcome:** Pending.

## R6.6: Folder restructure by milestone (2026-11-01)

**Reviewer instruction:** "Put the notes of the references of the qa-prd-generation in PRD Skill.md itself / Restructure all Milestones with folders / Change the name the archive folder to history / Change the name the tests folder to automation / Restructure all project make Folder for every stage (Milestone) artifacts". Recorded as D-073.

**Reviewer choices (asked before moving anything):** top-level milestone folders with a `project/` folder for shared records; `automation/` inside `m5-automation/`; old paths in records kept as written, with a path map.

**Done:**
- `qa-prd-generation`: the reviewer's writing rules are now in `SKILL.md` verbatim; `references/writing-rules.md` and the folder removed; `qa-deep-exploration` checklist points to the new place.
- 86 moves (plain renames, nothing staged): see `project/history/path-map-2026-11-01.md`. `docs/archive/` → `project/history/`, `tests/` → `m5-automation/automation/`, `evidence/playwright-mcp/` → `.playwright-mcp/`. Empty placeholders `api/.gitkeep` and `reports/.gitkeep` removed.
- Path references updated in 340 files in the main pass, plus 53 in a second pass for paths directly followed by a period or an HTML tag (CLAUDE.md, skills, docs, scripts, configs, `.gitignore`, `.mcp.json`, generated reports and deliverables). Not changed: logs, `history/`, `m5-automation/docs/healing-experiments.md`, `prompts/`, evidence, healing patches, the vendored `generate-qa-report`.
- Hand fixes for depth-dependent paths: `build-test-cases.mjs` root, `m6 common.mjs` link root, `playwright.config.ts` `testDir`, `mcp-run.mjs` default output, `m4`/`m5` `build-index.mjs` links, `consistency-check.mjs` import. `verify.mjs`: reads commit `a0ff90b` under the old paths; its "tests unchanged" check now compares each file with its `a0ff90b` version after the D-073 path renames only; a second run on one day no longer overwrites the verification file. The R6.3 render screenshots kept as `*-render-before-d073.png`.
- Indexes rewritten: `CLAUDE.md` structure, `project/README.md`, `project/scripts/README.md`, `project/project-plan.md` §5.

**Checks:** `build-rtm.mjs --check` OK; `build-test-cases.mjs --check` OK; `tsc --noEmit` OK; `playwright test --list` 31 tests in 11 files (unchanged); automation code identical to `a0ff90b` apart from path strings; link check: no file has more broken links than before (the only new one, the path map, was then written); M5 index regenerated from the moved scripts is identical to the rewritten one apart from the timestamp. Backup of the tree before the move kept outside the project.

**Blocked, not caused by the restructure:** the M6 rebuild (`build-all.mjs`) stops at the consistency check: 2 DIFF (Valid in Scope = Yes 115 vs 113; M5 selection rule gives 32 vs 28). Cause: the working-copy test case CSV was changed at 20:59 today, before this session (identical in the pre-move backup): a prompt text (the `qa-test-design-standard` instructions, 8,274 characters) is pasted into TC-AUTH-004's steps, the file was re-saved with LF line endings, and 65 cells differ from what `build-test-cases.mjs` generates. Not changed (reviewer columns are the reviewer's). The deliverables' `.md`/`.html` links were updated in place; `implementation-summary.xlsx` still shows the old paths until the rebuild.

No test run, the demo not opened, no commit or push.

**Reviewer outcome:** Pending.
