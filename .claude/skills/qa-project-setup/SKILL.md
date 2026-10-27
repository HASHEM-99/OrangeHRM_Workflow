---
name: qa-project-setup
description: Set up or re-verify the QA project workspace. Covers folder structure, CLAUDE.md, the project plan, secrets hygiene, and Playwright/Postman MCP configuration with evidence-based verification. Use it at project start (Milestone 0), on a new machine, or when MCP tooling is suspected broken.
argument-hint: "[verify-only]"
disable-model-invocation: true
---

# QA Project Setup (Milestone 0)

## Purpose
Prepare a reproducible, safe workspace for the AI-assisted QA workflow, and prove that the tooling works with saved evidence. Run with `verify-only` to skip creation and only re-verify the existing setup.

## Required inputs
| Input | Location | Required state |
|---|---|---|
| Project brief | `prompts/00-master-project-brief.md` (or the user's message) | Present |
| AUT URL | Brief / `CLAUDE.md` | Known |
| Node.js ≥ 18, npx | Local machine | Installed |
| User approval to install or run MCP servers | Chat | Given, or ask first |

## Expected outputs
| Output | Location |
|---|---|
| Project instructions | `CLAUDE.md` |
| Plan, progress, and tooling docs | `docs/project-plan.md`, `docs/progress.md`, `docs/tooling-and-mcp-setup.md` |
| Logs | `docs/logs/{decision,review,experiment}-log.md` |
| MCP config (no secrets) | `.mcp.json` |
| Secrets hygiene | `.gitignore`, `.env.example`, `.claude/settings.json` (deny `.env`) |
| Verification evidence | `evidence/m0/` (`environment.txt`, `mcp-verification.json`, `claude-mcp-list.txt`, redacted snapshot) |

## Instructions
1. **Inspect before creating.** List the workspace, and check for an existing `CLAUDE.md`, `.mcp.json`, `.claude/`, `package.json`, and git status. Never overwrite existing work without reading it and explaining the change.
2. **Inventory the environment.** Check node, npm, the claude version, git, java, IntelliJ, installed browsers, and the `ms-playwright` cache. Save the results to `evidence/m0/environment.txt`.
3. **Check current documentation.** Don't rely on memory. Read:
   - Claude Code Skills and MCP docs (code.claude.com/docs/en/skills, /mcp)
   - github.com/microsoft/playwright-mcp
   - github.com/postmanlabs/postman-mcp-server and learning.postman.com
   - Get the latest versions with `npm view @playwright/mcp version` and `npm view @postman/postman-mcp-server version`.
4. **Choose official implementations only**, unless the user approves otherwise. Pin versions; don't use `@latest`.
5. **Write `.mcp.json`** at project scope:
   - On native Windows, wrap stdio servers as `cmd /c npx -y <pkg>@<ver> ...`.
   - Playwright: `--browser chrome --isolated --output-dir evidence/playwright-mcp`.
   - Postman: prefer remote OAuth (`https://mcp.postman.com/minimal`), so there's no key on disk. For an API key, use the `${POSTMAN_API_KEY}` expansion and never a literal key.
6. **Secrets hygiene:** create `.gitignore` (covering `.env*`, auth state, and raw MCP output), `.env.example` (names only), and `.claude/settings.json` (deny Read/Edit of `.env`).
7. **Verify, and don't assume.**
   - `node scripts/verify-mcp.mjs --smoke-url <AUT login URL>`. This does a direct MCP handshake, `tools/list`, and a read-only Playwright smoke check, with credentials redacted.
   - `claude mcp list > evidence/m0/claude-mcp-list.txt`.
   - Record each server as **Verified**, **Configured**, or **Pending (user)**. Project servers show `Pending approval` until the user approves them interactively. OAuth servers need `/mcp` login. Say so; don't claim they're connected.
7a. **Git.** If the folder isn't a repo and the reviewer approves, run `git init`. **Never stage, commit, or change history without explicit approval.**
7b. **IDE (for the automation milestone).**
   - Check `%APPDATA%\JetBrains\<IDE><ver>\plugins` for `claude-code-jetbrains-plugin`.
   - If it's missing and the reviewer approves an install:
     - First confirm compatibility: `https://plugins.jetbrains.com/plugins/list?pluginId=com.anthropic.code.plugin&build=<IC-build>` (from `product-info.json`).
     - With the IDE closed, try `idea64.exe installPlugins com.anthropic.code.plugin`.
     - If that fails, install from disk using the official marketplace zip (`pluginManager?action=download&id=…&build=…`): check the size, sha256, and the `plugin.xml` id and vendor, then extract it to the plugins dir. Never bypass the tool sandbox.
   - Verify by starting the IDE and finding `Loaded custom plugins: Claude Code [Beta]` in `%LOCALAPPDATA%\JetBrains\<IDE><ver>\log\idea.log`.
   - The IDE ↔ CLI connection (`/ide`) is a user action.
7c. **Postman region/auth.** Use the hosted US server + OAuth. If login fails, or the account is in another region or needs another auth method, **stop and ask**. Never switch to EU, an API key, or the local server on your own.
8. **Investigate failures** before changing anything. Log each attempt in `docs/logs/experiment-log.md` (`EXP-NNN`) with its evidence.
9. **Document** everything in `docs/tooling-and-mcp-setup.md`: choice and alternatives, config, permissions and risks, verification table, and pending user actions.
10. **Record** proposed decisions (`D-NNN`), open questions (`Q-NNN`), and the review round. Update `docs/progress.md`.
11. **Report** the six milestone items (summary, files, checks and evidence, risks, review checklist, approval needed). Then STOP.

## Rules specific to this stage
- No application exploration beyond the read-only login-page smoke check.
- No global installs (`npm i -g`) and no edits to user-scope Claude config without approval.
- The evidence must not contain credentials, even the public demo ones.

## Quality checklist
- [ ] Workspace was inspected before writing, and nothing was overwritten blindly
- [ ] Versions are pinned, and the sources are official, with links in the tooling doc
- [ ] No secrets in `.mcp.json`, docs, or evidence (grep for passwords and tokens)
- [ ] Each MCP has a verification result backed by a saved evidence file
- [ ] Claude Code's own view (`claude mcp list`) is captured, and its status is reported honestly
- [ ] Failed attempts are logged with root cause, not hidden
- [ ] Permissions and risks of each tool are documented, with controls
- [ ] Open questions and pending user actions (numbered `M-n`) are listed in `docs/progress.md`
- [ ] Nothing committed to git without approval (`git log` is empty, or contains only approved commits)
- [ ] IDE plugin status is verified from the IDE log, not just from files on disk
- [ ] Next milestone NOT started
