# Experiment Log

Records tool trials, verification attempts, and (from M5) healing experiments. Failed attempts are kept, not deleted.

## EXP-001: Playwright MCP smoke verification (M0, 2026-10-24)

- **Goal:** Prove that the configured Playwright MCP can drive a browser against the AUT. Read-only.
- **Method:** `scripts/verify-mcp.mjs` runs the MCP handshake and `tools/list`, then calls `browser_navigate` on the login page, `browser_snapshot`, and `browser_close`.
- **Run 1:** Handshake PASS (25 tools). Smoke **FAIL**: the snapshot response was 137 chars and the `.yml` file it pointed to was 0 bytes. No "Login" button was found. Evidence: `evidence/m0/mcp-verification-run1-smoke-fail.json`.
- **Root cause analysis:** Navigation succeeded (URL and title correct). The login page is a client-rendered SPA, so the snapshot ran before the components mounted. This is a flaw in my verification script, not in the server or the AUT.
- **Change:** Added `browser_wait_for { text: "Login", time: 15 }` before the snapshot. Also made the script follow a snapshot file link if the server returns one.
- **Run 2:** PASS. The snapshot has heading "Login", textboxes "Username" and "Password", and button "Login". Evidence: `evidence/m0/mcp-verification.json`, `evidence/m0/playwright-mcp-login-snapshot.yml`.
- **Follow-up:** Added credential redaction to the script, since the demo prints its credentials on the page. Run 3 (regression after that change): PASS, and the output was redacted.
- **Lesson for later milestones:** Always wait for SPA content before snapshots or assertions. This goes into the exploration and automation skills.

## EXP-002: Install the Claude Code plugin in IntelliJ IDEA (M0, 2026-10-24)

- **Goal:** Satisfy the reviewer's Q-004 instruction: "if not installed, install."
- **Baseline:** IntelliJ IDEA CE 2024.3 (IC-243.21565.193). The plugins dir contained only `keymap-vscode`, so the Claude Code plugin was **not installed**. IntelliJ was not running.
- **Compatibility check:** The marketplace API for `com.anthropic.code.plugin` at build IC-243.21565.193 returned version 0.1.14-beta, vendor Anthropic, PBC, `since-build=242`. Compatible.
- **Attempt 1:** `idea64.exe installPlugins com.anthropic.code.plugin` exited 1 with `java.net.SocketException: Connection reset` during the marketplace lookup.
- **Attempt 2:** Same command, same result. Ruled out a transient failure.
- **Root cause (partly confirmed):**
  - curl reaches the marketplace fine.
  - The IDE's JVM HTTP client gets connection resets. This also happened in the GUI IDE started from this session (update and broken-plugins checks failed the same way).
  - **Unconfirmed:** whether this is caused by this agent session's network sandbox or by the machine's network or Java settings. To be checked when the reviewer launches IntelliJ normally.
