---
name: qa-playwright-automation
description: Reusable workflow for UI test automation with Playwright + TypeScript on any web project. It reviews the project inputs, selects UI test cases from the test design CSV (strictly Priority = High AND Valid in Scope = Yes AND Needs Automation = Yes AND not an API test case), plans and implements maintainable scripts, runs them from Claude Code in the approved IntelliJ IDEA environment after approval, and produces execution results, a failure handoff and an HTML report. It does not heal failing scripts; that is the separate qa-automation-healing skill.
argument-hint: "[review | select | plan | implement | run | report | verify]"
disable-model-invocation: true
---

# Playwright UI Automation and Reporting

## Purpose

This skill turns an approved test design into a working Playwright + TypeScript UI suite, runs it with approval, and reports honestly what ran and what failed.

It's written for shared or production-like applications, where a careless automated run has a real cost: someone else's data gets changed, or a report claims more than was executed. So the workflow is gated. Claude analyses and proposes, the reviewer approves, and only then does anything get installed, created or run.

**What this skill does not do:** heal failures. When a test fails, it records the failure and hands over the evidence. Investigating and fixing belong to **`qa-automation-healing`**, a separate skill with its own approvals and log.

**The boundary between the two skills:**
- Before a test has run against the application, correcting your own code is implementation. Examples: a type error, a wrong import, a test that doesn't appear in `--list`.
- Once a test has run and failed, any change made so that it passes is healing, even a one-line locator change. Recommend `/qa-automation-healing`, and don't make the change here.

It's project-independent. Wherever it says "the project's instructions", read the project's `CLAUDE.md` (or equivalent), its progress file and its decision log, and follow them. Project rules win when they're stricter.

## Required inputs

| Input | Typical location | Required state |
|---|---|---|
| Project URL (application under test, and the API base URL if API calls support the UI tests) | Project instructions | Known and reachable |
| PRD | e.g. `m1-exploration-prd/docs/PRD.md` | Reviewed or approved |
| Exploration findings | e.g. `m2-deep-exploration/docs/exploration-findings.md` | Reviewed or approved |
| Test design CSV | e.g. `m3-test-design/test-data/test-cases.csv` | Approved, with `Priority`, `Valid in Scope`, `Needs Automation` and a way to tell API cases apart |
| Test data strategy | e.g. `m3-test-design/docs/test-data-plan.md` | Approved items only |
| Project configuration and rules | `CLAUDE.md`, `.env.example`, any `package.json` / `playwright.config.*`, decision log | Read before planning |
| Previous execution results (if any) | e.g. manual results CSV, defect list | For comparison only; never copied as automation results |

**Before any planning:**
- Read every input.
- List anything missing, contradictory or unclear as a numbered question.
- Don't fill a gap with an assumption. If a gap only affects some cases, say which ones.

## Expected outputs

