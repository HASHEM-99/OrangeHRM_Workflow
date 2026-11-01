# Documentation Index

| | |
|---|---|
| Purpose | Navigation only: what each document is, which stage produced it, and which files scripts read or generate. It adds no decisions. |
| Created | 2026-11-01 (R5.26) |
| Maintained | Update this index when a document is added, versioned or archived, at the latest at each milestone close. |

**Files are not moved or renamed.** The logs, skills and scripts refer to them by path, and the logs are historical records. Superseded versions go to `archive/` with a version suffix.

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
| [`healing-experiments.md`](healing-experiments.md) | EXP-012 onward | M5 healing experiments, with an index table at the top. **Read by `scripts/m5/`** |
| [`logs/session-log.md`](logs/session-log.md) | — | Curated record of session 1 (M0–M1). Later sessions are traced through the review log and `progress.md`. |

## 3. Documents by stage

| Stage | File | What it is | State |
|---|---|---|---|
| M0 | [`tooling-and-mcp-setup.md`](tooling-and-mcp-setup.md) | Tools, MCP servers, IDE setup and how to re-verify them | M0 deliverable; M0 closed (D-012). Its header still shows the M0 review status. |
| M1 | [`application-inventory.md`](application-inventory.md) | Modules, pages and roles of the demo, from M1 exploration | M1 deliverable |
| M1–M2 | [`PRD.md`](PRD.md) | Requirements (`REQ-`, `NFR-`) | v0.2, Admin-only scope (D-019) |
| M2 | [`exploration-findings.md`](exploration-findings.md) | Findings F-01 to F-19 | M2 deliverable |
| M2 | [`api-endpoint-inventory.md`](api-endpoint-inventory.md) | API-01 to API-34; why `api.orangehrm.com` isn't used (§1.3) | M2 deliverable |
| M2 | [`admin-dependency-map.md`](admin-dependency-map.md) | DEP-01 to DEP-36, regression risks RR-01 to RR-14 | M2 deliverable |
| M2 | [`test-scope-proposal.md`](test-scope-proposal.md) | Proposed UI and API test scope | v0.2 (replaces v0.1) |
| M2 | [`test-data-proposal.md`](test-data-proposal.md) | Data options D1–D8 (nothing created) | Proposal (D-020). `test-data-plan.md` replaces its §3–§4; its §2 rules still apply |
| M2 | [`requirements-traceability.md`](requirements-traceability.md) | Requirement → scope status | **Generated** (see §4) |
| M3 | [`test-design-standards.md`](test-design-standards.md) | The project's test design rules | v1.0 |
| M3 | [`test-case-review.md`](test-case-review.md) | Review of the test suite | v1.2 |
| M3 | [`needs-review-decision-brief.md`](needs-review-decision-brief.md) | Brief on cases marked Valid in Scope = Needs Review | M3 decision input |
| M2–M3 | [`test-data-plan.md`](test-data-plan.md) | Approved data plan items A1–A11 (D-031); A12 not approved | v1.0 plus addendum; used by M4 and M5 |
| M3 | [`traceability-matrix.md`](traceability-matrix.md) | Requirements → test cases, with the M4 execution results | **Generated** (see §4) |
| M4 | [`m4-execution-summary.md`](m4-execution-summary.md) | M4 results and run history | M4 deliverable (R4.2) |
| M4– | [`defects.md`](defects.md) | Defects (`DEF-NNN`) | Living: DEF-001 open |
| M5 | [`m5-automation-plan.md`](m5-automation-plan.md) | Automation design, data, execution and reporting plan | v0.3 (v0.1, v0.2 in `archive/`) |
| M5 | [`m5-automation-selection.md`](m5-automation-selection.md) | The selected cases | **Generated** (see §4) |
| M5 | [`m5-g3-full-run-checklist.md`](m5-g3-full-run-checklist.md) | Checklist for a full 28-case run | **Current**: v2 (v1 in `archive/`) |
| M5 | [`m5-g3-run-checklist.md`](m5-g3-run-checklist.md) | Checklist of the first automated run | Record of run `20261031T173300Z`; not used for new runs |
| M5 | [`healing-process.md`](healing-process.md) | Project rules for healing (H1/H2) | v1.0 |
| M5 | [`healing-experiments.md`](healing-experiments.md) | Healing log | See §2 |
| M5 | [`m5-open-questions.json`](m5-open-questions.json) | Open review questions on failed cases (D-062) | **Read by `scripts/m5/`** |
| M5 | [`healing-patches/`](healing-patches/) | Healing changes as diff/patch files for review (EXP-026, EXP-034) | Reference copies; the code is in `tests/` |

## 4. Generated and machine-read files

Edit the source, not the output. Files read by scripts keep their location and format.

| File | Produced by | Read by |
|---|---|---|
| `requirements-traceability.md` | `node scripts/build-rtm.mjs` from `PRD.md` + `rtm-scope.json` | — |
| `rtm-scope.json` | Created once by `scripts/gen-rtm-scope-v02.mjs`; since then edited by hand after reviewer decisions | `scripts/build-rtm.mjs`, `scripts/build-test-cases.mjs` |
| `traceability-matrix.md` | `node scripts/build-test-cases.mjs` from `scripts/m3/test-cases-source.mjs` (also writes `test-data/test-cases.csv`) | — |
| `m5-automation-selection.md` | `node scripts/m5/select-cases.mjs` | Reviewer (G1) |
| `healing-experiments.md` | By hand, through the `qa-automation-healing` skill | `scripts/m5/lib.mjs` (headings and fields parsed for the reports) |
| `m5-open-questions.json` | By hand, after reviewer decisions | `scripts/m5/lib.mjs` |
| `defects.md` | By hand | `scripts/m5/build-report.mjs` (parses the `## DEF-NNN: title` headings), `build-index.mjs` (links to it) |

## 5. Other folders

| Folder | Contents |
|---|---|
| [`archive/`](archive/) | Superseded versions: M5 plan v0.1 and v0.2, the 37-case selection, full-run checklist v1, the first `qa-playwright-automation` skill |
| [`templates/`](templates/) | `skill-template.md` for new skills |

Outside `docs/`: scripts are indexed in [`../scripts/README.md`](../scripts/README.md). Reports are in `../reports/` (M4 index `reports/m4/index.html`, M5 index `reports/automation-execution.html`), and evidence in `../evidence/mN/`.
