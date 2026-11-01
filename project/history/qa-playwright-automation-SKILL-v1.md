---
name: qa-playwright-automation
description: Reusable end-to-end workflow for Playwright + TypeScript test automation on any web project. It selects cases from the test design CSV (strictly Priority = High AND Valid in Scope = Yes AND Needs Automation = Yes), plans and implements maintainable UI/API scripts, runs them from Claude Code in the approved IntelliJ IDEA environment, investigates and heals failures with a documented experiment log, and produces an HTML execution report that separates application defects from automation problems. Every install, config change, data change and test run waits for explicit approval.
argument-hint: "[review | select | plan | implement | run | heal | report | verify]"
disable-model-invocation: true
---

# Playwright Automation, Healing and Reporting

## Purpose

This skill turns an approved test design into a working Playwright + TypeScript suite, and leaves an honest record of what ran, what failed, why, and what was done about it.

It's written for a shared or production-like application, where the cost of a careless automated run is real: someone else's data gets changed, a defect gets hidden by a "fixed" test, or a report claims more than was executed. So the workflow is gated. Claude analyses and proposes, the reviewer approves, and only then does anything get installed, created or run.

It's project-independent. Wherever it says "the project's instructions", read the project's `CLAUDE.md` (or equivalent), its progress file and its decision log, and follow them. Project rules win over this skill when they're stricter.

## Required inputs

| Input | Typical location | Required state |
|---|---|---|
| Project URL (application under test, and the API base URL if there is one) | Project instructions | Known and reachable |
| PRD | e.g. `docs/PRD.md` | Reviewed or approved |
| Exploration findings | e.g. `docs/exploration-findings.md` | Reviewed or approved |
| Test design CSV | e.g. `test-data/test-cases.csv` | Approved, with columns `Priority`, `Valid in Scope` and `Needs Automation` |
| Test data strategy | e.g. `docs/test-data-plan.md` | Approved items only |
| Project configuration and rules | `CLAUDE.md`, `.env.example`, existing `package.json` / `playwright.config.*`, decision log | Read before planning |
| Previous execution results (if any) | e.g. manual results CSV, defect list | Used for comparison, never copied as automation results |

**Before any planning:**
- Read every input.
- List anything missing, contradictory or unclear as a numbered question.
- Don't fill a gap with an assumption. If a gap only affects some cases, say which ones.

## Expected outputs

