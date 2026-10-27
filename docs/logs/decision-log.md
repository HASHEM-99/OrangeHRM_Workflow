# Decision Log

**Status values:**
- **Proposed**: Claude's recommendation, not yet reviewed
- **Accepted (M0)**: confirmed by the reviewer for Milestone 0 setup
- **Provisional**: kept for now by the reviewer. **Not permanently approved**, and must be re-confirmed at the milestone where it takes effect.
- **Approved**: permanently approved by the reviewer
- **Rejected** / **Superseded**

Reviewer instruction (2026-10-24, R0.1): *"Keep the proposed decisions for now, but document them clearly so I can review or change them later. Do not treat them as permanently approved if they involve changes outside Milestone 0."*

To change a decision, add a new row that supersedes it. Never edit the history.

## Decisions

| ID | Date | Decision | Rationale | Takes effect in | Status | Re-confirm at |
|---|---|---|---|---|---|---|
| D-001 | 2026-10-24 | Playwright MCP: official `@playwright/mcp`, pinned to 0.0.83, project scope, **Chrome, fresh (isolated) profile, visible (headed) window** | First-party and verified working. Pinning gives reproducibility. An isolated profile keeps runs clean. | M0 (config) | **Accepted (M0)**: the reviewer confirmed Chrome, a fresh profile, and a visible window | Version upgrades need a new decision |
| D-002 | 2026-10-24 | Postman MCP: **hosted US server** (`https://mcp.postman.com/minimal`) with **browser (OAuth) login** | No secrets on disk. If the reviewer's account needs another region or auth method, **stop and ask** (no assumption). | M0 (config) | **Accepted (M0)**: the reviewer confirmed US hosted + browser login | If OAuth reveals a region or auth mismatch |
| D-003 | 2026-10-24 | Run API tests through Newman or Playwright `APIRequestContext`. Postman MCP manages collections only. | Postman MCP is documented as a Postman-API wrapper, and execution needs reproducible evidence | M2 / M4 | **Provisional** | M1 scope approval / M2 |
| D-004 | 2026-10-24 | Don't install third-party skill libraries; write project skills from `docs/templates/skill-template.md` | Avoids supply-chain risk, and skills are tailored to the milestone gates | M0–M6 | **Accepted (M0)** for the template. **Provisional** for later skills. | Each milestone's skill review |
| D-005 | 2026-10-24 | Automation stack: Playwright Test + TypeScript, Page Object Model + fixtures | Brief default. Same engine as the MCP. | M5 | **Provisional** | Start of M5 |
| D-006 | 2026-10-24 | Store evidence in `evidence/mN/`, redact credentials, and git-ignore raw MCP output | Traceable and safe for source control | M0–M6 | **Accepted (M0)** | — |
| D-007 | 2026-10-24 | Skills with side effects use `disable-model-invocation: true` (manual `/skill` only) | Keeps the reviewer in control of when stages run | M0–M6 | **Accepted (M0)** | — |
| D-008 | 2026-10-24 | `git init` the project. **No commits and no history changes without the reviewer's approval.** | Reviewer answer to Q-001 | M0 | **Approved** (reviewer instruction) | — |
| D-009 | 2026-10-24 | Install the Claude Code JetBrains plugin (`com.anthropic.code.plugin` 0.1.14-beta, Anthropic, PBC) in IntelliJ IDEA CE 2024.3. Marketplace CLI install failed (connection reset), so it was installed from disk using the official marketplace zip, with checks. | Reviewer answer to Q-004 ("if not installed, install"). See EXP-002. | M0 (prereq for M5) | **Done, awaiting review** of the install-from-disk method | — |
| D-010 | 2026-10-24 | API discovery starts from the official OrangeHRM API documentation and any docs in the project. No endpoints are invented, and credentials are requested only if the approved scope needs them. | Reviewer answer to Q-005 | M1 | **Approved** (reviewer instruction) | — |
| D-011 | 2026-10-24 | The HTML report example for M4 will be supplied by the reviewer when needed. Ask for it at the start of M4. | Reviewer answer to Q-003 | M4 | **Approved** (reviewer instruction) | — |
| D-012 | 2026-10-24 | M0 closed. Remaining questions and manual actions stay **open** and are raised only when the milestone that needs them begins (see the table below). | Reviewer instruction (R0.2): "Close Milestone 0 and make these questions open in decision log and make it when we need it" | M0 → M6 | **Approved** (reviewer instruction) | — |
| D-013 | 2026-10-24 | Exploration in M1 drives the same pinned Playwright MCP server through `scripts/mcp-run.mjs` (a direct MCP client), because the MCP tools are not loaded in the current Claude session until M-1 is done | Keeps to the approved tool (D-001) without waiting on M-1. Same server, flags, and isolation. | M1 | **Proposed** | End of M1 |
| D-018 | 2026-10-28 | First commit of M0+M1 work on `master`, local only | Reviewer asked to "push this work … including this session". The request to push is taken as approval to commit. There is no remote yet (Q-014). | M1 | **Approved** (reviewer instruction) | — |

