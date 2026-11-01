// Generates m2-deep-exploration/docs/rtm-scope.json v0.2 (M2): the Admin-only scope (D-019) with
// an execution status per requirement (D-023). Run once. After the reviewer
// decides, edit the JSON directly and log the change. Never regenerate over
// the reviewer's decisions.
//
//   node m2-deep-exploration/scripts/gen-rtm-scope-v02.mjs

import { readFileSync, writeFileSync } from 'node:fs';

const prd = readFileSync('m1-exploration-prd/docs/PRD.md', 'utf8');
const ids = [...prd.matchAll(/^\| (REQ-[A-Z]+-\d{3}) \|/gm)].map((m) => m[1]);

const OUT = { ui: 'Out (D-019)', api: '—', exec: 'n/a', depends: 'Not Admin (D-019); kept for reference (D-023)' };
const R = (ui, api, exec, depends) => ({ ui, api, exec, depends });

// Requirements outside the Admin chapter that are kept because they evidence
// or enable Admin testing.
const keep = {
  'REQ-AUTH-001': R('In', '—', 'Ready', 'Precondition for every Admin test (Admin login)'),
  'REQ-AUTH-003': R('In', '—', 'Blocked (D3, D4)', 'Effect of the Admin user status on login; needs our own user'),
  'REQ-AUTH-005': R('In', '—', 'Ready', 'Session end for Admin tests'),
  'REQ-AUTH-006': R('In', 'In', 'Ready', 'Admin pages and APIs require a session'),
  'REQ-AUTH-009': R('In', 'In', 'Ready', 'Password policy applied by Add/Edit User (client check observed, F-01). Save-time check: Blocked (D3).'),
  'REQ-NAV-001': R('In', '—', 'Ready', 'Admin menu entry visible for Admin (and hidden for ESS: Blocked, D5)'),
  'REQ-NAV-003': R('In', '—', 'Ready', 'Admin top menu and dropdowns only'),
  'REQ-API-001': R('—', 'In', 'Ready', 'Public smoke endpoint'),
  'REQ-API-002': R('—', 'In', 'Ready', 'Superseded for Admin by REQ-API-005; kept'),
  'REQ-API-003': R('—', 'In', 'Ready', 'Admin endpoints return data with a session'),
  'REQ-API-004': R('—', 'Out (D-019)', 'n/a', 'PIM example; replaced for Admin by REQ-API-010'),
};

