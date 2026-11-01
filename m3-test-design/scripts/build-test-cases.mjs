#!/usr/bin/env node
// Builds m3-test-design/test-data/test-cases.csv and m3-test-design/docs/traceability-matrix.md from m3-test-design/scripts/test-cases-source.mjs.
// Validates the suite against m3-test-design/docs/test-design-standards.md and never overwrites reviewer decisions.
// Usage: node m3-test-design/scripts/build-test-cases.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { testCases } from './test-cases-source.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const CSV = path.join(root, 'm3-test-design', 'test-data', 'test-cases.csv');
const RTM = path.join(root, 'm3-test-design', 'docs', 'traceability-matrix.md');
const SNAP = path.join(root, 'm3-test-design', 'test-data', 'test-cases.generated.json');
const checkOnly = process.argv.includes('--check');

const COLUMNS = [
  ['Test Case ID', 'id'], ['Title', 'title'], ['Area', 'area'], ['Requirement IDs', 'reqs'], ['Test Type', 'type'],
  ['Priority', 'priority'], ['Preconditions', 'pre'], ['Test Data', 'data'], ['Test Steps', 'steps'],
  ['Expected Result', 'expected'], ['Expected Result Basis', 'basis'], ['Comments', 'comments'],
  ['Interface', 'iface'], ['Related Items', 'related'], ['Data Dependency', 'dep'],
  ['Valid in Scope', 'valid'], ['Needs Automation', 'auto'], ['Test Phase', 'phase'],
  ['Reviewer Decision', 'reviewerDecision'], ['Reviewer Comments', 'reviewerComments'],
];
const ALLOWED = {
  type: ['Positive', 'Negative', 'Boundary', 'Validation', 'Authorization', 'Integration', 'Regression'],
  priority: ['High', 'Medium', 'Low'],
  iface: ['UI', 'API', 'UI + API'],
  valid: ['Yes', 'No', 'Needs Review'],
  auto: ['Yes', 'No', 'Needs Review'],
  phase: ['Smoke', 'Edge Case', 'Regression', 'Needs Review'], // Regression added by D-036 (Q-023)
};
const REQUIRED = ['id', 'title', 'area', 'reqs', 'type', 'priority', 'pre', 'data', 'steps', 'expected', 'basis', 'iface', 'dep', 'valid', 'auto', 'phase'];
const REVIEW_KEPT = ['valid', 'auto', 'phase', 'reviewerDecision', 'reviewerComments'];

// ── CSV helpers (RFC 4180) ──
const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
function parseCsv(text) {
  const rows = []; let row = []; let f = ''; let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') { f += '"'; i++; }
      else if (c === '"') inQ = false;
      else f += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f.replace(/\r$/, '')); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}

// ── Inputs ──
const prd = fs.readFileSync(path.join(root, 'm1-exploration-prd', 'docs', 'PRD.md'), 'utf8');
const prdReqs = new Set([...prd.matchAll(/^\| (REQ-[A-Z]+-\d{3}) \|/gm)].map((m) => m[1]));
const rawScope = JSON.parse(fs.readFileSync(path.join(root, 'm2-deep-exploration', 'docs', 'rtm-scope.json'), 'utf8')).requirements;
const scope = Array.isArray(rawScope) ? rawScope : Object.entries(rawScope).map(([id, v]) => ({ id, ...v }));
const inScope = scope.filter((r) => r.exec !== 'n/a').map((r) => r.id);
const outScope = new Set(scope.filter((r) => r.exec === 'n/a').map((r) => r.id));

// ── Execution exclusions (R3.1 review): global settings, default Admin, destructive delete-in-use,
// unapproved plan steps, and open Q-022. M4 runs only Valid in Scope = Yes, so these must never be Yes.
const EXCLUSIONS = [
  [(tc) => /D7 \(not approved\)|global page/.test(tc.dep), 'global settings'],
  [(tc) => /D8/.test(tc.dep), 'default Admin account (D8)'],
  [(tc) => /Plan D6\./.test(tc.dep), 'destructive delete-in-use (D-029, Q-021)'],
  [(tc) => /Not in the approved plan|Out of plan|extended/.test(tc.dep), 'unapproved test data plan step'],
  [(tc) => /Q-022/.test(tc.related), 'expected behaviour open (Q-022)'],
];
const excludedReason = (tc) => EXCLUSIONS.filter(([test]) => test(tc)).map(([, why]) => why).join('; ');
const excluded = [];