- **Attempt 3 (accepted):** Install from disk, a JetBrains-supported method.
  - Downloaded the official zip from `plugins.jetbrains.com/pluginManager?action=download…`, which redirected to `downloads.marketplace.jetbrains.com/.../claude-code-jetbrains-plugin-0.1.14-beta.zip`.
  - Size 11,343,522 bytes, which equals the marketplace listing.
  - sha256 `bac67aaf…338096`.
  - The `plugin.xml` inside has id `com.anthropic.code.plugin`, vendor Anthropic, PBC.
  - Extracted to `%APPDATA%\JetBrains\IdeaIC2024.3\plugins\`.
  - I did **not** bypass the tool sandbox.
- **Verification:** Started the IDE. `idea.log` shows `Loaded custom plugins: Claude Code [Beta] (0.1.14-beta)`. The `claude` CLI is on PATH (2.1.278). Evidence: `evidence/m0/intellij-claude-plugin.txt`.
- **Not yet verified:** The end-to-end IDE ↔ CLI connection (`/ide`, "Connected to IntelliJ IDEA"). This needs the reviewer to open the project and run `claude` in IntelliJ's terminal.
- **Side effect to note:** The plugin's auto-update may fail if IntelliJ's marketplace connectivity issue also happens outside this session.

## EXP-003: Credential redaction corrupted evidence (M1, 2026-10-24)

- **Run 1** of `scripts/plans/m1-01-login-dashboard.json`: login and capture succeeded. But the runner redacted every occurrence of the username, which is the common word "Admin". The **Admin** menu label became `<REDACTED>`, and its URL became `/admin/view<REDACTED>Module`.
- **Root cause:** global literal redaction of a non-secret, common value.
- **Change:** the password is redacted everywhere. The username is masked only in the step that types it (step-scoped secrets in `scripts/mcp-run.mjs`).
- **Run 2:** the Admin label and URL are intact, and the password is absent from all files (`grep` check). Run 1's files were overwritten by run 2. The only lasting record of run 1 is this entry and the "John Doe" observation in the inventory.

## EXP-004: Maintenance wait failure (M1, 2026-10-24)

- **Module tour:** `browser_wait_for "Maintenance"` timed out.
- **Investigation:** the snapshot shows `/maintenance/purgeEmployee` with an **Administrator Access** re-authentication form. The page never shows the word "Maintenance" before re-authentication.
- **Conclusion:** the wait text was wrong. This is not an application issue. The form was not submitted. Recorded as REQ-MAINT-001 / BR-012.

## EXP-005: Playwright MCP used directly in the session (M2, 2026-10-29)

- **Goal:** Check whether the project MCP server now works inside Claude Code. On 2026-10-28 it timed out at startup (Q-015).
- **Result:** The `mcp__playwright__*` tools loaded. `browser_navigate` to the login page and `browser_close` worked. This **closes M-1 and Q-015** for this session.
- **Decision (D-024, proposed):** direct tools for interactive checks; `scripts/mcp-run.mjs` for the repeatable bulk captures (same server and flags).

## EXP-006: Dependency dropdowns empty on the Admin's own record (M2, 2026-10-29)

- **Run** `m2-03-admin-dependencies`: the PIM Job tab dropdown snapshots for employee 7 returned nothing, and the Salary "Add" click failed.
- **Investigation:** employee 7 is the logged-in Admin's own record. Its Job tab renders values as text with disabled inputs (self-record restriction), so there are no dropdowns to open. This isn't an application defect.
- **Change:** re-captured on employee 116 (`m2-05`). The Salary "Add" selector matched two buttons (Salary and Attachments). It was fixed with `>> nth=0` (`m2-05b`).
- **Result:** all 6 dropdowns captured. They match the Admin lists.

## EXP-007: Benign step errors in the Admin page capture (M2, 2026-10-29)

- `login-submit`: the click succeeded, but waiting for the navigation exceeded 5 s on a slow response. The next step reached the Dashboard.
- `social-auth-wait`: the wait text "Providers" was wrong. The heading is "Provider List". The snapshot was still captured.
- **Lesson:** take wait texts from the observed headings, and treat a slow demo as an environmental factor.

## EXP-008: Validation plan generator bugs caught before running (M2, 2026-10-29)

- **Found before execution:**
  - The Education label is "Level" and the Work Shift label is "Shift Name", not "Name".
  - A scripted edit broke the label regex escaping (`\*` collapsed to `*`).
  - The edit also left an undefined variable in the Location cases.
- **Fix:** label-aware cases, a corrected regex (`label:text-matches("^Name\*?$")`), and explicit `field('Name')` for Location. Checked by printing the generated selector before the run.
- **Run:** 62 cases, 0 step errors.

## EXP-009: Option comparison false differences (M2, 2026-10-29)

- **The first comparison reported mismatches:** job titles 32 vs 34, employment statuses 7 vs 6, skills 24 vs 22, subunits 1 vs 16.
- **Investigation:**
  - Job titles were added by visitors between the captures. PIM's own API response at that moment matched exactly.
  - The employment status was deleted by a visitor in the same window.
  - Employee 7 already had 2 of the skills, which the form excludes.
  - Subunits come back as a tree, and my script read only the top level.
- **Fix:** the script flattens trees, and each difference is explained in `option-comparison.md`. **None are defects.**
- **Lesson:** compare against the API response captured at the same moment, never against an earlier list.

## EXP-010: Read-only exploration of the Needs Review cases (M3, 2026-10-29)

- **Goal:** more information for the reviewer's decisions on the 34 `Valid in Scope = Needs Review` cases. No test case was executed or given a verdict.
- **Method:**
  - three runner plans (`scripts/plans/m3-01…03`): page views, GET-only fetches, the Structure Edit switch (a UI mode, turned off again), and typing one password without saving
  - two research agents, one on the v5.9 source and one on the official docs
  - I re-checked the decisive claims myself (demo mode, termination, delete guards, root guard, two doc quotes)
- **Observed, not caused by us:** typing the password makes the form itself call `POST /api/v2/auth/public/validation/password`. It validates only and stores nothing; M2 typing triggered the same call.
- **Results:** `docs/needs-review-decision-brief.md` (N-1 to N-15). Q-018 is answered: the demo runs in demo mode.
- **Data impact:** none. No Save, no delete, no setting changed.

## EXP-011: M4 execution harness and environment issues (2026-10-29/30)

- **Harness defects found and fixed during execution:**
  - row counting and icon-cell parsing; HTML-escaped API text
  - dropdown `:text-is` (matches the smallest element)
  - checkbox visibility through ancestors (a false PASS was caught and its run aborted)
  - group B browser never logged in
  - form-value and loading waits (OXD forms ignore Save while loading)
  - the 5-second MCP wait cap
  - currency option label
  - Change Password checkbox selector
  - tree delete icon `bi-trash-fill`
  - a JSONL rewrite that could truncate the log on a full disk
- **Environment issues:**
  - scheduled demo resets at about 00:00 and 12:00 UTC (sessions dropped, data reverted)
  - the test PC slept
  - network errors (`net::ERR_ABORTED`)
  - C: drive full
  - low memory (600 MB free)
- **Outcome:** one confirmed application defect (DEF-001); three test-design corrections proposed. Full history: `docs/m4-execution-summary.md` §3.

## Where later experiments are recorded (note added 2026-11-01, R5.26)

This log ends at **EXP-011**. From M5, healing experiments continue the same `EXP-NNN` numbering in **`docs/healing-experiments.md`**, starting at **EXP-012** (D-050). That file is read by `scripts/m5/build-report.mjs` and `scripts/m5/build-index.mjs`, so it stays where it is. The entries above are unchanged.
