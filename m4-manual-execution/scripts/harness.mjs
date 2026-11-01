// M4 execution harness: drives the pinned Playwright MCP server (same flags as .mcp.json) for UI
// steps, a cookie-jar HTTP client for API steps, and writes one JSONL line per test case in the
// generate-qa-report log format (.claude/skills/generate-qa-report/references/log-schema.md).
// Verdicts: PASS = every check held; FAIL = a check did not hold; BLOCKED = the case could not be
// completed (precondition missing, step error). Credentials are never written: the demo password
// and every generated password are redacted from all output.
import { spawn, execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, appendFileSync, mkdirSync, existsSync, renameSync } from 'node:fs';
import { join } from 'node:path';

export const BASE = 'https://opensource-demo.orangehrmlive.com';
export const ROOT = process.cwd();
export const LOG_DIR = join(ROOT, 'm4-manual-execution', 'reports');
export const SHOT_DIR = 'm4-manual-execution/evidence/shots';
const RENDER = join(ROOT, '.claude', 'skills', 'generate-qa-report', 'scripts');

// ── redaction ──
export const secrets = new Set();
export const redact = (s) => {
  let out = String(s ?? '').replace(/((?:Username|Password)\s*:\s*)[^"\\\n]+/gi, '$1<REDACTED>');
  for (const v of secrets) if (v && v.length >= 4) out = out.split(v).join('<REDACTED>');
  return out;
};
const redactObj = (o) => JSON.parse(redact(JSON.stringify(o)));

// ── test case catalogue (from the M3 source) ──
const { testCases } = await import('../../m3-test-design/scripts/test-cases-source.mjs');
export const CATALOG = Object.fromEntries(testCases.map((t) => [t.id, t]));

// ── run log (JSONL + live Markdown via the skill's render-md.js) ──
export const run = { slug: null, jsonl: null };
export function openRun(slug) {
  mkdirSync(LOG_DIR, { recursive: true }); mkdirSync(SHOT_DIR, { recursive: true });
  run.slug = slug; run.jsonl = join(LOG_DIR, `${slug}.jsonl`);
}
export function append(line) {
  appendFileSync(run.jsonl, redact(JSON.stringify(line)) + '\n');
}
// The live .md is a pure function of the JSONL, so a failed re-render (e.g. a transient out-of-memory
// in the child process) is retried once and otherwise reported; the next render catches it up.
export function renderMd() {
  for (let i = 0; i < 2; i++) {
    try { execFileSync(process.execPath, [join(RENDER, 'render-md.js'), run.slug], { env: { ...process.env, QA_LOG_DIR: LOG_DIR }, stdio: 'pipe' }); return true; }
    catch (e) { if (i === 1) console.warn(`WARN live Markdown re-render failed (${String(e.stderr || e.message).split('\n').find(Boolean)}); continuing, the next render catches up`); }
  }
  return false;
}
const now = () => new Date().toISOString();
export function phase(name, event) { append({ type: 'phase', name, event, at: now() }); }

// ── MCP client (same server + flags as .mcp.json) ──
export class UI {
  constructor(outDir) {
    this.outDir = outDir; mkdirSync(outDir, { recursive: true });
    const srv = JSON.parse(readFileSync('.mcp.json', 'utf8')).mcpServers.playwright;
    this.child = spawn(srv.command, srv.args, { stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
    this.buf = ''; this.id = 1; this.pending = new Map(); this.step = 0;
    this.child.stdout.on('data', (d) => {
      this.buf += d.toString(); let nl;
      while ((nl = this.buf.indexOf('\n')) >= 0) {
        const line = this.buf.slice(0, nl).trim(); this.buf = this.buf.slice(nl + 1);
        if (!line) continue;
        try { const m = JSON.parse(line); if (m.id && this.pending.has(m.id)) { this.pending.get(m.id)(m); this.pending.delete(m.id); } } catch { /* not JSON */ }
      }
    });
    this.child.stderr.on('data', () => {});
  }
  rpc(method, params, ms = 120000) {
    return new Promise((res, rej) => {
      const id = this.id++;
      const t = setTimeout(() => { this.pending.delete(id); rej(new Error(`timeout ${method}`)); }, ms);
      this.pending.set(id, (m) => { clearTimeout(t); res(m); });
      this.child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    });
  }
  async init() {
    await this.rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'orangehrm-qa-m4', version: '1.0.0' } });
    this.child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
    await this.call('browser_resize', { width: 1920, height: 1080 });
  }
  // Calls a tool; throws on tool error unless soft. Every result is saved (redacted) as evidence.
  async call(tool, args = {}, { soft = false, save = true } = {}) {
    this.step += 1;
    const m = await this.rpc('tools/call', { name: tool, arguments: args });
    const body = m.error ? JSON.stringify(m.error) : (m.result?.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('\n');
    const err = Boolean(m.error || m.result?.isError);
    if (save) writeFileSync(join(this.outDir, `${String(this.step).padStart(4, '0')}-${tool}.md`), redact(`# ${tool}\n\nargs: ${JSON.stringify(args)}\n\n${body}\n`));
    if (err && !soft) throw new Error(`${tool} failed: ${redact(body).slice(0, 300)}`);
    return { body, err };
  }
  // Navigates; if the session expired (e.g. the test PC slept) and the page lands on the login page
  // unexpectedly, logs the same user back in once and opens the page again. Recorded in the evidence.
  async go(path) {
    const url = path.startsWith('http') ? path : BASE + '/web/index.php' + path;
    // Transient network errors (net::ERR_ABORTED etc.) are retried up to 3 times; anything else fails at once.
    let r;
    for (let i = 0; ; i++) {
      r = await this.call('browser_navigate', { url }, { soft: true });
      if (!r.err) break;
      if (i >= 2 || !/net::ERR_|Timeout \d+ms exceeded/.test(r.body)) throw new Error(`browser_navigate failed: ${redact(r.body).slice(0, 300)}`);
      await this.pause(3);
    }
    const landed = (r.body.match(/Page URL: (\S+)/) || [])[1] || '';
    if (this.who && /\/auth\/login/.test(landed) && !/\/auth\//.test(url)) {
      this.relogins = (this.relogins || 0) + 1;
      writeFileSync(join(this.outDir, `${String(this.step).padStart(4, '0')}-session-lost.md`), `# Session lost\n\nOpening ${url} landed on the login page; logging the same user in again (re-login #${this.relogins}).\n`);
      await this.login(this.who.user, this.who.pass);
      return this.call('browser_navigate', { url });
    }
    return r;
  }
  // The MCP server caps a single wait at 5 s, so a longer wait is a loop of 5-s waits up to `time`.
  async waitText(text, time = 30) {
    const t0 = Date.now(); let last;
    while (Date.now() - t0 < time * 1000) { last = await this.call('browser_wait_for', { text, time: 5 }, { soft: true }); if (!last.err) return last; }
    throw new Error(`"${text}" not shown within ${time}s`);
  }
  pause(sec) { return this.call('browser_wait_for', { time: sec }, { save: false }); }
  async snap(target) { return (await this.call('browser_snapshot', target ? { target } : {})).body; }
  // Like click: waits up to 12 s for a field that is still rendering (e.g. password fields that appear
  // after ticking "Change Password").
  async type(target, text, element = target) {
    const t0 = Date.now();
    for (;;) {
      const r = await this.call('browser_type', { element, target, text }, { soft: true });
      if (!r.err) return r;
      if (!/does not match any elements|Timeout \d+ms exceeded/.test(r.body) || /strict mode violation/i.test(r.body) || Date.now() - t0 > 12000) throw new Error(`browser_type failed: ${redact(r.body).slice(0, 300)}`);
      await this.pause(1);
    }
  }
  // Waits until no OXD form on the page is in its loading state (forms ignore Save while loading).
  async formReady(sec = 25) {
    const t0 = Date.now();
    while (Date.now() - t0 < sec * 1000) {
      // only loaders the user can actually see (a hidden spinner element may stay in the DOM permanently)
      const r = await this.call('browser_evaluate', { function: '() => [...document.querySelectorAll(".oxd-form-loader, .oxd-loading-spinner")].filter(e => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity) > 0 && b.width > 0 && b.height > 0; }).length' }, { soft: true });
      if (!r.err && /### Result\s*\n0\b/.test(r.body)) return; await this.pause(1);
    }
    throw new Error(`form still loading after ${sec}s`);
  }
  // Waits up to 12 s for an element that is still rendering (dialogs, suggestions). An ambiguous match
  // (Playwright strict-mode violation) is never retried: it fails at once, which protects every delete.
  async click(target, element = target) {
    const t0 = Date.now(); let r;
    for (;;) {
      r = await this.call('browser_click', { element, target }, { soft: true });
      if (!r.err) return r;
      const notYet = /does not match any elements|Timeout \d+ms exceeded/.test(r.body) && !/strict mode violation/i.test(r.body);
      if (!notYet || Date.now() - t0 > 12000) throw new Error(`browser_click failed: ${redact(r.body).slice(0, 300)}`);
      await this.pause(1);
    }
  }
  key(key) { return this.call('browser_press_key', { key }); }
  async url() { const b = (await this.call('browser_snapshot', {}, { save: false })).body; return (b.match(/Page URL: (\S+)/) || [])[1] || ''; }
  // GET-only probes in the page's own session (CLAUDE.md: evaluate must not change state).
  // Retries when the fetch is aborted by a navigation still in progress (e.g. right after Save).
  async get(path) {
    const fn = `async () => { const r = await fetch('/web/index.php/api/v2${path}', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }`;
    let last;
    for (let i = 0; i < 4; i++) {
      const res = await this.call('browser_evaluate', { function: fn }, { soft: true });
      if (!res.err) {
        const m = res.body.match(/### Result\s*\n([\s\S]*?)\n###/); const v = JSON.parse(m ? m[1] : res.body);
        if (v && v.body !== null && v.status < 500) return v; // an empty body or a server error is retried
        last = `HTTP ${v?.status}, no JSON body`;
      } else last = res.body;
      await this.pause(3);
    }
    throw new Error(`GET ${path} failed after retries: ${redact(last).slice(0, 160)}`);
  }
  async shot(file) { await this.call('browser_take_screenshot', { filename: join(SHOT_DIR, file), fullPage: false }, { soft: true }); return `../../${SHOT_DIR}/${file}`; }
  async login(user, pass) {
    await this.call('browser_navigate', { url: BASE + '/web/index.php/auth/login' }); await this.waitText('Login', 30);
    await this.type('input[name="username"]', user, 'Username');
    await this.type('input[name="password"]', pass, 'Password');
    await this.click('button[type="submit"]', 'Login button');
    await this.waitText('Dashboard', 40).catch(() => {});
    this.who = { user, pass }; // remembered (in memory only) for re-login after a lost session
  }
  // Reads the public demo credentials shown on the login page (they are redacted everywhere).
  async demoCredentials() {
    await this.go('/auth/login'); await this.waitText('Login', 30);
    const b = (await this.call('browser_snapshot', {}, { save: false })).body;
    const user = (b.match(/Username : ([^"\n]+)/) || [])[1]?.trim();
    const pass = (b.match(/Password : ([^"\n]+)/) || [])[1]?.trim();
    if (!user || !pass) throw new Error('Demo credentials not found on the login page');
    secrets.add(pass);
    return { user, pass };
  }
  async logout() {
    await this.click('.oxd-userdropdown-tab', 'User menu');
    await this.click('a:has-text("Logout")', 'Logout');
    await this.waitText('Login', 30);
  }
  async close() { try { await this.rpc('tools/call', { name: 'browser_close', arguments: {} }, 15000); } catch { /* ignore */ } this.child.kill(); }
}

// ── HTTP API client with a cookie jar (session-cookie auth, as the UI uses) ──
const trunc = (v, d = 0) => {
  if (Array.isArray(v)) return v.length > 3 ? [...v.slice(0, 2).map((x) => trunc(x, d + 1)), `__omitted__: ${v.length - 2} more items`] : v.map((x) => trunc(x, d + 1));
  if (v && typeof v === 'object') { const k = Object.keys(v); const o = {}; (k.length > 14 ? k.slice(0, 8) : k).forEach((x) => { o[x] = trunc(v[x], d + 1); }); if (k.length > 14) o.__omitted__ = `${k.length - 8} more keys`; return o; }
  if (typeof v === 'string' && v.length > 110) return v.slice(0, 60) + '...[truncated]';
  return v;
};
export class API {
  constructor() { this.cookie = ''; }
  async login(user, pass) {
    this.creds = { user, pass }; // in memory only, for re-login after the demo drops the session
    const r1 = await fetch(BASE + '/web/index.php/auth/login', { redirect: 'manual' });
    this.take(r1); const html = await r1.text();
    const token = (html.match(/:token="&quot;([^&]+)&quot;"/) || html.match(/:token="([^"]+)"/) || [])[1];
    if (!token) throw new Error('login token not found');
    const r2 = await fetch(BASE + '/web/index.php/auth/validate', { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Cookie: this.cookie }, body: new URLSearchParams({ _token: token, username: user, password: pass }).toString() });
    this.take(r2);
    const loc = r2.headers.get('location') || '';
    return { status: r2.status, location: loc, ok: !/auth\/login/.test(loc) };
  }
  take(r) { const sc = r.headers.getSetCookie ? r.headers.getSetCookie() : []; for (const c of sc) { const kv = c.split(';')[0]; if (kv.startsWith('orangehrm=')) this.cookie = kv; } }
  // A 401 on an authenticated call means the session was dropped (e.g. the scheduled demo reset):
  // log the same user in again once and repeat the request. Recorded as relogins.
  async req(method, path, body, opts = {}) {
    const r = await this.req1(method, path, body, opts);
    if (r.status === 401 && opts.auth !== false && this.creds && !opts.noRetry) {
      this.relogins = (this.relogins || 0) + 1;
      const l = await this.login(this.creds.user, this.creds.pass);
      if (l.ok) return this.req1(method, path, body, opts);
    }
    return r;
  }
  async req1(method, path, body, { auth = true } = {}) {
    const url = BASE + '/web/index.php/api/v2' + path;
    const headers = { Accept: 'application/json' };
    if (auth && this.cookie) headers.Cookie = this.cookie;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const started_at = now();
    const r = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), redirect: 'manual' });
    this.take(r);
    const text = await r.text(); let json = null; try { json = JSON.parse(text); } catch { /* not JSON */ }
    const ended_at = now();
    return {
      status: r.status, json, text: json ? null : text.slice(0, 200), started_at, ended_at,
      request_full: redactObj({ method, url, headers: { ...headers, ...(headers.Cookie ? { Cookie: '[REDACTED]' } : {}) }, ...(body !== undefined ? { body: trunc(body) } : {}) }),
      response_full: redactObj({ status: r.status, body: json ? trunc(json) : (text ? text.slice(0, 200) : ''), headers_captured: false }),
    };
  }
  get(p, o) { return this.req('GET', p, undefined, o); }
  post(p, b, o) { return this.req('POST', p, b, o); }
  put(p, b, o) { return this.req('PUT', p, b, o); }
  del(p, b, o) { return this.req('DELETE', p, b, o); }
}

// ── test case wrappers ──
// tc(id, kind, fn): one sequential case. begin(id, kind) / end(ctx[, error]): a case whose steps are
// interleaved with other cases (e.g. a propagation check that runs inside a record's lifecycle).
export const results = [];
export function begin(id, kind) {
  const meta = CATALOG[id];
  if (!meta) throw new Error(`unknown test case ${id}`);
  if (meta.valid !== 'Yes') throw new Error(`${id} is not Valid in Scope = Yes; refusing to execute`);
  const ctx = { id, kind, meta, started_at: now(), checks: [], shots: [], attempts: [], steps: [], observed: [] };
  ctx.check = (name, ok, detail = '') => { ctx.checks.push({ name, ok: Boolean(ok), detail: String(detail) }); return Boolean(ok); };
  ctx.say = (s) => ctx.observed.push(s);
  ctx.did = (s) => ctx.steps.push(s);
  return ctx;
}
// M4_FROM=<TC-ID> resumes a group at that case (dry runs only); earlier cases are skipped, not logged.
let reached = !process.env.M4_FROM;
export async function tc(id, kind, fn) {
  if (!reached && id === process.env.M4_FROM) reached = true;
  if (!reached) return 'SKIPPED';
  const ctx = begin(id, kind);
  let error = null;
  try { await fn(ctx); } catch (e) { error = e; }
  return end(ctx, error);
}
export function end(ctx, error = null) {
  const { id, kind, meta, started_at } = ctx;
  let verdict, blockReason = '';
  // A check that already failed decides the verdict (FAIL) even if a later step could not run; the
  // unfinished step is still reported. BLOCKED only when the case stopped before any check failed.
  const anyFailed = ctx.checks.some((c) => !c.ok);
  if ((error || ctx.blocked) && !anyFailed) { verdict = 'BLOCKED'; blockReason = redact(String(ctx.blocked || error.message || error)).slice(0, 300); }
  else if (!ctx.checks.length) { verdict = 'BLOCKED'; blockReason = 'no check could be evaluated'; }
  else verdict = ctx.checks.every((c) => c.ok) ? 'PASS' : 'FAIL';
  const unfinished = (error || ctx.blocked) && anyFailed ? redact(String(ctx.blocked || error.message || error)).slice(0, 200) : '';
  const timestamp = now();
  const failed = ctx.checks.filter((c) => !c.ok);
  const actual = verdict === 'BLOCKED' ? `Blocked: ${blockReason}` : ctx.checks.map((c) => `${c.ok ? '✔' : '✘'} ${c.name}${c.detail ? ` — ${c.detail}` : ''}`).join('; ') + (unfinished ? `; later steps not completed: ${unfinished}` : '');
  const line = {
    type: 'test_case', tc_id: id, title: meta.title, category: meta.type, test_kind: kind,
    endpoint_or_flow: meta.area, verdict,
    request_summary: ctx.steps.join(' → ') || meta.steps.join(' '),
    response_summary: ctx.observed.join('; ') || (verdict === 'BLOCKED' ? blockReason : ''),
    expected: meta.expected, actual,
    evidence: `${meta.basis}. Harness evidence: m4-manual-execution/evidence/run/`,
    plain: { e: `${meta.area}: ${meta.title}`, q: ctx.steps.join('; '), s: ctx.observed.join('; '), x: meta.expected, a: actual },
    started_at, timestamp, timing: 'complete',
  };
  if (ctx.shots.length) line.screenshots = ctx.shots;
  if (ctx.attempts.length) line.attempts = ctx.attempts;
  // Reporting window = append + Markdown re-render. The end time can only be known after the render,
  // so it is stamped into the line just written (the only in-place edit, documented in qa-manual-execution).
  const reporting_started_at = now();
  append({ ...line, reporting_started_at });
  renderMd();
  // Written to a temporary file and swapped in, so a failed write (e.g. a full disk) can never truncate the log.
  try {
    const lines = readFileSync(run.jsonl, 'utf8').trimEnd().split('\n');
    const last = JSON.parse(lines.pop());
    last.reporting_ended_at = now();
    writeFileSync(run.jsonl + '.tmp', [...lines, JSON.stringify(last)].join('\n') + '\n');
    renameSync(run.jsonl + '.tmp', run.jsonl);
  } catch (e) { console.warn(`WARN reporting_ended_at not stamped for ${id} (${String(e.code || e.message)}); the log line stays as appended`); }
  results.push({ ...line, failed });
  console.log(`${verdict.padEnd(7)} ${id} ${meta.title}${verdict !== 'PASS' ? ' :: ' + redact(actual).slice(0, 220) : ''}`);
  return verdict;
}
