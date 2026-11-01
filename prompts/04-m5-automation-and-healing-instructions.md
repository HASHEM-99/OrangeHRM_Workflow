# M5 Automation and Healing Instructions (reviewer, 2026-10-30 to 2026-10-31, verbatim)

Saved so the M5 stage can be repeated. These are the four reviewer instructions that defined M5, in order, quoted verbatim from the session transcript. Saved on 2026-11-01 (R5.26).

Later decisions changed some details. The note after each message says where; these notes were added when saving and are not part of the reviewer's text. The per-run approvals (G1 to G3, H1, H2) are in `docs/logs/review-log.md`, not here.

## 1. Create the `qa-playwright-automation` skill (2026-10-30 19:47Z)

> Create a Reusable Skill: qa-playwright-automation
>
> I want you to create a reusable Claude Code skill named `qa-playwright-automation`.
>
> Skill location:
> `.claude/skills/qa-playwright-automation/SKILL.md`
>
> The skill should define a reusable, professional, and practical methodology for generating, executing, debugging, and reporting Playwright automation tests for QA projects.
>
> Write the skill in natural, clear English, as if an experienced QA Automation Engineer wrote it. Avoid generic AI-style wording and unnecessary complexity.
>
> 1. General Purpose
>
> The skill should guide Claude through the complete automation workflow, including:
>
> - Reviewing project requirements and exploration findings.
> - Selecting the appropriate test cases for automation.
> - Designing and implementing Playwright automation scripts.
> - Executing tests using Claude Code in the approved IntelliJ IDEA environment.
> - Investigating failures and handling script healing/fixing.
> - Documenting healing experiments and their outcomes.
> - Generating an HTML execution report with bug reporting and healing details.
>
> The skill must be reusable across different projects, not specific to OrangeHRM.
>
> 2. Required Inputs
>
> The skill should expect the following inputs:
>
> - Project URL.
> - PRD Markdown file.
> - Application exploration findings Markdown file.
> - Test design CSV file.
> - Relevant project configuration and approved test data strategy, if available.
>
> Claude must review these inputs before starting automation.
>
> If information is missing or unclear, Claude should identify it instead of making assumptions.
>
> 3. Test Case Selection Criteria
>
> This is a strict requirement.
>
> Claude must select automation test cases from the test design CSV only when ALL THREE conditions are satisfied:
>
> - `Priority = High`
> - `Valid in Scope = Yes`
> - `Needs Automation = Yes`
>
> All three conditions must be satisfied simultaneously (AND logic).
>
> Important rules:
>
> - Do not use `Test Phase = Smoke` as a selection condition.
> - Do not automatically include all Smoke test cases.
> - Do not include Medium or Low priority cases.
> - Do not include cases marked `Valid in Scope = No` or `Needs Review`.
> - Do not include cases marked `Needs Automation = No` or `Needs Review`.
> - Do not modify the original test case selection criteria.
>
> Before generating any scripts, provide a selection summary containing:
>
> - Total number of test cases in the CSV.
> - Number of cases matching all three conditions.
> - Selected test case IDs and titles.
> - Excluded test case count and exclusion reasons.
> - Any missing, invalid, or ambiguous values that require review.
>
> Wait for approval of the selected test cases before implementing automation scripts.
>
> 4. Automation Design and Implementation
>
> Use Playwright with TypeScript.
>
> Follow maintainable automation practices, including:
>
> - Clear project structure and separation of concerns.
> - Page Object Model when appropriate.
> - Reusable fixtures and helper functions.
> - Reliable locators based on exploration findings.
> - Proper synchronization and waiting strategies.
> - Reusable authentication and session handling.
> - API and UI automation where appropriate.
> - Clear test naming and meaningful assertions.
> - Avoiding unnecessary code duplication.
> - Keeping test data separate from test logic.
>
> Every automation script must be traceable to its original test case ID.
>
> Do not change the original test case's expected result simply to make an automation script pass.
>
> 5. Test Data and Environment Safety
>
> Follow the approved test data strategy and existing project safety rules.
>
> - Use only approved test data.
> - Use identifiable records such as `QA_AI_` prefixes when required by the project.
> - Track created test data and its IDs.
> - Do not modify or delete existing business data.
> - Perform cleanup only when explicitly approved.
> - Validate cleanup targets before performing destructive actions.
> - Do not install dependencies, browsers, or additional tools without approval.
>
> If the automation requires a change to the test data strategy, explain the requirement and wait for approval.
>
> 6. Execution Environment
>
> The automation workflow must use:
>
> - Claude Code as the AI agent.
> - IntelliJ IDEA as the development and execution environment.
> - Playwright Test with TypeScript.
>
> Before execution, verify that Claude Code can access the project and that the IntelliJ integration is available.
>
> Do not claim that execution happened inside IntelliJ unless this is actually confirmed.
>
> If the required integration or environment is unavailable, report the limitation and request the necessary setup.
>
> 7. Healing and Fixing Methodology
>
> Handling automation failures is an important part of this workflow.
>
> When a test fails, Claude must investigate the actual cause before changing anything.
>
> Classify each failure as one of the following:
>
> - Application defect.
> - Incorrect test data or environment issue.
> - Incorrect automation implementation.
> - Locator issue.
> - Synchronization or timing issue.
> - Incorrect or outdated test expectation.
> - Unclear requirement or expected behavior.
>
> For every healing or fixing experiment:
>
> 1. Record the original failure and supporting evidence.
> 2. Investigate the root cause.
> 3. Identify the proposed fix.
> 4. Apply the smallest appropriate change.
> 5. Rerun the affected test.
> 6. Verify that the fix does not weaken the original validation.
> 7. Record the final result.
>
> Important restrictions:
>
> - Never change expected results just to make tests pass.
> - Never remove meaningful assertions to hide failures.
> - Never use unnecessary hard waits as a substitute for proper synchronization.
> - Never classify an application defect as an automation issue without evidence.
> - Preserve failed attempts and unsuccessful healing experiments in the documentation.
> - If the issue cannot be resolved confidently, leave it unresolved and explain why.
>
> 8. Healing Documentation
>
> Create a separate document to track all healing and fixing experiments.
>
> For each experiment, record:
>
> - Experiment ID.
> - Related test case ID.
> - Original failure.
> - Failure classification.
> - Root cause investigation.
> - Evidence collected.
> - Proposed fix.
> - Actual code changes.
> - Execution result after the fix.
> - Final decision: Accepted, Rejected, or Unresolved.
> - Remaining risks or limitations.
>
> The documentation should provide a clear history of what Claude attempted and why.
>
> 9. HTML Execution Report
>
> Generate an HTML report containing:
>
> - Project and environment information.
> - Execution date and time.
> - Total selected automation test cases.
> - Passed, Failed, Skipped, and Blocked counts.
> - Execution status for each test case.
> - Test case ID and title.
> - Actual results and expected results.
> - Failure details and relevant evidence.
> - Identified application defects with clear descriptions.
> - Healing and fixing experiment references.
> - Links to relevant screenshots, traces, logs, and other evidence where available.
>
> Use the existing `generate-qa-report` skill if it is suitable for this purpose.
>
> If the existing reporting skill needs additional information or formatting, use a separate wrapper or supporting script rather than modifying the original skill.
>
> The report must distinguish between application defects and automation-related failures.
>
> 10. Traceability and Quality Review
>
> Maintain traceability between:
>
> - PRD requirements.
> - Exploration findings.
> - Original test case IDs.
> - Automation scripts.
> - Execution results.
> - Reported defects.
> - Healing experiments.
>
> Before considering the work complete, verify that:
>
> - Every selected test case has an automation script or a documented reason why it could not be automated.
> - No test case outside the three selection conditions was automated.
> - Every execution result is supported by actual execution evidence.
> - All identified failures have been investigated and classified.
> - Healing documentation is complete.
> - The HTML report reflects the actual execution results.
>
> 11. Approval Gates
>
> The skill must enforce approval gates.
>
> Do not automatically:
>
> - Install dependencies or browsers.
> - Change project configuration.
> - Create, modify, or delete test data.
> - Execute automation tests.
> - Perform destructive operations.
>
> First, analyze the project and prepare the proposed automation scope and implementation plan.
>
> Request approval before proceeding with actions that require it.
>
> 12. Current Task
>
> For now, your task is ONLY to create the reusable skill at:
>
> `.claude/skills/qa-playwright-automation/SKILL.md`
>
> Before creating it:
>
> - Review the existing project instructions and skill conventions.
> - Check whether a similar automation skill already exists.
> - Avoid duplicating existing functionality.
> - Reuse existing reporting methodology where appropriate.
>
> After creating the skill:
>
> - Review it for completeness and consistency.
> - Confirm the exact file path.
> - Summarize its main responsibilities.
> - Explain how I can invoke it in future Claude Code sessions.
>
> Do not start the M5 automation implementation, install anything, modify test cases, or execute tests yet.

