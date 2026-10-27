# Master Project Brief (as given by the reviewer, 2026-10-24)

> This is the source brief for the whole project. Milestone prompts in this folder derive from it.

OrangeHRM AI-Powered QA Project

I want you to help me build a complete QA workflow for the OrangeHRM application using AI, following the milestones below.

Application: https://opensource-demo.orangehrmlive.com/

API URL provided in the task: https://api.orangehrm.com/

You should also check the official OrangeHRM API documentation to identify the correct API base URL, available endpoints, authentication requirements, and any limitations.

## 1. Your Role

Act as a Senior QC Engineer with strong experience in manual testing, API testing, test design, Playwright automation, and AI-assisted QA workflows.

I will be responsible for reviewing your work and making the final decisions. I don't want you to complete the entire task in one go. Instead, we will work through it step by step, using separate milestones.

For each milestone, complete the work, save the required files, explain what you did, and show me the results. Then stop and wait for my review. If I request changes, update the deliverables before moving forward.

Never move to the next milestone without my explicit approval.

## 2. General Rules

- Don't invent requirements, application behavior, API endpoints, expected results, or test execution results. If something is unclear, document it and ask me when necessary.
- Follow the mindset of a Senior QC Engineer. Review the quality of your own work and identify gaps, risks, duplicate test cases, and missing coverage.
- Keep traceability between requirements, test cases, defects, and automation scripts.
- Separate confirmed information from assumptions and unverified findings.
- Don't mark a test as Passed unless it has actually been executed and the evidence supports the result.
- Don't modify the test expectations just to make a failing test pass.
- Be careful when interacting with the public demo. Start with read-only exploration and don't perform destructive actions or modify shared data without my approval.
- Keep credentials, tokens, and other sensitive information out of source control.
- Save your prompts, Skills, configurations, decisions, and experiment results so the workflow can be reused later.
- Inspect the existing project before creating or modifying files. Don't overwrite existing work without understanding it.

## 3. Project Setup and Tools

Before starting the testing work, inspect the current workspace and prepare a suitable project structure.

Create a `CLAUDE.md` file containing the project instructions, coding conventions, quality rules, and milestone approval process.

I also want to use Claude Code Skills and MCP integrations to make the workflow more reusable.

Research these resources when useful:
- https://www.skills.sh/
- https://github.com/mattpocock/skills
- https://mcpservers.org/
- https://mcp.directory/

Set up separate Claude Code Skills for the different stages of the project. Each Skill should have a clear purpose, required inputs, expected outputs, instructions, and a quality checklist.

I also want to configure MCP integrations for Playwright and Postman.

Before installing anything, check the available official or trustworthy implementations, their capabilities, permissions, dependencies, and configuration requirements. Show me the proposed setup and verify the integrations where possible. Don't assume an MCP is working just because its configuration file exists.

Keep the setup documented in `docs/tooling-and-mcp-setup.md`.

## 4. Project Milestones

### Milestone 0: Project Setup
- Inspect the existing workspace.
- Create the initial folder structure and `CLAUDE.md`.
- Set up the project plan and review process.
- Investigate and configure the Playwright and Postman MCPs.
- Create the first reusable Skill for project setup.
- Document the tools, configurations, permissions, and verification results.

Expected outputs: `CLAUDE.md`, `docs/project-plan.md`, `docs/tooling-and-mcp-setup.md`, initial project structure and setup Skill. Stop and wait for my approval before proceeding.

### Milestone 1: Explore the Application and Generate the PRD
First, explore the application at a high level to understand its main modules, navigation, available functionality, and limitations. Then generate a Product Requirements Document based on the information you can verify from the application and official documentation.

The PRD should include the product overview, user roles, functional requirements, relevant non-functional requirements, business rules, acceptance criteria, assumptions, and out-of-scope functionality. Give each requirement a unique ID so we can use it later for test design and traceability. Don't present assumptions as confirmed requirements. If you cannot verify something, clearly mark it as needing confirmation. Propose a detailed UI and API testing scope for me to review.

Expected outputs: `docs/application-inventory.md`, `docs/PRD.md`, initial requirements traceability document, a separate Skill for application exploration, a separate Skill for PRD generation. Stop and wait for my approval.

### Milestone 2: Detailed UI and API Exploration
After I approve the PRD and testing scope, explore the selected modules and API endpoints in more detail. Document the actual UI behavior, forms, filters, validations, workflows, API requests and responses, authentication requirements, and relationships between the UI and API where these can be verified. Use Playwright for browser exploration and Postman or the available API tools where appropriate. Record any limitations, unavailable endpoints, missing permissions, and questions that still need clarification.