## Open questions and deferred actions

These were raised during M0 and deliberately left open (D-012). Each one is raised again when its trigger milestone starts. None of them blocks the milestones listed before its trigger.

| ID | Item | Type | Owner | Raise again when | Blocks | Status |
|---|---|---|---|---|---|---|
| Q-003 | HTML report example for manual execution | Question | Reviewer | Start of M4 | `reports/manual-execution.html` layout | Open (D-011) |
| Q-006 | IntelliJ's marketplace connection reset when it was launched from the agent session. Does it also fail when the reviewer launches IntelliJ normally? | Question | Reviewer | Start of M5 | Plugin updates only | Open |
| Q-007 | Does the reviewer accept the install-from-disk method used for the Claude Code IntelliJ plugin (EXP-002)? | Question | Reviewer | Start of M5 | Use of the plugin for M5 runs | Open |
| M-1 | Approve the `playwright` project MCP server in an interactive `claude` session | Manual action | Reviewer | When exploration or execution must run inside an interactive session (M2 at the latest) | Interactive use of MCP tools. M1 uses `scripts/mcp-run.mjs` instead (D-013). | Open |
| M-2 | Approve `postman`, then log in through `/mcp` (US hosted, browser login) | Manual action | Reviewer | Start of M2, before API collections are created | Postman MCP tool verification, collection management | Open |
| M-3 | Open the project in IntelliJ, run `claude` in its terminal, and confirm "Connected to IntelliJ IDEA" | Manual action | Reviewer | Start of M5 | M5 run inside IntelliJ | Open |
| M-4 | Confirm the project skills are listed in the `/` menu | Manual action | Reviewer | Any session. Worth checking at the M1 review, since two new skills are added. | Nothing critical | Open |
| Q-008 | API under test: the demo's `/api/v2` instead of `api.orangehrm.com` (421)? | Question | Reviewer | **M1 review** (scope decision S-2) | API scope | Open |
| Q-009 | May we create and clean up our own `QA_AI_` test data on the shared demo? | Question | Reviewer | **M1 review** (scope decision S-1) | 16 UI requirements, ESS/supervisor coverage | Open |
| Q-010 | If Q-009 is "no": keep ESS/supervisor requirements as not executable? | Question | Reviewer | **M1 review** | M3 scope column | Open |
| Q-011 | Who can assign leave: Admin only (H9) or supervisors too (H3)? | Question | QC (to verify) / Reviewer | M2 | Supervisor leave tests | Open |
| Q-012 | Does the demo deduct pending leave from the balance (BR-007)? | Question | QC (to verify in M2) | M2 | Leave balance expectations | Open |
| Q-013 | Which password policy is configured on the demo (A-001)? | Question | QC (to verify read-only in M2) | M2 | Password validation expectations | Open |

| Q-014 | Which git remote should the work be pushed to (URL, and whether the repo already exists)? `gh` isn't installed, so I can't create a repo. | Question | Reviewer | When the reviewer wants to push | Push only. The local commit already exists. | Open |
| Q-015 | Playwright MCP timed out at Claude Code startup (30 s). Which fix: `MCP_TIMEOUT=60000`, pre-installing the package, or a retry? | Question | Reviewer | With M-1, before interactive MCP use (M2 at the latest) | Interactive Playwright MCP | Open |
## M1 proposals awaiting the reviewer

| ID | Date | Decision | Status |
|---|---|---|---|
| D-014 | 2026-10-24 | The API under test is `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2` with session-cookie auth. `api.orangehrm.com` is out of scope (Q-008 / S-2). | Proposed |
| D-015 | 2026-10-24 | Two-tier scope: read-only tests now, and write tests only on our own `QA_AI_` data if S-1 is approved | Proposed |
| D-016 | 2026-10-24 | Time, Recruitment, Performance, Claim, Buzz: smoke depth only (S-3). Admin configuration areas: out (S-4). | Proposed |
| D-017 | 2026-10-24 | `docs/rtm-scope.json` is the single place where scope decisions are recorded. The RTM is generated from it and the PRD by `scripts/build-rtm.mjs`. | Proposed |
