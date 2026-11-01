# Tooling and MCP Setup

| | |
|---|---|
| Owner | Claude (Senior QC role) |
| Reviewer | Project owner |
| Milestone | M0 |
| Status | **M0 closed by the reviewer after this resubmission (R0.2, D-012, 2026-10-24).** This records the closure, not an approval of every item: the items still open in §0 were moved to the open questions in `project/logs/decision-log.md` (D-012), and §0 shows their state on 2026-10-24. The later additions (skills table update; "M5: Playwright Test setup", D-051) were not part of the M0 review. |
| Last updated | 2026-10-24 (after review R0.1); skills table and M5 section added 2026-10-31; status row updated 2026-11-01 (R5.27) |

## 0. Summary of status

| Item | Status | Your action needed? |
|---|---|---|
| Playwright MCP: Chrome, fresh profile, visible window (D-001) | **Verified** (direct MCP test) | **Yes:** approve in Claude Code (§3.4) |
| Postman MCP: US hosted, browser login (D-002) | **Partially verified** (reachable, asks for OAuth) | **Yes:** approve, then log in (§4.5) |
| Git repository (D-008) | **Done:** `git init`, nothing committed | No (commits only on your request) |
| Claude Code plugin in IntelliJ (D-009) | **Verified installed and loaded** by the IDE | **Yes:** check the IDE ↔ CLI connection (§8) |
| Project skill `qa-project-setup` | Created | **Yes:** confirm it appears in the `/` menu (§5) |
| OrangeHRM API base URL | **Not verified.** Deferred to M1 (D-010). | No |

This document covers the tools used in this project, why each was chosen, how it's configured, the permissions involved, and the verification evidence.

**How to read the statuses:**
- **Verified**: run in this environment, with saved evidence.
- **Configured**: the config exists, but it hasn't been exercised end-to-end.
- **Pending (user)**: needs an action only the user can perform.

---

## 1. Local environment (Confirmed, `m0-project-setup/evidence/environment.txt`)

| Tool | Version / state | Needed for |
|---|---|---|
| OS | Windows 11 Home 10.0.26200 | — |
| Node.js / npm / npx | v26.4.0 / 11.17.0 / 11.17.0 | MCP servers, Playwright (requires Node ≥ 18) |
| Claude Code | 2.1.278 | Agent, skills, MCP client |
| Git | 2.47.0 | Version control. `git init` was run on 2026-10-24 (D-008). **No commits.** |
| Java | 21.0.3 | IntelliJ IDEA |
| IntelliJ IDEA | Community Edition 2024.3 (IC-243.21565.193) | M5 run requirement. Claude Code plugin 0.1.14-beta **installed and loaded** (§8). |
| Google Chrome, Microsoft Edge | Installed | Playwright MCP browser channel (`chrome`) |
| Playwright browser cache | chromium-1228, firefox-1532, webkit-2311 in `%LOCALAPPDATA%\ms-playwright` | M5 cross-browser runs (to be revalidated against the pinned `@playwright/test` version) |
| Python | **Not installed** | Not required. Excel (M6) will be produced with a Node library unless decided otherwise. |

## 2. Resources researched

