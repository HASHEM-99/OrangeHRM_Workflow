// M5 test case selection (skill qa-playwright-automation, step 2; decisions D-047, D-049).
//   node m5-automation/scripts/select-cases.mjs            → writes m5-automation/docs/m5-automation-selection.md, prints a JSON summary
// Selection: Priority = High AND Valid in Scope = Yes AND Needs Automation = Yes AND not an API test case.
// "Not an API test case" = the Test Case ID does not start with TC-API- (reviewer's choice, D-049). The Test Type column
// has no API value, so the literal rule "Test Type ≠ API" would exclude nothing. Test Phase is not a criterion.
// Reads m3-test-design/test-data/test-cases.csv (never writes it) and m4-manual-execution/reports/manual-execution-results.csv (previous manual result, for reference only).
import { readFileSync, writeFileSync, statSync } from 'node:fs';

const CSV = 'm3-test-design/test-data/test-cases.csv', M4 = 'm4-manual-execution/reports/manual-execution-results.csv', OUT = 'm5-automation/docs/m5-automation-selection.md';
const COLS = { id: 'Test Case ID', title: 'Title', type: 'Test Type', priority: 'Priority', valid: 'Valid in Scope', auto: 'Needs Automation', phase: 'Test Phase', iface: 'Interface', reqs: 'Requirement IDs', dep: 'Data Dependency' };
const WANT = { priority: 'High', valid: 'Yes', auto: 'Yes' };
const API_PREFIX = 'TC-API-'; // D-049

// RFC 4180 parser: quoted fields may hold commas, doubled quotes and line breaks
function parse(text) {
  text = text.replace(/^﻿/, '');
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim() !== ''));
}

const rows = parse(readFileSync(CSV, 'utf8'));
const header = rows[0];
const idx = {};
for (const [k, name] of Object.entries(COLS)) {
  const hits = header.map((h, i) => (h.trim() === name ? i : -1)).filter((i) => i >= 0);
  if (hits.length !== 1) { console.error(`Column "${name}" found ${hits.length} times: stop and ask the reviewer.`); process.exit(2); }
  idx[k] = hits[0];
}
const cases = rows.slice(1).map((r, n) => Object.fromEntries([['row', n + 2], ...Object.entries(idx).map(([k, i]) => [k, r[i] ?? ''])]));

// value checks: exact match after trimming, case-insensitive; any other value is not selected and is listed for review
const anomalies = [];
const norm = (c, k) => {
  const raw = c[k], v = raw.trim();
  if (v.toLowerCase() === WANT[k].toLowerCase()) { if (raw !== WANT[k]) anomalies.push(`Row ${c.row} ${c.id}: ${COLS[k]} "${raw}" normalised to "${WANT[k]}"`); return true; }
  return false;
};
const allowed = { priority: ['High', 'Medium', 'Low'], valid: ['Yes', 'No', 'Needs Review'], auto: ['Yes', 'No', 'Needs Review'] };
for (const c of cases) for (const k of Object.keys(allowed)) if (!allowed[k].includes(c[k].trim())) anomalies.push(`Row ${c.row} ${c.id}: ${COLS[k]} has unexpected value "${c[k]}" (not selected)`);
const seen = new Map();
for (const c of cases) {
  if (!c.id.trim()) anomalies.push(`Row ${c.row}: blank Test Case ID`);
  else if (seen.has(c.id)) anomalies.push(`Row ${c.row}: duplicate Test Case ID ${c.id} (also row ${seen.get(c.id)})`);
  else seen.set(c.id, c.row);
}

for (const c of cases) {
  c.ok = { priority: norm(c, 'priority'), valid: norm(c, 'valid'), auto: norm(c, 'auto'), notApi: !c.id.trim().toUpperCase().startsWith(API_PREFIX) };
  c.selected = c.ok.priority && c.ok.valid && c.ok.auto && c.ok.notApi;
}
const selected = cases.filter((c) => c.selected), excluded = cases.filter((c) => !c.selected);
const firstThree = cases.filter((c) => c.ok.priority && c.ok.valid && c.ok.auto);
const typeValues = [...new Set(cases.map((c) => c.type.trim()))].sort();

// previous manual result (reference only)
const m4 = new Map();
try { const r = parse(readFileSync(M4, 'utf8')); const h = r[0]; const iI = h.indexOf('Test Case ID'), iS = h.indexOf('Execution Status'), iD = h.indexOf('Defect ID'); for (const x of r.slice(1)) m4.set(x[iI], x[iS] + (x[iD] ? ` (${x[iD]})` : '')); } catch { /* optional input */ }

