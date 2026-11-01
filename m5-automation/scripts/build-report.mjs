// M5 report pipeline (Q-027: generate-qa-report + a separate wrapper, as in M4; the skill is not modified).
//   node m5-automation/scripts/build-report.mjs <runId> [--results <results.json>] [--out <dir>] [--validate | --run-only]
// From the run's Playwright JSON (git-ignored) it:
//   1. maps every selected case to Passed / Failed / Blocked / Skipped / Not Executed (lib.mjs),
//   2. copies the masked screenshots to m5-automation/evidence/<runId>/<TC>-<desc>.png,
//   3. writes the generate-qa-report log (<slug>.jsonl + adapter CSV) and renders it with the skill's scripts,
//   4. wraps the HTML: template text of the skill's original project replaced, an M5 section added
//      (all five statuses, failure classification from the healing log, defects vs automation failures),
//   5. writes the run's results CSV and summary, then m5-automation/reports/automation-results.csv (this run) and the
//      index m5-automation/reports/automation-execution.html (all runs; each case's latest result),
//   6. refuses to publish if any output contains a credential (scan of every text file written).
// --validate: writes everything to --out only (no evidence copy, no top-level files); used with a listing JSON.
// --run-only: regenerates an earlier run's own folder (e.g. after a healing entry) without touching the top-level
//   m5-automation/reports/automation-results.csv, which belongs to the latest run; the index is rebuilt (it picks the latest per case).
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
import { SELECTED, caseStatuses, healingEntries, redact, openQuestions, openQuestionLabel, openQuestionFor } from './lib.mjs';
import { checkScreenshots, publishable } from './screenshot-check.mjs';
const OPEN_Q = openQuestions();

const args = process.argv.slice(2);
const runId = args[0];
const opt = (k) => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : null; };
const validate = args.includes('--validate');
const runOnly = args.includes('--run-only');
if (!runId) { console.error('usage: node m5-automation/scripts/build-report.mjs <runId> [--results file] [--out dir] [--validate | --run-only]'); process.exit(2); }
const resultsFile = opt('--results') ?? join('test-results', runId, 'results.json');
const OUT = opt('--out') ?? join('m5-automation', 'reports', runId);
const EVID = validate ? join(OUT, 'evidence') : join('m5-automation', 'evidence', runId); // --validate keeps images in --out
const RENDER = join('.claude', 'skills', 'generate-qa-report', 'scripts');
const slug = `${runId}_Admin-M5-Automation`;
const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rel = (from, to) => relative(from, to).replace(/\\/g, '/');
mkdirSync(OUT, { recursive: true });

