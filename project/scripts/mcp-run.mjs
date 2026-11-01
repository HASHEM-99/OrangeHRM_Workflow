// Runs a scripted exploration plan against the Playwright MCP server defined in
// .mcp.json (same package, version and flags). Each step's result is saved as
// evidence. It is used when the MCP tools are not loaded in the interactive Claude
// session (decision D-013). Requires Node >= 18 and has no dependencies.
//
//   node project/scripts/mcp-run.mjs <plan.json> [--out <dir>] [--headless]
//
// Plan format: a JSON array of steps, executed in order.
//   { "tool": "browser_snapshot", "args": {...}, "name": "dashboard-snapshot" }
//   { "macro": "login" }       fills the login form, then waits for "Dashboard"
//   { "macro": "visit", "url": "...", "waitText": "...", "name": "pim-list",
//     "network": true, "screenshot": true }
//
// Credentials: ORANGEHRM_USERNAME / ORANGEHRM_PASSWORD from the environment.
// If they are not set, the runner reads the public demo credentials that the
// demo login page displays ("Username : ..." / "Password : ..."). Either way,
// the credential values are redacted from every saved file.

import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const argv = process.argv.slice(2);
const planFile = argv[0];
const opt = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const outDir = opt('--out', `.playwright-mcp/mcp-run-${Date.now()}`);
const headless = argv.includes('--headless');
if (!planFile) { console.error('usage: node project/scripts/mcp-run.mjs <plan.json> [--out dir] [--headless]'); process.exit(2); }

const BASE = process.env.ORANGEHRM_BASE_URL || 'https://opensource-demo.orangehrmlive.com';
const plan = JSON.parse(readFileSync(planFile, 'utf8'));
const srv = JSON.parse(readFileSync('.mcp.json', 'utf8')).mcpServers.playwright;
const args = headless ? [...srv.args, '--headless'] : srv.args;
mkdirSync(outDir, { recursive: true });

