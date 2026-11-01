// M4 orchestrator. Executes only test cases with Valid in Scope = Yes, in groups, into one run log.
//   node m4-manual-execution/scripts/run-m4.mjs start                 → creates the run (slug printed), run_start line
//   node m4-manual-execution/scripts/run-m4.mjs group A <slug>        → non-destructive cases
//   node m4-manual-execution/scripts/run-m4.mjs group B <slug>        → approved data cases (QA_AI_ records only)
//   node m4-manual-execution/scripts/run-m4.mjs finish <slug> [complete|interrupted] [reason]
// Reports are rendered with the generate-qa-report skill (QA_LOG_DIR = m4-manual-execution/reports).
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { openRun, append, renderMd, phase, UI, API, LOG_DIR, CATALOG, secrets, redact } from './harness.mjs';

const [cmd, a1, a2, a3] = process.argv.slice(2);
const RENDER = join(process.cwd(), '.claude', 'skills', 'generate-qa-report', 'scripts');
const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

if (cmd === 'start') {
  const onlyB = a1 === 'B';
  const d = new Date(); const p = (n) => String(n).padStart(2, '0');
  const slug = `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}-${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}_Admin-M4-${onlyB ? 'Data-Cases' : 'Valid-Cases'}`;
  openRun(slug);
  const isB = (t) => /^Plan /.test(t.dep);
  const valid = Object.values(CATALOG).filter((t) => t.valid === 'Yes' && (!onlyB || isB(t)));
  // Adapter CSV for the report's "View Test Case" block (column names the renderer expects).
  writeFileSync(join(LOG_DIR, `${slug}-testcases.csv`), ['Test Case ID,Title,Preconditions,Steps / Endpoint Chain,Expected Result',
    ...valid.map((t) => [t.id, t.title, t.pre, t.steps.map((s, i) => `${i + 1}. ${s}`).join('\n'), t.expected].map(q).join(','))].join('\n') + '\n');
  const rerun = process.env.M4_RERUN_NOTE; // re-run of selected cases: say so in the header
  append({ type: 'run_start', scope: 'OrangeHRM Admin module: test cases with Valid in Scope = Yes', environment: 'public demo',
    baseUrl: 'https://opensource-demo.orangehrmlive.com/', supplier: 'OrangeHRM OS 5.9 (API 2.8.0)', credentials_selector: 'Admin (demo login page) + run-generated QA_AI_ users',
    started_at: new Date().toISOString(), total_test_cases_planned: rerun ? Number(process.env.M4_PLANNED || valid.length) : valid.length, test_kind: 'ui', csv_file: `${slug}-testcases.csv`,
    title_line: onlyB ? `m3-test-design/test-data/test-cases.csv — ${valid.length} data cases (Valid in Scope = Yes, approved QA_AI_ test data), run 2` : `m3-test-design/test-data/test-cases.csv — ${valid.length} cases with Valid in Scope = Yes (Admin module)`,
    scope_text: 'Admin module (D-019); other modules only to verify Admin dependencies',
    coverage_text: rerun ? rerun : onlyB ? `${valid.length} data cases of the 113 Valid in Scope = Yes cases. The 77 non-destructive cases ran in run 1 (20261029-233547).` : `${valid.length} of 149 designed test cases (Valid in Scope = Yes). 34 Needs Review and 2 No are not executed.`,
    description_text: 'Manual execution (M4) through the pinned Playwright MCP (Chrome) and the demo REST API v2 with session-cookie auth. Data cases use only QA_AI_ records from the approved test data plan.',
    prior_runs: onlyB ? '20261029-233547_Admin-M4-Valid-Cases (run 1: group A complete; group B interrupted by a harness defect), 20261029-235919_Admin-M4-Data-Cases (run 2: interrupted by the demo reset at 00:00 UTC), 20261030-000318_Admin-M4-Data-Cases (run 3: interrupted by a harness defect), 20261030-000940_Admin-M4-Data-Cases (run 4: complete; 4 blocked and 2 failed by harness defects), 20261030-010248_Admin-M4-Data-Cases (run 5: interrupted, session lost while the test PC slept), 20261030-112948_Admin-M4-Data-Cases (run 6: interrupted by the 12:00 UTC demo reset), 20261030-120639_Admin-M4-Data-Cases (run 7: complete; 31 passed, 5 blocked by harness defects), 20261030-130149_Admin-M4-Data-Cases (run 8: re-run of 32 cases), 20261030-135059_Admin-M4-Data-Cases (run 9: re-run of 5 cases, network errors), crashed-20261030-140037_Admin-M4-Data-Cases (run 10: disk full), 20261030-181328_Admin-M4-Data-Cases (run 11: sub unit delete selector defect)' : 'none (first execution run)' });
  phase('Initialization', 'start'); renderMd();
  console.log(slug);
} else if (cmd === 'group') {
  const slug = a2; openRun(slug);
  const ui = new UI(join('m4-manual-execution', 'evidence', 'run', slug, `group-${a1}${process.env.M4_FROM ? '-from-' + process.env.M4_FROM : ''}`));
  const api = new API(); const anon = new API();
  try {
    await ui.init();
    const creds = await ui.demoCredentials();
    const lr = await api.login(creds.user, creds.pass);
    if (!lr.ok) throw new Error(`API login failed (${lr.status} → ${lr.location})`);
    if (a1 === 'A') {
      phase('Initialization', 'end'); phase('Test Execution', 'start');
      const { runNonDestructive } = await import('./cases-nondestructive.mjs');
      await runNonDestructive({ ui, api, anon, creds });
    } else if (a1 === 'B') {
      // A fresh browser: log it in as Admin and confirm before any data step.
      await ui.login(creds.user, creds.pass);
      if (!/dashboard/.test(await ui.url())) throw new Error('Admin login for group B did not reach the Dashboard; nothing executed');
      phase('Initialization', 'end');
      const { runDataCases } = await import('./cases-data.mjs');
      await runDataCases({ ui, api, anon, creds, slug });
    } else throw new Error(`unknown group ${a1}`);
  } catch (e) {
    console.error('GROUP ERROR', redact(String(e.stack || e)));
    process.exitCode = 1;
  } finally { await ui.close(); }
} else if (cmd === 'finish') {
  const slug = a1; openRun(slug);
  const lines = readFileSync(join(LOG_DIR, `${slug}.jsonl`), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  const tcs = lines.filter((l) => l.type === 'test_case');
  phase('Test Execution', 'end');
  const status = a2 || 'complete';
  append({ type: 'run_end', status, ...(status === 'interrupted' ? { interrupted_after_tc: tcs.at(-1)?.tc_id, of_total: lines[0].total_test_cases_planned, reason: a3 || '' } : {}), ended_at: new Date().toISOString() });
  renderMd();
  const env = { ...process.env, QA_LOG_DIR: LOG_DIR, QA_TESTCASES_DIR: LOG_DIR };
  phase('Report Generation', 'start');
  let t0 = new Date().toISOString();
  execFileSync(process.execPath, [join(RENDER, 'render-html.js'), slug], { env, stdio: 'inherit' });
  append({ type: 'reporting_op', operation: 'Final HTML Report Generation', started_at: t0, ended_at: new Date().toISOString() });
  t0 = new Date().toISOString();
  execFileSync(process.execPath, [join(RENDER, 'render-tb.js'), slug], { env, stdio: 'inherit' });
  append({ type: 'reporting_op', operation: 'Time Breakdown Report Generation', started_at: t0, ended_at: new Date().toISOString() });
  phase('Report Generation', 'end');
  // Re-render once more so both pages include the final reporting stamps (pure function of the JSONL).
  renderMd();
  execFileSync(process.execPath, [join(RENDER, 'render-html.js'), slug], { env, stdio: 'inherit' });
  execFileSync(process.execPath, [join(RENDER, 'render-tb.js'), slug], { env, stdio: 'inherit' });
  console.log(`finished ${slug}: ${tcs.length} test cases`);
}
