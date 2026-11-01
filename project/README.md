# Project Index

| | |
|---|---|
| Purpose | Navigation only: what each document is, which stage produced it, and which files scripts read or generate. It adds no decisions. |
| Created | 2026-11-01 (R5.26); reorganized by milestone folder 2026-11-01 (D-073) |
| Maintained | Update this index when a document is added, versioned or moved to `history/`, at the latest at each milestone close. |

**Layout (D-073).** Each milestone has its own folder at the project root, and this `project/` folder holds what spans milestones. Inside a milestone folder the subfolders are always named the same way: `docs/`, `evidence/`, `reports/`, `scripts/`, `plans/`, `prompts/`. Superseded versions go to [`history/`](history/) with a version suffix.

**Old paths.** The logs, `history/`, the healing log, the saved prompts and the captured evidence are historical records and still show the paths from before the restructure. [`history/path-map-2026-11-01.md`](history/path-map-2026-11-01.md) translates every old path to its new location.

| Folder | Milestone |
|---|---|
| [`../m0-project-setup/`](../m0-project-setup/) | M0 Project setup |
| [`../m1-exploration-prd/`](../m1-exploration-prd/) | M1 Exploration and PRD |
| [`../m2-deep-exploration/`](../m2-deep-exploration/) | M2 Detailed exploration (Admin) |
| [`../m3-test-design/`](../m3-test-design/) | M3 Test design and review |
| [`../m4-manual-execution/`](../m4-manual-execution/) | M4 Manual execution |
| [`../m5-automation/`](../m5-automation/) | M5 Automation and healing |
| [`../m6-final-reporting/`](../m6-final-reporting/) | M6 Final reporting |

## 1. Start here

| File | What it is |
|---|---|
| [`progress.md`](progress.md) | **Current state.** Milestone, latest results, what's waiting on the reviewer, next steps. Read first in every session. |
| [`project-plan.md`](project-plan.md) | Milestones M0–M6: inputs, outputs, skills, gates; review process; records; risks |
| [`../CLAUDE.md`](../CLAUDE.md) | Project instructions: rules, structure, conventions, tools, skills |

## 2. Records (append-only; never rewrite or renumber)

| File | IDs | Contents |
|---|---|---|
| [`logs/decision-log.md`](logs/decision-log.md) | `D-NNN`, `Q-NNN` | Approved decisions and open questions. Check before changing any earlier decision. |
| [`logs/review-log.md`](logs/review-log.md) | `R<milestone>.<n>` | Every review round: what was submitted, the reviewer's words, the outcome |
| [`logs/experiment-log.md`](logs/experiment-log.md) | EXP-001 to EXP-011 | Tool trials and investigations in M0–M4 |
| [`healing-experiments.md`](../m5-automation/docs/healing-experiments.md) | EXP-012 onward | M5 healing experiments, with an index table at the top. **Read by `m5-automation/scripts/`** |
| [`logs/session-log.md`](logs/session-log.md) | — | Curated record of session 1 (M0–M1). Later sessions are traced through the review log and `progress.md`. |
| [`defects.md`](defects.md) | `DEF-NNN` | Defect register, M4 onward. Living: DEF-001 open |

## 3. Documents by milestone