// ── Validation ──
const errors = []; const warnings = [];
const ids = new Set(); const titles = new Map();
for (const tc of testCases) {
  for (const k of REQUIRED) {
    const v = Array.isArray(tc[k]) ? tc[k].join('') : tc[k];
    if (!v || !String(v).trim()) errors.push(`${tc.id || '?'}: missing ${k}`);
  }
  if (!/^TC-(AUTH|NAV|ADM|API)-\d{3}$/.test(tc.id)) errors.push(`${tc.id}: bad ID format`);
  if (ids.has(tc.id)) errors.push(`${tc.id}: duplicate ID`);
  ids.add(tc.id);
  const t = tc.title.toLowerCase();
  if (titles.has(t)) errors.push(`${tc.id}: duplicate title of ${titles.get(t)}`);
  titles.set(t, tc.id);
  for (const [k, list] of Object.entries(ALLOWED)) if (!list.includes(tc[k])) errors.push(`${tc.id}: ${k}="${tc[k]}" not allowed`);
  for (const r of tc.reqs.split(';')) {
    if (!prdReqs.has(r)) errors.push(`${tc.id}: unknown requirement ${r}`);
    if (outScope.has(r) && tc.valid === 'Yes') errors.push(`${tc.id}: out-of-scope ${r} with Valid in Scope = Yes`);
  }
  for (const k of ['valid', 'auto', 'phase']) {
    if (tc[k] !== 'Yes' && !['Smoke', 'Edge Case', 'Regression'].includes(tc[k]) && !tc.comments) errors.push(`${tc.id}: ${k}=${tc[k]} without a reason in Comments`);
  }
  // Regression holds routine positive checks only (D-036); boundary, negative and validation cases belong to Edge Case.
  if (tc.phase === 'Regression' && !['Positive', 'Integration', 'Regression'].includes(tc.type)) errors.push(`${tc.id}: Test Phase Regression with Test Type ${tc.type}`);
  if (tc.phase === 'Regression' && !/Regression/.test(tc.comments)) errors.push(`${tc.id}: Test Phase Regression without its reason in Comments`);
  // Deleting our own employee (plan C5) must start with the ownership and dependency gate (D-037).
  if (/Plan C5/.test(tc.dep) && !tc.steps.some((st) => /Ownership gate/.test(st))) errors.push(`${tc.id}: cleanup delete without the ownership gate`);
  if (/^Assumption/i.test(tc.basis)) errors.push(`${tc.id}: Assumption is not an allowed basis`);
  if (/works correctly|displays properly|as expected/i.test(tc.expected)) errors.push(`${tc.id}: vague expected result`);
  if (tc.valid === 'Yes' && /^Needs confirmation/.test(tc.basis)) warnings.push(`${tc.id}: Valid=Yes but basis starts with Needs confirmation`);
  const why = excludedReason(tc);
  if (why) { excluded.push([tc.id, why]); if (tc.valid === 'Yes') errors.push(`${tc.id}: excluded from execution (${why}) but Valid in Scope = Yes`); }
}
console.log(`Excluded from execution (Valid in Scope must not be Yes): ${excluded.length}`);
const covered = new Map();
for (const tc of testCases) for (const r of tc.reqs.split(';')) {
  if (!covered.has(r)) covered.set(r, []);
  covered.get(r).push(tc);
}
const uncovered = inScope.filter((r) => !covered.has(r));
for (const r of uncovered) errors.push(`In-scope requirement without a test case: ${r}`);
const onlyNotYes = inScope.filter((r) => covered.has(r) && !covered.get(r).some((tc) => tc.valid === 'Yes'));