| Output | Default location (use the project's own if it defines one) |
|---|---|
| Selection summary | Chat, plus `docs/automation-selection.md` |
| Automation plan | `docs/automation-plan.md` |
| Automation code | `tests/` (specs, page objects, fixtures, support), `playwright.config.ts`, `tsconfig.json` |
| Healing and fixing log | `docs/healing-experiments.md` |
| Results CSV | `reports/automation-results.csv` |
| HTML execution report | `reports/automation-execution.html`, rendered through `generate-qa-report` where suitable |
| Defects | The project's defect list (e.g. `docs/defects.md`), investigated defects only |
| Traceability | The project's traceability matrix, plus an automation column |
| Evidence | `evidence/<milestone>/automation/` (sanitized). Raw Playwright output stays git-ignored. |

## Approval gates

Never do any of the following without the reviewer's explicit approval in chat:
- install packages, browsers or tools
- change project configuration
- create, modify or delete test data
- run tests against the application
- do anything destructive

Approval of one gate doesn't carry over to the next.

| Gate | What is presented | What it unlocks |
|---|---|---|
| G1: Selection | Selection summary (step 2) | Planning for exactly the approved cases |
| G2: Plan | Automation plan, including installs, config files, data needs and the report format (step 3) | Installing and writing code. Nothing runs against the app yet. |
| G3: Run | Run checklist (step 5): environment check, data to be created, time window, cleanup plan | One execution run. A rerun of the whole suite is a new G3. |
| G4: Heal or correct | Proposed fixes that go beyond a locator or a wait, any change to an expected result, or any new data | That specific change only |

Local, read-only checks that never touch the application don't need a gate:
- type-checking (`npx tsc --noEmit`)
- listing tests (`npx playwright test --list`)

Reruns of single affected tests during healing are covered by G3, as long as they create no data beyond what G3 approved.

## Instructions

### 1. Review the project and inputs (`review`)

1. Read the project's instructions, progress file and decision log. Confirm that automation is the approved next step.
2. Read the PRD, findings, test design CSV and test data strategy. For each in-scope area, note:
   - the requirement IDs
   - the stable locators and waits the exploration recorded (headings, roles, labels, API calls the UI makes)
   - the known defects
   - the known environment hazards (resets, shared data, rate limits)
3. Check what already exists: an automation folder, config, package versions, an existing healing log or report wrapper. Reuse it rather than duplicating it.
4. Write down the gaps and open questions. Don't proceed past selection while a gap blocks it.

### 2. Select the test cases (`select`): strict, no exceptions

A case is selected **only** when all three conditions hold at the same time:

```
Priority = High   AND   Valid in Scope = Yes   AND   Needs Automation = Yes
```

**What these rules mean in practice:**
- `Test Phase` is not a condition. Smoke cases aren't added automatically, and non-Smoke cases aren't dropped for being non-Smoke.
- Medium, Low, or any other priority is excluded.
- `Valid in Scope` of No, Needs Review or anything else is excluded. So is `Needs Automation` of No, Needs Review or anything else.
- The criteria are never widened, narrowed or reinterpreted. If the reviewer wants a different set, they change the criteria explicitly, and the change is logged as a decision.

**How to apply it:**
1. Parse the CSV with a real CSV parser: quoted fields can contain commas and line breaks. Save the selection script so the result can be reproduced.
2. Locate the three columns by header name. If a column is missing or duplicated, **stop and ask.**
3. Compare values after trimming surrounding spaces, ignoring case.
   - Anything that isn't exactly `High` / `Yes` / `Yes` is **not selected**, and goes in the review list. Examples: blank, `Critical`, `P1`, `Yes?`, `Y`, `TBD`.
   - Never map a value to another (e.g. `Critical` → `High`).
   - List any case or space differences that you normalised.
4. Check for duplicate or blank Test Case IDs, and flag them.

**Present the selection summary, then stop at G1:**
- the total number of cases in the CSV, with the file path and its last-modified date
- the number of cases matching all three conditions
- a table of the selected cases: ID, title, interface (UI/API), requirement IDs, data dependency, and the previous manual result if one exists
- the excluded count, broken down by reason:
  - each failing condition (a case can fail more than one)
  - a combination table (e.g. "High + Valid Yes, but Needs Automation = No")
- missing, invalid or ambiguous values, and duplicate IDs, each with its row
- any selected case that can't be automated safely as written (e.g. it needs unapproved data, or depends on uncontrolled shared data). Flag it; don't silently drop it.

### 3. Plan the automation (`plan`)

Write the plan. Then stop at G2.

**Structure:**

```
playwright.config.ts   baseURL from env, projects, reporters, trace/screenshot policy
tests/
  setup/               authentication (saved session state, git-ignored)
  fixtures/            page objects, API client, run id, created-record tracker, cleanup
  pages/               one page object per screen or major component
  support/             env loading, data builders, waits for app-specific widgets, redaction
  data/                test data definitions, separate from test logic
  specs/               grouped by feature; one test per test case
```

**What the plan covers:**
- **Traceability:**
  - Every test title starts with its case ID: `test('TC-XXX-001 <short title>', …)`.
  - Group related cases with `test.describe`. Use `test.describe.serial` only where cases genuinely depend on each other, and document why.
  - Tag tests with `{ tag: [...] }` where the project uses tags.
- **Locators:**
  - Follow the project's preference order. If there isn't one, use `getByRole` → `getByLabel` → `getByText` → `getByTestId` → CSS.
  - Base them on what exploration actually observed.
  - No XPath unless it's justified in a comment. Explain any CSS fallback in a comment.
- **Synchronisation:**
  - Web-first assertions (`toBeVisible`, `toHaveText`, `toHaveURL`), `waitForResponse` for API calls the page makes, and the app's own loading indicators.
  - **No `waitForTimeout` or fixed sleeps.**
- **Authentication:** log in once in a setup project, and reuse the saved storage state. Login and logout tests use a fresh context. Credentials come from environment variables or `.env`, never from code.
- **API checks:** use Playwright's `request` with the same session, or a dedicated API context, as the project's API rules say. GET-only, unless the data strategy approves writes.
- **Test data:** see step 4.
- **Run settings:**
  - `workers` and `fullyParallel` suited to the environment: serial for a shared app with dependent data
  - `retries: 0` by default, so failures stay visible
  - trace and screenshot on failure, with the secret handling in step 7
- **Reporting:** how results reach the HTML report (step 8).
- **What needs approval at G2:**
  - each install, with its exact pinned version
  - each new config file
  - each data record to be created
  - the report format
  - the environment check (step 5)

### 4. Test data and environment safety

- Use only data the approved strategy allows. Prefix created records with the project's marker (e.g. `QA_AI_`) plus a run id, so they're identifiable.
- **Track every created record by the id returned at creation.** Clean up by id, never by name search alone.
- **Before any delete**, confirm the target is your own record from this run and that nothing else depends on it. If that can't be confirmed, skip the deletion and ask.
- Never modify or delete existing business data, shared settings or default accounts.
- Run a read-only leftover sweep before and after each run, and report what it finds.
- **If automation needs data the strategy doesn't cover**, explain exactly what and why, and wait for approval. Don't redesign the strategy on your own.
- Respect the environment's known hazards (scheduled resets, other users, rate limits). No load, brute-force or security scanning.

### 5. Verify the execution environment

Execution uses Claude Code as the agent, IntelliJ IDEA as the development and execution environment, and Playwright Test with TypeScript. Before G3, check and record:

1. **Claude Code can access the project:** it can read the repo, `node -v`, `npx playwright --version`.
2. **IntelliJ integration is available.** Check, for example:
   - the session runs in IntelliJ's terminal (`TERMINAL_EMULATOR` reports a JetBrains terminal)
   - Claude Code's `/ide` shows a connection to IntelliJ IDEA
   - IDE tools are available
   - If you can't see it yourself, ask the reviewer to confirm.
3. The browsers needed by the config are installed, and there's enough disk space for traces and reports.
4. Credentials are present: check that the variables are set, without printing their values.

**Only say tests ran "in IntelliJ" when that was confirmed in this session, and record how.** If the integration isn't available:
- report the limitation and ask for the setup
- or ask whether running from a plain terminal is acceptable for this run, and record the answer

**Then present the run checklist and stop at G3:**
- the cases to run
- the data to be created
- the time window
- the cleanup plan
- the environment confirmation

### 6. Implement (`implement`, after G2)

- Write page objects first, then fixtures, then specs, one feature at a time.
- Keep test data in `tests/data/` or builders. Assertions use the expected results from the CSV exactly; **don't soften them** for automation.
- **If an expected result is marked "Needs confirmation"** or similar:
  - don't invent a value
  - either record the observed value as an annotation (`test.info().annotations`) without asserting it, or ask the reviewer
- **If a selected case can't be automated as written** (missing data, an unstable environment, a manual-only check): leave a `test.fixme` with the reason, and list it in the report. Never leave the case silently absent.
- Self-check before asking for G3:
  - `npx tsc --noEmit` and `npx playwright test --list` pass
  - the listed titles match the approved IDs one to one, with no extras

### 7. Execute (`run`, after G3)

- Run only the approved cases (e.g. `npx playwright test --grep "TC-…|TC-…"`). Configure JSON and HTML reporters so every result has a machine-readable source.
- Record the run id, start and end time in UTC, environment, browser and versions, and the command used.
- **Status rules:**

  | Status | Meaning |
  |---|---|
  | Passed | Every assertion ran and held. A test that passed only on a retry is reported as flaky and investigated as a timing issue. |
  | Failed | An assertion failed, or a step errored in a way not yet attributed to environment or data |
  | Blocked | The case couldn't reach its checks because of a precondition, data or environment problem, with evidence |
  | Skipped | Deliberately not run (`fixme`, an unmet gate, the reviewer's choice), with a reason |
  | Not Executed | Selected but never reached in this run |

  A status is only reported if it's backed by this run's output.
- **Secrets:**
  - Traces, videos and reports can record typed values. Disable tracing for steps that type passwords, keep raw output git-ignored, and run a secret scan before copying anything into `reports/` or `evidence/`.
  - Redact cookies, tokens, `Authorization` headers and passwords.
- **Cleanup:** clean up approved data by tracked id, run the sweep, and record the result. If a cleanup fails, stop and report; no blind retries.
- **History:** never overwrite or delete earlier runs' results. Each run keeps its own output folder and log.

### 8. Investigate failures and heal (`heal`)

Every Failed or Blocked result is investigated **before anything is changed.**

1. Collect the evidence: the error and stack, screenshot, trace, network responses, console, and the same step done manually (read-only) if useful.
2. Classify it as exactly one of:
   - **Application defect:** the app doesn't meet a confirmed expected result. Reproduced, with evidence.
   - **Test data or environment issue:** reset, shared data changed, outage, missing precondition
   - **Incorrect automation implementation:** wrong logic, wrong step order, a wrong fixture
   - **Locator issue:** the element moved or changed, or the locator is ambiguous
   - **Synchronisation or timing issue**
   - **Incorrect or outdated test expectation:** the expected result in the design is wrong
   - **Unclear requirement or expected behaviour**
3. **Act on the class:**

   | Class | Action |
   |---|---|
   | Locator, timing, implementation | Heal through an experiment (below) |
   | Data or environment | Fix the precondition, or report Blocked. **Not a defect.** |
   | Application defect | Don't touch the test. Log the defect with steps, expected, actual and evidence, and keep the test failing. |
   | Expectation or requirement | Don't touch the test. Ask the reviewer (G4). A correction is a test design change, logged as such, and the original result stays in the history. |

4. **For each healing or fixing experiment:**
   1. Record the original failure and its evidence.
   2. Investigate the root cause.
   3. State the proposed fix.
   4. Apply the smallest change that addresses it.
   5. Rerun only the affected test (`--grep "<ID>" --retries=0`).
   6. Confirm the fix didn't weaken the validation: the same assertions, the same expected values, and no broader matcher.
   7. Record the result and the decision.

**Hard limits:**
- Never change an expected result to make a test pass.
- Never delete or loosen a meaningful assertion, or wrap it in `try/catch`, `expect.soft` or a conditional to hide a failure.
- Never add hard waits in place of synchronisation.
- Never call an application defect an automation issue without evidence, or the reverse.
- **Keep failed and rejected attempts in the log.** Don't rewrite history.
- If you can't resolve the issue with confidence, mark it **Unresolved**, explain what's known, and leave the test failing or `fixme` with that reason.

### 9. Healing documentation

Keep one entry per experiment in `docs/healing-experiments.md` (or the project's equivalent). Use the project's experiment ID scheme, continuing its numbering. If there isn't one, use `HEAL-NNN`.

```markdown
## HEAL-001: TC-XXX-012 Save button not found after the form redesign

| Field | Value |
|---|---|
| Test case | TC-XXX-012 (spec: tests/specs/users.spec.ts) |
| Run | <run id>, <UTC time> |
| Original failure | <error message, the failing line> |
| Classification | Locator issue |
| Root cause investigation | <what was checked and what it showed> |
| Evidence | <trace / screenshot / response paths> |
| Proposed fix | <one sentence> |
| Code change | <file:line, before → after (short diff)> |
| Result after fix | <rerun id: Passed / Failed, with evidence> |
| Validation preserved? | Yes: same assertions and expected values (state how this was checked) |
| Decision | Accepted / Rejected / Unresolved |
| Remaining risk | <e.g. the locator still relies on visible text; changes if the label is translated> |
```

### 10. Report (`report`)

Produce `reports/automation-execution.html`. It must show:
- the project, environment (URL, browser, versions) and execution date and time (UTC)
- the total selected cases, and counts of Passed, Failed, Skipped and Blocked (and Not Executed if any)
- per case: ID, title, status, expected result, actual result, failure details, evidence links (screenshots, traces, logs), failure classification and healing experiment IDs
- application defects with clear descriptions, **listed separately** from automation-related failures (locator, timing, implementation, data or environment)

**Reuse `generate-qa-report` when the project has it:**
- Convert the Playwright JSON results into its JSONL log:
  - `run_start` with `environment_text`, `baseUrl` and `scope_text`
  - one `test_case` line per executed case with `tc_id`, `title`, `verdict`, `expected`, `actual`, `evidence`, `started_at` and `timestamp`
  - `finding` lines (kind `defect`) for application defects
  - `run_end`
- Render it with the skill's own scripts, pointing its log folder variables at the report folder.

**Its limits, and how to handle them:**
- It accepts only PASS, FAIL and BLOCKED verdicts, and it doesn't show failure classification or healing references.
- Add those, along with any project-specific wording or metadata, **with a separate wrapper script** that post-processes the rendered HTML or adds a companion section. **Never edit the reporting skill itself.**
- If the wrapper replaces text, make it write a manifest proving the result lines weren't altered.
- If the reporting skill isn't available or isn't suitable, generate a self-contained HTML page with the same content and say why.

Also export `reports/automation-results.csv` (one row per selected case) from the same JSON, so the report and the CSV can't disagree.

### 11. Traceability and quality review (`verify`)

**Update traceability:** requirement → finding → test case → spec file → automated result → defect → healing experiment.

**Then confirm each item below before calling the work complete:**
- every selected case has a test, or a documented reason it couldn't be automated
- no test exists for a case outside the three selection conditions (compare the `--list` titles to the selection)
- every reported status traces to this run's JSON output and evidence
- every failure is investigated and classified
- the healing log is complete, including rejected and unresolved attempts
- the HTML report and CSV match the run output

**Finally:**
- Update the project's progress file and logs.
- Report with the project's milestone format. If there isn't one, cover:
  1. the work done
  2. the files
  3. the checks and evidence
  4. the risks and open issues
  5. a review checklist
  6. the approval needed
- Then **STOP**.

## Rules

- Analyse and propose first; act only after the matching gate is approved.
- Don't invent requirements, behaviour, locators, endpoints, expected results or execution results. Label claims as Confirmed, Documented, Assumption or Needs confirmation.
- The test design is the source of truth for expected results. Automation never edits it. Corrections go through the reviewer.
- A failure isn't a defect until data, environment, implementation and expectation have been ruled out.
- No git commits, history changes or staging without explicit approval.
- Never print or store secrets. Check that variables are set without echoing their values.

## Quality checklist (self-review before reporting)

- [ ] Inputs reviewed; gaps listed as questions, not filled with assumptions
- [ ] Selection = Priority High AND Valid in Scope Yes AND Needs Automation Yes, with no Smoke-based or other additions. The selection summary is reproducible from a saved script.
- [ ] Each gate (G1–G4) has a recorded approval before the action it unlocks
- [ ] Every test title starts with its case ID, and the IDs match the selection one to one
- [ ] Locators follow the preference order; no fixed sleeps; assertions match the CSV's expected results exactly
- [ ] Test data is approved, prefixed and tracked by id; cleanup is done and the sweep result is recorded
- [ ] The execution environment (Claude Code + IntelliJ) is confirmed, or the limitation is recorded honestly
- [ ] Every status comes from this run's output; failures are classified; defects are separated from automation issues
- [ ] The healing log has every experiment, including Rejected and Unresolved
- [ ] The HTML report and CSV agree with the run output; evidence links work; secret scan clean
- [ ] Earlier runs and results are preserved, not overwritten
