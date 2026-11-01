// Writes the M5 index page: every automation run (m5-automation/reports/<runId>/summary.json) with links to its full
// report, and the latest result of each selected case across runs (as the M4 index does, D-043).
//   node m5-automation/scripts/build-index.mjs [--root m5-automation/reports] [--out m5-automation/reports/automation-execution.html]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { SELECTED, openQuestions, openQuestionLabel, openQuestionFor } from './lib.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const ROOT = opt('--root', join('m5-automation', 'reports')), OUT = opt('--out', join('m5-automation', 'reports', 'automation-execution.html'));
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const link = (p) => relative(dirname(OUT), p).replace(/\\/g, '/');

const runs = (existsSync(ROOT) ? readdirSync(ROOT) : []).filter((d) => existsSync(join(ROOT, d, 'summary.json')))
  .map((d) => JSON.parse(readFileSync(join(ROOT, d, 'summary.json'), 'utf8'))).sort((a, b) => String(a.startedAt).localeCompare(String(b.startedAt)));
// latest real result per case (a run that did not execute a case does not override an earlier result)
const final = new Map();
for (const r of runs) for (const c of r.cases) if (c.status !== 'Not Executed') final.set(c.id, { ...c, runId: r.runId, slug: r.slug });
const cases = SELECTED.map((t) => ({ t, f: final.get(t.id) }));
const tally = {}; for (const { f } of cases) { const s = f?.status ?? 'Not Executed'; tally[s] = (tally[s] || 0) + 1; }
const latest = runs.at(-1);
// D-062: open review questions label a Failed case; they never change its status or expected result
const OQ = openQuestions();
const oqOf = (t, f) => (f?.status === 'Failed' ? openQuestionFor(OQ, t.id, f.runId) : null);
const oqCases = cases.filter(({ t, f }) => oqOf(t, f));
const classify = (t, f) => (oqOf(t, f) ? openQuestionLabel(OQ[t.id]) : f?.classification ?? '');
const failNote = tally.Failed ? `<div class="mut">${oqCases.length} open question${oqCases.length === 1 ? '' : 's'} for review · ${tally.Failed - oqCases.length} other</div>` : '';
const field = (k, v) => (v ? `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>` : '');
const oqSection = oqCases.length ? `<h2>Open questions for review (not confirmed defects)</h2>
<p class="mut">These cases ran and failed against their original expected result, which is shown unchanged. They stay <b>Failed</b> until the reviewer answers the question or a fix is verified by a new run. Source: m5-automation/docs/m5-open-questions.json (D-062).</p>
${oqCases.map(({ t, f }) => { const o = OQ[t.id]; return `<h3>${esc(t.id)} ${esc(t.title)} · ${esc(o.question)}</h3>
<table class="kv">${field('Status', `Failed (run ${f.runId}); question ${o.question}: ${o.status}`)}${field('Expected result (test design, unchanged)', t.expected)}${field('Observed in automation', o.observed)}${field('Reviewer observation', o.reviewerObservation)}${field('Discrepancy', o.discrepancy)}${field('Healing classification', f.classification)}${field('Open question', o.openQuestion)}${field('Pending', o.pending)}${field('Healing log', o.experiment)}</table>`; }).join('\n')}` : '';

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>OrangeHRM M5 Automation</title>
<style>:root{--bg:#f7f7f5;--fg:#1f2937;--mut:#6b7280;--card:#fff;--line:#e5e7eb;--pass:#dcfce7;--fail:#fee2e2;--blk:#fef3c7;--gray:#e5e7eb}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#111418;--fg:#e5e7eb;--mut:#9ca3af;--card:#1a1f26;--line:#2d3440;--pass:#14532d;--fail:#7f1d1d;--blk:#713f12;--gray:#374151}}
body{margin:0;background:var(--bg);color:var(--fg);font:14px/1.5 system-ui,sans-serif}main{max-width:1200px;margin:0 auto;padding:16px}
table{border-collapse:collapse;width:100%;background:var(--card)}td,th{border:1px solid var(--line);padding:5px 7px;text-align:left;vertical-align:top}
.cards{display:flex;flex-wrap:wrap;gap:8px}.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 14px;min-width:110px}.n{font-size:22px;font-weight:700}
.b{padding:1px 6px;border-radius:8px;font-weight:600}.Passed{background:var(--pass)}.Failed{background:var(--fail)}.Blocked{background:var(--blk)}.Skipped,.Not{background:var(--gray)}.mut{color:var(--mut)}
.kv th{width:230px;background:var(--bg);font-weight:600}.kv td{white-space:pre-line}h3{margin:18px 0 6px;font-size:15px}</style></head><body><main>
<h1>OrangeHRM Admin: M5 automation results</h1>
<p class="mut">Generated ${esc(new Date().toISOString().slice(0, 19))}Z by m5-automation/scripts/build-index.mjs. ${SELECTED.length} selected UI cases (D-049). Each run keeps its own full report (generate-qa-report + wrapper); nothing is overwritten.</p>
${latest ? `<p><b>Latest run</b> ${esc(latest.runId)} · ${esc(latest.environment)}</p>` : '<p><b>No automation run yet.</b></p>'}
<div class="cards">${['Passed', 'Failed', 'Blocked', 'Skipped', 'Not Executed'].map((s) => `<div class="card"><div class="n">${tally[s] ?? 0}</div>${s}${s === 'Failed' ? failNote : ''}</div>`).join('')}</div>
${oqSection}
<h2>Runs</h2>
<table><tr><th>Run</th><th>Started (UTC)</th><th>Environment</th><th>Counts</th><th>Report</th></tr>
${runs.map((r) => `<tr><td>${esc(r.runId)}</td><td>${esc(r.startedAt)}</td><td>${esc(r.environment)}</td><td>${Object.entries(r.counts).map(([k, v]) => `${esc(k)} ${v}`).join(', ')}</td><td><a href="${esc(link(join(ROOT, r.runId, `${r.slug}.html`)))}">report</a> · <a href="${esc(link(join(ROOT, r.runId, `${r.slug}_TimeBreakdown.html`)))}">time</a> · <a href="${esc(link(join(ROOT, r.runId, 'failure-handoff.md')))}">failures</a> · <a href="${esc(link(join(ROOT, r.runId, 'automation-results.csv')))}">CSV</a></td></tr>`).join('\n') || '<tr><td colspan="5">none</td></tr>'}
</table>
<h2>Latest result per case</h2>
<table><tr><th>Test case</th><th>Title</th><th>Status</th><th>Classification</th><th>Defect</th><th>Healing</th><th>Run</th></tr>
${cases.map(({ t, f }) => `<tr><td>${esc(t.id)}</td><td>${esc(t.title)}</td><td><span class="b ${esc((f?.status ?? 'Not Executed').split(' ')[0])}">${esc(f?.status ?? 'Not Executed')}</span></td><td>${esc(classify(t, f))}</td><td>${esc((f?.defects ?? []).join(', '))}</td><td>${esc((f?.experiments ?? []).join(', '))}</td><td>${f ? `<a href="${esc(link(join(ROOT, f.runId, `${f.slug}.html`)))}">${esc(f.runId)}</a>` : '—'}</td></tr>`).join('\n')}
</table>
<p class="mut">Healing log: <a href="${esc(link(join('m5-automation', 'docs', 'healing-experiments.md')))}">m5-automation/docs/healing-experiments.md</a> · Defects: <a href="${esc(link(join('project', 'defects.md')))}">project/defects.md</a></p>
</main></body></html>
`;
writeFileSync(OUT, html);
console.log(JSON.stringify({ out: OUT, runs: runs.length, final: tally }));
