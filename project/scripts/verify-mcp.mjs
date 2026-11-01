// Verifies the MCP servers declared in .mcp.json by talking to them directly,
// independent of Claude Code. Has no dependencies and needs Node >= 18.
//
//   node project/scripts/verify-mcp.mjs [--smoke-url <url>] [--out <file>]
//
// For each stdio server it runs the MCP handshake (initialize, then tools/list).
// For Playwright it can also do a read-only smoke run: navigate to one page,
// take an accessibility snapshot, and close the browser.
// For each http server it sends an initialize request and records the HTTP
// status, which shows whether the server is reachable and whether it needs auth.
// Secrets are never printed. Authorization headers are not sent or logged.

import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const argv = process.argv.slice(2);
const opt = (name, def) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : def;
};
const smokeUrl = opt('--smoke-url', null);
const outFile = opt('--out', 'm0-project-setup/evidence/mcp-verification.json');

const config = JSON.parse(readFileSync('.mcp.json', 'utf8'));
const PROTOCOL = '2025-06-18';
const initParams = {
  protocolVersion: PROTOCOL,
  capabilities: {},
  clientInfo: { name: 'orangehrm-qa-verify', version: '1.0.0' },
};

function stdioSession(command, args) {
  const child = spawn(command, args, { stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
  let buf = '';
  let stderr = '';
  const pending = new Map();
  let nextId = 1;
  child.stdout.on('data', (d) => {
    buf += d.toString();
    let nl;
    while ((nl = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line) continue;
      try {
        const msg = JSON.parse(line);
        if (msg.id && pending.has(msg.id)) {
          pending.get(msg.id)(msg);
          pending.delete(msg.id);
        }
      } catch { /* ignore non-JSON lines */ }
    }
  });
  child.stderr.on('data', (d) => { stderr += d.toString(); });
  const request = (method, params, timeoutMs = 120000) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      const t = setTimeout(() => { pending.delete(id); reject(new Error(`timeout: ${method}`)); }, timeoutMs);
      pending.set(id, (m) => { clearTimeout(t); resolve(m); });
      child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    });
  const notify = (method, params) =>
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n');
  const close = () => { try { child.stdin.end(); child.kill(); } catch { /* already gone */ } };
  return { request, notify, close, stderr: () => stderr };
}

async function verifyStdio(name, srv) {
  const r = { server: name, transport: 'stdio', command: [srv.command, ...srv.args].join(' ') };
  const s = stdioSession(srv.command, srv.args);
  const t0 = Date.now();
  try {
    const init = await s.request('initialize', initParams);
    if (init.error) throw new Error(JSON.stringify(init.error));
    r.serverInfo = init.result.serverInfo;
    r.protocolVersion = init.result.protocolVersion;
    s.notify('notifications/initialized', {});
    const tools = await s.request('tools/list', {});
    r.toolCount = tools.result.tools.length;
    r.tools = tools.result.tools.map((t) => t.name).sort();
    r.handshake = 'PASS';
    if (name === 'playwright' && smokeUrl) {
      const nav = await s.request('tools/call', { name: 'browser_navigate', arguments: { url: smokeUrl } });
      const navText = (nav.result?.content || []).map((c) => c.text || '').join('\n');
      r.smoke = {
        url: smokeUrl,
        isError: Boolean(nav.result?.isError || nav.error),
        pageUrl: (navText.match(/Page URL: (.*)/) || [])[1] || null,
        pageTitle: (navText.match(/Page Title: (.*)/) || [])[1] || null,
      };
      // The OrangeHRM login page is a client-rendered SPA. Wait for visible text
      // before taking the snapshot, otherwise the accessibility tree is empty.
      const wait = await s.request('tools/call', { name: 'browser_wait_for', arguments: { text: 'Login', time: 15 } });
      r.smoke.waitIsError = Boolean(wait.result?.isError || wait.error);
      const snap = await s.request('tools/call', { name: 'browser_snapshot', arguments: {} });
      let snapText = (snap.result?.content || []).map((c) => c.text || '').join('\n');
      r.smoke.snapshotRawResponse = snapText.slice(0, 400);
      // Some server versions write the snapshot to a .yml file in --output-dir
      // and return only a link to it. Follow the link when there is one.
      const fileRef = snapText.match(/\(([^()]+\.yml)\)/) || snapText.match(/([^\s()\[\]]+\.yml)/);
      if (fileRef) {
        try { snapText = readFileSync(fileRef[1], 'utf8'); r.smoke.snapshotFile = fileRef[1]; } catch { /* keep inline text */ }
      }
      r.smoke.snapshotChars = snapText.length;
      r.smoke.snapshotHasLoginButton = /button "Login"/.test(snapText);
      r.smoke.snapshotExcerpt = snapText.split('\n').filter((l) => /heading|button|textbox/.test(l)).slice(0, 12);
      await s.request('tools/call', { name: 'browser_close', arguments: {} }).catch(() => {});
      r.smoke.result = !r.smoke.isError && r.smoke.snapshotHasLoginButton ? 'PASS' : 'FAIL';
    }
  } catch (e) {
    r.handshake = r.handshake || 'FAIL';
    r.error = String(e.message || e);
    r.stderrTail = s.stderr().slice(-1500);
  } finally {
    r.durationMs = Date.now() - t0;
    s.close();
  }
  return r;
}

async function verifyHttp(name, srv) {
  const r = { server: name, transport: 'http', url: srv.url };
  try {
    const res = await fetch(srv.url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: initParams }),
    });
    r.httpStatus = res.status;
    r.wwwAuthenticate = res.headers.get('www-authenticate');
    r.reachable = true;
    r.result = res.status === 401 ? 'REACHABLE_NEEDS_AUTH' : res.ok ? 'REACHABLE_NO_AUTH' : 'UNEXPECTED_STATUS';
  } catch (e) {
    r.reachable = false;
    r.result = 'UNREACHABLE';
    r.error = String(e.message || e);
  }
  return r;
}

// The demo login page prints its credentials, so redact them before writing evidence.
const redact = (s) => s.replace(/((?:Username|Password)\s*:\s*)[^"\\\n]+/gi, '$1<REDACTED>');

const results = { runAt: new Date().toISOString(), node: process.version, servers: [] };
for (const [name, srv] of Object.entries(config.mcpServers)) {
  const type = srv.type || (srv.url ? 'http' : 'stdio');
  results.servers.push(type === 'stdio' ? await verifyStdio(name, srv) : await verifyHttp(name, srv));
}
mkdirSync(dirname(outFile), { recursive: true });
const output = redact(JSON.stringify(results, null, 2));
writeFileSync(outFile, output);
console.log(output);
