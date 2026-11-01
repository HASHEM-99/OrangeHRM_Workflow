// Shared parsing for the M5 report pipeline: the approved selection, Playwright's JSON results, and the
// healing log. Statuses are derived only from the run's own output (CLAUDE.md: statuses reflect execution).
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const { testCases } = await import('../../m3-test-design/scripts/test-cases-source.mjs');

/** The approved M5 selection (D-047, D-049): High AND Valid Yes AND Automation Yes AND not TC-API-. */
export const SELECTED = testCases.filter((t) => t.priority === 'High' && t.valid === 'Yes' && t.auto === 'Yes' && !t.id.startsWith('TC-API-'));
export const CATALOG = Object.fromEntries(testCases.map((t) => [t.id, t]));

/** Open review questions on failed cases (D-062, m5-automation/docs/m5-open-questions.json). They label a Failed case; they never change its status. */
export function openQuestions(file = join('m5-automation', 'docs', 'm5-open-questions.json')) {
  if (!existsSync(file)) return {};
  const { _about, ...entries } = JSON.parse(readFileSync(file, 'utf8'));
  return entries;
}
export const openQuestionLabel = (oq) => `Open question for review (${oq.question}), not a confirmed defect`;
/** An open question applies to the run it was raised on and later runs (run IDs sort by time), not to earlier failures. */
export const openQuestionFor = (oqs, tcId, runId) => { const oq = oqs[tcId]; return oq && (!oq.failingRun || String(runId) >= oq.failingRun) ? oq : null; };