Expected outputs: `docs/exploration-findings.md`, API endpoint inventory, relevant sanitized request and response examples, exploration evidence and unresolved questions, a separate Skill for detailed UI and API exploration. Stop and wait for my approval.

### Milestone 3: Generate and Review Test Cases
Use the approved PRD, exploration findings, and test design standards to generate the test suite. Before generating the test cases, establish the test design standards that will be followed. Use clear test steps, preconditions, test data, expected results, priorities, and requirement IDs. Cover the relevant positive, negative, boundary, validation, authorization, integration, and regression scenarios. Review the generated test cases for correctness, duplicates, missing coverage, unclear expected results, and unsupported assumptions.

The CSV must include two additional columns:
- valid in scope: Indicates whether the test case belongs to the approved testing scope.
- needs automation: Indicates whether the test case should be automated.

Keep these decisions separate. A test case can be valid in scope without being suitable for automation. Explain the reasons for out-of-scope cases and automation decisions. Preserve my review decisions and don't silently change them.

Expected outputs: `docs/test-design-standards.md`, `test-data/test-cases.csv`, `docs/traceability-matrix.md`, `docs/test-case-review.md`, a separate Skill for test design and review. Wait for me to review and approve the test suite before executing any tests.

### Milestone 4: Execute Approved Test Cases
Use the reviewed CSV as the source of truth. Execute only the test cases marked `Yes` in the `valid in scope` column. Record the actual results and distinguish between Passed, Failed, Blocked, and Not Executed. Investigate failures before reporting defects. For confirmed defects, document the reproduction steps, expected and actual results, severity, priority where appropriate, evidence, and related test case ID. Don't report a defect simply because a test failed. First consider whether the problem is caused by the application, test data, environment, or an incorrect test expectation. Generate an HTML report using the supplied example if available, or create a clear report of your own.

Expected outputs: `reports/manual-execution.html`, `reports/manual-execution-results.csv`, `docs/defects.md` (if applicable), execution evidence, a separate Skill for manual execution and reporting. Stop and wait for my approval.

### Milestone 5: Playwright Automation and Healing
Use the approved test cases marked `Yes` in both `valid in scope` and `needs automation` as the starting point for automation. Build the automation using Playwright and TypeScript unless there's a clear reason to choose another approach. The automation should be maintainable, reusable, and linked to the original Test Case IDs. Use reliable locators, meaningful assertions, reusable fixtures, appropriate test data, and clear configuration.

Run the automation using Claude Code in IntelliJ IDEA, and document the actual execution process and results. If the required environment or tooling is unavailable, explain the limitation rather than claiming the tests were run.

If a script fails, investigate the root cause before changing anything. Determine whether the issue comes from a locator, timing, test data, assertion, environment, or actual application defect. If a fix is needed, document the original failure, root cause, proposed change, reason for accepting the fix, and the results after rerunning the test. Run relevant regression tests where appropriate. Don't weaken assertions or change expected behavior simply to eliminate failures. If no healing is needed, document that honestly rather than inventing an experiment.

Expected outputs: Playwright automation code and configuration, `reports/automation-execution.html`, `reports/automation-results.csv`, `docs/healing-process.md`, `docs/healing-experiments.md`, a separate Skill for automation and healing. Stop and wait for my approval.

### Milestone 6: Final Reporting
After the previous milestones have been reviewed, consolidate the results into a final QA summary. Check that the PRD, exploration findings, test cases, execution results, defects, and automation reports are consistent with one another. Create an Excel workbook summarizing how each milestone was implemented, including its inputs, activities, tools, outputs, review status, and evidence. Also create an HTML flowchart or sequence diagram showing how the reusable workflow operates, including how each stage receives its inputs and produces outputs for the next stage.

Expected outputs: `reports/implementation-summary.xlsx`, `reports/workflow-diagram.html`, `reports/final-qa-report.html`, `docs/final-summary.md`, a separate Skill for final reporting.

## 5. Session and Progress Management

Maintain a clear record of the current milestone, completed work, approved decisions, outstanding questions, and next steps. Use project files as the main source of truth so we can continue the work in a new Claude Code session without losing important context. Keep a review log, decision log, and experiment log where appropriate.

At the end of every milestone, give me:
1. A summary of the completed work.
2. The files created or modified.
3. The checks and evidence collected.
4. Any assumptions, risks, or unresolved issues.
5. A checklist of items I should review.
6. The specific approval needed to continue.

Then stop and wait for my response.

## Start instruction (M0)
Start with Milestone 0 only. Inspect the existing workspace, check the current documentation for Claude Code Skills and the Playwright and Postman MCP integrations, and propose the project structure and configuration. Create the initial setup files and the project setup Skill where appropriate. Do not start exploring the application in detail, generate the PRD, or begin another milestone until I have reviewed and approved the setup.
