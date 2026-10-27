# Review Log

One entry per review round. Reviewer comments are recorded verbatim or closely paraphrased, with the resulting changes.

## R0.1: M0 initial submission (2026-10-24)

**Submitted:**
- `CLAUDE.md`, `docs/project-plan.md`, `docs/tooling-and-mcp-setup.md`
- `.mcp.json`, the `qa-project-setup` skill, the skill template
- `evidence/m0/`

**Reviewer outcome:** Setup direction accepted, with instructions. **M0 is not yet closed.** Continue M0 only.

| # | Reviewer feedback | Action taken | Status |
|---|---|---|---|
| 1 | Proceed with the proposed setup, milestone table, risks, setup skill, and skill template. Keep the approval gates. | No structural change. Gates remain in `CLAUDE.md` and `project-plan.md`. | Done |
| 2 | Playwright: Chrome, a fresh profile, a visible window | Already configured this way (`--browser chrome --isolated`, headed). Documented as reviewer-confirmed. | Done |
| 3 | Postman: hosted US server and browser login. No credentials or tokens in files or logs. | Already configured with no secrets. Added a "stop and ask on region/auth mismatch" rule to the docs and the skill. | Done. OAuth login is pending (user action). |
| 4 | Keep D-001…D-007, documented and changeable. Not permanent if outside M0. | Decision log restructured with the statuses Accepted (M0) / Provisional / Approved, plus "re-confirm at". | Done |
| 5 | Q-001: `git init`, no commits or history changes without approval | `git init` done. Nothing staged or committed. Recorded as D-008. | Done |
| 6 | Q-002: US + browser login. If a different region or auth is needed, stop and ask. | Recorded as D-002 and in the skill. | Done |
| 7 | Q-003: report example will be supplied when needed | Recorded as D-011. Reminder added to the M4 plan. | Done |
| 8 | Q-004: check the Claude Code plugin in IntelliJ, and install it if missing | It was not installed. Installed it and verified the IDE loads it (EXP-002, D-009). | Done. The install method is for review. |
| 9 | Q-005: no docs. Start from official OrangeHRM API docs and project docs. No invented endpoints. Ask for credentials only if needed. | Recorded as D-010. Scheduled as the first API task of M1 (not started). | Recorded |

## R0.2: M0 resubmission (2026-10-24)

**Submitted:** updates from R0.1, IntelliJ plugin install evidence, `git init`.

**Reviewer outcome:** **M0 closed** (2026-10-24).

Reviewer's words: *"Close Milestone 0 and make these questions open in decision log and make it when we need it. Start in Milestone 1."*

**Action taken:** Q-003, Q-006, Q-007 and manual actions M-1 to M-4 were moved to the "Open questions and deferred actions" table in `decision-log.md`, each with the milestone that will raise it again (D-012). M1 started.

The reviewer also supplied writing rules for the PRD skill. They are saved verbatim in `prompts/01-prd-writing-rules.md`.

## R1.1: M1 submission (2026-10-24)

**Submitted:**
- `docs/application-inventory.md`, `docs/PRD.md`, `docs/requirements-traceability.md` (+ `docs/rtm-scope.json`), `docs/test-scope-proposal.md`
- the `qa-app-exploration` and `qa-prd-generation` skills
- `evidence/m1/`

**Self-review changes made before submission:**

| What | Why |
|---|---|
| REQ-ADM-005: "edit and delete icons" downgraded to "two unlabeled icon buttons", with the meaning marked NC | The snapshot shows buttons with no accessible names. Edit/delete was my assumption. |
| REQ-PIM-004: Employee Id pre-fill upgraded from Doc to Obs | The snapshot shows the value "0395" (E4) |
| REQ-AUTH-008: "Username (read-only)" → "plain text (not editable)" | The snapshot shows a paragraph, not an input |
| PRD §1 time span corrected from "15" to "about 20 minutes", and the provenance of "John Doe" stated | Timestamps 15:59–16:18. The first value is not in saved evidence. |
| RTM: "Source includes NC" metric split into "only source NC" (1) and "NC parts in acceptance criteria" (13) | The original label understated the unverified content |
| Agent-collected Doc/Src facts: re-checked a sample against v5.9 source (password policy, username 5–40, name 30, ID 10, leave status codes). All matched. | The rest are cited with URLs but not individually re-read. This is stated in the PRD. |

**Reviewer outcome:** Pending
