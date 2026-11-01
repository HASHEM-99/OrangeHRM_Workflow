// M6 verification (plan v0.2 §5, §8): checks the four deliverables against m6-final-reporting/reports/model.json and each other, reads
// the workbook back (own reader and, when available, Excel read-only), renders the HTML in headless Chromium, checks
// links, scans for secrets, and confirms that historical results are unchanged. Writes m6-final-reporting/evidence/verification-<date>.txt.
//   node m6-final-reporting/scripts/verify.mjs
import { readFileSync, existsSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { OUT, loadModel, facts, m5Failures } from './common.mjs';
import { readXlsx } from './xlsx.mjs';
import { workbookSheets, SHEETS } from './build-workbook.mjs';

const m = loadModel(); const out = []; let fails = 0;
const ok = (name, cond, detail = '') => { if (!cond) fails++; out.push(`${cond ? 'OK  ' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`); };
const F = { md: `${OUT}/final-summary.md`, report: `${OUT}/final-qa-report.html`, xlsx: `${OUT}/implementation-summary.xlsx`, diagram: `${OUT}/workflow-diagram.html` };
for (const [k, p] of Object.entries(F)) ok(`exists: ${p}`, existsSync(p));
const md = readFileSync(F.md, 'utf8'), report = readFileSync(F.report, 'utf8'), diagram = readFileSync(F.diagram, 'utf8');
const attrs = (html, re) => [...html.matchAll(re)].map((x) => x.slice(1));

// 1. workbook: own reader, cell by cell against the model
const wb = readXlsx(F.xlsx), expected = workbookSheets(m);
ok('workbook: sheet names and order', JSON.stringify(wb.sheets.map((s) => s.name)) === JSON.stringify(SHEETS), wb.sheets.map((s) => s.name).join(' | '));
ok('workbook: first sheet is "Milestone Summary" (F1-3)', wb.sheets[0]?.name === 'Milestone Summary');
let cellDiffs = 0, cellsChecked = 0;
expected.forEach((e, i) => { const got = wb.sheets[i]?.rows || []; const want = [e.columns.map((c) => c.header), ...e.rows];
  if (got.length !== want.length) cellDiffs++;
  want.forEach((r, ri) => r.forEach((v, ci) => { cellsChecked++; const g = got[ri]?.[ci]; const w = typeof v === 'number' ? v : String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ''); if (g !== w) cellDiffs++; })); });
ok('workbook: every cell equals the model', cellDiffs === 0, `${cellsChecked} cells checked, ${cellDiffs} differences; rows per sheet: ${wb.sheets.map((s) => `${s.name} ${s.rows.length - 1}`).join(', ')}`);
const parts = Object.keys(wb.parts);
ok('workbook: package parts present', ['[Content_Types].xml', '_rels/.rels', 'xl/workbook.xml', 'xl/styles.xml', 'xl/_rels/workbook.xml.rels'].every((p) => parts.includes(p)) && SHEETS.every((_, i) => parts.includes(`xl/worksheets/sheet${i + 1}.xml`)), `${parts.length} parts, CRC-32 verified on read`);

