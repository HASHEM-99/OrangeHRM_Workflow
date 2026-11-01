// Post-run secret scan for one M5 run (plan v0.3 §7). Run it before copying anything into reports/ or evidence/.
//   node m5-automation/scripts/secret-scan.mjs <runId>
// Looks for the Admin password from .env, the generated-password pattern of m5-automation/automation/support/oxd.ts, and
// session cookies, in every text file of the run's output folders (zip/png/webm are skipped).
// Prints only file names and match counts, never the values. Exit code 1 if anything is found.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const runId = process.argv[2];
if (!runId) { console.error('usage: node m5-automation/scripts/secret-scan.mjs <runId>'); process.exit(2); }
if (existsSync('.env')) process.loadEnvFile('.env');

const patterns = [
  ['generated password', /Qa[a-z0-9]{6,8}7!/g],
  ['session cookie', /orangehrm=[A-Za-z0-9%]{16,}/g],
];
const pass = process.env.ORANGEHRM_PASSWORD;
if (pass) patterns.push(['Admin password', new RegExp(pass.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')]);
else console.warn('WARN ORANGEHRM_PASSWORD not set: the Admin password itself is not scanned for');

const roots = [join('m5-automation', 'reports', runId), join('playwright-report', runId), join('test-results', runId)];
const skip = new Set(['.zip', '.png', '.jpg', '.jpeg', '.webm', '.woff', '.woff2']);
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (!skip.has(extname(p).toLowerCase())) files.push(p); } };
for (const r of roots) if (existsSync(r)) walk(r);

let found = 0;
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  for (const [label, re] of patterns) {
    const n = (text.match(re) || []).length;
    if (n) { found += n; console.log(`FOUND ${label} ×${n} in ${f}`); }
  }
}
console.log(`${files.length} files scanned in ${roots.filter(existsSync).join(', ') || '(no output folders)'}: ${found ? `${found} matches` : 'clean'}`);
console.log('Note: traces (.zip) are not scanned; they are off for the specs that type passwords and stay git-ignored.');
process.exit(found ? 1 : 0);
