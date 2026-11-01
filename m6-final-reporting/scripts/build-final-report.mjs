// M6 deliverable 2: m6-final-reporting/deliverables/final-submission/final-qa-report.html (self-contained, light and dark themes),
// generated from m6-final-reporting/reports/model.json. data-* attributes let m6-final-reporting/scripts/verify.mjs compare it with the model.
//   node m6-final-reporting/scripts/build-final-report.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { OUT, ROOT, loadModel, esc, facts, statusVocabulary, m5Failures, footer } from './common.mjs';

const m = loadModel(), c = m.counts;
const badge = (s) => `<span class="b b-${esc(String(s || 'none').split(/[ ,(]/)[0].toLowerCase())}">${esc(s || '—')}</span>`;
const a = (p, label = p) => `<a href="${esc(ROOT + p)}">${esc(label)}</a>`;
const table = (head, rows, attrs = () => '') => `<div class="tw"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr${attrs(i)}>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const T = (s) => esc(s);
const m4f = m.cases.filter((x) => x.m4.status === 'Failed');
const ij = m.runs.filter((r) => r.executedInIntelliJ).length;

const sections = [];
sections.push(['overview', 'Overview', `
<div class="kv">${[['Application under test', m.meta.aut], ['API under test', m.meta.api], ['Scope', m.meta.scope], ['Period', `${m.meta.period.from} to ${m.meta.period.to}`],
  ['Roles', `${m.meta.reviewer}: reviewer and decision-maker. ${m.meta.agent}: AI agent that prepared and executed the work (attribution in "Contributions").`]].map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div>
<div class="tiles">${facts(m).filter(([k]) => ['reqInScope', 'tcTotal', 'm4Executed', 'm5Selected', 'healingTotal', 'defects'].includes(k)).map(([k, label, v]) => `<div class="tile"><div class="n" data-fact="${k}">${esc(v)}</div><div>${esc(label)}</div></div>`).join('')}</div>
<p class="note">M0 to M5 are approved. <b>M6 is in progress and awaiting final sign-off (F2).</b> Test results appear as executed: a classification or note explains a result and never changes it.</p>`]);

sections.push(['milestones', 'Milestones', table(['Milestone', 'Status', 'As recorded', 'Review rounds', 'Approved on'],
  m.milestones.map((x) => [`<b>${esc(x.id)}</b> ${esc(x.name)}`, badge(x.status), T(x.statusRecorded), T(x.reviews.join(', ') || 'none recorded'), T(x.approvedOn || '—')]),
  (i) => ` data-milestone="${m.milestones[i].id}" data-status="${esc(m.milestones[i].status)}"`)
  + `<p class="note">How each milestone was implemented, and its reusable solution: ${a('m6-final-reporting/deliverables/final-submission/implementation-summary.xlsx', 'implementation-summary.xlsx')} and ${a('m6-final-reporting/deliverables/final-submission/workflow-diagram.html', 'workflow-diagram.html')}.</p>`]);

sections.push(['figures', 'Headline figures', table(['Figure', 'Value', 'Source'], facts(m).map(([k, label, v, src]) => [T(label), `<b data-fact="${k}">${esc(v)}</b>`, `<code>${esc(src)}</code>`]))
  + `<p class="note">Requirements covered only by test cases that are not Valid in Scope = Yes: ${T(c.reqOnlyNonYesIds.join(', '))}.</p>`]);

sections.push(['m4', 'Manual execution (M4)', `<p>${c.m4Executed} test cases executed (Valid in Scope = Yes, D-040): <b>${c.m4Passed} Passed, ${c.m4Failed} Failed, ${c.m4Blocked} Blocked</b>; ${c.m4NotExecuted} not executed by design.</p>
<ul><li>Failed on DEF-001: ${T(m4f.filter((x) => x.m4.defect).map((x) => x.id).join(', '))}.</li><li>Failed on an inaccurate expected result, corrected after execution with the results preserved (D-041): ${T(m4f.filter((x) => !x.m4.defect).map((x) => x.id).join(', '))}.</li>
<li>Blocked: ${T(m.cases.filter((x) => x.m4.status === 'Blocked').map((x) => x.id).join(', '))} (no suitable test data, Q-028).</li>
<li><b>Notes added later, with no status changed (D7):</b> TC-ADM-023's M4 Passed was a false pass, because the check counted the "* Required" legend. TC-ADM-110's M4 result is marked <b>Needs confirmation</b>.</li></ul>
<p>Sources: ${a('m4-manual-execution/reports/index.html')} · ${a('m4-manual-execution/reports/manual-execution-results.csv')} · ${a('m4-manual-execution/docs/m4-execution-summary.md')}</p>`]);

sections.push(['m5', 'Automation (M5)', `<p>${c.m5Selected} UI test cases automated (Playwright + TypeScript), ${c.m5Runs} runs (${ij === c.m5Runs ? 'all' : `${ij} of ${c.m5Runs}`} recorded as executed in IntelliJ IDEA). Latest result per case, from run <code>${esc(c.m5LatestRun)}</code>: <b>${c.m5Passed} Passed, ${c.m5Failed} Failed</b>.</p>`
  + table(['Failed case', 'Status', 'Classification (explains the result; does not change it)'], m5Failures(m).map(([id, st, txt]) => [`<b>${esc(id)}</b>`, badge(st), T(txt)]))
  + `<h3>Runs</h3>` + table(['Run', 'Started', 'Passed', 'Failed', 'Blocked', 'Not Executed', 'IntelliJ', 'Report'], m.runs.map((r) => [`<code>${esc(r.runId)}</code>`, T(r.startedAt || ''), r.counts.Passed, r.counts.Failed, r.counts.Blocked, r.counts['Not Executed'], r.executedInIntelliJ ? 'yes' : 'no', a(`m5-automation/reports/${r.runId}/${r.runId}_Admin-M5-Automation.html`, 'report')]))
  + `<p>Sources: ${a('m5-automation/reports/automation-execution.html')} · ${a('m5-automation/reports/automation-results.csv')} · ${a('m5-automation/docs/m5-automation-summary.md')}</p>`]);

sections.push(['cases', 'Results per test case', `<p class="note">${c.tcTotal} designed test cases. M4 and M5 results are shown side by side as executed; an empty M5 cell means the case was not selected for automation.</p>`
  + table(['Case', 'Title', 'Requirements', 'Priority', 'Phase', 'Valid', 'M4', 'M4 note', 'M5', 'M5 classification', 'Defect'],
    m.cases.map((x) => [`<code>${esc(x.id)}</code>`, T(x.title), T(x.reqs), T(x.priority), T(x.phase), T(x.valid), badge(x.m4.status), T(x.m4.note), x.m5.selected ? badge(x.m5.status) : '', T(x.m5.classification || ''), T([x.m4.defect, x.m5.defect].filter(Boolean).filter((v, i, s) => s.indexOf(v) === i).join(', '))]),
    (i) => ` data-case="${m.cases[i].id}" data-m4="${esc(m.cases[i].m4.status)}" data-m5="${esc(m.cases[i].m5.status || '')}"`)]);

sections.push(['defects', 'Defects', table(['ID', 'Title', 'Status', 'Fix status', 'Severity', 'Reproduced in M5'], m.defects.map((d) => [`<b>${esc(d.id)}</b>`, T(d.title), T(d.status), T(d.fixStatus), T(d.severity), T(d.m5.join(', '))]))
  + `<p>Root cause from the v5.9 source and the reproductions: ${a('project/defects.md')}.</p>`]);

sections.push(['healing', 'Healing', `<p>${c.healingTotal} experiments (EXP-012 to EXP-${esc(c.healingLast)}), each with evidence, classification and decision. Every code change was made under H1 or H2 approval, and no assertion or expected result was weakened. Methodology: ${a('m5-automation/docs/healing-process.md')}.</p>`
  + table(['Outcome', 'Count', 'Experiments'], Object.entries(c.healingByOutcome).map(([k, v]) => [T(k), `<b>${v}</b>`, T(m.healing.filter((h) => h.outcome === k).map((h) => `${h.id} (${h.tc})`).join(', '))]))]);

sections.push(['consistency', 'Consistency check', `<p>Read-only check across the PRD, test cases, M4 results, defects, the M5 selection, specs and results, and the traceability matrix: <b data-fact="consistencyOk">${m.consistency.ok}</b> OK, <b data-fact="consistencyDiff">${m.consistency.diff}</b> DIFF.</p><pre>${esc(m.consistency.lines.join('\n'))}</pre>`]);

sections.push(['contributions', 'Contributions', `<p class="note">Attributed only as the records show them. The reviewer's decisions are cited by their record IDs and never presented as Claude's work.</p>`
  + table(['Milestone', 'Reviewer (HASHEM)', 'Claude (Claude Code)', 'External'], m.milestones.map((x) => [`<b>${esc(x.id)}</b>`, T(x.reviewer.join(' ')), T(x.claude.join(' ')), T(x.external.join(' ') || '—')]))]);

sections.push(['open', 'Open items, limitations, not executed or not verified', table(['Item', 'Kind', 'Summary', 'State', 'Note'], m.openItems.map((o) => [`<b>${esc(o.id)}</b>`, T(o.kind), T(o.summary), T(o.state), T(o.note)]))
  + (m.openItems.some((o) => /^Later record/.test(o.note)) ? `<p class="note">"Later record" means the decision log still lists the item as open, but a later record shows it resolved or changed. The log entries were not edited.</p>` : '')]);

sections.push(['vocabulary', 'Status vocabulary', table(['Status', 'Meaning', 'Set by'], statusVocabulary.map((r) => r.map(T)))]);

const css = `:root{--bg:#f7f8fa;--fg:#1d2430;--mut:#5b6575;--card:#fff;--line:#d9dee7;--acc:#2f5fb3;--pass:#1e7a3c;--fail:#b3261e;--blk:#9a6700;--ne:#6b7280;--tile:#eef2f8}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#12151b;--fg:#e6e9ef;--mut:#a3acbb;--card:#1b2029;--line:#2e3644;--acc:#8fb3ff;--pass:#5cc98a;--fail:#ff8a80;--blk:#e3b341;--ne:#9aa3b2;--tile:#222937}}
:root[data-theme="dark"]{--bg:#12151b;--fg:#e6e9ef;--mut:#a3acbb;--card:#1b2029;--line:#2e3644;--acc:#8fb3ff;--pass:#5cc98a;--fail:#ff8a80;--blk:#e3b341;--ne:#9aa3b2;--tile:#222937}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
header,main,footer{max-width:1200px;margin:0 auto;padding:16px}header h1{margin:8px 0 4px;font-size:1.6rem}nav{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px}nav a{color:var(--acc);text-decoration:none;font-size:.9rem}
section{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px;margin:14px 0}h2{margin:0 0 10px;font-size:1.2rem}h3{font-size:1rem}
a{color:var(--acc)}.note{color:var(--mut)}code,pre{font-family:ui-monospace,Consolas,monospace;font-size:.85em}pre{white-space:pre-wrap;background:var(--tile);padding:10px;border-radius:8px}
.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:.88rem}th,td{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}th{background:var(--tile);position:sticky;top:0}
.kv{display:grid;gap:6px}.kv div{display:grid;grid-template-columns:minmax(120px,200px) 1fr;gap:10px}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin:14px 0}
.tile{background:var(--tile);border-radius:10px;padding:12px}.tile .n{font-size:1.8rem;font-weight:700}
.b{display:inline-block;padding:1px 8px;border-radius:999px;font-size:.8rem;border:1px solid currentColor;white-space:nowrap}.b-passed,.b-approved{color:var(--pass)}.b-failed{color:var(--fail)}.b-blocked,.b-in{color:var(--blk)}.b-not,.b-none,.b-—{color:var(--ne)}
@media (max-width:600px){.kv div{grid-template-columns:1fr}}`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Final QA Report</title><style>${css}</style></head>
<body><header><p class="note">OrangeHRM Admin module · AI-assisted QA workflow</p><h1>Final QA Report</h1><nav>${sections.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join('')}</nav></header>
<main>${sections.map(([id, t, body]) => `<section id="${id}"><h2>${esc(t)}</h2>${body}</section>`).join('\n')}</main>
<footer class="note" data-fingerprint="${esc(m.meta.fingerprint)}">${esc(footer(m))}</footer></body></html>`;
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/final-qa-report.html`, html);
console.log(`${OUT}/final-qa-report.html: ${(html.length / 1024).toFixed(0)} KB, ${sections.length} sections`);
