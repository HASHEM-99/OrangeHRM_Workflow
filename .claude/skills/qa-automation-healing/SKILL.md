---
name: qa-automation-healing
description: Reusable method for investigating and fixing failing UI automation tests (Playwright or similar) on any project. It collects evidence before touching code, classifies the root cause (application defect, data or environment, implementation, locator, timing, outdated expectation, unclear requirement), fixes only automation problems through small controlled experiments that rerun only the affected test, never weakens an assertion or expected result, and records every attempt, including rejected and unresolved ones, in m5-automation/docs/healing-experiments.md. Use after a run from qa-playwright-automation has produced failures and the reviewer has approved a healing session.
argument-hint: "[<run id> | <TC-ID> …]"
disable-model-invocation: true
---

# Automation Failure Investigation and Healing

## Purpose

When an automated test fails, there are three ways to get it wrong:
- "fixing" the test until it's green, so the bug it caught is hidden
- calling a broken script an application bug
- trying changes until something works, without a record of what was tried

This skill prevents all three. Every failure is investigated before anything is changed. Only failures caused by the automation itself are fixed. Every fix is a small, recorded experiment whose outcome is decided on evidence.

**Who does what:**
- It works on the failures handed over by `qa-playwright-automation` (its `failure-handoff.md`), or on test case IDs the reviewer names.
- It doesn't select cases, design tests or produce the execution report. After a session, `qa-playwright-automation` regenerates the report from the healing log.

It's project-independent. Read and follow the project's instructions (`CLAUDE.md` or equivalent), progress file and decision log. Project rules win when they're stricter.

## Required inputs

| Input | Typical location | Required state |
|---|---|---|
| Healing session approval | Chat | The reviewer names the run or failures to work on (gate H1) |
| Failure handoff | `reports/automation/<runId>/failure-handoff.md` | From the failing run |
| Run output | JSON results, screenshots, traces, videos, logs of that run | Present and sanitized |
| Test design CSV | e.g. `m3-test-design/test-data/test-cases.csv` | The expected results the tests implement (read-only here) |
| PRD and exploration findings | e.g. `m1-exploration-prd/docs/PRD.md`, `m2-deep-exploration/docs/exploration-findings.md` | To judge expected behaviour |
| Defect list | e.g. `project/defects.md` | Known defects, to compare against |
| Test data strategy | e.g. `m3-test-design/docs/test-data-plan.md` | Approved data only, for reruns |
| Healing log | `m5-automation/docs/healing-experiments.md` | Created on first use if it doesn't exist |
| Automation code | `m5-automation/automation/` | The version that failed (note its state before any change) |

**Stop and ask** if:
- the session isn't approved
- the evidence for a failure is missing
- the expected result itself is unclear

## Expected outputs