| Stage | File | What it is | State |
|---|---|---|---|
| M0 | [`tooling-and-mcp-setup.md`](../m0-project-setup/docs/tooling-and-mcp-setup.md) | Tools, MCP servers, IDE setup and how to re-verify them | M0 deliverable; M0 closed (D-012). Its header still shows the M0 review status. |
| M1 | [`application-inventory.md`](../m1-exploration-prd/docs/application-inventory.md) | Modules, pages and roles of the demo, from M1 exploration | M1 deliverable |
| M1–M2 | [`PRD.md`](../m1-exploration-prd/docs/PRD.md) | Requirements (`REQ-`, `NFR-`) | v0.2, Admin-only scope (D-019) |
| M1–M2 | [`test-scope-proposal.md`](../m1-exploration-prd/docs/test-scope-proposal.md) | Proposed UI and API test scope | v0.2 (replaces v0.1) |
| M1–M2 | [`requirements-traceability.md`](../m1-exploration-prd/docs/requirements-traceability.md) | Requirement → scope status | **Generated** (see §4) |
| M2 | [`exploration-findings.md`](../m2-deep-exploration/docs/exploration-findings.md) | Findings F-01 to F-19 | M2 deliverable |
| M2 | [`api-endpoint-inventory.md`](../m2-deep-exploration/docs/api-endpoint-inventory.md) | API-01 to API-34; why `api.orangehrm.com` isn't used (§1.3) | M2 deliverable |
| M2 | [`admin-dependency-map.md`](../m2-deep-exploration/docs/admin-dependency-map.md) | DEP-01 to DEP-36, regression risks RR-01 to RR-14 | M2 deliverable |
| M2 | [`test-data-proposal.md`](../m2-deep-exploration/docs/test-data-proposal.md) | Data options D1–D8 (nothing created) | Proposal (D-020). `test-data-plan.md` replaces its §3–§4; its §2 rules still apply |
| M2 | [`rtm-scope.json`](../m2-deep-exploration/docs/rtm-scope.json) | Scope decision per requirement | Machine-read (see §4) |
| M2 | [`api-examples/`](../m2-deep-exploration/api-examples/) | 16 sanitized GET examples | M2 deliverable |
| M3 | [`test-design-standards.md`](../m3-test-design/docs/test-design-standards.md) | The project's test design rules | v1.0 |
| M3 | [`test-case-review.md`](../m3-test-design/docs/test-case-review.md) | Review of the test suite | v1.2 |
| M3 | [`needs-review-decision-brief.md`](../m3-test-design/docs/needs-review-decision-brief.md) | Brief on cases marked Valid in Scope = Needs Review | M3 decision input |
| M2–M3 | [`test-data-plan.md`](../m3-test-design/docs/test-data-plan.md) | Approved data plan items A1–A11 (D-031); A12 not approved | v1.0 plus addendum; used by M4 and M5 |
| M3 | [`traceability-matrix.md`](../m3-test-design/docs/traceability-matrix.md) | Requirements → test cases, with the M4 execution results | **Generated** (see §4) |
| M3 | [`test-data/test-cases.csv`](../m3-test-design/test-data/test-cases.csv) | **The test cases**, with the reviewer's columns | **Generated** (see §4) |
| M4 | [`m4-execution-summary.md`](../m4-manual-execution/docs/m4-execution-summary.md) | M4 results and run history | M4 deliverable (R4.2) |
| M4 | [`reports/index.html`](../m4-manual-execution/reports/index.html) | Index of all M4 runs and final results; one report per run alongside it | M4 deliverable (D-043) |
| M4 | [`reports/manual-execution-results.csv`](../m4-manual-execution/reports/manual-execution-results.csv) | Final M4 result per case | M4 deliverable |
| M5 | [`m5-automation-summary.md`](../m5-automation/docs/m5-automation-summary.md) | **Start here for M5:** results, traceability, runs, healing, design, open items | M5 deliverable (R5.31) |
| M5 | [`m5-automation-plan.md`](../m5-automation/docs/m5-automation-plan.md) | Automation design, data, execution and reporting plan | v0.3 (v0.1, v0.2 in `history/`) |
| M5 | [`m5-automation-selection.md`](../m5-automation/docs/m5-automation-selection.md) | The selected cases | **Generated** (see §4) |
| M5 | [`m5-g3-full-run-checklist.md`](../m5-automation/docs/m5-g3-full-run-checklist.md) | Checklist for a full 28-case run | **Current**: v2 (v1 in `history/`) |
| M5 | [`m5-g3-run-checklist.md`](../m5-automation/docs/m5-g3-run-checklist.md) | Checklist of the first automated run | Record of run `20261031T173300Z`; not used for new runs |
| M5 | [`healing-process.md`](../m5-automation/docs/healing-process.md) | Project rules for healing (H1/H2) | v1.0 |
| M5 | [`healing-experiments.md`](../m5-automation/docs/healing-experiments.md) | Healing log | See §2 |
| M5 | [`m5-open-questions.json`](../m5-automation/docs/m5-open-questions.json) | Open review questions on failed cases (D-062) | **Read by `m5-automation/scripts/`** |
| M5 | [`healing-patches/`](../m5-automation/healing-patches/) | Healing changes as diff/patch files for review (EXP-026, EXP-034) | Reference copies with the pre-restructure `tests/` paths; the code is in `m5-automation/automation/` |
| M5 | [`automation/`](../m5-automation/automation/) | Playwright + TypeScript suite (was `tests/`) | M5 deliverable |
| M5 | [`reports/automation-execution.html`](../m5-automation/reports/automation-execution.html) | Index of all runs plus the latest result per case; one folder per run alongside it | M5 deliverable |
| M6 | [`m6-final-reporting-plan.md`](../m6-final-reporting/docs/m6-final-reporting-plan.md) | M6 deliverables, sources, checks and the F1 decisions | v0.2, approved (D-071) |
| M6 | [`deliverables/final-submission/`](../m6-final-reporting/deliverables/final-submission/) | **Final deliverables:** `final-summary.md`, `final-qa-report.html`, `implementation-summary.xlsx`, `workflow-diagram.html` (generated by `m6-final-reporting/scripts/build-all.mjs`) | Awaiting F2 |