// ── Preserve reviewer edits from an existing CSV ──
const preserved = []; const prior = new Map();
if (fs.existsSync(CSV)) {
  const rows = parseCsv(fs.readFileSync(CSV, 'utf8').replace(/^﻿/, ''));
  const head = rows.shift() || [];
  const idx = Object.fromEntries(COLUMNS.map(([name, key]) => [key, head.indexOf(name)]));
  for (const row of rows) if (row[idx.id]) prior.set(row[idx.id], Object.fromEntries(COLUMNS.map(([, key]) => [key, idx[key] >= 0 ? row[idx[key]] : ''])));
}
const removed = [...prior.keys()].filter((id) => !ids.has(id));
for (const id of removed) errors.push(`${id} exists in the published CSV but not in the source: deprecate it instead of deleting`);

// A classification value in the CSV counts as a reviewer edit only if it differs from what the builder
// itself wrote last time (snapshot). Without a snapshot, every difference is treated as a reviewer edit.
const snapshot = fs.existsSync(SNAP) ? JSON.parse(fs.readFileSync(SNAP, 'utf8')) : null;
const rows = testCases.map((tc) => {
  const out = { ...tc, steps: tc.steps.map((s, i) => `${i + 1}. ${s}`).join('\n'), reviewerDecision: '', reviewerComments: '' };
  const old = prior.get(tc.id);
  if (old) for (const k of REVIEW_KEPT) {
    if (!old[k] || old[k] === out[k]) continue;
    const reviewerColumn = ['reviewerDecision', 'reviewerComments'].includes(k);
    const editedByReviewer = reviewerColumn || !snapshot || snapshot[tc.id]?.[k] !== old[k];
    if (!editedByReviewer) continue;
    if (!reviewerColumn) preserved.push(`${tc.id}: kept ${k}="${old[k]}" from the CSV (reviewer edit; source says "${out[k]}")`);
    out[k] = old[k];
  }
  return out;
});
for (const r of rows) {
  const why = excludedReason(r);
  if (why && r.valid === 'Yes') warnings.push(`${r.id}: reviewer set Valid in Scope = Yes on an excluded case (${why})`);
}

// ── Summary ──
const count = (k) => Object.fromEntries(ALLOWED[k].map((v) => [v, rows.filter((r) => r[k] === v).length]));
const summary = {
  total: rows.length, phase: count('phase'), valid: count('valid'), auto: count('auto'),
  priority: count('priority'), type: count('type'), iface: count('iface'),
  inScopeReqs: inScope.length, coveredReqs: inScope.length - uncovered.length,
};

console.log(JSON.stringify(summary, null, 2));
for (const w of warnings) console.log('WARN', w);
for (const p of preserved) console.log('KEPT', p);
if (onlyNotYes.length) console.log('INFO requirements covered only by non-Yes cases:', onlyNotYes.join(', '));
if (errors.length) { for (const e of errors) console.error('ERROR', e); process.exit(1); }
if (checkOnly) { console.log('OK (check only)'); process.exit(0); }

// ── Write CSV ──
const csv = [COLUMNS.map(([n]) => q(n)).join(','), ...rows.map((r) => COLUMNS.map(([, k]) => q(r[k])).join(','))].join('\r\n') + '\r\n';
fs.mkdirSync(path.dirname(CSV), { recursive: true });
try {
  fs.writeFileSync(CSV, '﻿' + csv);
} catch (e) {
  if (e.code !== 'EBUSY' && e.code !== 'EPERM') throw e;
  console.error(`ERROR ${path.relative(root, CSV)} is locked by another program (e.g. open in Excel). Close it and run again. Nothing was written.`);
  process.exit(2);
}
fs.writeFileSync(SNAP, JSON.stringify(Object.fromEntries(testCases.map((tc) => [tc.id, { valid: tc.valid, auto: tc.auto, phase: tc.phase }])), null, 1) + '\n');