| Source | What was taken from it |
|---|---|
| [Claude Code: Skills](https://code.claude.com/docs/en/skills) | Project skills live in `.claude/skills/<name>/SKILL.md`. Frontmatter fields: `name`, `description`, `disable-model-invocation`, `allowed-tools`, `argument-hint`, `context`. Keep a skill under 500 lines and use supporting files. |
| [Claude Code: MCP](https://code.claude.com/docs/en/mcp) | Scopes are local, project (`.mcp.json`), and user. `${VAR}` / `${VAR:-default}` expansion. Project servers require interactive approval. Verify with `claude mcp list` and `/mcp`. |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Official Microsoft server. Flags and capabilities, plus security notes: not a security boundary, and `browser_run_code_unsafe` is RCE-equivalent. |
| [postmanlabs/postman-mcp-server](https://github.com/postmanlabs/postman-mcp-server) and [Postman docs: remote server](https://learning.postman.com/docs/reference/postman-api/postman-mcp-server/postman-mcp-remote-server) / [local server](https://learning.postman.com/docs/reference/postman-api/postman-mcp-server/postman-mcp-local-server.md) | Official Postman server (Apache-2.0). Remote modes are minimal, code, and full. OAuth is available on the US remote; API keys are used for EU and local. |
| [mattpocock/skills](https://github.com/mattpocock/skills) (MIT) | Two patterns: splitting skills by who invokes them (user vs. model), and keeping one discipline per skill. Its `diagnosing-bugs` (reproduce → minimise → fix → regression) and `to-spec` skills are useful references for M4/M5 and M1. **Nothing installed.** |
| skills.sh, mcpservers.org, mcp.directory | Directories only. Both MCPs chosen here are first-party (Microsoft, Postman), so no third-party listing was needed. Third-party alternatives were **not** adopted, because they add supply-chain risk without adding capability. |

## 3. Playwright MCP

### 3.1 Choice

| Option | Decision |
|---|---|
| `@playwright/mcp` (official, Microsoft) | **Selected.** First-party, actively released (0.0.83, published 2026-09-28), uses the accessibility tree, which suits locator discovery. |
| Playwright CLI + skills (mentioned in the official README as more token-efficient) | Kept as a fallback for M5 if MCP token use becomes a problem. |
| Third-party Playwright MCPs | Rejected (supply chain, no added value). |
| Claude in Chrome (already available in this session) | Not the primary tool. It drives the user's real Chrome profile, while Playwright MCP gives an isolated, reproducible session. It may be used for ad-hoc visual checks only, with approval. |

### 3.2 Configuration (`.mcp.json`, project scope, committed, no secrets)

```json
"playwright": {
  "type": "stdio",
  "command": "cmd",
  "args": ["/c", "npx", "-y", "@playwright/mcp@0.0.83",
           "--browser", "chrome", "--isolated", "--output-dir", ".playwright-mcp"]
}
```

| Setting | Why |
|---|---|
| `cmd /c npx` | Native Windows needs a shell wrapper to resolve `npx.cmd`. Verified working (§3.4). |
| `@0.0.83` pinned (not `@latest`) | Reproducible results. An upgrade is a logged decision, not a silent drift. |
| `--browser chrome` | Uses installed stable Chrome, the most common real-user browser. |
| `--isolated` | In-memory profile: no cookies or sessions persist between runs, which keeps them clean and keeps the user's profile untouched. |
| `--output-dir .playwright-mcp` | Raw snapshots, console logs, and screenshots land here (git-ignored). Curated, redacted copies go to the milestone's `evidence/` folder (`mN-*/evidence/`). |
| Headed (default) | The reviewer can watch exploration. Add `--headless` for unattended runs. |
| No `--caps` | Core tools only. `network`, `storage`, `devtools`, and `testing` can be enabled later if a milestone needs them. That would be a logged decision. |
| No `--allowed-origins` | Not a security boundary per the README, and it could break third-party assets the AUT loads and produce false findings. The read-only rule in `CLAUDE.md` is the actual control. |

### 3.3 Permissions and risks

- The server can launch a browser and visit any URL. `browser_evaluate` and `browser_run_code_unsafe` can run arbitrary code. **Control:** `CLAUDE.md` forbids using them to change application state, and Claude Code asks for permission before each MCP tool call unless the user allow-lists it.
- File access is limited to workspace roots by default, and `file://` is blocked. The default is kept; `--allow-unrestricted-file-access` is not set.
- `npx -y` downloads the package from npm on the first run. Pinning the version limits drift.

### 3.4 Verification: **Verified** (2026-10-24)

Method: `node project/scripts/verify-mcp.mjs --smoke-url https://opensource-demo.orangehrmlive.com/web/index.php/auth/login`. This talks MCP JSON-RPC directly over stdio with the exact command from `.mcp.json`, independent of Claude Code.

| Check | Result | Evidence |
|---|---|---|
| Server starts and answers `initialize` | PASS: `Playwright 1.64.0-alpha`, protocol `2025-06-18` | `m0-project-setup/evidence/mcp-verification.json` |
| `tools/list` | PASS: 25 tools (navigate, snapshot, click, type, fill_form, select_option, wait_for, network_requests, console_messages, take_screenshot, …) | same |
| Read-only smoke: navigate to the login page and take a snapshot | PASS: title "OrangeHRM"; the snapshot contains heading "Login", textbox "Username", textbox "Password", button "Login" | `m0-project-setup/evidence/playwright-mcp-login-snapshot.yml` (credentials redacted) |
| First smoke attempt | FAIL in **my verification script**, not in the server. The snapshot was taken before the SPA rendered and came back empty. Fixed by adding `browser_wait_for`. See EXP-001. | `m0-project-setup/evidence/mcp-verification-run1-smoke-fail.json` |
| Visible in Claude Code | `⏸ Pending approval`. This is expected for project `.mcp.json` servers. | `m0-project-setup/evidence/claude-mcp-list.txt` |

**Reviewer confirmation (R0.1):** Chrome, a fresh browser profile, and a visible window are confirmed. No change was needed.

**Pending (user), manual action M-1:** start an interactive `claude` session in this folder, approve `playwright` when prompted (or run `/mcp`), and confirm it shows `✔ Connected`.

Incidental observation (unverified, for M1): the login page console logs a Chrome DOM advisory, "Input elements should have autocomplete attributes". This is not a defect claim.

## 4. Postman MCP

### 4.1 Choice

| Option | Auth | Decision |
|---|---|---|
| **Remote US, minimal** `https://mcp.postman.com/minimal` | OAuth (no key on disk) | **Proposed.** No secret in any file, and no local process. The minimal toolset is enough to manage workspaces, collections, and environments, and loads fewer tools into context. |
| Remote US, full (`/mcp`, 100+ tools) | OAuth | Switch to it only if a needed tool is missing from minimal. Heavier on context. |
| Local `npx @postman/postman-mcp-server@2.14.0` | `POSTMAN_API_KEY` env var | Fallback if OAuth is not possible. The key goes in `.env` / user env only. |
| Remote EU | API key only | Only if the user's Postman account is EU-hosted (Q-002). |

### 4.2 Important capability caveat (Documented / Needs confirmation)

The Postman MCP wraps the **Postman API**: your Postman workspaces, collections, environments, and so on. Based on the documentation reviewed, it is **not** a general HTTP client for sending requests to OrangeHRM. **Needs confirmation:** whether any tool in the selected toolset executes requests or collection runs. That can only be checked after the OAuth login, by listing the tools.

**Proposed API execution path (pending M1/M2 decision):**
- Postman MCP organises and stores the collection.
- Actual calls run through **Newman** (the Postman CLI runner) or **Playwright `APIRequestContext`**, so they're reproducible and produce evidence. One of these will be chosen once the API is confirmed.

### 4.3 Configuration

```json
"postman": { "type": "http", "url": "https://mcp.postman.com/minimal" }
```

No headers and no secrets. Claude Code runs the OAuth flow via `/mcp`.

### 4.4 Permissions and risks

- OAuth grants the MCP access to **your Postman account**. It could create or modify workspaces and collections. **Control:** `CLAUDE.md` allows writes only to a workspace or collection you approve. Proposed name: `OrangeHRM-QA-AI`.
- Remote server: data you send to it (collection content) is processed by Postman. Sanitize examples before upload: no tokens or cookies.

### 4.5 Verification: **Partially verified**

| Check | Result | Evidence |
|---|---|---|
| Endpoint reachable, MCP `initialize` | HTTP **401** with `WWW-Authenticate: Bearer resource_metadata=…/oauth-protected-resource/minimal`. This is the expected OAuth challenge. | `m0-project-setup/evidence/mcp-verification.json` |
| Visible in Claude Code | `⏸ Pending approval` | `m0-project-setup/evidence/claude-mcp-list.txt` |
| Authenticated tool listing | **Not verified.** It needs your Postman login. | — |

**Reviewer confirmation (R0.1):** hosted US server and browser login. **Region rule:** if the login fails, or Postman reports that your account is in another region (EU) or needs a different authentication method, I will **stop and ask**. I won't switch to EU, an API key, or the local server on my own.

**Pending (user), manual action M-2:**
1. Approve `postman` in an interactive session.
2. Run `/mcp`, choose postman, and authenticate in the browser. **The token is held by Claude Code, not written to project files.**
3. Tell me, and I will list the tools, record them as evidence (tool names only, no tokens), and confirm the caveat in §4.2.

## 5. Claude Code skills

- Location: `.claude/skills/<skill-name>/SKILL.md` (project scope, versioned with the repo).
- Standard structure: `project/templates/skill-template.md`. Each skill states its purpose, required inputs, expected outputs, step-by-step instructions, and a quality checklist.
- Skills with side effects (setup, execution, automation) set `disable-model-invocation: true`, so they run only when you type `/skill-name`.
- External skill libraries (mattpocock/skills, skills.sh) were reviewed for patterns. **None installed.** If you want any installed, that's a separate decision (they're MIT-licensed, but anything installed should be read first).

| Skill | Milestone | Status |
|---|---|---|
| `qa-project-setup` | M0 | Created: `.claude/skills/qa-project-setup/` |
| `qa-app-exploration`, `qa-prd-generation` | M1 | Created |
| `qa-deep-exploration` | M2 | Created |
| `qa-test-design-review` (uses `qa-test-design-standard`) | M3 | Created |
| `qa-manual-execution` + vendored `generate-qa-report` | M4 | Created |
| `qa-playwright-automation` (automation, execution, reporting) and `qa-automation-healing` (healing) (D-050) | M5 | Created |
| `qa-final-reporting` | M6 | Planned |

**Manual action M-4 (user):** in a new interactive `claude` session in this folder, type `/` and confirm `qa-project-setup` is listed. Don't run it; it would re-verify the setup. Optionally run `/qa-project-setup verify-only` to re-run the verification.

## 6. OrangeHRM API: initial observation only (to be investigated in M1)

| Observation | Status |
|---|---|
| `GET https://api.orangehrm.com/` → **HTTP 421 Misdirected Request** (nginx) | Confirmed (2026-10-24, `m0-project-setup/evidence/environment.txt`) |
| What `api.orangehrm.com` is for, and whether it's usable for this project | **Needs confirmation** in M1 from the official OrangeHRM API docs and any project docs (none exist in the project today). Not assumed. Credentials will be requested only if the approved scope needs them (D-010). |
| `GET https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/` → 404 | Confirmed. This only shows that the bare path has no index; it says nothing about the endpoints under it. |
| The demo UI likely calls internal `/web/index.php/api/v2/...` endpoints with a session cookie | **Assumption.** To be checked in M1 and M2 via network capture. |

## 7. Other settings

| File | Content | Reason |
|---|---|---|
| `.claude/settings.json` | `deny` Read/Edit of `./.env` and `./.env.local` | Stops Claude from reading secrets into context |
| `.gitignore` | `.env*` (except `.env.example`), auth/storage state, Playwright output, raw MCP output | Keeps secrets out of version control |
| `.env.example` | Variable names only | Documents the configuration without values |

## 8. IntelliJ IDEA + Claude Code plugin (for M5)

| | |
|---|---|
| Docs | [Claude Code: JetBrains IDEs](https://code.claude.com/docs/en/jetbrains) |
| Plugin | **Claude Code [Beta]**, id `com.anthropic.code.plugin`, version 0.1.14-beta, vendor **Anthropic, PBC**, `since-build=242` (compatible with IC-243) |
| What it does | Runs the `claude` CLI in the IDE terminal and connects to it. It provides IDE diff viewing, selection context, and a diagnostics tool (`getDiagnostics`). It does **not** bundle the CLI. The CLI is installed separately (2.1.278, on PATH). |
| Install method | Marketplace CLI install (`idea64.exe installPlugins`) failed twice with `Connection reset`. Installed from disk using the official marketplace zip instead (size and descriptor checked). See EXP-002 and `m0-project-setup/evidence/intellij-claude-plugin.txt`. |
| Verified | `idea.log`: `Loaded custom plugins: Claude Code [Beta] (0.1.14-beta)` |
| Not verified | The IDE ↔ CLI connection. This needs manual action M-3. |
| Security notes (from the docs) | The plugin runs a local MCP server (`ide`) on loopback with a per-start token. Keep "Accept connections from all network interfaces" **off**. The project's `.env` Read deny rule also stops the IDE from sharing `.env` selections. The docs advise against `acceptEdits` and auto mode in JetBrains, because Claude could edit IDE config files that the IDE executes. **Recommend Manual (default) permission mode when running in IntelliJ.** |
| Open observation | IntelliJ's own marketplace calls also failed when it was started from this session. Unknown whether this also happens when you start it normally. If it does, plugin auto-updates won't work, and network or proxy settings in IntelliJ may need checking. |

**Manual action M-3 (user):**
1. In IntelliJ (it's currently open with no project), choose **File → Open** and open this project folder.
2. Open the IntelliJ **Terminal** and run `claude`. Alternatively, run `/ide` from an external `claude` session.
3. Confirm you see `Connected to IntelliJ IDEA`, or that `/ide` lists IntelliJ.
4. Optional: check **Settings → Plugins → Installed → Claude Code [Beta]** is enabled.

Opening the project creates an `.idea/` folder. Its personal files are already git-ignored (`workspace.xml`, `shelf/`).

## 9. Git

- `git init` was run on 2026-10-24 (D-008). The default branch is whatever the local git config sets.
- **No files are staged or committed.** Commits and history changes happen only with your approval.
- `.gitignore` excludes `.env*`, auth/storage state, Playwright output, and raw MCP output. Run `git status --ignored` before the first commit to double-check.

## 10. How to re-verify (reusable)

```bash
node project/scripts/verify-mcp.mjs --smoke-url https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
claude mcp list          # Claude Code's view (after approval: ✔ Connected / ! Needs authentication)
```

Inside a session, run `/mcp` for status and authentication.

## M5: Playwright Test setup (2026-10-31, Q-024 approved, D-051)

| Item | Version / value |
|---|---|
| Node / npm | v26.4.0 / 11.17.0 |
| `@playwright/test` | **1.64.1** (exact pin, `package.json` devDependencies) |
| `typescript` | **7.0.2** (type-check only: `npm run typecheck`) |
| `@types/node` | **26.6.5** (26.6.6 skipped: published 3 days before install) |
| Browser | Chromium **156.0.8078.4** (Playwright revision 1248), in `%LOCALAPPDATA%ms-playwrightchromium-1248` |
| Config | `playwright.config.ts`: projects setup → readonly / data-setup → data → data-teardown; `workers: 1`, `retries: 0`; one output folder per run id: raw and git-ignored `test-results/<runId>/` (incl. `results.json`, D-054) and `playwright-report/<runId>/`; published, scanned derivatives in `m5-automation/reports/<runId>/` |
| Credentials | `.env`: `ORANGEHRM_BASE_URL`, `ORANGEHRM_USERNAME`, `ORANGEHRM_PASSWORD`, loaded with `process.loadEnvFile` |
| Git-ignored | `node_modules/`, `test-results/`, `playwright-report/`, `m5-automation/automation/.auth/storageState*.json` |
| Commands | `npx playwright test --list` (no execution), `npx playwright test` (**G3 approval required**), `node m5-automation/scripts/secret-scan.mjs <runId>` |
| IntelliJ (M-3) | IntelliJ IDEA CE 2024.3 and the Claude Code plugin are installed. **Connection not confirmed yet.** |
