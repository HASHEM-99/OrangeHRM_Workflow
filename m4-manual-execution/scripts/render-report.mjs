// Project wrapper around the vendored generate-qa-report renderers (the skill itself is not modified, D-039).
//   node m4-manual-execution/scripts/render-report.mjs <slug> [<slug> ...]
// For each run:
//  1. copies m4-manual-execution/reports/<slug>.jsonl to m4-manual-execution/reports/rendered/<slug>.jsonl, adding presentation-only fields to
//     run_start (environment_text, prior_runs). The original log is never written to.
//  2. renders .md / .html / _TimeBreakdown.html with the skill's own scripts into m4-manual-execution/reports/rendered/.
//  3. replaces template text that belongs to the skill's original project (NDC/SPEC.md/PNR, a hard-coded
//     "COMPLETE" status) using the fixed table below, and records every replacement in a manifest.
//  4. verifies that every test_case line in the copy is byte-identical to the original.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const SRC = join('m4-manual-execution', 'reports'), OUT = join(SRC, 'rendered');
const RENDER = join('.claude', 'skills', 'generate-qa-report', 'scripts');
const ENV = 'OrangeHRM OS 5.9 public demo (shared; resets about 00:00 and 12:00 UTC), Chrome via Playwright MCP 0.0.83';
// Screenshots that show the demo credentials are replaced by their redacted copies (R5.1, m4-manual-execution/scripts/redact-screenshot.mjs)
const SHOT_REDACTIONS = [['TC-AUTH-002_admin-logs-out_PASS.png', 'TC-AUTH-002_admin-logs-out_PASS.redacted.png']];
const redactShots = (s) => SHOT_REDACTIONS.reduce((t, [a, b]) => t.split(a).join(b), s);
mkdirSync(OUT, { recursive: true });
const sha = (s) => createHash('sha256').update(s).digest('hex');

for (const slug of process.argv.slice(2)) {
  const raw = readFileSync(join(SRC, `${slug}.jsonl`), 'utf8');
  const lines = raw.trim().split('\n');
  const parsed = lines.map((l) => JSON.parse(l));
  const end = parsed.find((x) => x.type === 'run_end');
  const status = !end ? 'RUNNING' : end.status === 'complete' ? 'COMPLETE' : `INTERRUPTED (after ${end.interrupted_after_tc || 'start'}): ${end.reason || ''}`;
  // 1. presentation copy: only run_start gains fields; every other line is copied byte for byte, except that
  //    a screenshot showing the demo credentials points to its redacted copy
  const out = lines.map((l, i) => (parsed[i].type === 'run_start' ? JSON.stringify({ ...parsed[i], environment_text: ENV, prior_runs: (parsed[i].prior_runs || '') + ' — index: m4-manual-execution/reports/index.html' }) : redactShots(l)));
  writeFileSync(join(OUT, `${slug}.jsonl`), out.join('\n') + '\n');
  if (existsSync(join(SRC, `${slug}-testcases.csv`))) copyFileSync(join(SRC, `${slug}-testcases.csv`), join(OUT, `${slug}-testcases.csv`));
  const tcHash = (arr) => sha(arr.filter((l) => /"type":"test_case"/.test(l)).join('\n'));
  const identical = tcHash(lines.map(redactShots)) === tcHash(out); // identical apart from the redacted screenshot paths
  const shotsRedacted = SHOT_REDACTIONS.filter(([a]) => raw.includes(a)).map(([a, b]) => `${a} → ${b}`);
  // 2. render with the skill's own scripts
  const env = { ...process.env, QA_LOG_DIR: OUT, QA_TESTCASES_DIR: OUT };
  for (const s of ['render-md.js', 'render-html.js', 'render-tb.js']) execFileSync(process.execPath, [join(RENDER, s), slug], { env, stdio: 'pipe' });
  // 3. fixed replacement table for template text from the skill's original project
  const RULES = [
    ['NDC Integration - QA Execution Report', 'OrangeHRM Admin - QA Execution Report'],
    ['NDC Integration - Execution Time Breakdown', 'OrangeHRM Admin - Execution Time Breakdown'],
    [' (see NDC_Integration/Artifacts/Logs/)', ''],
    ['Proposed SPEC.md updates', 'Proposed requirement (PRD) updates'],
    ['No SPEC.md updates proposed this run.', 'No PRD updates proposed in this run.'],
    ["No SPEC.md updates proposed this round (Round 11's pending proposals are unchanged).", 'No PRD updates proposed in this run.'],
    ['Raw supplier payloads are redacted per SPEC.md &sect;7.14.', 'Cookies, passwords and tokens are redacted (project rule: never store secrets).'],
    ['proposed SPEC.md updates', 'proposed PRD updates'],
    ['&mdash; pnr ', '&mdash; record '],
    ['<span class="k">Status</span><span class="v">COMPLETE</span>', `<span class="k">Status</span><span class="v">${status.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`],
  ];
  const manifest = { slug, original_log: `m4-manual-execution/reports/${slug}.jsonl (not modified)`, test_case_lines_identical: identical, screenshots_redacted: shotsRedacted, run_status: status, files: {} };
  for (const f of [`${slug}.md`, `${slug}.html`, `${slug}_TimeBreakdown.html`]) {
    let t = readFileSync(join(OUT, f), 'utf8'); const applied = {};
    for (const [a, b] of RULES) { const n = t.split(a).length - 1; if (n) { t = t.split(a).join(b); applied[a] = n; } }
    writeFileSync(join(OUT, f), t);
    const left = (t.match(/NDC[ _-]|SPEC\.md|ndc-integration|GulfAir|SeatMap|\bstaging\b/gi) || []);
    manifest.files[f] = { replacements: applied, remaining_original_project_terms: left.length ? [...new Set(left)] : [] };
  }
  writeFileSync(join(OUT, `${slug}.render-manifest.json`), JSON.stringify(manifest, null, 1) + '\n');
  if (!identical) throw new Error(`${slug}: test_case lines differ from the original — refusing`);
  console.log(`${slug}: rendered; status ${status.slice(0, 40)}; leftovers ${JSON.stringify(Object.fromEntries(Object.entries(manifest.files).map(([k, v]) => [k, v.remaining_original_project_terms])))}`);
}
