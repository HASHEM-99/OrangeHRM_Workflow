// Writes m4-manual-execution/reports/manual-execution-results.csv from the reporting runs.
//   node m4-manual-execution/scripts/export-results.mjs <slug> [<slug> ...]
// Runs are given oldest first; for each test case the latest line wins, except lines listed in
// EXCLUDE (a run that did not really execute the case, e.g. a narrowed re-run). Group A cases are only
// taken from runs whose scope included them. Nothing is re-judged: verdict and Actual are copied.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const slugs = process.argv.slice(2);
const EXCLUDE = {
  // run 8 skipped job titles on purpose, so TC-ADM-034 had no captured request body: not an execution
  '20261030-130149_Admin-M4-Data-Cases': { 'TC-ADM-034': 'blocked only by the narrowed re-run scope (job title body not captured); result from run 7 stands' },
};
const { testCases } = await import('../../m3-test-design/scripts/test-cases-source.mjs');
const isB = new Set(testCases.filter((t) => t.valid === 'Yes' && /^Plan /.test(t.dep)).map((t) => t.id));
const pick = new Map(); const notes = new Map();
for (const s of slugs) {
  const lines = readFileSync(join('m4-manual-execution', 'reports', `${s}.jsonl`), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  const groupA = /Valid-Cases/.test(s);
  for (const l of lines.filter((x) => x.type === 'test_case')) {
    if (groupA && isB.has(l.tc_id)) continue; // run 1's two data-case lines were harness-blocked; group B ran later
    if (EXCLUDE[s]?.[l.tc_id]) { notes.set(l.tc_id, EXCLUDE[s][l.tc_id]); continue; }
    pick.set(l.tc_id, { ...l, run: s });
  }
}
const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const status = { PASS: 'Passed', FAIL: 'Failed', BLOCKED: 'Blocked' };
const DEFECT = { 'TC-ADM-081': 'DEF-001', 'TC-ADM-144': 'DEF-001' };
// Test design corrections approved after M4 (D-041): the executed result stays as recorded.
const CORRECTED = 'Test design correction (D-041): the expected result was corrected after execution; this result was judged against the original expected result and is preserved. Verification against the corrected expected result: pending (next execution).';
for (const id of ['TC-ADM-001', 'TC-ADM-083', 'TC-API-002']) notes.set(id, CORRECTED);
const rows = [['Test Case ID', 'Title', 'Requirement IDs', 'Test Phase', 'Valid in Scope', 'Execution Status', 'Actual Result', 'Started (UTC)', 'Ended (UTC)', 'Run', 'Evidence', 'Defect ID', 'Notes']];
for (const t of testCases) {
  const r = pick.get(t.id);
  const st = r ? status[r.verdict] : 'Not Executed';
  const note = r ? (notes.get(t.id) || '') : (t.valid === 'Yes' ? 'Valid but not reached in any reporting run' : `Not executed: Valid in Scope = ${t.valid}`);
  rows.push([t.id, t.title, t.reqs.replace(/;/g, '; '), t.phase, t.valid, st, r?.actual || '', r?.started_at || '', r?.timestamp || '', r?.run || '',
    r ? `m4-manual-execution/reports/${r.run}.html` : '', r && r.verdict === 'FAIL' ? (DEFECT[t.id] || '') : '', note]);
}
writeFileSync(join('m4-manual-execution', 'reports', 'manual-execution-results.csv'), '﻿' + rows.map((r) => r.map(q).join(',')).join('\r\n') + '\r\n');
const c = {}; for (const r of rows.slice(1)) c[r[5]] = (c[r[5]] || 0) + 1;
const byRun = {}; for (const r of rows.slice(1)) if (r[9]) byRun[r[9]] = (byRun[r[9]] || 0) + 1;
console.log(JSON.stringify({ status: c, byRun }, null, 1));