**Note:**
- Applied as **D-046** (skill created).
- Changed later: healing became a separate skill (message 3, D-050). IntelliJ is the execution environment only; development happens in VS Code (message 4, D-053).

## 2. M5 scope criteria and skills table (2026-10-30 19:52Z)

> Yes, let's proceed with both decisions.
>
> 1. M5 Scope: Replace the previously approved selection criteria (Valid in Scope = Yes AND Test Phase = Smoke) with the new criteria:
>    - Priority = High
>    - Valid in Scope = Yes
>    - Needs Automation = Yes
>
>    Use AND logic. Based on the current CSV, the expected selection is 37 test cases.
>
>    Redo the M5 automation plan using the new selection criteria and the `qa-playwright-automation` skill. Update the relevant decision and question records to reflect this scope change. Do not start implementation or execute tests yet.
>
> 2. CLAUDE.md: Replace the planned `qa-automation-healing` entry with `qa-playwright-automation` in the skills table. The new skill covers automation, execution, healing, and reporting, so a separate healing skill is no longer needed.
>
> Before making changes, review the relevant files and preserve the existing decision history. Afterward, show me the updated files, the final list of 37 selected test cases, and any remaining decisions or approvals required.
>
> Important: This approval is for updating the documentation and M5 plan only. It does not authorize dependency installation, test data creation or modification, automation implementation, or test execution.