Each milestone folder also has its `evidence/`, and where they exist its `prompts/` (the saved prompt for that milestone, verbatim) and `plans/` (read-only exploration plans for `project/scripts/mcp-run.mjs`).

## 4. Generated and machine-read files

Edit the source, not the output. Files read by scripts keep their location and format.

| File | Produced by | Read by |
|---|---|---|
| `requirements-traceability.md` | `node m2-deep-exploration/scripts/build-rtm.mjs` from `PRD.md` + `rtm-scope.json` | — |
| `rtm-scope.json` | Created once by `m2-deep-exploration/scripts/gen-rtm-scope-v02.mjs`; since then edited by hand after reviewer decisions | `m2-deep-exploration/scripts/build-rtm.mjs`, `m3-test-design/scripts/build-test-cases.mjs` |
| `traceability-matrix.md`, `test-cases.csv` | `node m3-test-design/scripts/build-test-cases.mjs` from `m3-test-design/scripts/test-cases-source.mjs` | `m5-automation/scripts/select-cases.mjs`, `m6-final-reporting/scripts/` |
| `m5-automation-selection.md` | `node m5-automation/scripts/select-cases.mjs` | Reviewer (G1) |
| `healing-experiments.md` | By hand, through the `qa-automation-healing` skill | `m5-automation/scripts/lib.mjs` (headings and fields parsed for the reports) |
| `m5-open-questions.json` | By hand, after reviewer decisions | `m5-automation/scripts/lib.mjs` |
| `defects.md` | By hand | `m5-automation/scripts/build-report.mjs` (parses the `## DEF-NNN: title` headings), `build-index.mjs` (links to it) |

## 5. Other folders in `project/`

| Folder | Contents |
|---|---|
| [`history/`](history/) | Superseded versions (was `docs/archive/`): M5 plan v0.1 and v0.2, the 37-case selection, full-run checklist v1, M6 plan v0.1, the first `qa-playwright-automation` skill; the restructure path map |
| [`templates/`](templates/) | `skill-template.md` for new skills |
| [`scripts/`](scripts/) | Shared utilities. **Every script in the project is indexed in [`scripts/README.md`](scripts/README.md).** |
