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
