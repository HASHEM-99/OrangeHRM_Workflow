// Re-renders the M4 reports that show a screenshot with the demo credentials, so they use the redacted
// copy instead (reviewer approval R5.1). The run logs (m4-manual-execution/reports/*.jsonl) are not modified: each report is
// rendered by the unchanged generate-qa-report scripts from a temporary copy of its log in which only the
// screenshot path is swapped. A file is replaced only if the new rendering equals the current file with
// that path swapped and nothing else; the current file is kept in m4-manual-execution/reports/_pre-redaction/ first.
//   node m4-manual-execution/scripts/rerender-redacted.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, copyFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const SUBS = [['TC-AUTH-002_admin-logs-out_PASS.png', 'TC-AUTH-002_admin-logs-out_PASS.redacted.png']];
const SRC = join('m4-manual-execution', 'reports'), BACKUP = join(SRC, '_pre-redaction'), RENDER = join('.claude', 'skills', 'generate-qa-report', 'scripts');
const sha = (s) => createHash('sha256').update(s).digest('hex');
const swap = (s) => SUBS.reduce((t, [a, b]) => t.split(a).join(b), s);

for (const [, b] of SUBS) if (!existsSync(join('m4-manual-execution', 'evidence', 'shots', b))) throw new Error(`redacted copy missing: ${b}`);
mkdirSync(BACKUP, { recursive: true });
const manifest = { at: new Date().toISOString(), approval: 'R5.1 (reviewer): redacted copies used in the M4 reports; originals kept', substitutions: SUBS, logs_modified: false, files: [] };

const slugs = readdirSync(SRC).filter((f) => f.endsWith('.jsonl')).map((f) => f.slice(0, -6))
  .filter((s) => SUBS.some(([a]) => readFileSync(join(SRC, `${s}.jsonl`), 'utf8').includes(a)));
for (const slug of slugs) {
  const tmp = join(tmpdir(), `m4-redact-${process.pid}-${slug}`); mkdirSync(tmp, { recursive: true });
  writeFileSync(join(tmp, `${slug}.jsonl`), swap(readFileSync(join(SRC, `${slug}.jsonl`), 'utf8')));
  if (existsSync(join(SRC, `${slug}-testcases.csv`))) copyFileSync(join(SRC, `${slug}-testcases.csv`), join(tmp, `${slug}-testcases.csv`));
  const outputs = [['render-md.js', `${slug}.md`], ['render-html.js', `${slug}.html`], ['render-tb.js', `${slug}_TimeBreakdown.html`]].filter(([, f]) => existsSync(join(SRC, f)));
  const env = { ...process.env, QA_LOG_DIR: tmp, QA_TESTCASES_DIR: tmp };
  for (const [script] of outputs) execFileSync(process.execPath, [join(RENDER, script), slug], { env, stdio: 'pipe' });
  // verify every file before replacing any
  const plan = outputs.map(([, f]) => {
    const current = readFileSync(join(SRC, f), 'utf8'), fresh = readFileSync(join(tmp, f), 'utf8');
    if (fresh !== swap(current)) throw new Error(`${f}: the re-rendering differs from the current file in more than the screenshot path; nothing replaced`);
    return { f, current, fresh };
  });
  for (const { f, current, fresh } of plan) {
    if (current === fresh) { manifest.files.push({ file: `m4-manual-execution/reports/${f}`, changed: false }); continue; }
    if (!existsSync(join(BACKUP, f))) writeFileSync(join(BACKUP, f), current);
    writeFileSync(join(SRC, f), fresh);
    manifest.files.push({ file: `m4-manual-execution/reports/${f}`, changed: true, references_swapped: SUBS.reduce((n, [a]) => n + current.split(a).length - 1, 0), sha256_before: sha(current), sha256_after: sha(fresh), backup: `m4-manual-execution/reports/_pre-redaction/${f}` });
  }
  rmSync(tmp, { recursive: true, force: true });
}
manifest.note = 'The run logs still reference the original screenshot path (the logs are the unchanged source of truth). The original image is kept unchanged and git-ignored.';
writeFileSync(join(BACKUP, 'redaction-manifest.json'), JSON.stringify(manifest, null, 1) + '\n');
console.log(JSON.stringify(manifest.files.map((f) => `${f.file}: ${f.changed ? `swapped ${f.references_swapped}` : 'unchanged'}`), null, 1));
