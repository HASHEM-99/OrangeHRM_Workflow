---
name: qa-test-design-standard
description: Generic, reusable test design standard for writing test cases for any module, feature, API, web or mobile application. Covers requirement analysis, design techniques, scenario coverage, test case quality, scope and traceability, optional classification (Test Phase, Needs Automation, Valid in Scope), risk-based priority, test data safety and output validation. Use it whenever test cases or test scenarios are designed or reviewed. It never executes tests or changes application data.
argument-hint: "[feature, module or requirement set]"
---

# Test Design Standard (generic baseline)

## Purpose
A project-independent baseline for designing test cases that are traceable, verifiable and safe. It applies to any software system.

The project's own documentation and the user's explicit instructions are the source of truth. When an approved project convention conflicts with this baseline, **follow the project convention** unless the user says otherwise. This skill complements project-specific standards; it doesn't replace them.

**This skill is for design only.** It never executes tests, sends write requests, or creates, modifies or deletes application data.

## Required inputs
| Input | Where to look | Notes |
|---|---|---|
| Requirements, user stories, acceptance criteria, business rules | Project docs (PRD, specs, tickets) | Note the status of each one: approved or draft |
| Scope decision | Project docs, decision log, user instructions | What is in scope, what is out, and why |
| Existing test design standard, templates, output format, ID convention | Project docs, templates folder, existing test case files | Inspect **before** writing anything |
| Exploration findings, known behaviour, API documentation | Project docs, evidence folders | They separate observed behaviour from documented behaviour |
| Test data rules and approvals | Project docs, user instructions | Which data may be used or created, and how |

If the scope or the requirements are missing, ask. If something non-critical is missing, design what's supported and flag the rest (see "Handling uncertainty").

## Expected outputs
| Output | Format |
|---|---|
| Test cases | The project's format (CSV, XLSX, Markdown, or a test management import). If none exists, the default structure below. |
| Coverage and traceability summary | Requirement → test case IDs, uncovered requirements, intentional exclusions |
| Open items | Unclear requirements, contradictions, assumptions, cases marked `Needs Review` |

## Instructions

### 1. Analyse the requirements first
1. Read every relevant requirement, acceptance criterion, business rule, and related finding before designing.
2. List for each one:
   - its ID
   - the expected behaviour
   - the source and its status: **Confirmed** (observed), **Documented** (official docs), **Assumption**, or **Needs confirmation**
3. Record missing information, contradictions between sources, and unclear expected behaviour. **Never invent a requirement, and never treat an assumption as a confirmed business rule.**
4. Link every test case to at least one requirement or acceptance criterion. If a useful test has no requirement, say so explicitly. Don't invent one to fit.

### 2. Choose the design techniques that fit the risk
Use the techniques that add real coverage for this feature. Don't apply all of them by default.

| Technique | Use when |
|---|---|
| Equivalence partitioning | Inputs fall into classes that behave the same (valid/invalid formats, roles, types) |
| Boundary value analysis | There are limits: lengths, ranges, counts, dates, sizes. Test min−1, min, max, max+1 where they apply. |
| Decision table | The outcome depends on a combination of conditions or rules |
| State transition | Records or users move through states (enabled/disabled, draft/published, active/deleted) |
| Use case / workflow | End-to-end user goals across several steps or screens |
| Error guessing and negative testing | Known weak spots: duplicates, empty values, special characters, interrupted flows, stale data |
| Pairwise / combinatorial | Several independent inputs whose full combination is too large to test |

### 3. Select the scenarios that apply
Consider each of these, and keep only the ones relevant to the feature:
- positive and negative flows
- required and optional fields; valid and invalid input
- minimum, maximum and boundary values
- formats, lengths and data types
- empty, null, missing and malformed values
- duplicates and uniqueness
- business rules
- permissions, roles and access control
- state changes and workflow transitions
- dependencies and interactions with other modules
- consistency between UI, API and data where both layers exist
- error handling and recovery
- regression impact of changes
- non-functional aspects, only when they are in the approved scope

**Don't generate test cases just to tick a category.**

### 4. Write each test case to these quality rules
- **ID:** unique and stable, following the project convention. Once published, an ID is never reused; a dropped case is marked deprecated.
- **Title:** short and specific about the behaviour checked, e.g. "Username longer than 40 characters is rejected".
- **One primary objective** per test case where practical. Don't combine unrelated validations.
- **Preconditions:** the state needed before step 1 (role, existing data, settings).
- **Test data:** exact values, or rules for generating them. Use clearly identifiable test data.
- **Steps:** numbered, specific, reproducible by another tester. One action per step.
- **Expected result:** observable and verifiable (exact message, status code, field value, list content). Never "works correctly" or "displays properly".
- **Expected-result basis:** where the expectation comes from. Don't write an expected result that no source supports. If the expected behaviour is unknown, say so and flag the case.
- **No duplicates:** merge test cases that check the same thing. Keep separate cases only when the difference is meaningful (another boundary, another rule, another role).
- **Language:** clear, natural, professional, in the voice of a tester writing for another tester.

### 5. Keep the scope honest and traceable
- Take the scope from approved documentation and the user's instructions. A module or dependency you discover isn't in scope automatically.
- Other areas are tested only where needed to verify an in-scope behaviour (e.g. the effect of a change on a consuming module).
- Check that every in-scope requirement is either covered by at least one test case or listed as uncovered, with the reason.
- Report out-of-scope or unclear cases instead of dropping them silently.

