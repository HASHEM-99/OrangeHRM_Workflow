// M6 data model (plan v0.2 §3): reads the project records once and writes m6-final-reporting/reports/model.json, the only input of
// the four deliverable builders. Every collection keeps its source. Stops on a consistency DIFF or a parse problem.
//   node m6-final-reporting/scripts/collect.mjs
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { milestones, flows, sequences, REVIEWER, AGENT } from './content.mjs';

const read = (p) => readFileSync(p, 'utf8').replace(/^﻿/, '');
const fail = (m) => { console.error(`collect: ${m}`); process.exit(1); };
export function csv(p) {
  const t = read(p); const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c; }
  if (f || row.length) { row.push(f); rows.push(row); }
  const h = rows.shift(); return rows.filter((r) => r[0]).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i] ?? ''])));
}
const md = (s) => String(s ?? '').replace(/\*\*|`|~~/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
const cells = (line) => line.split('|').slice(1, -1).map((x) => x.trim());
const tally = (arr) => arr.reduce((o, k) => ((o[k] = (o[k] || 0) + 1), o), {});

// 0. consistency precondition
const cc = spawnSync(process.execPath, ['m6-final-reporting/scripts/consistency-check.mjs'], { encoding: 'utf8' });
const ccLines = cc.stdout.trim().split('\n');
if (cc.status !== 0 || ccLines.some((l) => l.startsWith('DIFF'))) fail(`consistency check reports a DIFF:\n${cc.stdout}`);
const rtm = spawnSync(process.execPath, ['m2-deep-exploration/scripts/build-rtm.mjs', '--check'], { encoding: 'utf8' }).stdout;
const tcc = spawnSync(process.execPath, ['m3-test-design/scripts/build-test-cases.mjs', '--check'], { encoding: 'utf8' }).stdout;
const reqTotal = Number((rtm.match(/OK: (\d+) REQ/) || [])[1]);
const reqInScope = Number((tcc.match(/"inScopeReqs":\s*(\d+)/) || [])[1]), reqCovered = Number((tcc.match(/"coveredReqs":\s*(\d+)/) || [])[1]);
const reqOnlyNonYes = ((tcc.match(/covered only by non-Yes cases: (.*)/) || [])[1] || '').split(/,\s*/).filter(Boolean);
if (!reqTotal || !reqInScope || !reqCovered) fail('requirement counts not found in the builders\' --check output');

// 1. test cases and results
const tcs = csv('m3-test-design/test-data/test-cases.csv'), m4 = csv('m4-manual-execution/reports/manual-execution-results.csv'), m5 = csv('m5-automation/reports/automation-results.csv');
const m4By = Object.fromEntries(m4.map((r) => [r['Test Case ID'], r])), m5By = Object.fromEntries(m5.map((r) => [r['Test Case ID'], r]));
const cases = tcs.map((t) => { const a = m4By[t['Test Case ID']] || {}, b = m5By[t['Test Case ID']];
  return { id: t['Test Case ID'], title: t.Title, area: t.Area, reqs: (t['Requirement IDs'].match(/REQ-[A-Z]+-\d{3}/g) || []).join('; '), type: t['Test Type'], priority: t.Priority,
    interface: t.Interface, valid: t['Valid in Scope'], auto: t['Needs Automation'], phase: t['Test Phase'],
    m4: { status: a['Execution Status'] || '', defect: a['Defect ID'] || '', note: a.Notes || '', run: a.Run || '' },
    m5: b ? { selected: true, status: b['Execution Status'], classification: b['Failure Classification'], defect: b['Defect ID'], healing: b['Healing Experiments'], run: b.Run } : { selected: false } }; });
const m4s = tally(m4.map((r) => r['Execution Status'])), m5s = tally(m5.map((r) => r['Execution Status']));
const runs = readdirSync('m5-automation/reports').filter((d) => /^\d{8}T\d{6}Z$/.test(d)).sort().map((d) => { const s = JSON.parse(read(join('m5-automation/reports', d, 'summary.json')));
  const env = existsSync(join('m5-automation/reports', d, 'environment.json')) ? JSON.parse(read(join('m5-automation/reports', d, 'environment.json'))) : {};
  return { runId: d, startedAt: s.startedAt, counts: s.counts, executedInIntelliJ: env.executedInIntelliJ === true }; });
const latestRun = [...new Set(m5.map((r) => r.Run))]; if (latestRun.length !== 1) fail('top-level M5 CSV mixes runs');

// 2. healing (index rows) and experiments
const heal = read('m5-automation/docs/healing-experiments.md').split('\n').filter((l) => /^\| EXP-\d{3} \|/.test(l)).map((l) => { const [id, tc, run, cls, dec, date] = cells(l).map(md); return { id, tc, run, classification: cls, decision: dec, date }; });
const outcome = (h) => /classification only/i.test(h.decision) && /defect/i.test(h.classification) ? 'Application defect, classification only'
  : /^Referred/i.test(h.decision) ? 'Referred to the reviewer' : /^Unresolved/i.test(h.decision) ? 'Unresolved as recorded'
  : /^Investigation/i.test(h.decision) ? 'Investigation (led to a fix)'
  : /environment/i.test(h.classification) && /(no code change|classification only)/i.test(h.decision) ? 'Environment, no code change'
  : /^Accepted/i.test(h.decision) ? 'Accepted code fix' : 'Other';
heal.forEach((h) => (h.outcome = outcome(h)));
const expM1 = read('project/logs/experiment-log.md').match(/^## EXP-\d{3}/gm) || [];

// 3. defects
const defText = read('project/defects.md');
const defects = [...defText.matchAll(/^## (DEF-\d{3}): (.+)$/gm)].map((m) => { const sec = defText.slice(m.index).split(/\n---\n/)[0];
  const f = (n) => md((sec.match(new RegExp(`^\\| ${n} \\| (.*) \\|$`, 'm')) || [])[1] || '');
  return { id: m[1], title: m[2], status: f('Status'), fixStatus: f('Fix status'), severity: f('Severity'), priority: f('Priority'), area: f('Area / requirement'), testCases: f('Test cases'),
    m5: heal.filter((h) => /defect/i.test(h.classification) && h.classification.includes(m[1])).map((h) => `${h.id} (${h.run})`) }; });

// 4. decisions, questions, reviews
const dlog = read('project/logs/decision-log.md');
const decisions = dlog.split('\n').filter((l) => /^\| D-\d{3} \|/.test(l)).map((l) => { const c = cells(l);
  const text = md(c[2]); const title = (c[2].match(/^\*\*(.+?)\*\*/) || [])[1];
  return c.length >= 7 ? { id: c[0], date: c[1], title: md(title || text).slice(0, 220), source: md(c[3]), effect: md(c[4]), status: md(c[5]) } : { id: c[0], date: c[1], title: md(title || text).slice(0, 220), source: 'M1 proposal', effect: '', status: md(c[3]) }; })
  .sort((a, b) => a.id.localeCompare(b.id));
// Resolutions are recorded in the log's Status cells (R6.4); a part that is still open stays open (e.g. Q-032's product question).
const questions = dlog.split('\n').filter((l) => /^\| [QM]-\d+ \|/.test(l)).map((l) => { const c = cells(l).map(md); return { id: c[0], item: c[1], type: c[2], owner: c[3], status: c[c.length - 1], note: /^Automation issue: Resolved/.test(c[c.length - 1]) ? 'Automation issue resolved (EXP-025); the product question stays open' : '' }; });
const openQ = questions.filter((q) => /^(Open|Partly|Deferred)/i.test(q.status) || /Product question: Open/i.test(q.status));
const rlog = read('project/logs/review-log.md');
const reviews = rlog.split(/\n(?=## R)/).filter((p) => /^## R\d/.test(p)).map((p) => { const h = p.split('\n')[0].slice(3); const id = h.split(':')[0];
  return { id, milestone: `M${id.match(/^R(\d)/)[1]}`, title: h.slice(id.length + 2), outcome: md((p.match(/\*\*Reviewer outcome[^*]*:\*\*\s*(.*)/) || [])[1] || '') }; });

// 5. milestone status (progress tracker), skills and their steps
const prog = read('project/progress.md');
const trackerSection = (prog.split(/^## Milestone tracker\s*$/m)[1] || '').split(/^## /m)[0];
const tracker = Object.fromEntries(trackerSection.split('\n').filter((l) => /^\| M\d /.test(l)).map((l) => { const c = cells(l); return [c[0].slice(0, 2), { recorded: md(c[1]), on: c[2] }]; }));
if (Object.keys(tracker).length !== 7) fail(`milestone tracker: expected 7 rows, found ${Object.keys(tracker).length}`);
const statusLabel = (s) => /^In progress/i.test(s) ? 'In progress' : /^(Closed|Accepted|Approved)/i.test(s) ? 'Approved' : 'Not recorded';
const claudeMd = read('CLAUDE.md');
const skillMilestone = {}; for (const l of claudeMd.split('\n').filter((x) => /^\| M\d \|/.test(x))) { const c = cells(l); for (const m of c[1].matchAll(/`([a-z-]+)`/g)) skillMilestone[m[1]] ??= c[0]; }
const skills = readdirSync('.claude/skills').sort().map((name) => { const t = read(join('.claude/skills', name, 'SKILL.md'));
  const desc = md((t.match(/^description:\s*(.+)$/m) || [])[1] || '');
  const instr = (t.split(/^## Instructions\s*$/m)[1] || '').split(/^## /m)[0];
  const steps = [...instr.matchAll(/^(?:(\d+)\. |### )(.+)$/gm)].map((m) => md(m[2]).replace(/\s+/g, ' ').slice(0, 240));
  return { name, milestone: skillMilestone[name] || '', description: desc.slice(0, 400), steps, vendored: name === 'generate-qa-report' }; });

// 6. counts for the narrative
const uniq = (p, re) => new Set(read(p).match(re) || []).size;
const tcStat = (col) => tally(tcs.map((t) => t[col]));
const healOut = tally(heal.map((h) => h.outcome));
const c = { reqTotal, reqInScope, reqCovered, reqOnlyNonYes: reqOnlyNonYes.length,
  findings: uniq('m2-deep-exploration/docs/exploration-findings.md', /\bF-\d{2}\b/g), apiEndpoints: uniq('m2-deep-exploration/docs/api-endpoint-inventory.md', /\bAPI-\d{2}\b/g), dependencies: uniq('m2-deep-exploration/docs/admin-dependency-map.md', /\bDEP-\d{2}\b/g),
  apiExamples: readdirSync('m2-deep-exploration/api-examples').filter((f) => f.endsWith('.json')).length,
  tcTotal: tcs.length, tcValidYes: tcStat('Valid in Scope').Yes || 0, tcValidNo: tcStat('Valid in Scope').No || 0, tcValidReview: tcStat('Valid in Scope')['Needs Review'] || 0,
  m4Executed: (m4s.Passed || 0) + (m4s.Failed || 0) + (m4s.Blocked || 0), m4Passed: m4s.Passed || 0, m4Failed: m4s.Failed || 0, m4Blocked: m4s.Blocked || 0, m4NotExecuted: m4s['Not Executed'] || 0,
  m5Selected: m5.length, m5Passed: m5s.Passed || 0, m5Failed: m5s.Failed || 0, m5Blocked: m5s.Blocked || 0, m5Runs: runs.length, m5LatestRun: latestRun[0],
  healingTotal: heal.length, healingLast: heal.at(-1).id.slice(4), experimentsEarly: expM1.length,
  defects: defects.length, openQuestions: openQ.length, decisions: decisions.length, reviews: reviews.length, skills: skills.length };

// 7. deliverables in the brief (expected outputs per milestone) and where they are
const B = (ms, expected, path, note = '') => ({ milestone: ms, expected, path, exists: path.split(' + ').every((p) => existsSync(p.replace(/\/\*.*$/, ''))), note });
const deliverables = [
  B('M0', 'CLAUDE.md', 'CLAUDE.md'), B('M0', 'project/project-plan.md', 'project/project-plan.md'), B('M0', 'm0-project-setup/docs/tooling-and-mcp-setup.md', 'm0-project-setup/docs/tooling-and-mcp-setup.md'),
  B('M0', 'Initial project structure', 'project/README.md + project/scripts/README.md', 'Indexes added in R5.26'), B('M0', 'Setup skill', '.claude/skills/qa-project-setup/SKILL.md'),
  B('M1', 'm1-exploration-prd/docs/application-inventory.md', 'm1-exploration-prd/docs/application-inventory.md'), B('M1', 'm1-exploration-prd/docs/PRD.md', 'm1-exploration-prd/docs/PRD.md', 'v0.2 after M2'), B('M1', 'Initial requirements traceability', 'm1-exploration-prd/docs/requirements-traceability.md'),
  B('M1', 'Skill: application exploration', '.claude/skills/qa-app-exploration/SKILL.md'), B('M1', 'Skill: PRD generation', '.claude/skills/qa-prd-generation/SKILL.md'),
  B('M2', 'm2-deep-exploration/docs/exploration-findings.md', 'm2-deep-exploration/docs/exploration-findings.md'), B('M2', 'API endpoint inventory', 'm2-deep-exploration/docs/api-endpoint-inventory.md'), B('M2', 'Sanitized request and response examples', 'm2-deep-exploration/api-examples'),
  B('M2', 'Exploration evidence', 'm2-deep-exploration/evidence'), B('M2', 'Unresolved questions', 'project/logs/decision-log.md', 'Open questions table'), B('M2', 'Skill: detailed UI and API exploration', '.claude/skills/qa-deep-exploration/SKILL.md'),
  B('M3', 'm3-test-design/docs/test-design-standards.md', 'm3-test-design/docs/test-design-standards.md'), B('M3', 'm3-test-design/test-data/test-cases.csv', 'm3-test-design/test-data/test-cases.csv'), B('M3', 'm3-test-design/docs/traceability-matrix.md', 'm3-test-design/docs/traceability-matrix.md'),
  B('M3', 'm3-test-design/docs/test-case-review.md', 'm3-test-design/docs/test-case-review.md'), B('M3', 'Skill: test design and review', '.claude/skills/qa-test-design-review/SKILL.md + .claude/skills/qa-test-design-standard/SKILL.md'),
  B('M4', 'reports/manual-execution.html', 'm4-manual-execution/reports/index.html', 'Delivered as one report per run plus an index; not consolidated (D-043)'), B('M4', 'm4-manual-execution/reports/manual-execution-results.csv', 'm4-manual-execution/reports/manual-execution-results.csv'),
  B('M4', 'project/defects.md', 'project/defects.md'), B('M4', 'Execution evidence', 'm4-manual-execution/evidence'), B('M4', 'Skill: manual execution and reporting', '.claude/skills/qa-manual-execution/SKILL.md', 'Reporting by the vendored generate-qa-report (D-039)'),
  B('M5', 'Playwright automation code and configuration', 'tests + playwright.config.ts'), B('M5', 'm5-automation/reports/automation-execution.html', 'm5-automation/reports/automation-execution.html'), B('M5', 'm5-automation/reports/automation-results.csv', 'm5-automation/reports/automation-results.csv'),
  B('M5', 'm5-automation/docs/healing-process.md', 'm5-automation/docs/healing-process.md'), B('M5', 'm5-automation/docs/healing-experiments.md', 'm5-automation/docs/healing-experiments.md'),
  B('M5', 'Skill for automation and healing', '.claude/skills/qa-playwright-automation/SKILL.md + .claude/skills/qa-automation-healing/SKILL.md', 'Two separate skills (D-050)'),
  B('M6', 'reports/implementation-summary.xlsx', 'm6-final-reporting/deliverables/final-submission/implementation-summary.xlsx', 'Output folder set by the reviewer (R6.3)'), B('M6', 'reports/workflow-diagram.html', 'm6-final-reporting/deliverables/final-submission/workflow-diagram.html', 'Output folder set by the reviewer (R6.3)'),
  B('M6', 'reports/final-qa-report.html', 'm6-final-reporting/deliverables/final-submission/final-qa-report.html', 'Output folder set by the reviewer (R6.3)'), B('M6', 'docs/final-summary.md', 'm6-final-reporting/deliverables/final-submission/final-summary.md', 'Output folder set by the reviewer (R6.3)'),
  B('M6', 'Skill for final reporting', '.claude/skills/qa-final-reporting/SKILL.md'),
];

// 8. milestones with record-derived status, reviews and the curated narrative
const ms = milestones(c).map((m) => { const t = tracker[m.id] || {}; return { ...m, statusRecorded: t.recorded || 'Not recorded', approvedOn: t.on || '', status: statusLabel(t.recorded || ''),
  reviews: reviews.filter((r) => r.milestone === m.id).map((r) => r.id), deliverableStatus: m.id === 'M6' ? 'Completed, awaiting review (F2)' : statusLabel(t.recorded || '') }; });
const delivStatus = (d) => !d.exists && d.milestone !== 'M6' ? 'Missing' : d.milestone === 'M6' ? 'Completed, awaiting review (F2)' : `Delivered; milestone ${ms.find((m) => m.id === d.milestone).status.toLowerCase()}`;
deliverables.forEach((d) => (d.status = delivStatus(d)));

// 9. open items, limitations, not executed or not verified
const openItems = [
  ...openQ.map((q) => ({ id: q.id, kind: 'Open question / manual action', summary: q.item, state: q.status, note: q.note })),
  ...defects.filter((d) => /Open/i.test(d.fixStatus)).map((d) => ({ id: d.id, kind: 'Defect (open, not fixed)', summary: d.title, state: d.fixStatus, note: d.m5.length ? `M5 reproductions: ${d.m5.join(', ')}` : '' })),
  { id: 'TC-ADM-148', kind: 'Not verified by M5', summary: 'Failed in the latest run because the shared demo was reset mid-run; not rerun (D4)', state: 'Failed (classified: environment, EXP-037)', note: 'Behaviour last verified in M4 (Passed)' },
  { id: 'TC-ADM-110 (M4)', kind: 'Needs confirmation', summary: 'M4 check would also pass on the "* Required" legend', state: 'M4 Passed, marked Needs confirmation (D7)', note: 'm4-manual-execution/reports/manual-execution-results.csv Notes' },
  { id: 'TC-ADM-023 (M4)', kind: 'Historical false pass', summary: 'M4 Passed counted the "* Required" legend; M5 fails on the same point (Q-031)', state: 'M4 Passed kept, note added (D7)', note: '' },
  { id: 'EXP-032', kind: 'Needs confirmation', summary: 'Cause of a 403 during TC-ADM-143 (environment; resolved on rerun)', state: 'Needs confirmation', note: '' },
  { id: 'Teardown 401', kind: 'Known limitation', summary: 'An unreadable list (HTTP 401) counts as "already deleted" in the teardown', state: 'Not fixed (no further runs; D-069)', note: 'm5-automation/docs/m5-automation-summary.md §7' },
  { id: 'M4 not executed', kind: 'Not executed (by design)', summary: `${c.m4NotExecuted} test cases not Valid in Scope = Yes (${c.tcValidReview} Needs Review, ${c.tcValidNo} No)`, state: 'Not Executed', note: 'D-038, D-040' },
  { id: 'M4 blocked', kind: 'Not executed (blocked)', summary: 'TC-ADM-008: no suitable test data; proposal A12 not approved', state: 'Blocked', note: 'Q-028' },
  { id: 'API cases', kind: 'Not automated (by decision)', summary: 'TC-API-* cases and TC-ADM-014, 021, 032, 034 stay manual', state: 'Manual only', note: 'D-049, D-059 to D-061' },
  { id: 'Git', kind: 'Pending', summary: 'master not yet fast-forwarded to m2-m5-qa-work; record updates since a0ff90b are uncommitted', state: 'Pending reviewer approval', note: 'R5.30' },
];

const model = {
  meta: { title: 'OrangeHRM Admin QA: final report', project: 'AI-assisted QA workflow for the OrangeHRM open-source demo (Admin module)', aut: 'https://opensource-demo.orangehrmlive.com/ (OrangeHRM OS 5.9 public demo, shared)',
    api: 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2 (session cookie; D-021, D-025)', scope: 'Admin module only (D-019); other modules only for their dependency on Admin',
    period: { from: '2026-10-24', to: new Date().toISOString().slice(0, 10) }, reviewer: REVIEWER, agent: AGENT, generatedAt: new Date().toISOString(),
    sources: ['project/progress.md', 'project/project-plan.md', 'project/logs/review-log.md', 'project/logs/decision-log.md', 'project/logs/experiment-log.md', 'm5-automation/docs/healing-experiments.md', 'm1-exploration-prd/docs/PRD.md', 'm2-deep-exploration/docs/rtm-scope.json', 'm2-deep-exploration/docs/exploration-findings.md', 'm2-deep-exploration/docs/api-endpoint-inventory.md', 'm2-deep-exploration/docs/admin-dependency-map.md', 'm3-test-design/test-data/test-cases.csv', 'm4-manual-execution/reports/manual-execution-results.csv', 'm5-automation/reports/automation-results.csv', 'm5-automation/reports/*/summary.json', 'project/defects.md', 'm5-automation/docs/m5-open-questions.json', '.claude/skills/*/SKILL.md', 'CLAUDE.md', 'm6-final-reporting/scripts/content.mjs', 'git log'] },
  counts: { ...c, reqOnlyNonYesIds: reqOnlyNonYes, tcByPhase: tcStat('Test Phase'), tcByValid: tcStat('Valid in Scope'), tcByAuto: tcStat('Needs Automation'), tcByPriority: tcStat('Priority'), m4: m4s, m5: m5s, healingByOutcome: healOut },
  milestones: ms, flows, sequences, deliverables, cases, runs, healing: heal, defects, decisions, questions, openItems, reviews, skills,
  consistency: { lines: ccLines, diff: ccLines.filter((l) => l.startsWith('DIFF')).length, ok: ccLines.filter((l) => l.startsWith('OK')).length },
  git: execFileSync('git', ['log', '--format=%h|%ad|%an|%s', '--date=short'], { encoding: 'utf8' }).trim().split('\n').map((l) => { const [hash, date, author, ...s] = l.split('|'); return { hash, date, author, subject: s.join('|') }; }),
};
const body = JSON.stringify(model);
model.meta.fingerprint = createHash('sha256').update(body).digest('hex').slice(0, 12);
mkdirSync('m6-final-reporting/reports', { recursive: true });
writeFileSync('m6-final-reporting/reports/model.json', JSON.stringify(model, null, 1) + '\n');
console.log(JSON.stringify({ out: 'm6-final-reporting/reports/model.json', fingerprint: model.meta.fingerprint, counts: { reqTotal, reqInScope, reqCovered, tc: c.tcTotal, m4: m4s, m5: m5s, runs: c.m5Runs, healing: healOut, decisions: decisions.length, questions: questions.length, openQ: openQ.length, reviews: reviews.length, skills: skills.length, deliverables: deliverables.length, missing: deliverables.filter((d) => d.status === 'Missing').map((d) => d.expected) } }, null, 1));