// ── Write traceability matrix ──
const reqTitle = (id) => (prd.match(new RegExp(`^\\| ${id} \\| ([^|]+)\\|`, 'm')) || [])[1]?.trim() || '';
const exec = Object.fromEntries(scope.map((r) => [r.id, r.exec]));
const md = [];
md.push('# Traceability Matrix: Requirements → Test Cases (M3)', '');
md.push('| | |', '|---|---|');
md.push(`| Generated | ${new Date().toISOString().slice(0, 10)} by \`node m3-test-design/scripts/build-test-cases.mjs\` (do not edit by hand) |`);
md.push('| Sources | `m1-exploration-prd/docs/PRD.md` v0.2, `m2-deep-exploration/docs/rtm-scope.json`, `m3-test-design/test-data/test-cases.csv` |');
md.push(`| Coverage | ${summary.coveredReqs} of ${summary.inScopeReqs} in-scope requirements have at least one test case |`);
md.push(`| Test cases | ${summary.total} |`, '');
// M4 execution results (m4-manual-execution/reports/manual-execution-results.csv), when present, fill the Execution and Defect columns.
const RESULTS = path.join(root, 'm4-manual-execution', 'reports', 'manual-execution-results.csv');
const exe = new Map();
if (fs.existsSync(RESULTS)) {
  const rr = parseCsv(fs.readFileSync(RESULTS, 'utf8').replace(/^﻿/, '')); const h = rr.shift();
  const ix = (n) => h.indexOf(n);
  for (const x of rr) if (x[0]) exe.set(x[0], { status: x[ix('Execution Status')], defect: x[ix('Defect ID')] });
}
const short = { Passed: 'P', Failed: 'F', Blocked: 'B', 'Not Executed': 'NE' };
md.push(`Chain: Requirement → Test Case → Execution result (M4) → Defect (M4) → Automation spec (M5). ${exe.size ? 'Execution and Defect come from `m4-manual-execution/reports/manual-execution-results.csv` (P passed, F failed, B blocked, NE not executed).' : 'The last three columns are filled in later milestones.'}`, '');
md.push('## 1. In-scope requirements', '');
md.push('| Requirement | Title | Exec status (M2) | Test cases | Valid in Scope = Yes | Execution | Defect | Automation spec |');
md.push('|---|---|---|---|---|---|---|---|');
for (const r of inScope) {
  const tcs = covered.get(r) || [];
  const ex = exe.size ? tcs.map((t) => `${t.id} ${short[exe.get(t.id)?.status] || '—'}`).join(', ') : '—';
  const defs = [...new Set(tcs.map((t) => exe.get(t.id)?.defect).filter(Boolean))].join(', ') || '—';
  md.push(`| ${r} | ${reqTitle(r)} | ${exec[r]} | ${tcs.map((t) => t.id).join(', ')} | ${tcs.filter((t) => t.valid === 'Yes').length} of ${tcs.length} | ${ex} | ${defs} | — |`);
}
md.push('', '## 2. Out-of-scope requirements (D-019, kept for reference per D-023)', '');
md.push('| Requirement | Title | Test cases |', '|---|---|---|');
for (const r of scope.filter((x) => x.exec === 'n/a')) {
  const tcs = covered.get(r.id) || [];
  md.push(`| ${r.id} | ${reqTitle(r.id)} | ${tcs.length ? tcs.map((t) => `${t.id} (Valid ${t.valid})`).join(', ') : '— (intentionally none)'} |`);
}
md.push('', '## 3. Test case → requirements', '');
md.push('| Test case | Title | Requirements | Valid in Scope | Needs Automation | Test Phase |', '|---|---|---|---|---|---|');
for (const r of rows) md.push(`| ${r.id} | ${r.title} | ${r.reqs.replace(/;/g, ', ')} | ${r.valid} | ${r.auto} | ${r.phase} |`);
fs.writeFileSync(RTM, md.join('\n') + '\n');
console.log(`Wrote ${path.relative(root, CSV)} (${rows.length} test cases) and ${path.relative(root, RTM)}`);
