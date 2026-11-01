// Records the execution environment of an M5 run before it starts (M-3 evidence; R5.1: IntelliJ is the only
// approved execution environment). Reads the IDE lock files of Claude Code for the IDE name only; the auth
// tokens in them are never read into the output.
//   node m5-automation/scripts/record-environment.mjs <runId>   → m5-automation/reports/<runId>/environment.json; exit 1 if not IntelliJ
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const runId = process.argv[2];
if (!runId) { console.error('usage: node m5-automation/scripts/record-environment.mjs <runId>'); process.exit(2); }
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };

const lockDir = join(homedir(), '.claude', 'ide');
const ides = existsSync(lockDir) ? readdirSync(lockDir).filter((f) => f.endsWith('.lock')).map((f) => {
  const j = JSON.parse(readFileSync(join(lockDir, f), 'utf8'));
  return { ideName: j.ideName, pid: j.pid, running: j.pid ? alive(j.pid) : null, workspaceFolders: j.workspaceFolders };
}) : [];
const readPkg = (p) => JSON.parse(readFileSync(join('node_modules', p), 'utf8'));
const chromium = readPkg('playwright-core/browsers.json').browsers.find((b) => b.name === 'chromium');
const env = {
  runId, recordedAt: new Date().toISOString(),
  terminal: process.env.TERMINAL_EMULATOR ?? null,
  ideLocks: ides,
  intellijTerminal: /JetBrains/i.test(process.env.TERMINAL_EMULATOR ?? ''),
  intellijConnected: ides.some((i) => /IntelliJ/i.test(i.ideName ?? '') && i.running !== false),
  node: process.version,
  playwrightTest: readPkg('@playwright/test/package.json').version,
  chromium: `${chromium.browserVersion} (revision ${chromium.revision})`,
  baseUrl: process.env.ORANGEHRM_BASE_URL || 'https://opensource-demo.orangehrmlive.com',
};
env.executedInIntelliJ = env.intellijTerminal && env.intellijConnected;
mkdirSync(join('m5-automation', 'reports', runId), { recursive: true });
writeFileSync(join('m5-automation', 'reports', runId, 'environment.json'), JSON.stringify(env, null, 1) + '\n');
console.log(JSON.stringify({ terminal: env.terminal, ides: ides.map((i) => `${i.ideName}${i.running ? '' : ' (not running)'}`), executedInIntelliJ: env.executedInIntelliJ }));
process.exit(env.executedInIntelliJ ? 0 : 1);
