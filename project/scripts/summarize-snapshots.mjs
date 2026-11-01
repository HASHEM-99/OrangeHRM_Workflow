// Condenses the Playwright MCP snapshot files produced by project/scripts/mcp-run.mjs into
// a compact, per-page inventory. For each page it lists the headings, top-menu
// links, form fields, buttons, table columns, record counts and /api/ calls.
//
//   node project/scripts/summarize-snapshots.mjs <run-dir> [> summary.md]

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
const files = readdirSync(dir).filter((f) => /-snapshot\.md$/.test(f)).sort();
const uniq = (a) => [...new Set(a)];

for (const f of files) {
  const page = f.replace(/^\d+-/, '').replace(/-snapshot\.md$/, '');
  const s = readFileSync(join(dir, f), 'utf8');
  // Drop the left side panel, which is identical on every page.
  const main = s.replace(/navigation "Sidepanel"[\s\S]*?(?=\n {4}- banner)/, '');
  const url = (s.match(/Page URL: (.*)/) || [])[1];
  const grab = (re) => uniq([...main.matchAll(re)].map((m) => m[1].trim()));
  const topnav = [...main.matchAll(/- (?:link|menuitem|button) "([^"]+)"[^\n]*\n\s*- \/url: (\S+)/g)]
    .filter((m) => !/^https?:\/\/(www\.)?orangehrm/.test(m[2]))
    .map((m) => `${m[1]} (${m[2]})`);
  const nav = s.match(/navigation "Topbar Menu"[\s\S]*?(?=\n {2}- generic)/);
  const navItems = nav ? grab.call(null, /- (?:link|listitem|generic|menuitem|span)[^"\n]*"([^"]+)"/g).filter((t) => nav[0].includes(`"${t}"`)) : [];
  console.log(`## ${page}\n`);
  console.log(`- URL: ${url}`);
  console.log(`- Headings: ${grab(/heading "([^"]+)"/g).join(' | ') || '—'}`);
  console.log(`- Top menu: ${navItems.join(' | ') || '—'}`);
  console.log(`- Links: ${uniq(topnav).slice(0, 40).join(' | ') || '—'}`);
  console.log(`- Text inputs: ${grab(/textbox "([^"]+)"/g).join(' | ') || '—'}`);
  console.log(`- Labels: ${grab(/- generic \[ref=[^\]]+\]: (?!")([A-Z][^\n:]{1,40})$/gm).slice(0, 40).join(' | ') || '—'}`);
  console.log(`- Comboboxes/selects shown as: ${grab(/- generic \[ref=[^\]]+\]: (-- Select --|Select|All|Current Employees(?: Only)?)$/gm).join(' | ') || '—'}`);
  console.log(`- Buttons: ${grab(/button "([^"]+)"/g).filter((b) => b.trim()).join(' | ') || '—'}`);
  console.log(`- Column headers: ${grab(/columnheader "([^"]*)"/g).filter(Boolean).join(' | ') || '—'}`);
  console.log(`- Records: ${grab(/(\(\d+\) Records? Found|No Records Found)/g).join(' | ') || '—'}`);
  const net = join(dir, f.replace(/^(\d+)-(.*)-snapshot\.md$/, (_, n, p) => `${String(+n + (s ? 0 : 0)).padStart(2, '0')}-${p}-network.md`));
  const netFile = readdirSync(dir).find((x) => x.endsWith(`-${page}-network.md`));
  if (netFile) {
    const calls = [...readFileSync(join(dir, netFile), 'utf8').matchAll(/\[(GET|POST|PUT|PATCH|DELETE)\] https?:\/\/[^/]+(\/web\/index\.php\/api\/v2\/[^\s?]+)(\?\S*)? => \[(\d+)\]/g)]
      .map((m) => `${m[1]} ${m[2]} [${m[4]}]`);
    console.log(`- API calls: ${uniq(calls).join(' | ') || '—'}`);
  }
  console.log('');
}
