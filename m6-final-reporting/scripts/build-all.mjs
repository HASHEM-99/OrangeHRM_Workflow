// M6 full build (plan v0.2 §3): consistency check (stop on DIFF) → collect → the four builders → verify.
//   node m6-final-reporting/scripts/build-all.mjs
import { spawnSync } from 'node:child_process';

for (const step of ['consistency-check', 'collect', 'build-final-summary', 'build-final-report', 'build-workbook', 'build-diagram', 'verify']) {
  const r = spawnSync(process.execPath, [`m6-final-reporting/scripts/${step}.mjs`], { stdio: 'inherit' });
  if (r.status !== 0) { console.error(`build-all: ${step} failed (exit ${r.status}); stopped.`); process.exit(1); }
}
console.log('build-all: done');
