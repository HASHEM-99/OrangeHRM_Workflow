// Builds m1-exploration-prd/docs/requirements-traceability.md from the requirement tables in
// m1-exploration-prd/docs/PRD.md and the scope decisions in m2-deep-exploration/docs/rtm-scope.json, so the matrix
// can't drift from the PRD. It fails if a REQ is missing a scope entry, or if
// a scope entry names a REQ the PRD doesn't contain.
//
//   node m2-deep-exploration/scripts/build-rtm.mjs [--check]
//
// Test case IDs and execution status are added in M3/M4. When those columns
// exist, this script must be extended to preserve them, never to overwrite them.

import { readFileSync, writeFileSync } from 'node:fs';

const prd = readFileSync('m1-exploration-prd/docs/PRD.md', 'utf8');
const scope = JSON.parse(readFileSync('m2-deep-exploration/docs/rtm-scope.json', 'utf8'));

const rows = [];
for (const line of prd.split('\n')) {
  const m = line.match(/^\| (REQ-[A-Z]+-\d{3}|NFR-\d{3}|BR-\d{3}) \|(.*)\|\s*$/);
  if (!m) continue;
  const cells = m[2].split(' | ').map((c) => c.trim());
  const id = m[1];
  // REQ tables: Requirement | Acceptance | Source | Evidence | Priority
  // API REQ table: Requirement | Acceptance | Source | Priority
  // BR table: Rule | Source.   NFR table: Requirement | Source | Evidence
  let summary = cells[0];
  let source = '';
  let priority = '';
  if (id.startsWith('REQ-')) {
    source = cells[2];
    priority = cells.length >= 5 ? cells[4] : cells[3];
  } else {
    source = cells[1];
  }
  rows.push({ id, area: id.split('-')[id.startsWith('REQ') ? 1 : 0], summary, source, priority });
}

const ids = rows.map((r) => r.id);
const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
const reqs = rows.filter((r) => r.id.startsWith('REQ-'));
const missing = reqs.filter((r) => !scope.requirements[r.id]).map((r) => r.id);
const unknown = Object.keys(scope.requirements).filter((k) => !ids.includes(k));
const problems = [];
if (dup.length) problems.push(`duplicate IDs: ${dup.join(', ')}`);
if (missing.length) problems.push(`no scope entry: ${missing.join(', ')}`);
if (unknown.length) problems.push(`scope entry not in PRD: ${unknown.join(', ')}`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
if (process.argv.includes('--check')) { console.log(`OK: ${reqs.length} REQ, ${rows.length - reqs.length} BR/NFR`); process.exit(0); }

const short = (s) => (s.length > 90 ? `${s.slice(0, 87)}...` : s).replace(/\|/g, '/');
const count = (pred) => reqs.filter(pred).length;
const sc = (r) => scope.requirements[r.id];
const prdLine = (id) => prd.split('\n').find((l) => l.startsWith(`| ${id} |`)) || '';
const ncParts = reqs.filter((r) => /\bNC\b/.test(prdLine(r.id))).length;

let out = `# Requirements Traceability Matrix (initial)

| | |
|---|---|
| Generated from | \`m1-exploration-prd/docs/PRD.md\` + \`m2-deep-exploration/docs/rtm-scope.json\` (${scope.version || 'v0.1'}) by \`node m2-deep-exploration/scripts/build-rtm.mjs\` |
| Status | ${scope.statusText || 'Proposed scope'} |
| Last generated | ${new Date().toISOString().slice(0, 10)} |

Don't edit this file by hand. To change a scope decision, edit \`m2-deep-exploration/docs/rtm-scope.json\` and regenerate. Test case and result columns stay empty until M3 and M4.

**Scope values (UI / API):**
- **In**: in scope for test design
- **Out (D-019)**: outside the Admin-only scope; kept for reference (D-023)
- **—**: not applicable

**Execution status (Exec), per D-023:**
- **Ready**: executable now, read-only
- **Blocked (Dn)**: needs data group Dn from \`m2-deep-exploration/docs/test-data-proposal.md\`
- **Unverified**: source-only, and not executable on the shared demo without changing global settings (not proposed)
- **n/a**: out of scope

## Summary

| | Count |
|---|---|
| Requirements | ${reqs.length} |
| In scope (UI or API) / Out (D-019) | ${count((r) => sc(r).ui === 'In' || sc(r).api === 'In')} / ${count((r) => sc(r).ui !== 'In' && sc(r).api !== 'In')} |
| Exec: Ready / Blocked / Unverified | ${count((r) => (sc(r).exec || '').startsWith('Ready'))} / ${count((r) => (sc(r).exec || '').startsWith('Blocked'))} / ${count((r) => (sc(r).exec || '').startsWith('Unverified'))} |
| In-scope requirements with an API check | ${count((r) => sc(r).api === 'In')} |
| Requirements whose only source is NC (wholly unverified) | ${count((r) => r.source.trim() === "NC")} |
| Requirements with NC parts in the acceptance criteria | ${ncParts} |

## Requirements

| Req ID | Area | Summary | Source | Priority | UI scope | API scope | Exec | Depends on / reason | Test cases (M3) | Result (M4) |
|---|---|---|---|---|---|---|---|---|---|---|
`;
for (const r of reqs) {
  const s = sc(r);
  out += `| ${r.id} | ${r.area} | ${short(r.summary)} | ${r.source} | ${r.priority} | ${s.ui} | ${s.api || '—'} | ${s.exec || '—'} | ${s.depends || '—'} | | |\n`;
}
out += `
## Business rules and non-functional requirements

These are covered through the requirements that reference them. M3 maps them to test cases directly.

| ID | Summary | Source | Referenced by |
|---|---|---|---|
`;
for (const r of rows.filter((x) => !x.id.startsWith('REQ-'))) {
  const refs = [];
  for (const line of prd.split('\n')) {
    const m = line.match(/^\| (REQ-[A-Z]+-\d{3}) \|/);
    if (m && line.includes(r.id)) refs.push(m[1]);
  }
  out += `| ${r.id} | ${short(r.summary)} | ${r.source} | ${refs.join(', ') || '—'} |\n`;
}
writeFileSync('m1-exploration-prd/docs/requirements-traceability.md', out);
console.log(`Wrote m1-exploration-prd/docs/requirements-traceability.md: ${reqs.length} REQ, ${rows.length - reqs.length} BR/NFR`);