### 6. Classify only when asked
Add classification columns **only** when the user asks or the project standard requires them. Use one value per column per test case. Explain every `No` and `Needs Review` in the comments or notes field.

**Test Phase** (one primary category):

| Value | Meaning |
|---|---|
| `Smoke` | Critical checks that give quick confidence in the main functionality and essential workflows after a build or deployment. Keep the set small. |
| `Edge Case` | Boundary conditions, unusual inputs, negative scenarios, validation rules, and less common or complex situations |

- Classify by the definition, not by importance alone: an important test isn't Smoke just because it matters, and a test isn't put in a category just because it's a positive scenario.
- If the project defines other or additional phases (e.g. Regression, UAT), use the project's definitions.
- If a test fits no defined category, use `Needs Review` (when the project allows it) and explain why.

**Needs Automation:**

| Value | Meaning |
|---|---|
| `Yes` | Repetitive, deterministic, valuable for regression, and technically feasible |
| `No` | Better done manually: exploratory, subjective or visual judgement, one-off investigation, unstable data, or little value from automating |
| `Needs Review` | Not enough information to decide reliably |

Never mark every test case `Yes` by default.

**Valid in Scope:**

| Value | Meaning |
|---|---|
| `Yes` | Supported by approved requirements and inside the defined scope |
| `No` | Outside the approved scope, or not supported by any requirement |
| `Needs Review` | The scope, the requirement, or the expected behaviour is unclear |

Keep these decisions independent: a test case can be in scope and still not worth automating.

### 7. Prioritise by risk
- Base the priority on business impact, likelihood of failure, security or data integrity impact, and how critical the feature is.
- Give more attention to high-risk workflows and to changes that can break existing behaviour.
- Use the project's priority scale. Every High priority should have a reason you could state in one sentence. No arbitrary priorities.

### 8. Plan test data and keep execution safe
- For each test case, name the data it needs and any dependency on other records or settings.
- Prefer isolated, clearly identifiable data that the test creates and removes itself.
- Flag every test that would:
  - modify shared data or global settings
  - affect other users
  - send external messages (email, SMS, webhooks)
  - make irreversible changes
- **Designing a destructive test and being allowed to execute it are two separate decisions.** Designing is fine. Executing needs explicit authorisation.
- Never execute tests or change application data while designing test cases.

### 9. Produce and validate the output
1. Inspect the existing standard, templates, naming conventions and output format **before** generating.
2. Preserve existing required columns, their order, terminology and formatting. Add new columns only when asked, and **never replace existing columns with them.**
3. If no standard exists, use the default structure below and document it.
4. Validate before handing over:
   - required fields are present
   - IDs are unique
   - there are no duplicate scenarios
   - classification values are only the allowed ones
   - expected results are verifiable, with a basis
   - every test case traces to a requirement
   - CSV quoting is valid, if CSV
5. Report concisely:
   - counts per classification value
   - coverage, with uncovered requirements and the reasons
   - unresolved questions, assumptions and known limitations
   - the list of cases marked `Needs Review`

### 10. Handle uncertainty openly
- Keep confirmed requirements, assumptions and recommendations visibly separate.
- Use `Needs Review` where a classification supports it, with a one-line reason.
- Ask when missing information would materially change the test design or the expected results.
- Don't block useful work: design the cases that confirmed requirements support, and flag the unresolved areas.

## Default structure (only when the project has none)
| Column | Content |
|---|---|
| Test Case ID | Project convention, e.g. `TC-<AREA>-NNN` |
| Title | Specific behaviour under test |
| Area / Feature | Module, page or endpoint group |
| Requirement IDs | One or more, separated by `;` |
| Test Type | Positive, Negative, Boundary, Validation, Authorization, Integration, Regression |
| Priority | High / Medium / Low, with a risk rationale |
| Preconditions | Required state |
| Test Data | Exact values or generation rules |
| Test Steps | Numbered steps |
| Expected Result | Observable outcome |
| Expected Result Basis | Confirmed / Documented / Needs confirmation, with the source reference |
| Comments | Notes, reasons for classifications, open questions |

Add the classification columns (section 6) and any reviewer columns only when they're requested or required by the project.

## Rules
- Project conventions and the user's instructions override this baseline.
- No invented requirements, behaviour, expected results or data.
- No test execution and no writes to the application from this skill.
- Never silently change a decision the reviewer has recorded in a deliverable (e.g. a review column value).

## Quality checklist (self-review before reporting)
- [ ] The existing standard and format were inspected, and existing columns are preserved
- [ ] Every test case traces to a requirement, or its absence is stated
- [ ] Every expected result is observable and has a basis. Unknowns are flagged, not guessed.
- [ ] Techniques were chosen by risk and cover boundaries, negatives and states where relevant
- [ ] There are no duplicate IDs or duplicate scenarios. Each case has one primary objective.
- [ ] Classification values come only from the allowed set, and each `No` and `Needs Review` has a reason
- [ ] Tests that are destructive or touch shared data are flagged with their data needs
- [ ] Uncovered requirements, assumptions and open questions are listed
