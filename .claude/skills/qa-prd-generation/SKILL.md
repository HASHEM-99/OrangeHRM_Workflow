---
name: qa-prd-generation
description: Write the Product Requirements Document, the initial requirements traceability matrix, and the proposed UI/API test scope from verified exploration evidence and official documentation. Every requirement gets a stable ID and an evidence status. Use it in Milestone 1 after qa-app-exploration, or to revise the PRD after review feedback.
argument-hint: "[revise]"
disable-model-invocation: true
---

# PRD Generation (Milestone 1)

## Purpose
Turn verified knowledge of the application into requirements that test design can trace to. The PRD records what the product does and must do, **as far as it can be evidenced**. It is not a wish list, and it must not read like marketing.

## Required inputs
| Input | Location | Required state |
|---|---|---|
| Application inventory | `docs/application-inventory.md` | Complete, self-reviewed |
| Exploration evidence | `evidence/m1/` | Present, redacted |
| Official documentation findings | URLs cited in the inventory | Fetched, not remembered |
| Writing rules | `references/writing-rules.md` (this skill) | **Mandatory** |
| Decisions and open items | `docs/logs/decision-log.md` | Read |

On a `revise` run, also read the reviewer's comments in `docs/logs/review-log.md`, and keep every decision the reviewer has already made.

## Expected outputs
| Output | Location |
|---|---|
| PRD | `docs/PRD.md` |
| Initial traceability matrix | `docs/requirements-traceability.md` |
| Proposed test scope (UI and API) | `docs/test-scope-proposal.md` |

## Writing rules
Read and follow `references/writing-rules.md` (the reviewer's rules, verbatim) for every document this skill writes. In short:
- Write like an experienced QA engineer: plain, specific, and useful to developers, testers, and product owners.
- No generic intros, recap paragraphs, closing summaries, or corporate polish.
- Use paragraphs, tables, or lists as the content needs. Don't default to long bullet lists.
- Never invent features, rules, flows, or expected results.
- Keep confirmed findings, assumptions, open questions, and unverified behavior visibly apart.

## Requirement conventions
- **IDs:**
  - Functional requirements: `REQ-<AREA>-NNN`. Areas: AUTH, NAV, DASH, ADM, PIM, LEAVE, TIME, REC, MYINFO, PERF, DIR, MAINT, CLAIM, BUZZ.
  - Non-functional requirements: `NFR-NNN`
  - Business rules: `BR-NNN`
  - Assumptions: `A-NNN`
  - Questions: `Q-NNN`, continuing from the decision log
- Published IDs are never renumbered or reused. Deprecate them instead.
- **Every requirement has a Source status:**
  - `Observed`: seen on the demo, with an evidence path
  - `Documented`: from an official doc or source code, with a URL
  - `Observed + Documented`
  - `Needs confirmation`: plausible, but not verified. It must not be written as a "shall" statement without this label.
- **Requirements describe behavior that can be tested.** If you can't say how a tester would check it, rewrite it or move it to Questions.
- **Acceptance criteria** use concrete values from the AUT (field names, menu labels, messages actually seen). Where the expected result is not verified, write "To be confirmed in M2" rather than guessing a message.

## PRD structure
1. Document control (version, date, AUT version, evidence base)
2. Product overview: what OrangeHRM OS 5.9 is, and what the demo is and isn't
3. Users and roles: observed roles, and which ones we can actually access
4. Functional requirements by area: a table per area with ID, requirement, acceptance criteria, source status, evidence, and priority (proposed)
5. Business rules
6. Non-functional requirements (only those relevant and testable here)
7. API overview: base URL, authentication, and known endpoints at the level verified in M1
8. Assumptions
9. Out of scope, with the reason for each item
10. Open questions

## Instructions
1. Read the inputs. List the gaps before writing.
2. Draft the requirements from evidence. Each requirement points to an inventory row, an evidence file, or an official URL.
3. Draft `docs/requirements-traceability.md`. Columns: Req ID, Area, Summary, Source status, Evidence, Proposed in scope (UI/API/No), Test cases (filled in M3), Status.
4. Draft `docs/test-scope-proposal.md`:
   - UI scope and API scope by area, each item In or Out with a reason
   - test types per area, data strategy, and risks
   - **items the reviewer must decide**
5. **Self-review pass.** Re-read every document against the writing rules and the checklist below. Remove repetition and any claim without a source. Write down what you removed or downgraded.
6. Update `docs/progress.md` and the logs. Report using the six-item milestone format, then STOP.

## Quality checklist
- [ ] Every REQ/BR/NFR has a source status and evidence or a URL
- [ ] No "shall" statement rests on an assumption
- [ ] No invented messages, limits, or workflows. Unknown values say "To be confirmed in M2".
- [ ] Roles we can't access (e.g., ESS login) are marked, not silently assumed
- [ ] Out of scope items each have a reason
- [ ] The traceability matrix lists every REQ in the PRD, and nothing else
- [ ] Scope proposal separates UI and API and lists the reviewer's decisions
- [ ] Writing rules applied: no AI-style intro or summary, no filler, no repetition
- [ ] IDs are unique (`grep -o "REQ-[A-Z]*-[0-9]*" | sort | uniq -d` is empty)
