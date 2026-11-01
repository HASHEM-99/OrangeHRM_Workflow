// Writes m5-automation/reports/<runId>/failure-handoff.md: one entry per Failed or Blocked case, the input to the
// qa-automation-healing skill. It records facts only; it does not classify root causes or change tests.
//   node m5-automation/scripts/failure-handoff.mjs <runId> [--results <results.json>] [--out <dir>]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { caseStatuses, healingEntries, redact } from './lib.mjs';

const args = process.argv.slice(2);
const runId = args[0];
const opt = (k) => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : null; };
if (!runId) { console.error('usage: node m5-automation/scripts/failure-handoff.mjs <runId> [--results file] [--out dir]'); process.exit(2); }
const resultsFile = opt('--results') ?? join('test-results', runId, 'results.json');
const outDir = opt('--out') ?? join('m5-automation', 'reports', runId);
const json = JSON.parse(readFileSync(resultsFile, 'utf8'));
const statuses = caseStatuses(json);
const m4 = new Map();
if (existsSync('m4-manual-execution/reports/manual-execution-results.csv')) for (const l of readFileSync('m4-manual-execution/reports/manual-execution-results.csv', 'utf8').split(/\r?\n/).slice(1)) { const c = l.match(/^"(TC-[A-Z]+-\d{3})","(?:[^"]|"")*","(?:[^"]|"")*","[^"]*","[^"]*","([^"]*)"/); if (c) m4.set(c[1], c[2]); }
const known = { 'TC-ADM-144': 'DEF-001 (sub unit rename, open): a lead to verify, not a conclusion' };
// Healing-log entries for this run. A defect counts as confirmed only when an entry classifies the failure
// as an application defect (the handoff itself never classifies).
const heal = healingEntries().filter((h) => !h.run || h.run.includes(runId));
const defectCell = (id) => {
  const confirmed = heal.filter((h) => h.tc === id && /application defect/i.test(h.classification) && h.defects.length);
  return confirmed.length ? `**Confirmed application defect: ${[...new Set(confirmed.flatMap((h) => h.defects))].join(', ')}** (${confirmed.map((h) => h.id).join(', ')})` : (known[id] ?? 'none known');
};

const issues = statuses.filter((s) => s.status === 'Failed' || s.status === 'Blocked');
const lines = [`# Failure handoff: run ${runId}`, '',
  `Written by \`m5-automation/scripts/failure-handoff.mjs\` from \`${resultsFile.replace(/\\/g, '/')}\`. Input for \`/qa-automation-healing ${runId}\` (needs H1 approval).`,
  'Facts only: no root cause is classified here and no test was changed.', '',
  `| | |`, `|---|---|`, `| Run | ${runId} |`, `| Started (UTC) | ${json.stats?.startTime ?? '—'} |`, `| Failed or Blocked | ${issues.length} of ${statuses.length} selected cases |`, ''];
if (!issues.length) lines.push('No Failed or Blocked case in this run.');
for (const s of issues) {
  const r = s.last;
  const err = (r?.errors ?? []).map((e) => redact(e.message ?? e.value ?? '')).join('\n').split('\n').slice(0, 25).join('\n');
  const failedStep = (r?.steps ?? []).find((st) => st.error)?.title;
  const att = (r?.attachments ?? []).filter((a) => a.path).map((a) => `${a.name}: \`${relative('.', a.path).replace(/\\/g, '/')}\``);
  const notes = (s.entry?.annotations ?? []).map((a) => `${a.type}: ${redact(a.description ?? '')}`);
  lines.push(`## ${s.tc.id}: ${s.tc.title}`, '',
    `| Field | Value |`, `|---|---|`,
    `| Status | **${s.status}**${s.reason ? ` (${redact(s.reason)})` : ''} |`,
    `| Spec | \`${s.entry?.file ?? '—'}\`, project \`${s.entry?.project ?? '—'}\` |`,
    `| Failing step | ${failedStep ? redact(failedStep).replace(/\|/g, '\\|') : '—'} |`,
    `| Started (UTC), duration | ${r?.startTime ?? '—'}, ${r?.duration != null ? `${Math.round(r.duration / 1000)} s` : '—'} |`,
    `| Previous result (M4 manual) | ${m4.get(s.tc.id) ?? '—'} |`,
    `| Related defect | ${defectCell(s.tc.id)} |`,
    `| Healing log | ${heal.filter((h) => h.tc === s.tc.id).map((h) => `${h.id}: ${h.classification} (${h.decision})`).join('<br>').replace(/\|/g, '\\|') || 'no entry yet'} |`,
    `| Evidence (local, git-ignored) | ${att.join('<br>') || 'none'} |`,
    `| Annotations | ${notes.join('<br>').replace(/\|/g, '\\|') || 'none'} |`, '',
    '**Expected (test design CSV):**', '', '```', s.tc.expected, '```', '',
    '**Error:**', '', '```', err || '(no error message: see status reason)', '```', '');
}
lines.push('## For the healing session', '',
  '- Check the environment first: failure time vs the demo resets (00:00 and 12:00 UTC), and the sweeps in `test-results/<runId>/state/`.',
  '- Traces (`trace.zip`) and error-context files are local only. They can contain page text from the login page and must not be copied.', '');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'failure-handoff.md'), lines.join('\n'));
console.log(`failure-handoff.md: ${issues.length} Failed/Blocked of ${statuses.length}`);
