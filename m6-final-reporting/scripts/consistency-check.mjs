// M6 consistency check (read-only): PRD, test cases, M4 results, defects, M5 selection, specs and results, traceability matrix.
// Prints one OK/DIFF line per check; writes nothing. Exit 1 if any check differs.
//   node m6-final-reporting/scripts/consistency-check.mjs
import { readFileSync, readdirSync } from 'node:fs';
const csv = (p) => { const t = readFileSync(p, 'utf8').replace(/^﻿/, ''); const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c; }
  if (f || row.length) { row.push(f); rows.push(row); } const h = rows.shift(); return rows.filter((r) => r[0]).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const out = []; const ok = (name, cond, detail = '') => out.push(`${cond ? 'OK  ' : 'DIFF'} ${name}${detail ? ' — ' + detail : ''}`);
const prd = readFileSync('m1-exploration-prd/docs/PRD.md', 'utf8'); const prdReqs = new Set(prd.match(/\bREQ-[A-Z]+-\d{3}\b/g));
const tcs = csv('m3-test-design/test-data/test-cases.csv'); const ids = new Set(tcs.map((t) => t['Test Case ID']));
ok('test cases: unique IDs', ids.size === tcs.length, `${tcs.length} rows`);
const reqCol = Object.keys(tcs[0]).find((k) => /Requirement/i.test(k));
const missingReq = [...new Set(tcs.flatMap((t) => (t[reqCol].match(/\bREQ-[A-Z]+-\d{3}\b/g) || [])))].filter((r) => !prdReqs.has(r));
ok('every requirement a test case cites exists in the PRD', !missingReq.length, missingReq.join(', '));
const tm = readFileSync('m3-test-design/docs/traceability-matrix.md', 'utf8'); const tmMissing = [...ids].filter((i) => !tm.includes(i));
ok('every test case appears in m3-test-design/docs/traceability-matrix.md', !tmMissing.length, tmMissing.slice(0, 10).join(', '));
const validCol = Object.keys(tcs[0]).find((k) => /Valid in Scope/i.test(k)); const autoCol = Object.keys(tcs[0]).find((k) => /Needs Automation/i.test(k));
const valid = tcs.filter((t) => t[validCol] === 'Yes'); ok('Valid in Scope = Yes', valid.length === 113, `${valid.length} (M4 summary: 113)`);
// M4
const m4 = csv('m4-manual-execution/reports/manual-execution-results.csv'); const st = {}; for (const r of m4) st[r['Execution Status']] = (st[r['Execution Status']] || 0) + 1;
ok('M4 results CSV rows = test cases', m4.length === tcs.length, `${m4.length} vs ${tcs.length}`);
ok('M4 counts = M4 summary (107 Passed, 5 Failed, 1 Blocked)', st.Passed === 107 && st.Failed === 5 && st.Blocked === 1, JSON.stringify(st));
const m4ids = new Set(m4.map((r) => r['Test Case ID'])); ok('M4 CSV IDs = test-case IDs', [...ids].every((i) => m4ids.has(i)) && m4ids.size === ids.size);
const executedNonValid = m4.filter((r) => ['Passed', 'Failed', 'Blocked'].includes(r['Execution Status']) && tcs.find((t) => t['Test Case ID'] === r['Test Case ID'])?.[validCol] !== 'Yes').map((r) => r['Test Case ID']);
ok('M4 executed only Valid in Scope = Yes cases', !executedNonValid.length, executedNonValid.join(', '));
// defects
const defects = readFileSync('project/defects.md', 'utf8'); const defIds = new Set(defects.match(/^## (DEF-\d{3})/gm).map((s) => s.slice(3)));
const m4def = m4.filter((r) => r['Defect ID']).map((r) => `${r['Test Case ID']}:${r['Defect ID']}`);
ok('M4 defect references exist in project/defects.md', m4def.every((x) => x.split(':')[1].split(/[;, ]+/).filter(Boolean).every((d) => defIds.has(d))), m4def.join(', '));
const defCases = [...new Set(((defects.split('## DEF-001')[1] || '').split(/\n## /)[0].match(/TC-[A-Z]+-\d{3}/g) || []))];
ok('cases named in DEF-001 include its M4 failures', ['TC-ADM-081', 'TC-ADM-144'].every((c) => defCases.includes(c)), `DEF-001 names: ${defCases.join(', ')}`);
// M5
const { pathToFileURL } = await import('node:url'); const { SELECTED } = await import(pathToFileURL(process.cwd() + '/m5-automation/scripts/lib.mjs').href);
const sel = new Set(SELECTED.map((t) => t.id)); const selDoc = readFileSync('m5-automation/docs/m5-automation-selection.md', 'utf8');
const selDocIds = new Set((selDoc.match(/^\|\s*\d+\s*\|\s*(TC-[A-Z]+-\d{3})/gm) || []).map((l) => l.match(/TC-[A-Z]+-\d{3}/)[0]));
ok('M5 selection: lib.mjs = 28', sel.size === 28, `${sel.size}`);
ok('M5 selection doc lists the same cases', selDocIds.size === 0 ? false : [...sel].every((i) => selDocIds.has(i)) && selDocIds.size === sel.size, `doc table rows: ${selDocIds.size}`);
const csvSel = tcs.filter((t) => t.Priority === 'High' && t[validCol] === 'Yes' && t[autoCol] === 'Yes' && !t['Test Case ID'].startsWith('TC-API-')).map((t) => t['Test Case ID']);
ok('M5 selection rule applied to the CSV gives the same 28', csvSel.length === 28 && csvSel.every((i) => sel.has(i)), `${csvSel.length}`);
const specIds = []; for (const d of ['m5-automation/automation/specs/readonly', 'm5-automation/automation/specs/data']) for (const f of readdirSync(d)) specIds.push(...[...readFileSync(`${d}/${f}`, 'utf8').matchAll(/test\('(TC-[A-Z]+-\d{3})/g)].map((m) => m[1]));
ok('spec titles: one test per selected case, no extras', specIds.length === 28 && new Set(specIds).size === 28 && specIds.every((i) => sel.has(i)), `${specIds.length} tests`);
const m5 = csv('m5-automation/reports/automation-results.csv'); const s5 = {}; for (const r of m5) s5[r['Execution Status']] = (s5[r['Execution Status']] || 0) + 1;
ok('M5 results CSV = 28 selected cases', m5.length === 28 && m5.every((r) => sel.has(r['Test Case ID'])), `${m5.length}`);
ok('M5 latest = 25 Passed, 3 Failed (progress, M5 summary)', s5.Passed === 25 && s5.Failed === 3, JSON.stringify(s5));
const reqSet = (s) => (s.match(/\bREQ-[A-Z]+-\d{3}\b/g) || []).sort().join(','); // the two CSVs separate IDs differently ('a;b' vs 'a; b')
const m5reqMismatch = m5.filter((r) => { const a = reqSet(r['Requirement IDs']); return !a || a !== reqSet(tcs.find((t) => t['Test Case ID'] === r['Test Case ID'])?.[reqCol] ?? ''); }).map((r) => r['Test Case ID']);
ok('M5 CSV requirement IDs = test-case CSV', !m5reqMismatch.length, m5reqMismatch.join(', '));
const m4of = Object.fromEntries(m4.map((r) => [r['Test Case ID'], r['Execution Status']]));
const m4col = m5.filter((r) => r['M4 Status'] !== m4of[r['Test Case ID']]).map((r) => `${r['Test Case ID']}: ${r['M4 Status']} vs ${m4of[r['Test Case ID']]}`);
ok('M5 CSV "M4 Status" = M4 results CSV', !m4col.length, m4col.join('; '));
ok('TC-ADM-144 carries DEF-001 in the M5 CSV', m5.find((r) => r['Test Case ID'] === 'TC-ADM-144')?.['Defect ID'].includes('DEF-001'), `Defect ID: "${m5.find((r) => r['Test Case ID'] === 'TC-ADM-144')?.['Defect ID']}"${m5.find((r) => r['Test Case ID'] === 'TC-ADM-144')?.['Defect ID'].includes('DEF-001') ? '' : ' (classification note for the latest run pending)'}`);
console.log(out.join('\n'));
process.exit(out.some((l) => l.startsWith('DIFF')) ? 1 : 0);