const count = (arr, f) => arr.reduce((m, c) => { const k = f(c); m[k] = (m[k] || 0) + 1; return m; }, {});
const fails = { priority: excluded.filter((c) => !c.ok.priority).length, valid: excluded.filter((c) => !c.ok.valid).length, auto: excluded.filter((c) => !c.ok.auto).length, api: excluded.filter((c) => !c.ok.notApi).length };
const combo = count(excluded, (c) => `Priority ${c.priority.trim() || '(blank)'} · Valid ${c.valid.trim() || '(blank)'} · Automation ${c.auto.trim() || '(blank)'} · ${c.ok.notApi ? 'not API' : 'API (TC-API-)'}`);
const reasons = (c) => [!c.ok.priority && 'Priority', !c.ok.valid && 'Valid in Scope', !c.ok.auto && 'Needs Automation', !c.ok.notApi && 'API case (TC-API-)'].filter(Boolean).join(', ');
const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const list = (arr) => arr.map((c) => c.id).join(', ') || 'none';
const prevSmoke = cases.filter((c) => c.valid.trim() === 'Yes' && c.phase.trim() === 'Smoke');
const st = statSync(CSV);

const md = `# M5 Automation Selection

| | |
|---|---|
| Generated | ${new Date().toISOString().slice(0, 19)}Z by \`m5-automation/scripts/select-cases.mjs\` (rerun it to reproduce) |
| Source | \`${CSV}\`, last modified ${st.mtime.toISOString().slice(0, 19)}Z, read only |
| Criteria (D-047, D-049) | **Priority = High AND Valid in Scope = Yes AND Needs Automation = Yes AND not an API test case.** Test Phase is not a criterion. |
| API rule (D-049) | The reviewer asked that "Test Type must not be API", but the \`Test Type\` column only holds ${typeValues.map((v) => `\`${v}\``).join(', ')}. The reviewer chose to identify API test cases by the **\`${API_PREFIX}\` ID prefix**. The \`Interface\` column is not a criterion, so TC-ADM cases whose Interface is \`API\` or \`UI + API\` stay selected. |
| Skill | \`qa-playwright-automation\`, step 2, **gate G1**: the reviewer approves this list before implementation |

## 1. Summary

| | Count |
|---|---|
| Test cases in the CSV | **${cases.length}** |
| Match Priority, Valid in Scope and Needs Automation | ${firstThree.length} |
| … of which API test cases (\`${API_PREFIX}\`), excluded | ${firstThree.length - selected.length} |
| **Selected (all four conditions)** | **${selected.length}** |
| Excluded | **${excluded.length}** |
| Values needing review | **${anomalies.length}** |

## 2. Selected test cases (${selected.length})

| # | Test case | Title | Interface | Test Phase | Requirements | Data dependency | M4 result |
|---|---|---|---|---|---|---|---|
${selected.map((c, i) => `| ${i + 1} | ${c.id} | ${esc(c.title)} | ${esc(c.iface)} | ${c.phase} | ${esc(c.reqs.replace(/;/g, '; '))} | ${esc(c.dep)} | ${m4.get(c.id) || '—'} |`).join('\n')}

Test Phase of the selection: ${Object.entries(count(selected, (c) => c.phase)).map(([k, v]) => `${k} ${v}`).join(', ')}. Interface: ${Object.entries(count(selected, (c) => c.iface)).map(([k, v]) => `${k} ${v}`).join(', ')}.

## 3. Excluded test cases (${excluded.length})

**By failing condition** (a case can fail more than one):

| Condition not met | Cases |
|---|---|
| Priority is not High | ${fails.priority} |
| Valid in Scope is not Yes | ${fails.valid} |
| Needs Automation is not Yes | ${fails.auto} |
| API test case (\`${API_PREFIX}\`) | ${fails.api} |

**By combination:**

| Priority · Valid in Scope · Needs Automation · API | Cases |
|---|---|
${Object.entries(combo).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n')}

**High priority but excluded** (for visibility; not selected under the criteria):

| Test case | Title | Valid in Scope | Needs Automation | Reason |
|---|---|---|---|---|
${excluded.filter((c) => c.ok.priority).map((c) => `| ${c.id} | ${esc(c.title)} | ${c.valid} | ${c.auto} | ${reasons(c)} |`).join('\n')}

## 4. Missing, invalid or ambiguous values

${anomalies.length ? anomalies.map((a) => `- ${a}`).join('\n') : 'None. Every row has a unique, non-blank Test Case ID, and every Priority, Valid in Scope and Needs Automation value is one of the expected values, with no case or space variants.'}

**Rule ambiguity, resolved by the reviewer (D-049):** the \`Test Type\` column has no \`API\` value. API test cases are identified by the \`${API_PREFIX}\` prefix.

## 5. Change from previous M5 scopes

| Scope | Criteria | Cases | Not selected now |
|---|---|---|---|
| D-044 (superseded by D-047) | Valid = Yes AND Smoke | ${prevSmoke.length} | ${list(prevSmoke.filter((c) => !c.selected))} |
| D-047 (amended by D-049) | High AND Valid = Yes AND Automation = Yes | ${firstThree.length} | ${list(firstThree.filter((c) => !c.selected))} |
| **D-049 (current)** | D-047 AND the ID doesn't start with \`${API_PREFIX}\` | **${selected.length}** | — |
`;
writeFileSync(OUT, md);
console.log(JSON.stringify({ total: cases.length, firstThree: firstThree.length, selected: selected.length, excluded: excluded.length, fails, anomalies: anomalies.length, ids: selected.map((c) => c.id) }));