const json = JSON.parse(readFileSync(resultsFile, 'utf8'));
const statuses = caseStatuses(json);
const heal = healingEntries().filter((h) => !h.run || h.run.includes(runId));
const envFile = join('m5-automation', 'reports', runId, 'environment.json');
const environment = existsSync(envFile) ? JSON.parse(readFileSync(envFile, 'utf8')) : null;
const defectTitles = Object.fromEntries([...readFileSync(join('project', 'defects.md'), 'utf8').matchAll(/^## (DEF-\d{3}): (.+)$/gm)].map((m) => [m[1], m[2]]));

// ── 1–2. per-case data and evidence ──
const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Screenshots (R5.15). Candidates are the inline PNG attachments written by m5-automation/automation/fixtures maskedScreenshot()
// (Playwright's own automatic screenshots are file attachments named "screenshot", and are off). Each candidate
// must also pass the pixel check (no readable demo-credentials panel) before it is written to EVID.
const shotCandidates = statuses.flatMap((s) => (s.last?.attachments ?? []).filter((a) => a.contentType === 'image/png' && typeof a.body === 'string' && a.name !== 'screenshot').map((a) => ({ key: `${s.tc.id}|${a.name}`, png: Buffer.from(a.body, 'base64') })));
const shotChecks = new Map((await checkScreenshots(shotCandidates)).map((c) => [c.key, c]));
const shotLog = { published: [], withheld: [] };
const rows = statuses.map((s) => {
  const r = s.last; const h = heal.filter((x) => x.tc === s.tc.id);
  const shots = [];
  for (const a of (r?.attachments ?? []).filter((x) => x.contentType === 'image/png')) {
    const chk = shotChecks.get(`${s.tc.id}|${a.name}`);
    if (!chk || !publishable(chk.verdict)) { shotLog.withheld.push({ case: s.tc.id, name: a.name, reason: chk ? `${chk.verdict}: ${chk.detail}` : a.body ? 'not checked' : 'not an inline masked screenshot (file attachment or no data)' }); continue; }
    const file = `${s.tc.id}-${slugify(a.name)}.png`;
    mkdirSync(EVID, { recursive: true });
    writeFileSync(join(EVID, file), Buffer.from(a.body, 'base64')); // results.json itself is only read
    shotLog.published.push({ case: s.tc.id, file: rel('.', join(EVID, file)), check: chk.verdict });
    shots.push({ path: rel(OUT, join(EVID, file)), label: `${s.tc.id} - ${a.name}` });
  }
  const observations = (s.entry?.annotations ?? []).filter((a) => a.type === 'needs-confirmation').map((a) => redact(a.description));
  const error = (r?.errors ?? []).map((e) => redact(e.message ?? e.value ?? '')).join(' | ').split('\n').filter(Boolean).slice(0, 6).join(' ');
  const actual = s.status === 'Passed' ? `All assertions held.${observations.length ? ` Recorded only (Needs confirmation, Q-026): ${observations.join('; ')}` : ''}`
    : s.status === 'Failed' ? `Failed: ${error}` : `${s.status}: ${redact(s.reason)}`;
  const oq = openQuestionFor(OPEN_Q, s.tc.id, runId); // D-062: label only; the status stays as executed
  const classification = s.status === 'Failed' && oq ? `${openQuestionLabel(oq)}${h.at(-1)?.classification ? `. Healing: ${h.at(-1).classification}` : ''}`
    : s.status === 'Failed' || s.status === 'Blocked' ? (h.at(-1)?.classification || 'awaiting investigation') : '';
  return { ...s, shots, observations, actual, classification, experiments: h.map((x) => `${x.id} (${x.decision || 'open'})`), defects: [...new Set(h.flatMap((x) => (/defect/i.test(x.classification) ? x.defects : [])))],
    started: r?.startTime ?? '', ended: r?.startTime ? new Date(Date.parse(r.startTime) + (r.duration ?? 0)).toISOString() : '', steps: (r?.steps ?? []).map((st) => redact(st.title)).slice(0, 20) };
});
const count = (st) => rows.filter((r) => r.status === st).length;
const counts = { Passed: count('Passed'), Failed: count('Failed'), Blocked: count('Blocked'), Skipped: count('Skipped'), 'Not Executed': count('Not Executed') };

// ── 3. generate-qa-report log + adapter CSV ──
const installed = (p) => JSON.parse(readFileSync(join('node_modules', p), 'utf8'));
const pwVersion = environment?.playwrightTest ?? installed('@playwright/test/package.json').version;
const chVersion = environment?.chromium ?? (({ browserVersion, revision }) => `${browserVersion} (revision ${revision})`)(installed('playwright-core/browsers.json').browsers.find((b) => b.name === 'chromium'));
const envText = `OrangeHRM OS 5.9 public demo (shared; resets about 00:00 and 12:00 UTC); Playwright Test ${pwVersion} + Chromium ${chVersion}; `
  + (environment ? (environment.executedInIntelliJ ? 'executed by Claude Code in IntelliJ IDEA (connection recorded in environment.json)' : `NOT confirmed as IntelliJ (terminal ${environment.terminal ?? 'unknown'})`) : 'execution environment not recorded');
const jsonl = [{ type: 'run_start', scope: 'OrangeHRM Admin module: M5 UI automation (Priority High, Valid in Scope Yes, Needs Automation Yes, not TC-API)', environment: 'public demo',
  environment_text: envText, baseUrl: 'https://opensource-demo.orangehrmlive.com/', supplier: 'OrangeHRM OS 5.9 (API 2.8.0)', credentials_selector: 'Admin (.env) + run-generated QA_AI_ users',
  started_at: json.stats?.startTime ?? new Date().toISOString(), total_test_cases_planned: SELECTED.length, test_kind: 'ui', csv_file: `${slug}-testcases.csv`,
  title_line: `m3-test-design/test-data/test-cases.csv — ${SELECTED.length} UI cases selected for automation (D-049)`, scope_text: 'Admin module (D-019); other modules only to verify Admin dependencies',
  coverage_text: `${SELECTED.length} selected cases: ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(', ')}. Skipped and Not Executed cases are listed in the M5 section.`,
  description_text: 'Automated execution (M5) with Playwright Test + TypeScript, run by Claude Code. Data cases use only QA_AI_ records tracked by id and removed by the run (teardown + sweep).',
  prior_runs: (existsSync(join('m5-automation', 'reports')) ? readdirSync(join('m5-automation', 'reports')) : []).filter((d) => d !== runId && existsSync(join('m5-automation', 'reports', d, 'summary.json'))).join(', ') || 'none' }];
for (const r of rows.filter((x) => ['Passed', 'Failed', 'Blocked'].includes(x.status))) {
  const line = { type: 'test_case', tc_id: r.tc.id, title: r.tc.title, category: r.tc.type, test_kind: 'ui', endpoint_or_flow: r.tc.area,
    verdict: { Passed: 'PASS', Failed: 'FAIL', Blocked: 'BLOCKED' }[r.status],
    request_summary: r.steps.join(' → ') || r.tc.steps.join(' '), response_summary: r.observations.join('; ') || r.actual,
    expected: r.tc.expected, actual: r.actual, evidence: `Spec ${r.entry?.file ?? '—'}; Playwright run ${runId}${r.experiments.length ? `; healing ${r.experiments.join(', ')}` : ''}`,
    plain: { e: `${r.tc.area}: ${r.tc.title}`, q: r.steps.join('; '), s: r.observations.join('; '), x: r.tc.expected, a: r.actual },
    started_at: r.started, timestamp: r.ended, timing: r.started && r.ended ? 'complete' : 'partial' };
  if (r.shots.length) line.screenshots = r.shots;
  jsonl.push(line);
}
for (const r of rows) for (const d of r.defects) jsonl.push({ type: 'finding', kind: 'defect', related_tc_id: r.tc.id, bug_id: d, summary: defectTitles[d] ?? d, evidence: `project/defects.md; healing ${r.experiments.join(', ')}` });
jsonl.push({ type: 'run_end', status: json.stats?.interrupted ? 'interrupted' : 'complete', ended_at: json.stats?.startTime ? new Date(Date.parse(json.stats.startTime) + (json.stats.duration ?? 0)).toISOString() : new Date().toISOString() });
writeFileSync(join(OUT, `${slug}.jsonl`), jsonl.map((l) => JSON.stringify(l)).join('\n') + '\n');
writeFileSync(join(OUT, `${slug}-testcases.csv`), ['Test Case ID,Title,Preconditions,Steps / Endpoint Chain,Expected Result',
  ...SELECTED.map((t) => [t.id, t.title, t.pre, t.steps.map((s, i) => `${i + 1}. ${s}`).join('\n'), t.expected].map(q).join(','))].join('\n') + '\n');
const env = { ...process.env, QA_LOG_DIR: OUT, QA_TESTCASES_DIR: OUT };
for (const s of ['render-md.js', 'render-html.js', 'render-tb.js']) execFileSync(process.execPath, [join(RENDER, s), slug], { env, stdio: 'pipe' });

// ── 4. wrapper: same replacement table as m4-manual-execution/scripts/render-report.mjs, plus the M5 section ──
const RULES = [
  ['NDC Integration - QA Execution Report', 'OrangeHRM Admin - M5 Automation Execution Report'],
  ['NDC Integration - Execution Time Breakdown', 'OrangeHRM Admin - M5 Execution Time Breakdown'],
  [' (see NDC_Integration/Artifacts/Logs/)', ''],
  ['Proposed SPEC.md updates', 'Proposed requirement (PRD) updates'],
  ['No SPEC.md updates proposed this run.', 'No PRD updates proposed in this run.'],
  ["No SPEC.md updates proposed this round (Round 11's pending proposals are unchanged).", 'No PRD updates proposed in this run.'],
  ['Raw supplier payloads are redacted per SPEC.md &sect;7.14.', 'Cookies, passwords and tokens are redacted (project rule: never store secrets).'],
  ['proposed SPEC.md updates', 'proposed PRD updates'],
  ['&mdash; pnr ', '&mdash; record '],
];
const badge = (st) => `<span class="m5-b m5-${slugify(st)}">${esc(st)}</span>`;
const failRows = rows.filter((r) => r.status === 'Failed' || r.status === 'Blocked');
const appDefects = failRows.filter((r) => r.defects.length);
const autoIssues = failRows.filter((r) => !r.defects.length);
const section = `
<section id="m5-summary" style="margin:16px auto;max-width:1200px;padding:16px;border:1px solid #c9d1dc;border-radius:8px;font:14px/1.5 system-ui,sans-serif">
<style>#m5-summary table{border-collapse:collapse;width:100%;margin:8px 0}#m5-summary td,#m5-summary th{border:1px solid #d5dbe3;padding:4px 6px;text-align:left;vertical-align:top}
.m5-b{padding:1px 6px;border-radius:8px;font-weight:600}.m5-passed{background:#dcfce7}.m5-failed{background:#fee2e2}.m5-blocked{background:#fef3c7}.m5-skipped,.m5-not-executed{background:#e5e7eb}</style>
<h2>M5 automation summary (wrapper section)</h2>
<p><b>Run</b> ${esc(runId)} · <b>Environment</b> ${esc(envText)} · <b>Started</b> ${esc(json.stats?.startTime ?? '—')} UTC</p>
<p><b>Selected</b> ${SELECTED.length} · ${Object.entries(counts).map(([k, v]) => `${badge(k)} ${v}`).join(' · ')}</p>
<p>The skill's own counts include only Passed, Failed and Blocked (its verdict set). Skipped and Not Executed cases are listed here.</p>
<p><b>Screenshots</b> ${shotLog.published.length} published (taken with the credentials panel masked, then pixel-checked)${shotLog.withheld.length ? `; ${shotLog.withheld.length} withheld, listed in the manifest` : ''}.</p>
<h3>Application defects (confirmed by the healing investigation)</h3>
${appDefects.length ? `<table><tr><th>Test case</th><th>Defect</th><th>Experiments</th></tr>${appDefects.map((r) => `<tr><td>${esc(r.tc.id)}</td><td>${r.defects.map((d) => `${esc(d)}: ${esc(defectTitles[d] ?? '')}`).join('<br>')}</td><td>${esc(r.experiments.join(', '))}</td></tr>`).join('')}</table>` : '<p>None confirmed for this run.</p>'}
<h3>Automation, data or environment failures, and failures awaiting investigation</h3>
${autoIssues.length ? `<table><tr><th>Test case</th><th>Status</th><th>Classification</th><th>Experiments</th></tr>${autoIssues.map((r) => `<tr><td>${esc(r.tc.id)}</td><td>${badge(r.status)}</td><td>${esc(r.classification)}</td><td>${esc(r.experiments.join(', ') || '—')}</td></tr>`).join('')}</table>` : '<p>None.</p>'}
<h3>All selected cases</h3>
<table><tr><th>Test case</th><th>Title</th><th>Status</th><th>Expected</th><th>Actual</th><th>Evidence</th></tr>
${rows.map((r) => `<tr><td>${esc(r.tc.id)}</td><td>${esc(r.tc.title)}</td><td>${badge(r.status)}</td><td>${esc(r.tc.expected)}</td><td>${esc(r.actual)}</td><td>${r.shots.map((s) => `<a href="${esc(s.path)}">${esc(s.label.replace(`${r.tc.id} - `, ''))}</a>`).join('<br>') || '—'}</td></tr>`).join('\n')}
</table>
<p>Failure details for the healing skill: <a href="failure-handoff.md">failure-handoff.md</a> · Healing log: <a href="${rel(OUT, 'm5-automation/docs/healing-experiments.md')}">m5-automation/docs/healing-experiments.md</a> · Results CSV: <a href="automation-results.csv">automation-results.csv</a></p>
</section>`;
const manifest = { runId, slug, generated_at: new Date().toISOString(), validate, runOnly, counts, replacements: {}, leftover_terms: {} };
for (const f of [`${slug}.md`, `${slug}.html`, `${slug}_TimeBreakdown.html`]) {
  let t = readFileSync(join(OUT, f), 'utf8'); const applied = {};
  for (const [a, b] of RULES) { const n = t.split(a).length - 1; if (n) { t = t.split(a).join(b); applied[a] = n; } }
  if (f === `${slug}.html`) {
    const status = json.stats?.interrupted ? 'INTERRUPTED' : 'COMPLETE';
    t = t.split('<span class="k">Status</span><span class="v">COMPLETE</span>').join(`<span class="k">Status</span><span class="v">${status}</span>`);
    const i = t.search(/<body[^>]*>/); if (i < 0) throw new Error('no <body> in the rendered HTML');
    const end = t.indexOf('>', i) + 1; t = t.slice(0, end) + section + t.slice(end);
  }
  writeFileSync(join(OUT, f), t);
  manifest.replacements[f] = applied;
  manifest.leftover_terms[f] = [...new Set(t.match(/NDC[ _-]|SPEC\.md|ndc-integration|GulfAir|SeatMap|\bstaging\b/gi) || [])];
}

// ── 5. results CSV, summary, top-level files ──
const header = ['Test Case ID', 'Title', 'Requirement IDs', 'Test Phase', 'Execution Status', 'Reason', 'Expected Result', 'Actual Result', 'Failure Classification', 'Defect ID', 'Healing Experiments', 'M4 Status', 'Started (UTC)', 'Ended (UTC)', 'Run', 'Evidence'];
const m4 = new Map(); if (existsSync('m4-manual-execution/reports/manual-execution-results.csv')) for (const l of readFileSync('m4-manual-execution/reports/manual-execution-results.csv', 'utf8').split(/\r?\n/)) { const c = l.match(/^"(TC-[A-Z]+-\d{3})","(?:[^"]|"")*","(?:[^"]|"")*","[^"]*","[^"]*","([^"]*)"/); if (c) m4.set(c[1], c[2]); }
const csv = '﻿' + [header, ...rows.map((r) => [r.tc.id, r.tc.title, r.tc.reqs.replace(/;/g, '; '), r.tc.phase, r.status, r.reason, r.tc.expected, r.actual, r.classification, r.defects.join('; '), r.experiments.join('; '), m4.get(r.tc.id) ?? '', r.started, r.ended, runId, r.shots.map((s) => s.path).join('; ')])].map((row) => row.map(q).join(',')).join('\r\n') + '\r\n';
writeFileSync(join(OUT, 'automation-results.csv'), csv);
writeFileSync(join(OUT, 'summary.json'), JSON.stringify({ runId, slug, startedAt: json.stats?.startTime ?? null, environment: envText, counts, cases: rows.map((r) => ({ id: r.tc.id, status: r.status, classification: r.classification, defects: r.defects, experiments: r.experiments })) }, null, 1) + '\n');

// ── 6. publication scan (text outputs only; screenshots are masked when taken) ──
if (existsSync('.env')) process.loadEnvFile('.env');
const pass = process.env.ORANGEHRM_PASSWORD;
const leaks = [];
for (const f of readdirSync(OUT).filter((x) => /\.(jsonl|md|html|csv|json|log)$/.test(x))) {
  const t = readFileSync(join(OUT, f), 'utf8');
  if (pass && t.includes(pass)) leaks.push(`${f}: Admin password`);
  if (/Qa[a-z0-9]{6,8}7!/.test(t)) leaks.push(`${f}: generated password`);
  if (/orangehrm=[A-Za-z0-9%]{16,}/.test(t)) leaks.push(`${f}: session cookie`);
  if (/(?:Username|Password)\s+:\s*(?!<REDACTED>)[A-Za-z0-9]/.test(t.replace(/<[^>]+>/g, ''))) leaks.push(`${f}: demo-credentials text`);
}
manifest.publication_scan = leaks.length ? leaks : 'clean';
manifest.screenshots = { checker: 'm5-automation/scripts/screenshot-check.mjs', published: shotLog.published, withheld: shotLog.withheld };
writeFileSync(join(OUT, `${slug}.render-manifest.json`), JSON.stringify(manifest, null, 1) + '\n');
if (leaks.length) { console.error(`NOT PUBLISHED: credentials found: ${leaks.join('; ')}`); process.exit(1); }
if (!validate) {
  if (!runOnly) writeFileSync(join('m5-automation', 'reports', 'automation-results.csv'), csv);
  execFileSync(process.execPath, [join('m5-automation', 'scripts', 'build-index.mjs')], { stdio: 'inherit' });
}
console.log(JSON.stringify({ out: OUT, counts, testCaseLines: jsonl.filter((l) => l.type === 'test_case').length, leftovers: manifest.leftover_terms, scan: manifest.publication_scan }));