// 2. workbook: independent read by Excel (read-only, closed without saving)
const xl = resolve(F.xlsx).replace(/'/g, "''");
const ps = spawnSync('powershell.exe', ['-NoProfile', '-Command', `$e = $null; try { $e = New-Object -ComObject Excel.Application -ErrorAction Stop; $e.DisplayAlerts = $false; $wb = $e.Workbooks.Open('${xl}', 0, $true); $r = @(); foreach ($s in $wb.Worksheets) { $r += ($s.Name + '|' + $s.UsedRange.Rows.Count + '|' + $s.UsedRange.Columns.Count + '|' + $s.Range('A1').Text) }; $wb.Close($false); 'EXCEL ' + ($r -join ';;') } catch { 'EXCELERROR ' + $_.Exception.Message } finally { if ($e) { $e.Quit() } }`], { encoding: 'utf8' });
const excelLine = (ps.stdout || '').split('\n').find((l) => l.startsWith('EXCEL')) || 'EXCELERROR no output';
if (excelLine.startsWith('EXCELERROR')) ok('Excel opens the workbook (read-only)', false, excelLine.slice(11).trim());
else { const xs = excelLine.slice(6).trim().split(';;').map((x) => x.split('|'));
  const match = xs.length === expected.length && xs.every(([name, rows, cols, a1], i) => name === expected[i].name && Number(rows) === expected[i].rows.length + 1 && Number(cols) === expected[i].columns.length && a1 === expected[i].columns[0].header);
  ok('Excel opens the workbook (read-only): names, order, used rows and columns, header cell', match, xs.map(([n, r, c]) => `${n} ${r}x${c}`).join(', ')); }

// 3. figures and statuses in the HTML report, the summary and the diagram
const F_ = Object.fromEntries(facts(m).map(([k, , v]) => [k, String(v)]));
const repFacts = attrs(report, /data-fact="(\w+)">([^<]*)</g);
ok('report: every headline figure equals the model', repFacts.filter(([k]) => F_[k] !== undefined).every(([k, v]) => F_[k] === v) && Object.keys(F_).every((k) => repFacts.some(([x]) => x === k)), `${repFacts.length} figures`);
ok('report: consistency figures', repFacts.find(([k]) => k === 'consistencyDiff')?.[1] === String(m.consistency.diff) && repFacts.find(([k]) => k === 'consistencyOk')?.[1] === String(m.consistency.ok));
const repCases = attrs(report, /data-case="([^"]+)" data-m4="([^"]*)" data-m5="([^"]*)"/g);
ok('report: per-case M4 and M5 statuses equal the model', repCases.length === m.cases.length && repCases.every(([id, m4, m5]) => { const x = m.cases.find((c) => c.id === id); return x && x.m4.status === m4 && (x.m5.status || '') === m5; }), `${repCases.length} cases`);
ok('summary: every headline figure equals the model', facts(m).every(([, label, v]) => md.includes(`| ${label} | **${v}** |`)));
const st = (html) => Object.fromEntries(attrs(html, /data-milestone="(M\d)" data-status="([^"]+)"/g));
const msModel = Object.fromEntries(m.milestones.map((x) => [x.id, x.status]));
const msXlsx = Object.fromEntries(wb.sheets[0].rows.slice(1).map((r) => [r[0], r[11]]));
const msMd = Object.fromEntries(m.milestones.map((x) => [x.id, md.includes(`| ${x.id} ${x.name} | **${x.status}** |`) ? x.status : 'missing']));
ok('milestone statuses identical in model, report, diagram, workbook and summary', ['report', 'diagram', 'xlsx', 'md'].every((k) => JSON.stringify({ report: st(report), diagram: st(diagram), xlsx: msXlsx, md: msMd }[k]) === JSON.stringify(msModel)), Object.entries(msModel).map(([k, v]) => `${k} ${v}`).join(', '));
const failIds = m5Failures(m).map(([id, s]) => `${id}:${s}`);
const xlsCases = Object.fromEntries(wb.sheets[3].rows.slice(1).map((r) => [r[0], r[13]]));
ok('M5 failures identical in report, workbook and summary (status stays Failed)', m5Failures(m).every(([id, s, txt]) => s === 'Failed' && xlsCases[id] === s && report.includes(txt.replace(/"/g, '&quot;')) && md.includes(txt)), failIds.join(', '));
ok('diagram: 7 milestones, 7 flows, sequences M4 and M5', st(diagram) && Object.keys(st(diagram)).length === 7 && attrs(diagram, /data-flow="(M\d)"/g).length === 7 && /data-sequence="M4"/.test(diagram) && /data-sequence="M5"/.test(diagram));
ok('diagram: every milestone card names its skills', m.milestones.every((x) => x.skills.every((s) => diagram.includes(s.replace(/"/g, '&quot;').replace(/\(/g, '(')))));
ok('attribution: "Reviewer (HASHEM)" used; no other reviewer name', [md, report, diagram].every((t) => t.includes('Reviewer (HASHEM)')) && !/Reviewer \((?!HASHEM\))/.test(md + report + diagram) && wb.sheets[0].rows[0].includes('Reviewer (HASHEM) contribution'));
const fp = m.meta.fingerprint;
ok('same data-model fingerprint in all four deliverables', md.includes(fp) && report.includes(`data-fingerprint="${fp}"`) && diagram.includes(`data-fingerprint="${fp}"`) && wb.sheets[6].rows.some((r) => r[0] === 'Data model fingerprint' && r[1] === fp), fp);

// 4. links
const linkTargets = (text, re) => [...text.matchAll(re)].map((x) => x[1]).filter((h) => !/^(https?:|mailto:)/.test(h));
const broken = [];
for (const [file, text, re] of [[F.report, report, /href="([^"]+)"/g], [F.diagram, diagram, /href="([^"]+)"/g], [F.md, md, /\]\(([^)]+)\)/g]]) for (const h of linkTargets(text, re)) {
  const [p, anchor] = h.split('#'); if (!p) { if (!new RegExp(`id="${anchor}"`).test(text)) broken.push(`${file}#${anchor}`); continue; }
  if (!existsSync(resolve(dirname(file), decodeURIComponent(p)))) broken.push(`${file} → ${h}`); }
ok('links: every relative link and anchor resolves', !broken.length, broken.length ? broken.slice(0, 5).join('; ') : `${linkTargets(report, /href="([^"]+)"/g).length + linkTargets(md, /\]\(([^)]+)\)/g).length + linkTargets(diagram, /href="([^"]+)"/g).length} links`);

// 5. rendering in headless Chromium (local files only)
const { chromium } = await import('@playwright/test');
const browser = await chromium.launch(); mkdirSync('m6-final-reporting/evidence', { recursive: true });
for (const f of [F.report, F.diagram]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } }); const errs = [];
  page.on('console', (x) => x.type() === 'error' && errs.push(x.text())); page.on('pageerror', (e) => errs.push(e.message)); page.on('request', (r) => { if (!r.url().startsWith('file:')) errs.push(`external request ${r.url()}`); });
  await page.goto(pathToFileURL(resolve(f)).href);
  const info = await page.evaluate(() => ({ svg: document.querySelectorAll('svg').length, overflow: [...document.querySelectorAll('svg')].flatMap((s) => { const w = s.viewBox.baseVal.width; return [...s.querySelectorAll('text')].filter((t) => { const b = t.getBBox(); return b.x < -1 || b.x + b.width > w + 1; }); }).length, hScroll: document.documentElement.scrollWidth > window.innerWidth + 1 }));
  const mobile = await browser.newPage({ viewport: { width: 390, height: 800 } }); await mobile.goto(pathToFileURL(resolve(f)).href);
  const mobileScroll = await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1); await mobile.close();
  await page.screenshot({ path: `m6-final-reporting/evidence/${f.split('/').pop().replace('.html', '')}-render.png` });
  ok(`render: ${f}`, !errs.length && !info.overflow && !info.hScroll && !mobileScroll, `console errors ${errs.length}, external requests 0, SVG ${info.svg}, text overflow ${info.overflow}, horizontal page scroll 1280px ${info.hScroll}, 390px ${mobileScroll}`);
  await page.close();
}
await browser.close();

// 6. secret scan of the outputs (no .env read; the demo Admin password is matched by its SHA-256 prefix)
const scanFiles = [F.md, F.report, F.diagram, 'm6-final-reporting/reports/model.json'];
const texts = [...scanFiles.map((p) => [p, readFileSync(p, 'utf8')]), [F.xlsx, Object.values(wb.parts).join('\n')]];
const pats = [['generated password', /Qa[a-z0-9]{6,8}7!/], ['session cookie', /orangehrm=(?!<REDACTED>)[A-Za-z0-9%]{16,}/], ['Authorization header', /Authorization["']?\s*[:=]\s*["']?(Bearer|Basic)\s+\S{8,}/i],
  ['user home path', /(?:[A-Za-z]:[\\/]+Users[\\/]+|\/c\/Users\/)(?!<user>)[A-Za-z0-9._-]+/], ['personal e-mail', /@tildetech\.ae/i], ['credentials panel', /\b(?:Username|Password)\s*:\s*(?!<REDACTED>)admin/i]];
const hits = [];
for (const [p, t] of texts) { for (const [n, re] of pats) if (re.test(t)) hits.push(`${n} in ${p}`);
  for (const run of t.match(/[A-Za-z0-9]{8,}/g) || []) if (/admin/i.test(run)) for (let k = 0; k + 8 <= run.length; k++) if (createHash('sha256').update(run.slice(k, k + 8)).digest('hex').startsWith('240be518')) { hits.push(`Admin password in ${p}`); break; } }
ok('secret scan: deliverables, workbook parts and model', !hits.length, hits.length ? [...new Set(hits)].join('; ') : `${texts.length} files`);

// 7. consistency check and preserved history
const cc = spawnSync(process.execPath, ['m6-final-reporting/scripts/consistency-check.mjs'], { encoding: 'utf8' });
ok('consistency check: 0 DIFF', cc.status === 0, (cc.stdout.match(/^OK/gm) || []).length + ' OK');
// Commit a0ff90b predates the folder restructure (D-073), so files are read there under their old paths.
const csvAt = (rev, p) => execFileSync('git', ['show', `${rev}:${p}`], { encoding: 'utf8' });
const statusMap = (t, idCol = 0) => { const rows = t.replace(/^﻿/, '').split('\n'); const h = rows[0].split('","').map((x) => x.replace(/"/g, '')); const si = h.indexOf('Execution Status'); return Object.fromEntries(rows.slice(1).filter((l) => l.startsWith('"')).map((l) => { const c = l.split('","'); return [c[0].replace(/"/g, ''), c[si]]; })); };
const m4Now = statusMap(readFileSync('m4-manual-execution/reports/manual-execution-results.csv', 'utf8')), m4Then = statusMap(csvAt('a0ff90b', 'reports/manual-execution-results.csv'));
ok('history: every M4 execution status unchanged since commit a0ff90b', Object.keys(m4Then).length === 149 && Object.entries(m4Then).every(([k, v]) => m4Now[k] === v), `${Object.keys(m4Then).length} rows`);
const sumNow = JSON.parse(readFileSync('m5-automation/reports/20261101T134209Z/summary.json', 'utf8')), sumThen = JSON.parse(csvAt('a0ff90b', 'reports/m5/20261101T134209Z/summary.json'));
ok('history: run 20261101T134209Z statuses unchanged since commit a0ff90b (classification labels only)', JSON.stringify(sumNow.counts) === JSON.stringify(sumThen.counts) && sumThen.cases.every((c) => sumNow.cases.find((x) => x.id === c.id)?.status === c.status), JSON.stringify(sumNow.counts));
const allRuns = readdirSync('m5-automation/reports').filter((d) => /^\d{8}T\d{6}Z$/.test(d));
ok('history: every run\'s statuses unchanged since commit a0ff90b', allRuns.every((d) => { const a = JSON.parse(readFileSync(`m5-automation/reports/${d}/summary.json`, 'utf8')), b = JSON.parse(csvAt('a0ff90b', `reports/m5/${d}/summary.json`)); return JSON.stringify(a.counts) === JSON.stringify(b.counts) && b.cases.every((c) => a.cases.find((x) => x.id === c.id)?.status === c.status); }), `${allRuns.length} runs`);
// tests/ became m5-automation/automation/ (D-073). Each file is compared with its a0ff90b version after applying only
// that restructure's path renames, so any other change, and any added or removed file, still fails the check.
const RENAMES = [['docs/m5-automation-plan.md', 'm5-automation/docs/m5-automation-plan.md'], ['scripts/m5/', 'm5-automation/scripts/'], ['tests/', 'm5-automation/automation/']];
const renamed = (t) => RENAMES.reduce((s, [a, b]) => s.replace(new RegExp(`(?<![\\w-]|[\\w-]/)${a.replace(/\./g, '\\.')}`, 'g'), b), t);
const suiteThen = execFileSync('git', ['ls-tree', '-r', '--name-only', 'a0ff90b', '--', 'tests', 'playwright.config.ts'], { encoding: 'utf8' }).trim().split('\n');
const nowPath = (p) => p.replace(/^tests\//, 'm5-automation/automation/');
const suiteNow = readdirSync('m5-automation/automation', { recursive: true }).map((p) => `m5-automation/automation/${p.replace(/\\/g, '/')}`).filter((p) => !p.includes('/.auth') && statSync(p).isFile()); // .auth/ holds the git-ignored login session
const added = suiteNow.filter((p) => !suiteThen.map(nowPath).includes(p));
const changed = suiteThen.filter((p) => !existsSync(nowPath(p)) || readFileSync(nowPath(p), 'utf8') !== renamed(csvAt('a0ff90b', p)));
ok('history: no change to the automation code or playwright.config.ts since commit a0ff90b, apart from the D-073 path renames', !changed.length && !added.length, [...changed, ...added.map((p) => `added ${p}`)].join(', ') || `${suiteThen.length} files compared`);

const stamp = new Date().toISOString();
const report_ = [`# M6 verification, ${stamp} (node m6-final-reporting/scripts/verify.mjs; model fingerprint ${fp})`, '', ...out, '', `${fails ? `${fails} FAILED` : 'All checks passed'} (${out.length} checks)`].join('\n') + '\n';
// a second run on the same day gets a time suffix, so earlier verification evidence is never overwritten
const vBase = `m6-final-reporting/evidence/verification-${stamp.slice(0, 10).replace(/-/g, '')}`;
writeFileSync(existsSync(`${vBase}.txt`) ? `${vBase}-${stamp.slice(11, 19).replace(/:/g, '')}.txt` : `${vBase}.txt`, report_);
console.log(report_); process.exit(fails ? 1 : 0);
