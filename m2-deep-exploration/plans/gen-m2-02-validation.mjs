// Generates m2-deep-exploration/plans/m2-02-admin-validation.json: a READ-ONLY validation
// pass over the Admin add forms. It types values, tabs away, and snapshots the
// form to capture client-side validation messages. It never clicks Save,
// Submit, Delete or Confirm, so nothing is sent except GET lookups that the
// form makes on its own (e.g. uniqueness checks).
//
// Existing names for the uniqueness checks are taken from the list responses
// captured in m2-deep-exploration/evidence/01-admin-pages, so they reflect the demo's current data.
//
//   node m2-deep-exploration/plans/gen-m2-02-validation.mjs

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const SRC = 'm2-deep-exploration/evidence/01-admin-pages';
const files = readdirSync(SRC);
function existingName(endpoint) {
  const f = files.find((x) => x.endsWith(`-body-${endpoint}.md`));
  if (!f) return null;
  const t = readFileSync(`${SRC}/${f}`, 'utf8');
  try {
    const o = JSON.parse(t.slice(t.indexOf('{')).replace(/\n\.\.\.\[truncated\]\s*$/, ''));
    return (o.data || []).map((x) => x.title || x.name).find((n) => /^[A-Za-z][A-Za-z .&'-]{2,40}$/.test(n)) || null;
  } catch { return null; }
}

const a = (n) => 'Q'.repeat(n); // over-length probes; never saved
// Label text may or may not include the required-field asterisk, so match both.
const lbl = (label) => `label:text-matches("^${label}\\\\*?$")`;
const field = (label) => `.oxd-input-group:has(${lbl(label)}) input`;
const area = (label) => `.oxd-input-group:has(${lbl(label)}) textarea`;

const plan = [{ macro: 'login' }];
let n = 0;
// One validation case: open the form, type each value, tab away, wait, snapshot the form.
function check(name, url, waitText, inputs, settle = 2) {
  n += 1;
  plan.push({ tool: 'browser_navigate', args: { url: `https://opensource-demo.orangehrmlive.com/web/index.php${url}` }, name: `${name}-navigate` });
  plan.push({ tool: 'browser_wait_for', args: { text: waitText, time: 30 }, name: `${name}-wait` });
  for (const [target, text] of inputs) {
    plan.push({ tool: 'browser_type', args: { element: target, target, text }, name: `${name}-type` });
  }
  plan.push({ tool: 'browser_press_key', args: { key: 'Tab' }, name: `${name}-tab` });
  plan.push({ tool: 'browser_wait_for', args: { time: settle }, name: `${name}-settle` });
  plan.push({ tool: 'browser_snapshot', args: { target: 'form' }, name: `${name}-form` });
}

// --- Add User (REQ-ADM-003/004) ---
const U = '/admin/saveSystemUser';
check('user-username-required', U, 'Add User', [[field('Username'), 'x'], [field('Username'), '']]);
check('user-username-4chars', U, 'Add User', [[field('Username'), 'abcd']]);
check('user-username-5chars', U, 'Add User', [[field('Username'), 'qaaib']]);
check('user-username-40chars', U, 'Add User', [[field('Username'), 'qaai' + 'b'.repeat(36)]]);
check('user-username-41chars', U, 'Add User', [[field('Username'), 'qaai' + 'b'.repeat(37)]]);
check('user-username-existing', U, 'Add User', [[field('Username'), 'Admin']], 4);
check('user-password-short', U, 'Add User', [['input[type="password"] >> nth=0', 'abc']]);
check('user-password-lower8', U, 'Add User', [['input[type="password"] >> nth=0', 'abcdefgh']]);
check('user-password-nospecial', U, 'Add User', [['input[type="password"] >> nth=0', 'Abcdefg1']]);
check('user-password-space', U, 'Add User', [['input[type="password"] >> nth=0', 'Abc def1!x']]);
check('user-password-65chars', U, 'Add User', [['input[type="password"] >> nth=0', 'Aa1!' + 'x'.repeat(61)]]);
check('user-password-mismatch', U, 'Add User', [['input[type="password"] >> nth=0', 'Qa_Ai_Strong#2026'], ['input[type="password"] >> nth=1', 'Qa_Ai_Strong#2027']]);
check('user-employee-nomatch', U, 'Add User', [['.oxd-autocomplete-text-input input', 'zzqqxxnomatch']], 4);

// --- Job title (≤100 / desc ≤400 / note ≤400, unique) ---
const jt = existingName('admin_job_titles');
check('jobtitle-required', '/admin/saveJobTitle', 'Add Job Title', [[field('Job Title'), 'x'], [field('Job Title'), '']]);
check('jobtitle-101chars', '/admin/saveJobTitle', 'Add Job Title', [[field('Job Title'), a(101)]]);
check('jobtitle-desc-401chars', '/admin/saveJobTitle', 'Add Job Title', [[area('Job Description'), a(401)]]);
check('jobtitle-note-401chars', '/admin/saveJobTitle', 'Add Job Title', [[area('Note'), a(401)]]);
if (jt) check('jobtitle-existing', '/admin/saveJobTitle', 'Add Job Title', [[field('Job Title'), jt]], 3);

// --- Simple "Name" forms ---
const simple = [
  ['paygrade', '/admin/payGrade', 'Add Pay Grade', 'admin_pay_grades', 101],
  ['empstatus', '/admin/saveEmploymentStatus', 'Add Employment Status', 'admin_employment_statuses', 51],
  ['jobcategory', '/admin/saveJobCategory', 'Add Job Category', 'admin_job_categories', 51],
  ['workshift', '/admin/saveWorkShifts', 'Add Work Shift', 'admin_work_shifts', 51, 'Shift Name'],
  ['skill', '/admin/saveSkills', 'Add Skill', 'admin_skills', 121],
  ['education', '/admin/saveEducation', 'Add Education', 'admin_educations', 101, 'Level'],
  ['license', '/admin/saveLicenses', 'Add License', 'admin_licenses', 101],
  ['language', '/admin/saveLanguages', 'Add Language', 'admin_languages', 121],
  ['membership', '/admin/saveMemberships', 'Add Membership', 'admin_memberships', 101],
  ['nationality', '/admin/saveNationality', 'Add Nationality', 'admin_nationalities', 101],
];
for (const [key, url, wait, ep, over, label = "Name"] of simple) {
  check(`${key}-required`, url, wait, [[field(label), 'x'], [field(label), '']]);
  check(`${key}-over-${over - 1}`, url, wait, [[field(label), a(over)]]);
  check(`${key}-at-${over - 1}`, url, wait, [[field(label), a(over - 1)]]);
  const ex = existingName(ep);
  if (ex) check(`${key}-existing`, url, wait, [[field(label), ex]], 3);
}

// --- Work shift times: end before start ---
check('workshift-end-before-start', '/admin/saveWorkShifts', 'Add Work Shift', [
  [field('From'), '05:00 PM'], [field('To'), '09:00 AM']]);

// --- Location (name ≤100, zip ≤30, phone regex; no uniqueness rule per source) ---
const L = '/admin/saveLocation';
check('location-name-101', L, 'Add Location', [[field('Name'), a(101)]]);
check('location-zip-31', L, 'Add Location', [[field('Zip/Postal Code'), '1'.repeat(31)]]);
check('location-phone-letters', L, 'Add Location', [[field('Phone'), 'abc-phone']]);
const loc = existingName('admin_locations');
if (loc) check('location-name-existing', L, 'Add Location', [[field('Name'), loc]], 3);

// --- Skill description ≤400 ---
check('skill-desc-401', '/admin/saveSkills', 'Add Skill', [[area('Description'), a(401)]]);

writeFileSync('m2-deep-exploration/plans/m2-02-admin-validation.json', JSON.stringify(plan, null, 1));
console.log(`${n} validation cases, ${plan.length} steps. Existing names used:`, { jt, loc });