**Note:**
- Applied as **D-047** (selection criteria, 37 cases) and **D-048** (no separate healing skill); review round R4.3.
- Changed later: D-048 was reversed by D-050 (message 3). The selection became UI-only (D-049), then TC-ADM-014, 021, 032 and 034 were removed (D-059 to D-061): 28 cases.

## 3. UI-only selection and separate healing skill (2026-10-31 12:04Z)

> I have two additional changes to the M5 workflow. Please review and update the relevant documentation and plans accordingly.
>
> 1. Exclude API Test Cases from Automation
>
> The M5 automation scope must include UI test cases only.
>
> Update the selection criteria to require ALL of the following:
>
> - `Priority = High`
> - `Valid in Scope = Yes`
> - `Needs Automation = Yes`
> - `Test Type` must not be `API`
>
> Use strict AND logic.
>
> Exclude all API test cases from Playwright automation, even if they satisfy the other three conditions.
>
> Please rerun the selection script and update:
> - `docs/m5-automation-selection.md`
> - `scripts/m5/select-cases.mjs`
> - `docs/m5-automation-plan.md`
>
> Show me the updated final count and exact selected test case IDs. Do not assume the previous count of 37 is still valid.
>
> 2. Separate Automation and Healing into Two Skills
>
> I do NOT want healing/fixing to be part of the `qa-playwright-automation` skill.
>
> Keep the responsibilities separate:
>
> `qa-playwright-automation`
> - Reviews project inputs and selects approved UI test cases.
> - Designs and implements Playwright automation scripts.
> - Follows the approved architecture, test data strategy, and safety rules.
> - Executes tests only after the required approvals.
> - Generates execution results and reports.
> - Identifies failures and provides the information needed for investigation.
> - Does not independently modify failing scripts to heal them.
>
> `qa-automation-healing`
> Create a separate reusable skill at:
>
> `.claude/skills/qa-automation-healing/SKILL.md`
>
> This skill must be responsible for investigating and fixing automation failures and documenting every healing experiment.
>
> It must include:
> - Failure analysis and root cause classification.
> - Evidence collection before making changes.
> - A controlled experiment-based fixing methodology.
> - Minimal, targeted changes.
> - Rerunning only the affected test unless broader regression is approved.
> - Recording every experiment, including unsuccessful and rejected attempts.
> - Never weakening assertions or changing expected results to make tests pass.
> - Never misclassifying application defects as automation issues.
> - A complete healing log at `docs/healing-experiments.md`.
>
> Each healing experiment must record:
> - Experiment ID.
> - Related test case ID.
> - Original failure and evidence.
> - Failure classification.
> - Root cause investigation.
> - Proposed fix.
> - Actual changes made.
> - Execution result after the fix.
> - Decision: Accepted, Rejected, or Unresolved.
> - Risks and remaining limitations.
>
> The automation skill may recommend invoking the healing skill when appropriate, but the healing process itself must be handled by the separate skill.
>
> 3. Project Documentation and Skill References
>
> Please review and update the relevant files, including:
> - `CLAUDE.md`
> - `docs/project-plan.md`
> - `docs/m5-automation-plan.md`
> - `docs/tooling-and-mcp-setup.md`
> - Decision log
> - Progress and review logs
> - Any skill references affected by this separation
>
> Preserve the existing decision history. Do not overwrite previous decisions; record the changes and superseded decisions properly.
>
> 4. Approval Boundaries
>
> For now, this task authorizes updating the selection script, selection documentation, M5 plan, skills, and related project documentation only.
>
> Do NOT:
> - Install dependencies.
> - Modify or create test data.
> - Implement automation scripts.
> - Execute tests.
> - Perform healing experiments.
>
> After completing the changes, show me:
> 1. The final selected UI test case count and IDs.
> 2. The updated M5 plan.
> 3. The responsibilities and paths of both skills.
> 4. All remaining decisions and approvals required before implementation and execution.
>
> Stop and wait for my review.

