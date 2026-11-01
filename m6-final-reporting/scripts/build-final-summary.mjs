// M6 deliverable 1: m6-final-reporting/deliverables/final-submission/final-summary.md, generated from m6-final-reporting/reports/model.json.
//   node m6-final-reporting/scripts/build-final-summary.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { OUT, ROOT, loadModel, facts, statusVocabulary, m5Failures, footer } from './common.mjs';

const m = loadModel(), c = m.counts;
const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');
const link = (p) => `[\`${p}\`](${ROOT}${p.replace(/ /g, '%20')})`;
const L = [];
L.push(`# Final QA Summary: OrangeHRM Admin Module`, '');
L.push(table(['', ''], [
  ['Project', m.meta.project], ['Application under test', m.meta.aut], ['API under test', m.meta.api], ['Scope', m.meta.scope],
  ['Period', `${m.meta.period.from} to ${m.meta.period.to}`], ['Roles', `${m.meta.reviewer}: reviewer and decision-maker. ${m.meta.agent}: AI agent that prepared and executed the work. Contributions are attributed only as the records show them (§9).`],
  ['Status', `M0 to M5 approved; **M6 in progress, awaiting final sign-off (F2)**. Details in §1.`],
  ['Companion deliverables', '`final-qa-report.html`, `implementation-summary.xlsx`, `workflow-diagram.html` (same folder, same data model)'],
]), '');

L.push('## 1. Milestones', '');
L.push(table(['Milestone', 'Status', 'As recorded', 'Review rounds', 'Approved on'], m.milestones.map((x) => [`${x.id} ${x.name}`, `**${x.status}**`, x.statusRecorded, x.reviews.join(', ') || 'none recorded', x.approvedOn || '—'])), '');
L.push('M6 stays **In progress** until the reviewer signs off (F2). Per-milestone detail, including how each was implemented, is in `implementation-summary.xlsx` (sheet "Milestone Summary").', '');

L.push('## 2. Headline figures', '');
L.push(table(['Figure', 'Value', 'Source'], facts(m).map(([, label, v, src]) => [label, `**${v}**`, `\`${src}\``])), '');
L.push(`The ${c.reqOnlyNonYes} requirements covered only by test cases that are not Valid in Scope = Yes: ${c.reqOnlyNonYesIds.join(', ')}.`, '');

L.push('## 3. Test design', '');
L.push(table(['Classification', 'Counts'], [['Test Phase', Object.entries(c.tcByPhase).map(([k, v]) => `${k} ${v}`).join(', ')], ['Valid in Scope', Object.entries(c.tcByValid).map(([k, v]) => `${k} ${v}`).join(', ')],
  ['Needs Automation', Object.entries(c.tcByAuto).map(([k, v]) => `${k} ${v}`).join(', ')], ['Priority', Object.entries(c.tcByPriority).map(([k, v]) => `${k} ${v}`).join(', ')]]), '');

L.push('## 4. Manual execution (M4)', '');
L.push(`${c.m4Executed} test cases executed (Valid in Scope = Yes, D-040): **${c.m4Passed} Passed, ${c.m4Failed} Failed, ${c.m4Blocked} Blocked**. ${c.m4NotExecuted} were not executed by design. The results are kept as executed:`);
const m4f = m.cases.filter((x) => x.m4.status === 'Failed'), m4d = m4f.filter((x) => x.m4.defect), m4c = m4f.filter((x) => !x.m4.defect);
L.push(`- Failed on DEF-001 (${m4d.length}): ${m4d.map((x) => x.id).join(', ')}.`);
L.push(`- Failed on an inaccurate expected result (${m4c.length}): ${m4c.map((x) => x.id).join(', ')}. The expected results were corrected after execution, with the original results preserved (D-041).`);
L.push(`- Blocked: ${m.cases.filter((x) => x.m4.status === 'Blocked').map((x) => x.id).join(', ')} (no suitable test data; Q-028).`, '');
L.push('**Notes added later, with no status changed (D7, R6.2):**');
L.push('- **TC-ADM-023:** its M4 Passed was a false pass. The check counted the form\'s "* Required" legend.');
L.push('- **TC-ADM-110:** its M4 result is marked **Needs confirmation**.', '');
L.push(`Sources: ${link('m4-manual-execution/reports/manual-execution-results.csv')}, ${link('m4-manual-execution/reports/index.html')}, ${link('m4-manual-execution/docs/m4-execution-summary.md')}.`, '');

