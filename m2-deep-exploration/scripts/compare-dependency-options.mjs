// Compares Admin-maintained lists (API response bodies captured on Admin pages)
// with the dropdown options shown in other modules (captured by the dependency
// pass). Prints, per pair, the counts and the names present on only one side.
//
//   node m2-deep-exploration/scripts/compare-dependency-options.mjs [adminRunDir] [depRunDir] [> out.md]

import { readdirSync, readFileSync } from 'node:fs';

const ADMIN = process.argv[2] || 'm2-deep-exploration/evidence/01-admin-pages';
const DEP = process.argv[3] || 'm2-deep-exploration/evidence/03-admin-dependencies';

function body(dir, endpoint) {
  const f = readdirSync(dir).find((x) => x.endsWith(`-body-${endpoint}.md`));
  if (!f) return null;
  const t = readFileSync(`${dir}/${f}`, 'utf8');
  return JSON.parse(t.slice(t.indexOf('{')).replace(/\n\.\.\.\[truncated\]\s*$/, ''));
}
function names(dir, endpoint) {
  const b = body(dir, endpoint);
  if (!b) return null;
  // Subunits come back as a tree (children[]), so flatten it depth-first.
  const flat = (arr) => arr.flatMap((x) => [x.title ?? x.name, ...flat(x.children || [])]);
  return flat(b.data);
}
function options(suffix) {
  const f = readdirSync(DEP).find((x) => x.endsWith(suffix));
  if (!f) return null;
  const t = readFileSync(`${DEP}/${f}`, 'utf8');
  return [...t.matchAll(/option "((?:[^"\\]|\\.)*)"/g)]
    .map((m) => m[1].replace(/\\"/g, '"'))
    .filter((x) => x !== '-- Select --');
}
function compare(label, left, right, leftName = 'Admin', rightName = 'UI') {
  if (!left || !right) { console.log(`| ${label} | n/a | n/a | missing evidence | |`); return; }
  const L = new Set(left); const R = new Set(right);
  const onlyL = [...L].filter((x) => !R.has(x));
  const onlyR = [...R].filter((x) => !L.has(x));
  const verdict = onlyL.length === 0 && onlyR.length === 0 ? 'identical' : 'differs';
  console.log(`| ${label} | ${leftName} ${L.size} | ${rightName} ${R.size} | ${verdict} | only ${leftName}: ${onlyL.join(' ; ') || '–'} / only ${rightName}: ${onlyR.join(' ; ') || '–'} |`);
}

console.log('| Pair | Left | Right | Result | Differences |');
console.log('|---|---|---|---|---|');
const jtAdmin = names(ADMIN, 'admin_job_titles');
const jtPimCall = names(DEP, 'admin_job_titles'); // the list PIM itself fetched
const pimJt = options('pim-list-jobtitle-options.md');
compare('Job titles: Admin page (earlier) vs PIM filter', jtAdmin, pimJt);
compare('Job titles: PIM\'s own API call vs PIM filter', jtPimCall, pimJt, 'API');
compare('Job titles: PIM filter vs Directory filter', pimJt, options('directory-jobtitle-options.md'), 'PIM', 'Directory');
compare('Job titles: PIM filter vs Recruitment vacancy', pimJt, options('recruitment-vacancy-jobtitle-options.md'), 'PIM', 'Recruitment');
compare('Job titles: PIM filter vs Performance KPI', pimJt, options('performance-kpi-jobtitle-options.md'), 'PIM', 'KPI');
compare('Employment statuses vs PIM filter', names(ADMIN, 'admin_employment_statuses'), options('pim-list-empstatus-options.md'));
compare('Locations vs Directory filter', names(ADMIN, 'admin_locations'), options('directory-location-options.md'));
compare('Memberships vs PIM Memberships form', names(ADMIN, 'admin_memberships'), options('pim-memb-membership-options.md'));
compare('Skills vs PIM Qualifications form', names(ADMIN, 'admin_skills'), options('pim-qual-skill-options.md'));
compare('Subunits vs PIM filter', names(ADMIN, 'admin_subunits'), options('pim-list-subunit-options.md'));
compare('Subunits vs Leave list filter', names(ADMIN, 'admin_subunits'), options('leave-list-subunit-options.md'));
const nat = body(ADMIN, 'admin_nationalities');
const natOpts = options('pim-personal-nationality-options.md');
console.log(`| Nationalities: Admin total vs PIM Personal options | Admin ${nat?.meta?.total} | UI ${natOpts?.length} | ${nat?.meta?.total === natOpts?.length ? 'same count' : 'count differs'} | names not compared (Admin list is paged) |`);
compare('User roles: Admin filter vs Add User', options('admin-users-role-options.md'), options('admin-adduser-role-options.md'), 'Filter', 'AddUser');