// Admin chapter and Admin API requirements.
const admin = {
  'REQ-ADM-001': R('In', 'In', 'Ready', ''),
  'REQ-ADM-002': R('In', 'In', 'Ready', ''),
  'REQ-ADM-003': R('In', 'In', 'Blocked (D3)', 'Create needs our own employee and user'),
  'REQ-ADM-004': R('In', 'In', 'Ready', 'Client-side validation is Ready (observed). Save-time validation: Blocked (D3).'),
  'REQ-ADM-005': R('In', 'In', 'Blocked (D3)', 'Edit/delete only on our own user; demo mode Q-018'),
  'REQ-ADM-006': R('In', '—', 'Blocked (D3, D4)', 'Via REQ-AUTH-003'),
  'REQ-ADM-010': R('In', '—', 'Ready', ''),
  'REQ-ADM-011': R('In', 'In', 'Ready', ''),
  'REQ-ADM-012': R('In', 'In', 'Ready', ''),
  'REQ-ADM-013': R('In', '—', 'Ready', 'Uses existing visitor data (F-04/F-05); nothing injected by us'),
  'REQ-ADM-020': R('In', 'In', 'Blocked (D1)', 'List/view Ready; add/edit/delete need D1'),
  'REQ-ADM-021': R('In', 'In', 'Ready', 'Client-side Ready; server-side Blocked (D1)'),
  'REQ-ADM-022': R('In', 'In', 'Blocked (D1, D6)', ''),
  'REQ-ADM-023': R('In', 'In', 'Blocked (D1)', 'min < max needs a save'),
  'REQ-ADM-024': R('In', 'In', 'Ready', 'UI limit observed. API limit needs a create (D1). Expected result: Q-019.'),
  'REQ-ADM-025': R('In', 'In', 'Ready', 'Client-side Ready; CRUD Blocked (D1)'),
  'REQ-ADM-026': R('In', 'In', 'Ready', 'Client-side Ready; CRUD Blocked (D1)'),
  'REQ-ADM-027': R('In', 'In', 'Ready', 'Client-side Ready; CRUD Blocked (D1)'),
  'REQ-ADM-030': R('In', 'In', 'Unverified', 'Editing is a global setting (D7, not proposed); view Ready'),
  'REQ-ADM-031': R('In', 'In', 'Ready', 'Client-side Ready; CRUD Blocked (D1)'),
  'REQ-ADM-032': R('In', 'In', 'Ready', 'UI check observed. API duplicate needs D1. Expected result: Q-020.'),
  'REQ-ADM-033': R('In', 'In', 'Blocked (D1, D6)', 'Tree view Ready; create/delete need D1/D6'),
  'REQ-ADM-040': R('In', 'In', 'Ready', 'Client-side Ready; CRUD Blocked (D1)'),
  'REQ-ADM-041': R('In', 'In', 'Ready', 'Client-side Ready; CRUD Blocked (D1)'),
  'REQ-ADM-042': R('In', 'In', 'Ready', 'Client-side Ready; CRUD Blocked (D1)'),
  'REQ-ADM-043': R('In', 'In', 'Ready', 'Client-side Ready; CRUD Blocked (D1)'),
  'REQ-ADM-044': R('In', 'In', 'Ready', 'UI limit observed; Q-019'),
  'REQ-ADM-045': R('In', 'In', 'Ready', 'Client-side Ready; CRUD Blocked (D1)'),
  'REQ-ADM-050': R('In', 'In', 'Unverified', 'Global setting (D7, not proposed). Current state view Ready. Visitors have customised it (F-02).'),
  'REQ-ADM-051': R('In', 'In', 'Unverified', 'Global setting; saving can send real mail (D7, not proposed)'),
  'REQ-ADM-052': R('In', 'In', 'Unverified', 'Global setting (D7, not proposed)'),
  'REQ-ADM-053': R('In', 'In', 'Ready', 'Current-format effect observable read-only. Changing the format: Unverified (D7).'),
  'REQ-ADM-054': R('In', 'In', 'Unverified', 'Global setting (D7, not proposed); list view Ready'),
  'REQ-ADM-055': R('In', 'In', 'Unverified', 'Global setting (D7, not proposed). Admin/PIM-only-true is checkable by API validation only with a PUT: not proposed.'),
  'REQ-ADM-056': R('In', 'In', 'Unverified', 'Global setting (D7, not proposed); list view Ready'),
  'REQ-ADM-057': R('In', 'In', 'Unverified', 'Global setting (D7, not proposed); list view Ready'),
  'REQ-ADM-058': R('In', 'In', 'Unverified', 'Global setting (D7, not proposed); form view Ready'),
  'REQ-ADM-060': R('In', '—', 'Blocked (D3, D5)', 'Needs an ESS login'),
  'REQ-ADM-061': R('—', 'In', 'Blocked (D3, D5)', 'Needs an ESS session'),
  'REQ-ADM-062': R('In', '—', 'Ready', 'Current values Ready (proven). New/renamed/deleted propagation: Blocked (D2).'),
  'REQ-ADM-063': R('In', 'In', 'Blocked (D6)', 'Expected behaviour: Q-021'),
  'REQ-ADM-064': R('In', '—', 'Blocked (D3, D4)', 'Termination case needs our own employee'),
  'REQ-ADM-065': R('In', '—', 'Blocked (D3)', 'Delete our own employee, then check the user is gone'),
  'REQ-ADM-066': R('In', '—', 'Ready', 'Observed in M2 (read-only)'),
  'REQ-API-005': R('—', 'In', 'Ready', ''),
  'REQ-API-006': R('—', 'In', 'Ready', ''),
  'REQ-API-007': R('—', 'In', 'Ready', ''),
  'REQ-API-008': R('—', 'In', 'Ready', ''),
  'REQ-API-009': R('—', 'In', 'Ready', ''),
  'REQ-API-010': R('—', 'In', 'Blocked (D1)', 'Needs API creates; F-18, F-19'),
  'REQ-API-011': R('—', 'In', 'Ready', ''),
  'REQ-API-012': R('—', 'In', 'Ready', 'Candidate issue F-09'),
};

const requirements = {};
for (const id of ids) requirements[id] = admin[id] || keep[id] || OUT;
const unknown = Object.keys({ ...admin, ...keep }).filter((k) => !ids.includes(k));
if (unknown.length) { console.error('Not in PRD:', unknown.join(', ')); process.exit(1); }

writeFileSync('m2-deep-exploration/docs/rtm-scope.json', JSON.stringify({
  _comment: 'Scope and execution status per requirement. Generated once for v0.2 by m2-deep-exploration/scripts/gen-rtm-scope-v02.mjs. From now on, reviewer decisions are recorded here by hand and logged in project/logs/decision-log.md. Never regenerate over them.',
  version: 'v0.2 (M2)',
  status: 'proposed',
  statusText: 'v0.2 proposal: Admin-only scope (D-019), awaiting the reviewer (M2)',
  requirements,
}, null, 2));
console.log(`${ids.length} requirements written`);