L.push('## 5. Automation (M5)', '');
const ij = m.runs.filter((r) => r.executedInIntelliJ).length;
L.push(`${c.m5Selected} UI test cases automated with Playwright + TypeScript, ${c.m5Runs} runs (${ij === c.m5Runs ? 'all' : `${ij} of ${c.m5Runs}`} recorded as executed in IntelliJ IDEA). The latest result per case comes from run \`${c.m5LatestRun}\`: **${c.m5Passed} Passed, ${c.m5Failed} Failed**.`, '');
L.push(table(['Failed case', 'Status', 'Classification (explains the result; does not change it)'], m5Failures(m)), '');
L.push(`Sources: ${link('m5-automation/reports/automation-results.csv')}, ${link('m5-automation/reports/automation-execution.html')}, ${link('m5-automation/docs/m5-automation-summary.md')}.`, '');

L.push('## 6. Defects', '');
L.push(table(['ID', 'Title', 'Status', 'Fix status', 'Severity', 'Reproduced in M5'], m.defects.map((d) => [d.id, d.title, d.status, d.fixStatus, d.severity, d.m5.join(', ')])), '');
L.push(`DEF-001's root cause is documented from the v5.9 source (${link('project/defects.md')}, addendum D6).`, '');

L.push('## 7. Healing', '');
L.push(`${c.healingTotal} experiments (EXP-012 to EXP-${c.healingLast}), each with evidence, classification and decision. Every code change was made under H1 or H2 approval, and no assertion or expected result was weakened.`, '');
L.push(table(['Outcome', 'Experiments'], Object.entries(c.healingByOutcome).map(([k, v]) => [k, `${v}: ${m.healing.filter((h) => h.outcome === k).map((h) => h.id).join(', ')}`])), '');
L.push(`Methodology: ${link('m5-automation/docs/healing-process.md')}. Log: ${link('m5-automation/docs/healing-experiments.md')}.`, '');

L.push('## 8. Consistency check', '');
L.push(`The read-only check (\`m6-final-reporting/scripts/consistency-check.mjs\`) found **${m.consistency.ok} OK, ${m.consistency.diff} DIFF** across the PRD, test cases, M4 results, defects, the M5 selection, specs and results, and the traceability matrix. Evidence: ${link('m6-final-reporting/evidence/consistency-check-20261101-after-r6.2.txt')}.`, '');

L.push('## 9. Contributions', '');
L.push('Attributed only as the records show them. The reviewer\'s decisions are cited by their record IDs.', '');
L.push(table(['Milestone', 'Reviewer (HASHEM)', 'Claude (Claude Code)', 'External'], m.milestones.map((x) => [x.id, x.reviewer.join(' '), x.claude.join(' '), x.external.join(' ') || '—'])), '');

L.push('## 10. Open items, limitations, and what was not executed or verified', '');
L.push(table(['Item', 'Kind', 'Summary', 'State', 'Note'], m.openItems.map((o) => [o.id, o.kind, o.summary, o.state, o.note])), '');
if (m.openItems.some((o) => /^Later record/.test(o.note))) L.push('Items marked "Later record" are listed as open in the decision log, but a later record shows them resolved or changed. The log entries were not edited.', '');

L.push('## 11. Status vocabulary', '');
L.push(table(['Status', 'Meaning', 'Set by'], statusVocabulary), '');

L.push('## 12. Index', '');
L.push(table(['Deliverable', 'Path'], [['Final QA report', '`m6-final-reporting/deliverables/final-submission/final-qa-report.html`'], ['Implementation summary (workbook)', '`m6-final-reporting/deliverables/final-submission/implementation-summary.xlsx`'], ['Workflow diagram', '`m6-final-reporting/deliverables/final-submission/workflow-diagram.html`'],
  ['Documentation index', link('project/README.md')], ['Scripts index', link('project/scripts/README.md')], ['Progress', link('project/progress.md')]]), '');
L.push('---', '', `_${footer(m)}_`, '');

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/final-summary.md`, L.join('\n'));
console.log(`${OUT}/final-summary.md: ${L.length} lines`);
