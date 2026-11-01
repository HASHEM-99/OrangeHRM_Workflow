// Builds m4-manual-execution/reports/index.html: one page linking every M4 run (reporting, superseded, interrupted) and the
// final result of every test case. Data comes from m4-manual-execution/reports/manual-execution-results.csv and the run logs.
//   node m4-manual-execution/scripts/build-index.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const M4 = join('m4-manual-execution', 'reports');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const parseCsv = (t) => { const R = []; let r = [], x = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { x += '"'; i++; } else if (c === '"') q = false; else x += c; } else if (c === '"') q = true; else if (c === ',') { r.push(x); x = ''; } else if (c === '\n') { r.push(x.replace(/\r$/, '')); R.push(r); r = []; x = ''; } else x += c; } return R; };
const rows = parseCsv(readFileSync(join('m4-manual-execution', 'reports', 'manual-execution-results.csv'), 'utf8').replace(/^﻿/, ''));
const head = rows.shift(); const I = (n) => head.indexOf(n);

// Runs: every JSONL in m4-manual-execution/reports (not the rendered copies)
const ROLE = {
  '20261029-233547_Admin-M4-Valid-Cases': ['Reporting', 'Run 1: the 77 non-destructive cases (group A). Its 2 data-case lines were blocked by a harness defect and are superseded.'],
  '20261030-120639_Admin-M4-Data-Cases': ['Reporting', 'Run 7: source of 6 final results (TC-ADM-034, 041, 066, 069, 143, TC-API-014).'],
  '20261030-130149_Admin-M4-Data-Cases': ['Reporting', 'Run 8: source of 25 final results. Its TC-ADM-034 "Blocked" is a scope artifact, not an execution (run 7 stands).'],
  '20261030-182633_Admin-M4-Data-Cases': ['Reporting', 'Run 12: source of 5 final results (TC-ADM-060, 063, 073, 081, 144).'],
  '20261029-235919_Admin-M4-Data-Cases': ['Interrupted', 'Run 2: scheduled demo reset at about 00:00 UTC.'],
  '20261030-000318_Admin-M4-Data-Cases': ['Interrupted', 'Run 3: harness defect (form value wait). 2 records deleted by id.'],
  '20261030-000940_Admin-M4-Data-Cases': ['Superseded', 'Run 4: complete, but 4 blocked and 2 failed by harness defects; re-executed.'],
  '20261030-010248_Admin-M4-Data-Cases': ['Interrupted', 'Run 5: session lost while the test PC slept.'],
  '20261030-112948_Admin-M4-Data-Cases': ['Interrupted', 'Run 6: scheduled demo reset at about 12:00 UTC.'],
  '20261030-135059_Admin-M4-Data-Cases': ['Superseded', 'Run 9: network errors (net::ERR_ABORTED, empty responses).'],
  'crashed-20261030-140037_Admin-M4-Data-Cases': ['Crashed', 'Run 10: C: drive full; the log was truncated (see its README).'],
  '20261030-181328_Admin-M4-Data-Cases': ['Superseded', 'Run 11: harness defect (tree delete icon selector).'],
  'dryrun-20261029-221550_Admin-M4-Valid-Cases': ['Dry run', 'Harness debugging (non-destructive cases only); not a result.'],
  'aborted-20261029-231216_Admin-M4-Valid-Cases': ['Aborted', 'Harness defect (dropdown option selector); stopped.'],
  'aborted-20261029-232000_Admin-M4-Valid-Cases': ['Aborted', 'Harness defect (false PASS on hidden checkbox); stopped on purpose.'],
};
const logs = readdirSync(M4).filter((f) => f.endsWith('.jsonl')).map((f) => f.replace(/\.jsonl$/, '')).sort((a, b) => a.replace(/^[a-z]+-/, '').localeCompare(b.replace(/^[a-z]+-/, '')));
const runInfo = logs.map((slug) => {
  let tcs = [], status = 'no log lines';
  try { const L = readFileSync(join(M4, `${slug}.jsonl`), 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)); tcs = L.filter((l) => l.type === 'test_case'); const e = L.find((l) => l.type === 'run_end'); status = e ? e.status : 'not closed'; } catch { /* empty or truncated log */ }
  const c = (v) => tcs.filter((t) => t.verdict === v).length;
  const rendered = existsSync(join(M4, 'rendered', `${slug}.html`));
  return { slug, role: ROLE[slug]?.[0] || 'Other', note: ROLE[slug]?.[1] || '', status, n: tcs.length, p: c('PASS'), f: c('FAIL'), b: c('BLOCKED'), rendered, original: existsSync(join(M4, `${slug}.html`)) };
});