export const stripAnsi = (s) => String(s ?? '').replace(/\u001b\[[0-9;]*m/g, '');
/** Removes what must never be published: generated passwords, session cookies, the demo-credentials text. */
export const redact = (s) => stripAnsi(s)
  .replace(/Qa[a-z0-9]{6,8}7!/g, '<REDACTED>')
  .replace(/orangehrm=[A-Za-z0-9%]+/g, 'orangehrm=<REDACTED>')
  .replace(/((?:Username|Password)\s*:\s*)[^"\\\n<]+/gi, '$1<REDACTED>');

/** Flattens Playwright's JSON report into one entry per test: project, file, title, results, annotations. */
export function flattenResults(json) {
  const out = [];
  const walk = (suite, file) => {
    for (const spec of suite.specs ?? []) for (const t of spec.tests ?? []) {
      out.push({ project: t.projectName, file: spec.file ?? file, title: spec.title, id: (spec.title.match(/^(TC-[A-Z]+-\d{3})\b/) || [])[1] ?? null,
        status: t.status, results: t.results ?? [], annotations: [...(t.annotations ?? []), ...((t.results ?? []).at(-1)?.annotations ?? [])] });
    }
    for (const s of suite.suites ?? []) walk(s, s.file ?? file);
  };
  for (const s of json.suites ?? []) walk(s, s.file);
  return out;
}

/**
 * Maps every selected case to one status:
 *   Passed / Failed (an assertion or step failed) / Blocked (could not reach its checks: our "blocked"
 *   annotation, a failed setup project, or an earlier failure in the serial chain) / Skipped (deliberately
 *   not run, e.g. the D-037 gate) / Not Executed (no result in this run).
 */
export function caseStatuses(json) {
  const all = flattenResults(json);
  const failedSetup = (p) => all.some((e) => e.project === p && ['failed', 'timedOut', 'interrupted'].includes(e.results.at(-1)?.status));
  const byId = new Map(all.filter((e) => e.id).map((e) => [e.id, e]));
  // serial chain order, from the run itself (results of one file in execution order)
  return SELECTED.map((tc) => {
    const e = byId.get(tc.id);
    const last = e?.results.at(-1);
    const note = (type) => e?.annotations.find((a) => a.type === type)?.description;
    let status, reason = '';
    if (!e || !last) { status = 'Not Executed'; reason = e ? 'not run in this run (listed only)' : 'not part of this run'; }
    else if (last.status === 'passed') status = 'Passed';
    else if (['failed', 'timedOut'].includes(last.status)) status = 'Failed';
    else if (last.status === 'interrupted') { status = 'Blocked'; reason = 'the run was interrupted'; }
    else if (note('blocked')) { status = 'Blocked'; reason = note('blocked'); }
    else if (note('gate-failed')) { status = 'Skipped'; reason = `ownership/dependency gate failed (D-037): ${note('gate-failed')}`; }
    else if (e.project === 'readonly' && failedSetup('setup')) { status = 'Blocked'; reason = 'the Admin login setup failed'; }
    else if (e.project === 'data' && (failedSetup('setup') || failedSetup('data-setup'))) { status = 'Blocked'; reason = 'the data setup (pre-run sweep or run prefix) failed'; }
    else {
      const sameFile = all.filter((x) => x.file === e.file && x.id);
      const before = sameFile.slice(0, sameFile.indexOf(e)).filter((x) => ['failed', 'timedOut'].includes(x.results.at(-1)?.status)).map((x) => x.id);
      if (before.length) { status = 'Blocked'; reason = `prerequisite ${before.join(', ')} failed in the serial chain`; }
      else { status = 'Skipped'; reason = last.annotations?.find((a) => a.type === 'skip')?.description || 'skipped'; }
    }
    return { tc, entry: e, last, status, reason };
  });
}

/**
 * Healing log entries (m5-automation/docs/healing-experiments.md), one per experiment.
 * An experiment is a "## EXP-NNN: TC-… title" section, or a "### EXP-NNN: TC-… title" sub-entry inside a combined
 * group ("## EXP-013 to EXP-018: …" or "## EXP-019 and EXP-020: …"). A group holds shared prose only; each sub-entry
 * has its own field table, so it is parsed on its own text (never the group's or a sibling's). The test case comes
 * from the entry's heading, then its "Test case" field. Problems in the log are reported through `warn`, not hidden.
 */
export function healingEntries(file = join('m5-automation', 'docs', 'healing-experiments.md'), { warn = (m) => console.warn(`healing log: ${m}`) } = {}) {
  if (!existsSync(file)) return [];
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  const HEAD = /^(#{2,3}) ((?:EXP|HEAL)-\d+)(?:\s+(?:to|and)\s+((?:EXP|HEAL)-\d+))?:\s*(.*)$/;
  const heads = [];
  lines.forEach((l, i) => {
    const m = l.match(HEAD);
    if (m) heads.push({ i, level: m[1].length, id: m[2], to: m[3] ?? null, title: m[4] });
    else if (/#{2,3} (?:EXP|HEAL)-\d+(?:\s+(?:to|and)\s+(?:EXP|HEAL)-\d+)?:/.test(l)) warn(`line ${i + 1}: an experiment heading is not at the start of its line`);
  });
  const nextHeading = (from, maxLevel) => {
    for (let k = from + 1; k < lines.length; k++) { const m = lines[k].match(/^(#{1,6}) /); if (m && m[1].length <= maxLevel) return k; }
    return lines.length;
  };
  const num = (id) => Number(id.replace(/\D/g, ''));
  const entries = [];
  let group = null;
  for (const h of heads) {
    if (h.level === 2) {
      // a level-2 heading is a group when it names a range, or when ### experiment sub-entries follow it
      const end = nextHeading(h.i, 2);
      const subs = heads.filter((x) => x.level === 3 && x.i > h.i && x.i < end);
      group = h.to || subs.length ? { label: h.to ? `${h.id}${lines[h.i].includes(' and ') ? ' and ' : ' to '}${h.to}` : h.id, from: h.id, to: h.to, subs } : null;
      if (group) {
        if (h.to) {
          const want = []; for (let n = num(h.id); n <= num(h.to); n++) want.push(n);
          const got = subs.map((x) => num(x.id));
          const missing = lines[h.i].includes(' and ') ? [num(h.id), num(h.to)].filter((n) => !got.includes(n)) : want.filter((n) => !got.includes(n));
          if (missing.length) warn(`group "${group.label}" has no sub-entry for ${missing.map((n) => `EXP-${String(n).padStart(3, '0')}`).join(', ')}`);
        }
        continue; // shared prose only
      }
    } else if (!group) {
      warn(`line ${h.i + 1}: sub-entry ${h.id} is not inside a combined group`);
    }
    const body = lines.slice(h.i + 1, nextHeading(h.i, 3)).join('\n');
    const field = (name) => (body.match(new RegExp(`^\\|\\s*${name}\\s*\\|\\s*(.*?)\\s*\\|\\s*$`, 'm')) || [])[1] ?? '';
    const tc = (h.title.match(/^`?(TC-[A-Z]+-\d{3})\b/) || field('Test case').match(/\b(TC-[A-Z]+-\d{3})\b/) || [])[1];
    if (!tc) warn(`${h.id}: no test case ID in its heading or "Test case" field`);
    for (const f of ['Classification', 'Decision']) if (!field(f)) warn(`${h.id}: missing "${f}" field`);
    entries.push({ id: h.id, tc, run: field('Failing run'), classification: field('Classification'), decision: field('Decision'),
      defects: [...new Set((field('Related').match(/DEF-\d{3}/g) || []))], group: h.level === 3 ? group.label : null });
  }
  const seen = new Set();
  for (const e of entries) { if (seen.has(e.id)) warn(`duplicate entry ${e.id}`); seen.add(e.id); }
  // the index table rows ("| EXP-NNN | …") should list exactly the parsed entries
  const indexed = new Set(lines.filter((l) => /^\|\s*(?:EXP|HEAL)-\d+\s*\|/.test(l)).map((l) => l.match(/(?:EXP|HEAL)-\d+/)[0]));
  for (const e of entries) if (!indexed.has(e.id)) warn(`${e.id} has no index row`);
  for (const id of indexed) if (!seen.has(id)) warn(`index row ${id} has no entry`);
  return entries;
}