const secrets = new Set();
const redact = (s) => {
  let out = String(s).replace(/((?:Username|Password)\s*:\s*)[^"\\\n]+/gi, '$1<REDACTED>');
  for (const v of secrets) if (v) out = out.split(v).join('<REDACTED>');
  return out;
};

// Minimal MCP stdio client.
const child = spawn(srv.command, args, { stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
let buf = ''; let nextId = 1; const pending = new Map();
child.stdout.on('data', (d) => {
  buf += d.toString(); let nl;
  while ((nl = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, nl).trim(); buf = buf.slice(nl + 1);
    if (!line) continue;
    try { const m = JSON.parse(line); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } } catch { /* not JSON */ }
  }
});
child.stderr.on('data', () => {});
const rpc = (method, params, ms = 120000) => new Promise((res, rej) => {
  const id = nextId++;
  const t = setTimeout(() => { pending.delete(id); rej(new Error(`timeout ${method}`)); }, ms);
  pending.set(id, (m) => { clearTimeout(t); res(m); });
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
});
const text = (m) => (m.result?.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('\n');
const isErr = (m) => Boolean(m.error || m.result?.isError);

const log = [];
let stepNo = 0;
async function call(tool, a = {}, name = tool, save = true, stepSecrets = []) {
  stepNo += 1;
  const m = await rpc('tools/call', { name: tool, arguments: a });
  const body = m.error ? JSON.stringify(m.error) : text(m);
  const file = `${String(stepNo).padStart(2, '0')}-${name}.md`;
  if (save) writeFileSync(join(outDir, file), redact(`# ${tool}\n\nargs: ${redact(JSON.stringify(a))}\n\n${body}\n`));
  log.push({ step: stepNo, tool, name, error: isErr(m), file: save ? file : null });
  return { m, body };
}

async function login() {
  await call('browser_navigate', { url: `${BASE}/web/index.php/auth/login` }, 'login-navigate');
  await call('browser_wait_for', { text: 'Login', time: 20 }, 'login-wait');
  const { body } = await call('browser_snapshot', {}, 'login-snapshot', false);
  const user = process.env.ORANGEHRM_USERNAME || (body.match(/Username : ([^"\n]+)/) || [])[1];
  const pass = process.env.ORANGEHRM_PASSWORD || (body.match(/Password : ([^"\n]+)/) || [])[1];
  if (!user || !pass) throw new Error('No credentials: set ORANGEHRM_USERNAME/PASSWORD');
  secrets.add(pass.trim()); // the password is redacted everywhere; the username only where it is typed
  await call('browser_type', { element: 'Username', target: 'input[name="username"]', text: user.trim() }, 'login-username', true, [user.trim()]);
  await call('browser_type', { element: 'Password', target: 'input[name="password"]', text: pass.trim() }, 'login-password');
  await call('browser_click', { element: 'Login button', target: 'button[type="submit"]' }, 'login-submit');
  const w = await call('browser_wait_for', { text: 'Dashboard', time: 30 }, 'login-wait-dashboard');
  if (isErr(w.m)) throw new Error('Login did not reach Dashboard');
}

async function visit(s) {
  const name = s.name || 'visit';
  await call('browser_navigate', { url: s.url.startsWith('http') ? s.url : BASE + s.url }, `${name}-navigate`);
  if (s.waitText) await call('browser_wait_for', { text: s.waitText, time: 30 }, `${name}-wait`);
  if (s.waitGone) await call('browser_wait_for', { textGone: s.waitGone, time: 30 }, `${name}-wait-gone`);
  // Optional fixed settle time for SPA data that renders after the heading.
  // Used only for exploration snapshots, never as an assertion strategy.
  if (s.settle) await call('browser_wait_for', { time: s.settle }, `${name}-settle`, false);
  await call('browser_snapshot', {}, `${name}-snapshot`);
  if (s.screenshot) await call('browser_take_screenshot', { filename: join(outDir, `${name}.png`), fullPage: true }, `${name}-screenshot`);
  if (s.network || s.bodies) {
    const { body: netList } = await call('browser_network_requests', { filter: s.networkFilter || '/api/' }, `${name}-network`);
    // Response bodies only. Request headers are never saved, because they carry
    // the session cookie. Each body is capped so evidence stays reviewable.
    if (s.bodies) {
      const idx = [...netList.matchAll(/^(\d+)\. \[GET\] (\S+) => \[(\d+)\]/gm)];
      for (const [, n, url, status] of idx) {
        const short = url.replace(/^https?:\/\/[^/]+\/web\/index\.php\/api\/v2\//, '').split('?')[0].replace(/[^\w]+/g, '_');
        const { body: resp } = await call('browser_network_request', { index: Number(n), part: 'response-body' }, `${name}-body-${short}`, false);
        const capped = resp.length > 20000 ? resp.slice(0, 20000) + '\n...[truncated]' : resp;
        writeFileSync(join(outDir, `${String(stepNo).padStart(2, '0')}-${name}-body-${short}.md`), redact(`# GET ${url} => ${status}\n\n${capped}\n`));
      }
    }
  }
}

const t0 = Date.now();
let failure = null;
try {
  await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'orangehrm-qa-run', version: '1.0.0' } });
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
  for (const s of plan) {
    if (s.macro === 'login') await login();
    else if (s.macro === 'visit') await visit(s);
    else await call(s.tool, s.args || {}, s.name || s.tool);
  }
} catch (e) {
  failure = String(e.message || e);
} finally {
  try { await rpc('tools/call', { name: 'browser_close', arguments: {} }, 15000); } catch { /* ignore */ }
  child.kill();
}
const summary = { plan: planFile, outDir, startedAt: new Date(t0).toISOString(), durationMs: Date.now() - t0, failure, steps: log };
writeFileSync(join(outDir, '00-run-summary.json'), redact(JSON.stringify(summary, null, 2)));
console.log(redact(JSON.stringify({ failure, steps: log.length, errors: log.filter((l) => l.error).map((l) => l.name), outDir }, null, 2)));
process.exit(failure ? 1 : 0);