const counts = {}; for (const r of rows) counts[r[I('Execution Status')]] = (counts[r[I('Execution Status')]] || 0) + 1;
const badge = (s) => `<span class="b ${esc(s.replace(/\s/g, '').toLowerCase())}">${esc(s)}</span>`;
const link = (slug) => (existsSync(join(M4, 'rendered', `${slug}.html`)) ? `rendered/${slug}.html` : `${slug}.html`);

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>OrangeHRM Admin M4 Index</title>
<style>
:root{--paper:#f7f6f2;--surface:#fff;--ink:#1d1d1b;--muted:#6b6a65;--line:#e3e1da;--accent:#2f5d8a;--good:#2e7d4f;--bad:#b3261e;--warn:#9a6a00;--na:#6b6a65}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--paper:#161615;--surface:#1f1f1d;--ink:#ecebe6;--muted:#a3a29b;--line:#34332f;--accent:#8cb4e0;--good:#6cc493;--bad:#ef8a80;--warn:#e0b25a;--na:#a3a29b}}
:root[data-theme="dark"]{--paper:#161615;--surface:#1f1f1d;--ink:#ecebe6;--muted:#a3a29b;--line:#34332f;--accent:#8cb4e0;--good:#6cc493;--bad:#ef8a80;--warn:#e0b25a;--na:#a3a29b}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
main{max-width:1180px;margin:0 auto;padding:24px 16px 48px}h1{font-size:24px;margin:0 0 4px}h2{font-size:18px;margin:32px 0 8px}
p,li{color:var(--ink)}.muted{color:var(--muted)}a{color:var(--accent)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:16px 0}
.card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:12px}.card .v{font-size:26px;font-weight:600}.card .k{color:var(--muted);font-size:13px}
.wrap{overflow-x:auto;background:var(--surface);border:1px solid var(--line);border-radius:10px}
table{border-collapse:collapse;width:100%;font-size:14px}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}th{color:var(--muted);font-weight:600;white-space:nowrap}
tr:last-child td{border-bottom:0}.b{display:inline-block;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:600;border:1px solid currentColor}
.passed{color:var(--good)}.failed{color:var(--bad)}.blocked{color:var(--warn)}.notexecuted{color:var(--na)}
.reporting{color:var(--accent)}.interrupted,.crashed,.aborted{color:var(--warn)}.superseded,.dryrun{color:var(--na)}
input{width:100%;max-width:360px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);margin:4px 0 10px}
</style></head><body><main>
<h1>OrangeHRM Admin: M4 execution index</h1>
<p class="muted">Generated ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC by <code>m4-manual-execution/scripts/build-index.mjs</code> from <code>m4-manual-execution/reports/manual-execution-results.csv</code> and the run logs. All runs and logs are kept; nothing was deleted or overwritten.</p>
<div class="cards">
${['Passed', 'Failed', 'Blocked', 'Not Executed'].map((k) => `<div class="card"><div class="v ${k.replace(/\s/g, '').toLowerCase()}">${counts[k] || 0}</div><div class="k">${k}</div></div>`).join('\n')}
<div class="card"><div class="v">1</div><div class="k">Confirmed defect (DEF-001)</div></div>
</div>
<p>Final results cover the 113 cases with Valid in Scope = Yes; the 36 not executed are 34 Needs Review and 2 No. Details: <a href="../docs/m4-execution-summary.md">execution summary</a>, <a href="../../project/defects.md">defects</a>, <a href="manual-execution-results.csv">results CSV</a>.</p>

<h2>Why the reports are separate</h2>
<p>The <code>generate-qa-report</code> skill renders one execution run per log: its time breakdown measures from that run's start to its last timestamp, and its counts include every test-case line in the log. A single campaign report across runs 1–12 would mix about 19 hours of interrupted and idle time into the durations and count re-executed cases twice, unless a synthetic log were assembled that no run actually produced. That is not reliably supported, so each run keeps its own report and this page joins them.</p>
<p class="muted">Corrected reports (<code>rendered/</code>) are rendered by the unchanged skill through <code>m4-manual-execution/scripts/render-report.mjs</code>: actual environment, real run status, and template text from the skill's original project replaced. Each has a <code>.render-manifest.json</code> proving the test-case lines are identical to the original log.</p>

<h2>Runs</h2>
<div class="wrap"><table><thead><tr><th>Run log</th><th>Role</th><th>Status</th><th>Cases</th><th>P / F / B</th><th>Report</th><th>Note</th></tr></thead><tbody>
${runInfo.map((r) => `<tr><td><code>${esc(r.slug)}</code></td><td>${badge(r.role)}</td><td>${esc(r.status)}</td><td>${r.n}</td><td>${r.p} / ${r.f} / ${r.b}</td><td>${r.rendered ? `<a href="rendered/${esc(r.slug)}.html">report</a> · <a href="rendered/${esc(r.slug)}_TimeBreakdown.html">time</a>${r.original ? ` · <a href="${esc(r.slug)}.html">original</a>` : ''}` : r.original ? `<a href="${esc(r.slug)}.html">report</a>` : '<span class="muted">log only</span>'}</td><td>${esc(r.note)}</td></tr>`).join('\n')}
</tbody></table></div>

<h2>Final result per test case</h2>
<input id="q" type="search" placeholder="Filter by ID, title, status, run or defect" aria-label="Filter test cases">
<div class="wrap"><table id="t"><thead><tr><th>Test case</th><th>Title</th><th>Phase</th><th>Valid</th><th>Status</th><th>Defect</th><th>From run</th><th>Notes</th></tr></thead><tbody>
${rows.map((r) => { const run = r[I('Run')]; return `<tr><td><code>${esc(r[0])}</code></td><td>${esc(r[I('Title')])}</td><td>${esc(r[I('Test Phase')])}</td><td>${esc(r[I('Valid in Scope')])}</td><td>${badge(r[I('Execution Status')])}</td><td>${esc(r[I('Defect ID')])}</td><td>${run ? `<a href="${esc(link(run))}">${esc(run.slice(0, 15))}</a>` : ''}</td><td>${esc(r[I('Notes')])}</td></tr>`; }).join('\n')}
</tbody></table></div>
</main>
<script>
const q=document.getElementById('q'),rows=[...document.querySelectorAll('#t tbody tr')];
q.addEventListener('input',()=>{const v=q.value.toLowerCase();rows.forEach(r=>{r.style.display=r.textContent.toLowerCase().includes(v)?'':'none';});});
</script>
</body></html>
`;
writeFileSync(join(M4, 'index.html'), html);
console.log(JSON.stringify({ runs: runInfo.length, rows: rows.length, counts }));