| Output | Default location (use the project's own if it defines one) |
|---|---|
| Selection summary, plus the script that produced it | `docs/automation-selection.md`, `scripts/…/select-cases.*` |
| Automation plan | `docs/automation-plan.md` |
| Automation code | `m5-automation/automation/` (specs, page objects, fixtures, support, data), `playwright.config.ts`, `tsconfig.json` |
| Run output | `test-results/<runId>/`, `playwright-report/<runId>/` (raw, git-ignored), JSON results |
| Failure handoff (one per run with failures) | `reports/automation/<runId>/failure-handoff.md` |
| Results CSV | `m5-automation/reports/automation-results.csv` |
| HTML execution report | `m5-automation/reports/automation-execution.html`, through `generate-qa-report` where suitable |
| Traceability | The project's traceability matrix, plus automation columns |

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
| G1: Selection | The selection summary (step 2) | Planning for exactly the approved cases |
| G2: Plan | The automation plan, including installs, config files, data needs and the report format (step 3) | Installing and writing code. Nothing runs against the app yet. |
| G3: Run | The run checklist (step 5): environment check, cases, data to be created, time window, cleanup plan | One execution run. Another full run needs a new G3. |

Healing has its own gates in `qa-automation-healing`.

Local checks that never touch the application don't need a gate:
- type-checking (`npx tsc --noEmit`)
- listing tests (`npx playwright test --list`)

## Instructions

### 1. Review the project and inputs (`review`)

1. Read the project's instructions, progress file and decision log. Confirm that automation is the approved next step.
2. Read the PRD, findings, test design CSV and test data strategy. For each in-scope area, note:
   - the requirement IDs
   - the stable locators and waits the exploration recorded (headings, roles, labels, the API calls the UI makes)
   - the known defects
   - the known environment hazards (resets, shared data, rate limits)
3. Check what already exists: an automation folder, config, package versions, a report wrapper. Reuse it rather than duplicating it.
4. Write down the gaps and open questions. Don't proceed past selection while a gap blocks it.

### 2. Select the test cases (`select`): strict, no exceptions

A case is selected **only** when all four conditions hold at the same time:

```
Priority = High  AND  Valid in Scope = Yes  AND  Needs Automation = Yes  AND  not an API test case
```

**What these rules mean in practice:**
- `Test Phase` is not a condition. Smoke cases aren't added automatically, and non-Smoke cases aren't dropped for being non-Smoke.
- Medium, Low, or any other priority is excluded.
- `Valid in Scope` of No, Needs Review or anything else is excluded. So is `Needs Automation` of No, Needs Review or anything else.
- **API test cases are excluded**, even when they meet the other three conditions. This skill automates UI test cases only.
  - Use the project's documented rule for what counts as an API case: for example a `Test Type` or `Interface` value of `API`, or an ID prefix such as `TC-API-`.
  - **If the CSV gives no unambiguous rule** (say the named column never contains `API`), stop and ask which rule applies. Then record the answer as a decision.
  - A UI case that also checks the API calls its page makes is still a UI case, unless the project's rule says otherwise.
- The criteria are never widened, narrowed or reinterpreted. If the reviewer wants a different set, they change the criteria explicitly, and the change is logged as a decision.

**How to apply it:**
1. Parse the CSV with a real CSV parser: quoted fields can contain commas and line breaks. Save the selection script so the result can be reproduced.
2. Locate the columns by header name. If a required column is missing or duplicated, **stop and ask.**
3. Compare values after trimming surrounding spaces, ignoring case.
   - Anything that isn't exactly `High` / `Yes` / `Yes` is **not selected**, and goes in the review list. Examples: blank, `Critical`, `P1`, `Yes?`, `Y`, `TBD`.
   - Never map a value to another (e.g. `Critical` → `High`).
   - List any case or space differences that you normalised.
4. Check for duplicate or blank Test Case IDs, and flag them.

**Present the selection summary, then stop at G1:**
- the total number of cases in the CSV, with the file path and its last-modified date
- how many match the first three conditions, how many of those are API cases, and how many are selected in the end
- a table of the selected cases: ID, title, interface, requirement IDs, data dependency, and the previous manual result if one exists
- the excluded count, broken down by reason:
  - each failing condition (a case can fail more than one)
  - a combination table
- missing, invalid or ambiguous values, duplicate IDs, and any rule ambiguity
- any selected case that can't be automated safely as written (e.g. it needs unapproved data, or depends on uncontrolled shared data). Flag it; don't silently drop it.

### 3. Plan the automation (`plan`)

Write the plan. Then stop at G2.

**Structure:**

```
playwright.config.ts   baseURL from env, projects, reporters, trace/screenshot policy, per-run output folders
m5-automation/automation/
  setup/               authentication (saved session state, git-ignored)
  fixtures/            page objects, API helpers, run id, created-record tracker, cleanup
  pages/               one page object per screen or major component
  support/             env loading, data builders, waits for app-specific widgets, redaction
  data/                test data definitions, separate from test logic
  specs/               grouped by feature; one test per test case
```

**What the plan covers:**
- **Traceability:**
  - Every test title starts with its case ID: `test('TC-XXX-001 <short title>', …)`.
  - Group related cases with `test.describe`. Use `test.describe.serial` only where cases genuinely depend on each other, and document why.
- **Locators:**
  - Follow the project's preference order. If there isn't one, use `getByRole` → `getByLabel` → `getByText` → `getByTestId` → CSS.
  - Base them on what exploration actually observed.
  - No XPath unless it's justified in a comment. Explain any CSS fallback in a comment.
- **Synchronisation:**
  - Web-first assertions (`toBeVisible`, `toHaveText`, `toHaveURL`), `waitForResponse` for API calls the page makes, and the app's own loading indicators.
  - **No `waitForTimeout` or fixed sleeps.**
- **Authentication:** log in once in a setup project, and reuse the saved storage state. Login and logout tests use a fresh context. Credentials come from environment variables or `.env`, never from code.
- **API helpers:** used only to support UI tests (setup, cleanup, cross-checking what the page shows), and only within the approved data strategy.
- **Safety by design:** page objects for screens that must never be saved, such as existing business records, have no save method.
- **Test data:** see step 4.
- **Run settings:**
  - `workers` and `fullyParallel` suited to the environment: serial for a shared app with dependent data
  - `retries: 0`, so failures stay visible
  - trace and screenshot on failure, with the secret handling in step 7
  - a separate output folder per run, so earlier runs are never overwritten
- **Reporting:** how results reach the HTML report (step 9).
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
- **If automation needs data the strategy doesn't cover**, explain exactly what and why, and wait for approval.
- Respect the environment's known hazards (scheduled resets, other users, rate limits). No load, brute-force or security scanning.

### 5. Verify the execution environment

Execution uses Claude Code as the agent, IntelliJ IDEA as the development and execution environment, and Playwright Test with TypeScript. Before G3, check and record:

1. **Claude Code can access the project:** it can read the repo, `node -v`, `npx playwright --version`.
2. **IntelliJ integration is available.** Check, for example:
   - the session runs in IntelliJ's terminal (`TERMINAL_EMULATOR` reports a JetBrains terminal)
   - Claude Code's `/ide` shows a connection to IntelliJ IDEA
   - If you can't see it yourself, ask the reviewer to confirm.
3. The browsers needed by the config are installed, and there's enough disk space for traces and reports.
4. Credentials are present: check that the variables are set, without printing their values.

**Only say tests ran "in IntelliJ" when that was confirmed in this session, and record how.** If the integration isn't available:
- report the limitation and ask for the setup
- or ask whether a plain terminal is acceptable for this run, and record the answer

**Then present the run checklist and stop at G3:**
- the cases to run
- the data to be created
- the time window
- the cleanup plan
- the environment confirmation

### 6. Implement (`implement`, after G2)

- Write page objects first, then fixtures, then specs, one feature at a time.
- Keep test data in `m5-automation/automation/data/` or builders. Assertions use the CSV's expected results exactly; **don't soften them** for automation.
- **If an expected result is marked "Needs confirmation"** or similar:
  - don't invent a value
  - either record the observed value as an annotation (`test.info().annotations`) without asserting it, or ask the reviewer
- **If a selected case can't be automated as written:** leave a `test.fixme` with the reason, and list it in the report. Never leave the case silently absent.
- Self-check before asking for G3:
  - `npx tsc --noEmit` and `npx playwright test --list` pass
  - the listed titles match the approved IDs one to one, with no extras

### 7. Execute (`run`, after G3)

- Run only the approved cases (e.g. `npx playwright test --grep "TC-…|TC-…"`), with JSON and HTML reporters, into this run's own output folder.
- Record the run id, start and end time in UTC, environment, browser and versions, and the exact command.
- **Status rules:**

  | Status | Meaning |
  |---|---|
  | Passed | Every assertion ran and held |
  | Failed | An assertion failed, or a step errored |
  | Blocked | The case couldn't reach its checks: a prerequisite test in a serial chain failed, or a precondition or data step couldn't be completed. Evidence and reason required. |
  | Skipped | Deliberately not run (`fixme`, an unmet gate, the reviewer's choice), with a reason |
  | Not Executed | Selected but never reached in this run |

  A status is only reported if it's backed by this run's output.
- **Secrets:**
  - Traces, videos and reports can record typed values. Turn tracing off for steps that type passwords, keep raw output git-ignored, and run a secret scan before copying anything into `reports/` or `evidence/`.
  - Redact cookies, tokens, `Authorization` headers and passwords.
- **Cleanup:** clean up approved data by tracked id, run the sweep, and record the result. If a cleanup fails, stop and report; no blind retries.
- **History:** never overwrite or delete earlier runs' output.

### 8. Identify failures and hand them over (no fixing)

For every Failed or Blocked test, write an entry in `failure-handoff.md` for this run. It's the input to `qa-automation-healing`.

**Each entry contains:**
- the test case ID, spec file and line, and the run id
- the error message and the failing step or assertion
- the expected result from the CSV, and what was actually observed
- the evidence paths: screenshot, trace (if recorded), video, the relevant network responses and console output, all sanitized
- the test data involved, and whether cleanup completed
- the environment at the time (time vs known reset windows, anything unusual in the sweep)
- the previous result of the same case (manual or an earlier run), if any
- any known defect that may be related, **marked as a lead, not a conclusion**
- for a Blocked test, the test that blocked it

**What this skill doesn't decide:**
- It doesn't classify the root cause, or change the test.
- In the report, these failures show as **"Failed: awaiting investigation"** until the healing skill has classified them.

**After the handoff:**
- Recommend running `/qa-automation-healing` with the run id. The reviewer decides when.
- Then stop, unless the reviewer asks for the report as it stands.

### 9. Report (`report`)

Produce `m5-automation/reports/automation-execution.html`. Generate it again after a healing session, so it reflects the healing log. It must show:
- the project, environment (URL, browser, versions) and execution date and time (UTC)
- the total selected cases, and counts of Passed, Failed, Skipped and Blocked (and Not Executed if any)
- per case: ID, title, status, expected result, actual result, failure details, evidence links (screenshots, traces, logs)
- per failure: its classification from the healing log, or "awaiting investigation", and the related healing experiment IDs
- application defects with clear descriptions, **listed separately** from automation-related failures (locator, timing, implementation, data or environment)

**Reuse `generate-qa-report` when the project has it:**
- Convert the Playwright JSON results into its JSONL log:
  - `run_start` with `environment_text`, `baseUrl` and `scope_text`
  - one `test_case` line per executed case with `tc_id`, `title`, `verdict`, `expected`, `actual`, `evidence`, `started_at` and `timestamp`
  - `finding` lines (kind `defect`) for confirmed application defects
  - `run_end`
- Render it with the skill's own scripts, pointing its log folder variables at the report folder.

**Its limits, and how to handle them:**
- It accepts only PASS, FAIL and BLOCKED verdicts, and it doesn't show failure classification or healing references.
- Add those, along with project-specific wording or metadata, **with a separate wrapper script** that post-processes the rendered HTML or adds a companion section. **Never edit the reporting skill itself.**
- If the wrapper replaces text, make it write a manifest proving the result lines weren't altered.
- If the reporting skill isn't available or isn't suitable, generate a self-contained HTML page with the same content and say why.

Also export `m5-automation/reports/automation-results.csv` (one row per selected case) from the same JSON and healing log, so the report and the CSV can't disagree.

### 10. Traceability and quality review (`verify`)

**Update traceability:** requirement → finding → test case → spec file → automated result → defect → healing experiment.

**Then confirm each item below before calling the work complete:**
- every selected case has a test, or a documented reason it couldn't be automated
- no test exists for a case outside the four selection conditions, API cases included (compare the `--list` titles to the selection)
- every reported status traces to a run's JSON output and evidence
- every failure has a handoff entry, and the report shows its investigation state honestly
- the HTML report and CSV match the run output and the healing log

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
- The test design is the source of truth for expected results. Automation never edits it.
- **Never modify a test after it has failed against the application in order to make it pass.** That's healing, done only through `qa-automation-healing`.
- A failure isn't called a defect in this skill. Defects are confirmed only by the healing investigation.
- No git commits, history changes or staging without explicit approval.
- Never print or store secrets. Check that variables are set without echoing their values.

## Quality checklist (self-review before reporting)

- [ ] Inputs reviewed; gaps listed as questions, not filled with assumptions
- [ ] Selection = Priority High AND Valid Yes AND Automation Yes AND not API. The API rule is documented; no Smoke-based or other additions. The summary is reproducible from a saved script.
- [ ] Each gate (G1–G3) has a recorded approval before the action it unlocks
- [ ] Every test title starts with its case ID, and the IDs match the selection one to one
- [ ] Locators follow the preference order; no fixed sleeps; assertions match the CSV's expected results exactly
- [ ] Test data is approved, prefixed and tracked by id; cleanup is done and the sweep result recorded
- [ ] The execution environment (Claude Code + IntelliJ) is confirmed, or the limitation recorded honestly
- [ ] Every status comes from run output; every failure has a handoff entry; no failing test was changed by this skill
- [ ] The HTML report and CSV agree with the run output and the healing log; evidence links work; secret scan clean
- [ ] Earlier runs and results are preserved, not overwritten