| Output | Location |
|---|---|
| One entry per experiment, plus an index | `m5-automation/docs/healing-experiments.md` |
| Minimal code changes (Accepted experiments only; Rejected ones reverted) | `m5-automation/automation/` |
| Rerun results of the affected tests | The project's run output, in a new folder per rerun |
| Investigated application defects (draft or record, as the project's rules say) | e.g. `project/defects.md` |
| Questions for the reviewer (expectation or requirement issues) | Chat, and the project's decision log as questions |
| Session summary, handed back for the report | Chat, and the healing log's index |

## Approval gates

| Gate | What it unlocks |
|---|---|
| **H1: Healing session** | For the named failures only: investigation; read-only checks of the application; small fixes to locators, waits and the test's own implementation; and reruns of **only the affected test(s)**, using only test data already approved for those tests |
| **H2: Anything beyond H1** | Each of these needs its own approval: |
| | a rerun beyond the affected tests (broader regression, the full suite) |
| | a change to a shared component (page object, fixture, helper) that other tests use, and the reruns that change requires |
| | any new or changed test data |
| | a config or dependency change; any install |
| | repeated reruns to judge intermittency (more than 3 repetitions) |
| | marking a test `fixme` or skipped |
| **Not healing at all** | A wrong or outdated expected result, or an unclear requirement. These go to the reviewer as a test design question. The test isn't changed in this skill. |

**Git:** no commits, history changes or staging without explicit approval.

## Instructions

### 1. Prepare the session

1. Confirm H1, and the exact list of failures in scope.
2. Read the project's rules, the failure handoff, and the previous entries in the healing log (the same failure may have been seen before).
3. Pick the next experiment ID: continue the project's experiment numbering (e.g. `EXP-NNN`). If there isn't one, use `HEAL-NNN`.
4. Note the code state before any change: the file contents or a diff baseline. Rejected changes must be fully revertible.

### 2. Collect evidence before changing anything

For each failure, gather and keep (sanitized, with no secrets):
- the error, the stack and the failing line, and the step that was running
- the screenshot, and the trace timeline (when the element or state appeared, relative to the assertion)
- the network responses around the failure (status, error body), and the console errors
- the DOM or accessibility snapshot at the failure point, if available
- the same check done outside the automation, **read-only**: the page opened manually, or a GET request
- **the history:** did this case pass before (manual or automated)? What changed since: the app build, the data, the test code?
- **the environment:** was the time near a known reset window? Is the app reachable? Does the data sweep show other users' changes?
- the expected result in the CSV, and its evidence status (Confirmed / Documented / Needs confirmation)

**No hypothesis is acted on until this is collected.** If an item can't be collected, say so in the entry.

### 3. Classify the root cause

Pick exactly one class, with the evidence that supports it:

| Class | What it means | Evidence needed |
|---|---|---|
| **Application defect** | The application doesn't meet a confirmed expected result | Reproduced outside the automation, or with the automation shown to behave correctly. The expected result is Confirmed or Documented. Data and environment ruled out. |
| **Test data or environment issue** | Reset, a shared record changed, an outage, a missing precondition | The reset time, a sweep or record diff, error responses showing an outage |
| **Incorrect automation implementation** | Wrong logic, step order, fixture or data wiring in the test code | Code review against the test steps, and the trace showing what the test actually did |
| **Locator issue** | The element exists, but the locator doesn't find it, or finds the wrong one | DOM or snapshot showing the element and why the locator misses it, or matches too many |
| **Synchronisation or timing issue** | The assertion ran before the app reached the expected state | Trace timeline showing the state arrives later, or the failure is intermittent with the same data |
| **Incorrect or outdated test expectation** | The design's expected result is wrong | Source, documentation or a confirmed observation contradicts the CSV. **The reviewer decides.** |
| **Unclear requirement or expected behaviour** | It can't be decided what is correct | Conflicting sources, or none |

**Rules for classifying:**
- A failure is **not** an application defect until data, environment, implementation, locator and timing are ruled out with evidence.
- An application defect is never relabelled as an automation issue because the automation "could be adjusted" to pass.
- If two classes fit, investigate further. If you still can't separate them, mark the failure **Unresolved** and say so.

### 4. Act on the class

| Class | Action |
|---|---|
| Locator, timing, implementation | Run an experiment (step 5) |
| Test data or environment | No code change to hide it. Restore the precondition within approved data, or report the case as Blocked or environmental. Rerun when conditions allow (H1 covers rerunning the affected test). |
| Application defect | **No change to the test.** Record the defect with reproduction steps, expected result, actual result and evidence (or reconfirm a known one). The test stays failing. |
| Expectation or requirement | **No change to the test.** Write the question for the reviewer, with the evidence. If the reviewer approves a test design correction, it's made in the design, and logged as such, with the original result kept. Only then is the test updated to the corrected expected result, as a recorded experiment. |

### 5. Run controlled experiments

**One hypothesis and one change per experiment:**
1. **Record** the original failure and its evidence (step 2).
2. **State the root cause** found (step 3).
3. **Propose** the fix in one sentence, and why it addresses the cause.
4. **Apply the smallest change** that does it, such as one locator or one wait condition.
   - Fix the cause, not a symptom.
   - A change to a shared page object or fixture needs H2, because it affects other tests.
5. **Rerun only the affected test:** `npx playwright test --grep "<TC-ID>" --retries=0`, into a new output folder.
   - For a timing fix, up to 3 repetitions (`--repeat-each=3`) are allowed under H1, if the test creates no data or only approved data. More needs H2.
6. **Check that validation is preserved.** Compare the test before and after:
   - The same number of assertions.
   - The same expected values.
   - No broader matcher: `toHaveText` → `toContainText`, an exact string → a loose regex, or `toBeVisible` → `toBeAttached` all weaken the check.
   - No removed `.not`, no new `try/catch`, no `expect.soft`, and no conditional that skips a check.
   - Any timeout increase stated, with its reason. A large timeout increase is a risk to record, not a fix to hide.
7. **Record the result and decide:**
   - **Accepted:** the test passes for the stated reason, and validation is preserved.
   - **Rejected:** no improvement, a new failure, or validation weakened. **Revert the change**, and keep the entry.
   - **Unresolved:** the cause can't be established with confidence, or 3 experiments on the same failure didn't resolve it. Stop, leave the test failing (or `fixme` with H2 approval), and explain what's known.

A passing rerun alone is not proof. The entry must explain **why** the change fixed the cause.

### 6. Hard limits

- Never change an expected result to make a test pass.
- Never remove, loosen or bypass a meaningful assertion to hide a failure.
- Never use fixed sleeps (`waitForTimeout`) as a substitute for synchronisation.
- Never classify an application defect as an automation issue without evidence, or the reverse.
- Never delete or rewrite earlier healing entries. Corrections are new entries that reference the old ones.
- Never create, modify or delete test data outside what's approved for the affected test.
- If unsure, leave the issue Unresolved and explain why. Don't guess a fix.

### 7. Healing log: `m5-automation/docs/healing-experiments.md`

At the top, keep an index with one row per experiment, newest last:

```markdown
| Experiment | Test case | Run | Classification | Decision | Date (UTC) |
|---|---|---|---|---|---|
| EXP-012 | TC-XXX-012 | 20261101-0930 | Locator issue | Accepted | 2026-11-01 |
```

Then one section per experiment:

```markdown
## EXP-012: TC-XXX-012 Save button not found after the form redesign

| Field | Value |
|---|---|
| Experiment ID | EXP-012 |
| Test case | TC-XXX-012 (spec: m5-automation/automation/specs/users.spec.ts:48) |
| Failing run | <run id>, <UTC time> |
| Original failure | <error message, failing step or assertion> |
| Evidence | <paths: screenshot, trace, network, console; read-only manual check result> |
| Classification | Locator issue |
| Root cause investigation | <what was checked, what it showed, what was ruled out (data, environment, defect)> |
| Proposed fix | <one sentence, and why it addresses the cause> |
| Changes made | <file:line, before → after (short diff); "none" for defect or expectation cases> |
| Validation preserved | <assertion count and expected values compared before and after; result> |
| Result after the fix | <rerun id: Passed / Failed, with evidence path> |
| Decision | Accepted / Rejected (change reverted) / Unresolved |
| Risks and remaining limitations | <e.g. the locator relies on a visible label; a translation would break it> |
| Related | <defect ID, earlier experiment IDs, reviewer question ID> |
```

Defect and expectation cases get an entry too, with "Changes made: none". The log then shows why the test was left failing.

### 8. Close the session

1. Write a summary per failure: final classification, decision, experiment IDs, defect or question IDs, and whether the test now passes, fails (defect), or is unresolved.
2. Hand back to `qa-playwright-automation` (`report`), so the HTML report and results CSV are regenerated from the run output plus the healing log.
3. Update traceability (test case → experiment → defect), the progress file and the decision log (questions raised).
4. Report:
   - what was investigated
   - what changed (diffs)
   - the evidence
   - what's unresolved
   - what needs the reviewer's decision

   Then **STOP**.

## Rules

- Evidence first, change second. Every change must be traceable to an experiment entry.
- Fix only automation problems: locator, timing, implementation. Defects, data or environment, and expectations aren't fixed in the test.
- The test design is read-only here. Expected results change only through the reviewer's approved test design correction.
- Rerun only what was approved: the affected test under H1, anything more under H2.
- Label claims as Confirmed, Documented, Assumption or Needs confirmation.
- Never print or store secrets in evidence or the log.

## Quality checklist (self-review before closing)

- [ ] H1 recorded. Every H2 action has its own approval.
- [ ] Evidence collected for every failure before any change
- [ ] Each failure has exactly one classification, with supporting evidence. Defects aren't labelled as automation issues, or the reverse.
- [ ] Each experiment changed one thing, reran only the affected test, and has a validation check (assertions and expected values unchanged)
- [ ] Rejected changes reverted. Rejected and Unresolved entries kept.
- [ ] No expected result changed, no assertion weakened, no fixed sleep added
- [ ] The healing log index matches the entries; every entry has all required fields
- [ ] Defects and reviewer questions recorded; handed back for report regeneration
