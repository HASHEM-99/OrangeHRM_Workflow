# Healing Process: OrangeHRM Admin M5 Suite

| | |
|---|---|
| Version | 1.0 (2026-10-31) |
| Method | Skill `qa-automation-healing` (`.claude/skills/qa-automation-healing/SKILL.md`, D-050). This page adds only what is specific to this project. |
| Log | `m5-automation/docs/healing-experiments.md` (created by the first healing session), IDs continue the project's `EXP-NNN` numbering (next: EXP-012) |
| Applies to | Failures of the 32 M5 tests (`m5-automation/docs/m5-automation-selection.md`) |
| Environment (R5.1) | **Healing reruns happen only in IntelliJ IDEA** (Claude Code in IntelliJ's terminal, `/ide` connected, `m5-automation/scripts/record-environment.mjs` true). Code may be prepared in VS Code, but no test runs there. |

## 1. When healing happens

1. `qa-playwright-automation` runs the suite (after G3), writes `m5-automation/reports/<runId>/failure-handoff.md` and **stops**. It never changes a failing test.
2. The reviewer approves a healing session (**H1**) for named failures.
3. `/qa-automation-healing <runId>` investigates, and fixes only what H1 allows.
4. `qa-playwright-automation report` regenerates the report from the run output and the healing log.

## 2. Project-specific evidence

For each failure, the healing session gathers:
- Playwright's own output for the run (`test-results/<runId>/output/`, `m5-automation/reports/<runId>/results.json`).
- The M4 result of the same case (`m4-manual-execution/reports/manual-execution-results.csv`). The M4 harness (`m4-manual-execution/scripts/`) shows the steps and waits that worked manually.
- A read-only check of the same step:
  - UI, through the Playwright MCP (`browser_snapshot`, no state changes)
  - API, with a GET in the Admin session
- Known environment hazards:
  - **Resets:** the demo resets about 00:00 and 12:00 UTC. Compare with the failure time.
  - **Visitor changes:** visitors change shared data (F-03). The run's sweeps are in `test-results/<runId>/state/`.
- Known defects (`project/defects.md`). **DEF-001** (sub unit rename) is the expected cause of a TC-ADM-144 failure. It is confirmed by evidence, not assumed.

## 3. Project rules on top of the skill

| Rule | Detail |
|---|---|
| Locator order | `getByRole` → `getByLabel` → `getByText` → `getByTestId` → CSS. No XPath. OXD labels aren't linked to their inputs, so form fields are scoped by `.oxd-input-group` (`m5-automation/automation/support/oxd.ts`). |
| Secrets | Passwords are only entered through `fillSecret()`. Traces stay off in specs that type passwords. Run `node m5-automation/scripts/secret-scan.mjs <runId>` before copying any output. |
| Test data | Only the approved `QA_AI_` records (plan v0.3 §5, Q-025, Q-030), tracked by id. A healing rerun of a data test creates the same records again, with cleanup by `data.teardown.ts` and a sweep. |
| Shared components | `m5-automation/automation/support/*` and `m5-automation/automation/pages/*` are used by many tests. Changing them needs **H2**, and the affected tests are listed before rerunning. |
| Reruns | Use `npx playwright test --grep "<TC-ID>" --retries=0`. A data test in the serial chain (`30-ess-user-lifecycle`) can only be rerun with the chain's earlier tests, because it depends on them. That wider rerun needs H2. |
| Expected results | Never changed in healing. The "Needs confirmation" items stay annotations (Q-026). A wrong expectation goes to the reviewer as a test design question (as with D-041). |
| Git | No commits. Each code change is recorded as a diff in its experiment entry. |