**Note:**
- Applied as **D-049** (UI only; implemented as "Test Case ID does not start with `TC-API-`", the reviewer's choice) and **D-050** (separate `qa-automation-healing` skill, healing log `docs/healing-experiments.md`); review round R4.4.
- Changed later: four API-interface cases that the prefix rule let in were removed by D-059 to D-061.

## 4. M5 objective, VS Code and IntelliJ workflow (2026-10-31 12:50Z)

> I want to clarify the overall M5 objective and make sure the current implementation workflow fully satisfies the original task requirements.
>
> Original Task Requirements
>
> The objective is to:
>
> Generate Playwright automation scripts based on the test cases selected from the Test Design CSV after reviewing the requirements and identifying which cases need automation.
>
> Execute the automation using Claude as the AI agent within IntelliJ IDEA.
>
> Handle automation script failures that require healing or fixing.
>
> Document all healing experiments, including the investigation, methodology, attempted fixes, and final outcomes.
>
> Generate an HTML execution report containing the actual execution results and bug reporting.
>
> The required inputs are:
>
> Project URL.
>
> PRD Markdown file.
>
> Application exploration findings Markdown file.
>
> Test Design CSV file.
>
> The expected deliverables are:
>
> Playwright automation code.
>
> HTML execution report.
>
> Execution results and bug reports.
>
> Healing and fixing documentation.
>
> Documentation of the healing methodology and all experiments.
>
> 1. Development Workflow — VS Code
>
> I want to use VS Code for the implementation and development stage.
>
> All automation development and preparation should happen in the existing VS Code project, including:
>
> Reviewing the PRD, exploration findings, and Test Design CSV.
>
> Reviewing the approved automation test case selection.
>
> Implementing Playwright scripts using TypeScript.
>
> Reviewing the project structure, fixtures, page objects, locators, and assertions.
>
> Performing local code validation and type-checking.
>
> Fixing implementation issues identified during local checks.
>
> Do not execute the actual OrangeHRM test cases from VS Code.
>
> 2. Execution Workflow — IntelliJ IDEA
>
> After implementation and code review are complete:
>
> Open the same project in IntelliJ IDEA.
>
> Start Claude Code from the IntelliJ terminal.
>
> Verify that /ide reports Connected to IntelliJ IDEA.
>
> Use Claude as the AI agent to execute the approved Playwright automation tests.
>
> Collect actual execution results, logs, screenshots, and other relevant evidence.
>
> The same project files, configuration, dependencies, and test data strategy must be used in both IDEs.
>
> Do not claim that execution happened in IntelliJ unless the connection is confirmed.
>
> 3. Automation Test Case Selection
>
> Maintain the currently approved M5 selection criteria:
>
> Priority = High.
>
> Valid in Scope = Yes.
>
> Needs Automation = Yes.
>
> Exclude API test cases.
>
> All conditions must be satisfied using strict AND logic.
>
> The currently approved selection contains 32 UI test cases.
>
> Do not change the approved scope without my authorization.
>
> 4. Separate Automation and Healing Skills
>
> Keep the two skills independent.
>
> qa-playwright-automation
>
> Responsible for:
>
> Reviewing project inputs and approved test cases.
>
> Implementing Playwright automation.
>
> Maintaining the automation framework.
>
> Executing approved test runs through Claude in IntelliJ.
>
> Collecting execution evidence.
>
> Generating execution reports and failure summaries.
>
> This skill must not independently modify failing test scripts to hide or fix failures.
>
> qa-automation-healing
>
> Responsible for:
>
> Investigating automation failures.
>
> Identifying and classifying root causes.
>
> Collecting evidence before making changes.
>
> Performing controlled healing experiments.
>
> Applying minimal and appropriate fixes.
>
> Rerunning affected tests after approval.
>
> Documenting every experiment, including unsuccessful and rejected attempts.
>
> Maintaining docs/healing-experiments.md.
>
> Recording the healing methodology and final outcomes.
>
> The automation skill should hand off relevant failure information to the healing skill when needed.
>
> The healing process must never weaken assertions, change expected results to force a pass, or hide application defects.
>
> 5. Execution Reporting
>
> The final HTML report must contain:
>
> Project and environment details.
>
> Execution date and time.
>
> Selected test cases.
>
> Passed, Failed, Skipped, and Blocked results.
>
> Expected and actual results.
>
> Failure descriptions and supporting evidence.
>
> Identified application defects.
>
> Links to screenshots, logs, and other relevant evidence.
>
> References to healing experiments where applicable.
>
> Use the existing generate-qa-report skill with a separate wrapper, following the M4 reporting approach.
>
> Also generate a results CSV from the same execution output to maintain consistency between reports.
>
> 6. Healing Documentation
>
> The healing documentation must provide a complete history of each experiment, including:
>
> Experiment ID.
>
> Related test case ID.
>
> Original failure.
>
> Failure classification.
>
> Root cause investigation.
>
> Evidence collected.
>
> Proposed fix.
>
> Actual changes made.
>
> Result after rerunning the affected test.
>
> Final decision: Accepted, Rejected, or Unresolved.
>
> Remaining risks and limitations.
>
> The documentation must include the methodology used, not just a summary of successful fixes.
>
> 7. Approval and Safety Rules
>
> Continue following the existing project approval gates.
>
> G1: Test case selection.
>
> G2: Automation plan.
>
> G3: Each test execution.
>
> H1/H2: Healing sessions and changes requiring additional approval.
>
> Do not execute tests without explicit G3 approval.
>
> Do not perform healing without a separate healing-session approval.
>
> Do not modify existing business data or perform unapproved destructive actions.
>
> Do not commit or push changes without my approval.
>
> 8. Current Status and Next Steps
>
> The automation implementation and setup have been completed in VS Code, and no tests have been executed yet.
>
> The G3 checklist is available at:
>
> docs/m5-g3-run-checklist.md
>
> I want you to review the current project against the workflow and requirements above.
>
> Identify any gaps between the original task requirements and the current implementation.
>
> Do not unnecessarily rebuild or modify working components.
>
> For now:
>
> Do not execute tests.
>
> Do not perform healing experiments.
>
> Do not modify test data.
>
> Do not make additional implementation changes unless you identify a genuine gap and explain it first.
>
> Provide a concise review of the current readiness and the exact remaining steps before the first execution in IntelliJ IDEA.
>
> Wait for my approval before proceeding.

**Note:**
- Applied in review round **R5.1**: **D-053** (VS Code for development only; IntelliJ for execution and healing) and the gap fixes (D-054).
- Changed later: the selection is 28 UI cases, not 32 (D-059 to D-061).
