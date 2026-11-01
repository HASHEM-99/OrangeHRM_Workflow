// EXP-034 unit check of employeeIdFor(), evaluated from its source text in tests/data/entities.ts (type annotations removed).
const fs = require('fs');
const src = fs.readFileSync('tests/data/entities.ts', 'utf8');
const start = src.indexOf('export function employeeIdFor(');
const end = src.indexOf('\n}\n', start) + 3;
if (start < 0 || end < 3) throw new Error('function not found');
const js = src.slice(start, end).replace('export ', '').split('(runId: string): string').join('(runId)');
const employeeIdFor = new Function(`${js}; return employeeIdFor;`)();
let fails = 0; const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'} ${m}`); if (!c) fails++; };
const throws = (id) => { try { employeeIdFor(id); return false; } catch { return true; } };
ok(employeeIdFor('20261101T131208Z') === 'QAFNZC8', '20261101T131208Z -> QAFNZC8 (the value checked in the form)');
ok(employeeIdFor('20260101T000000Z') === 'QA00000', 'range start -> QA00000');
ok(employeeIdFor('20261101T131209Z') !== employeeIdFor('20261101T131208Z'), 'runs one second apart differ');
ok(employeeIdFor('20261101T123748Z') !== employeeIdFor('20261101T131208Z'), 'today\'s two full runs would have had different Ids');
const ids = new Set(); let n = 0; let allSeven = true, allChars = true;
for (let s = 0; s < 200000; s++) { const t = new Date(Date.UTC(2026, 0, 1) + s * 307 * 1000); const id = t.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'; if (t.getUTCFullYear() > 2027 || (t.getUTCFullYear() === 2027 && t.getUTCMonth() >= 10)) break; const e = employeeIdFor(id); n++; ids.add(e); allSeven &&= e.length === 7; allChars &&= /^QA[0-9A-Z]{5}$/.test(e); }
ok(allSeven && allChars, `every Id is 7 characters, "QA" + 5 of [0-9A-Z] (${n} sampled run ids through 2027-10)`);
ok(ids.size === n && n > 150000, `${n} sampled run ids give ${ids.size} distinct Ids (no collisions)`);
ok(throws('listcheck-123') && throws('2026-11-01T13:12:08Z'), 'unexpected run id formats are refused');
ok(throws('20251231T235959Z'), 'before 2026-01-01 is refused');
ok(throws('20271215T000000Z'), 'beyond the 5-character range (2027-12) is refused');
console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
process.exit(fails ? 1 : 0);
