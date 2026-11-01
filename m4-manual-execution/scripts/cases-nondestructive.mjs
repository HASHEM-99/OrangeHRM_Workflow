// M4 group A: non-destructive cases (read-only, typing-only, empty-form Save). Nothing here can
// create, change or delete data: forms are left with Cancel/navigation, API probes are GET only.
import { tc } from './harness.mjs';

const L = (label) => `label:text-matches("^${label}\\*?$")`;
const grp = (label) => `.oxd-input-group:has(${L(label)})`;
const inp = (label) => `${grp(label)} input`;
const area = (label) => `${grp(label)} textarea`;
const sel = (label) => `.oxd-input-group:has(label:text-is("${label}")) .oxd-select-text`;
const opts = (snap) => [...snap.matchAll(/option "([^"]*)"/g)].map((m) => m[1].trim()).filter((x) => x && !/^-- ?Select ?--$/.test(x));
const rows = (snap) => (snap.match(/^\s*- row \[/gm) || []).length;
const plain = (arr, key = 'name') => arr.map((x) => x[key]).find((n) => /^[A-Za-z][A-Za-z .&'-]{2,40}$/.test(n));
const sameSet = (a, b) => { const A = new Set(a.map((x) => String(x).trim())), B = new Set(b.map((x) => dec(x).trim())); const miss = [...B].filter((x) => !A.has(x)), extra = [...A].filter((x) => !B.has(x)); return { ok: !miss.length && !extra.length, detail: `UI ${A.size} / API ${B.size}${miss.length ? `; missing in UI: ${miss.slice(0, 5).join(', ')}` : ''}${extra.length ? `; extra in UI: ${extra.slice(0, 5).join(', ')}` : ''}` }; };
const flatten = (nodes, out = []) => { for (const n of nodes || []) { out.push(n); flatten(n.children, out); } return out; };
const dec = (x) => String(x ?? '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'");
const firstText = (snap) => (snap.match(/cell "([^"]*[A-Za-z0-9][^"]*)"/) || [])[1];
const msgs = (snap) => [...snap.matchAll(/generic \[ref=[^\]]+\]: ([^\n]+)/g)].map((m) => m[1].trim()).filter((t) => !/\*$/.test(t) && t.length > 3);
// Opens a dropdown, lets it render, and picks the option with that exact text.
const choose = async (ui, label, option) => { await ui.click(sel(label)); await ui.pause(1); await ui.click(`.oxd-select-dropdown :text-is("${option}")`); await ui.pause(0.5); };
const countLabel = (snap) => { const m = snap.match(/\((\d+)\) Records? Found/); return m ? Number(m[1]) : (/No Records Found/.test(snap) ? 0 : null); };

// Types one value into a field, tabs away, and reads the field's own message area.
async function typed(ui, target, groupSel, value, settle = 1.5) {
  await ui.type(target, value); await ui.key('Tab'); await ui.pause(settle);
  return ui.snap(groupSel);
}
// One boundary/validation check on an Add form: [value, expectedMessage | null(no such message), forbidden?]
async function validation(ctx, ui, { path, wait, label, field, group, cases, settle }) {
  await ui.go(path); await ui.waitText(wait);
  const target = field || inp(label); const g = group || grp(label);
  for (const [value, msg, forbid] of cases) {
    const s = await typed(ui, target, g, value, settle);
    const shown = value.length > 20 ? `${value.length} characters` : `"${value}"`;
    ctx.did(`Typed ${shown} in ${label}`);
    if (msg) ctx.check(`${shown}: "${msg}" shown`, s.includes(msg), s.includes(msg) ? 'shown' : `not shown; messages displayed: ${msgs(s).join(' | ') || 'none'}`);
    else ctx.check(`${shown}: no "${forbid}" message`, !s.includes(forbid), s.includes(forbid) ? 'message shown' : 'no message');
  }
  ctx.say('Form left without saving');
}

export async function runNonDestructive({ ui, api, anon, creds }) {
  // ── Authentication ──
  await tc('TC-AUTH-001', 'ui', async (c) => {
    await ui.login(creds.user, creds.pass);
    c.did('Opened the login page, entered the Admin credentials, clicked Login');
    const url = await ui.url(); const head = await ui.snap('.oxd-topbar-header');
    const name = (head.match(/oxd-userdropdown-name|paragraph[^:]*: (.+)/) || [])[1] || '';
    c.check('Dashboard URL /web/index.php/dashboard/index', url.endsWith('/web/index.php/dashboard/index'), url);
    c.check('User name shown in the header', /paragraph \[ref=[^\]]+\]: \S+/.test(head) || name, name || 'see snapshot');
    c.say(`Landed on ${url.replace(/^https?:\/\/[^/]+/, '')}`);
    c.shots.push({ path: await ui.shot('TC-AUTH-001_admin-logs-in_PASS.png'), label: 'TC-AUTH-001 - Admin logs in - final screen' });
  });
  await tc('TC-AUTH-002', 'ui', async (c) => {
    await ui.logout(); c.did('Opened the user menu and clicked Logout');
    const url = await ui.url(); const s = await ui.snap();
    c.check('Login page shown with the "Login" heading', /heading "Login"/.test(s) && /auth\/login/.test(url), url);
    c.say(`Now on ${url.replace(/^https?:\/\/[^/]+/, '')}`);
    c.shots.push({ path: await ui.shot('TC-AUTH-002_admin-logs-out_PASS.png'), label: 'TC-AUTH-002 - Admin logs out - final screen' });
  });
  await ui.login(creds.user, creds.pass);

  // ── Navigation ──
  await tc('TC-NAV-001', 'ui', async (c) => {
    await ui.go('/dashboard/index'); await ui.waitText('Dashboard');
    const side = await ui.snap('.oxd-sidepanel-body');
    const items = [...side.matchAll(/link "([^"]+)"/g)].map((m) => m[1].trim()).filter(Boolean);
    const want = ['Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info', 'Performance', 'Dashboard', 'Directory', 'Maintenance', 'Claim', 'Buzz'];
    c.did('Read the side panel, clicked Admin');
    c.check('Side panel lists the 12 modules in order', JSON.stringify(items.slice(0, 12)) === JSON.stringify(want), items.join(', '));
    await ui.click('.oxd-sidepanel-body a:has-text("Admin")'); await ui.waitText('System Users');
    const url = await ui.url();
    c.check('Admin opens /admin/viewSystemUsers with "System Users"', url.endsWith('/admin/viewSystemUsers'), url);
    c.say(`Side panel: ${items.join(', ')}`);
  });
  await tc('TC-NAV-002', 'ui', async (c) => {
    const want = {
      'User Management': ['Users'], Job: ['Job Titles', 'Pay Grades', 'Employment Status', 'Job Categories', 'Work Shifts'],
      Organization: ['General Information', 'Locations', 'Structure'], Qualifications: ['Skills', 'Education', 'Licenses', 'Languages', 'Memberships'],
      Configuration: ['Email Configuration', 'Email Subscriptions', 'Localization', 'Language Packages', 'Modules', 'Social Media Authentication', 'Register OAuth Client', 'LDAP Configuration'],
    };
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users');
    for (const [menu, items] of Object.entries(want)) {
      await ui.click(`.oxd-topbar-body-nav-tab:has-text("${menu}")`); await ui.pause(0.8);
      const s = await ui.snap('.oxd-dropdown-menu');
      const got = [...s.matchAll(/(?:menuitem|link) "([^"]+)"/g)].map((m) => m[1].trim());
      c.check(`${menu}: ${items.join(', ')}`, JSON.stringify(got) === JSON.stringify(items), got.join(', '));
      await ui.key('Escape');
    }
    const top = await ui.snap('.oxd-topbar-body-nav');
    c.check('Nationalities and Corporate Branding are direct items', /Nationalities/.test(top) && /Corporate Branding/.test(top));
    c.did('Opened each top-menu dropdown and read its items');
  });
  const PAGES = [
    ['/admin/viewSystemUsers', 'System Users'], ['/admin/viewJobTitleList', 'Job Titles'], ['/admin/viewPayGrades', 'Pay Grades'],
    ['/admin/employmentStatus', 'Employment Status'], ['/admin/jobCategory', 'Job Categories'], ['/admin/workShift', 'Work Shifts'],
    ['/admin/viewOrganizationGeneralInformation', 'General Information'], ['/admin/viewLocations', 'Locations'], ['/admin/viewCompanyStructure', 'Organization Structure'],
    ['/admin/viewSkills', 'Skills'], ['/admin/viewEducation', 'Education'], ['/admin/viewLicenses', 'Licenses'], ['/admin/viewLanguages', 'Languages'],
    ['/admin/membership', 'Memberships'], ['/admin/nationality', 'Nationalities'], ['/admin/addTheme', 'Corporate Branding'],
    ['/admin/listMailConfiguration', 'Email Configuration'], ['/admin/viewEmailNotification', 'Email Subscriptions'], ['/admin/localization', 'Localization'],
    ['/admin/languagePackage', 'Language Packages'], ['/admin/viewModules', 'Module Configuration'], ['/admin/openIdProvider', 'Provider List'],
    ['/admin/registerOAuthClient', 'OAuth Client List'], ['/admin/ldapConfiguration', 'LDAP Configuration'],
  ];
  await tc('TC-NAV-003', 'ui', async (c) => {
    const bad = [];
    for (const [path, heading] of PAGES) {
      await ui.go(path);
      try { await ui.waitText(heading, 30); } catch { bad.push(`${path}: heading "${heading}" not shown within 30 s`); }
    }
    const net = (await ui.call('browser_network_requests', { filter: '/api/v2/admin' })).body;
    const calls = [...net.matchAll(/\[(GET|POST|PUT|DELETE)\] (\S+) => \[(\d+)\]/g)];
    const non200 = calls.filter((m) => !/^2/.test(m[3])).map((m) => `${m[1]} ${m[2].replace(/^.*api\/v2/, '')} ${m[3]}`);
    c.did(`Opened ${PAGES.length} Admin pages and checked their API calls`);
    c.check(`All ${PAGES.length} pages show their heading`, !bad.length, bad.join('; ') || 'all shown');
    c.check('Every /api/v2/admin call returned 2xx', calls.length > 0 && !non200.length, `${calls.length} calls${non200.length ? '; non-2xx: ' + non200.join(', ') : ''}`);
    c.say(`${PAGES.length} pages, ${calls.length} Admin API calls`);
  });

  // ── User Management (read-only) ──
  await tc('TC-ADM-001', 'ui', async (c) => {
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users'); await ui.pause(2);
    const s = await ui.snap(); const api1 = await ui.get('/admin/users?limit=50&offset=0&sortField=u.userName&sortOrder=ASC');
    for (const f of ['Username', 'User Role', 'Employee Name', 'Status']) c.check(`Filter "${f}"`, s.includes(`"${f}"`) || s.includes(`text: ${f}`));
    c.check('Employee Name hint "Type for hints..."', s.includes('Type for hints...'));
    for (const b of ['Reset', 'Search', 'Add']) c.check(`Button "${b}"`, new RegExp(`button "[^"]*${b}"`).test(s));
    for (const h of ['Username', 'User Role', 'Employee Name', 'Status', 'Actions']) c.check(`Column "${h}"`, new RegExp(`columnheader "${h}[^"]*"`).test(s));
    const body = await ui.snap('.oxd-table-body'); const n = rows(body);
    const withBox = (body.match(/- row [\s\S]*?(?=- row |$)/g) || []).filter((r) => /checkbox/.test(r)).length;
    const withTwo = (body.match(/- row [\s\S]*?(?=- row |$)/g) || []).filter((r) => (r.match(/button/g) || []).length >= 2).length;
    // Visibility, not mere DOM presence: a checkbox is "shown" only if it and every ancestor up to the
    // row are rendered and not transparent (the protected row wraps it in an opacity-0 element, F-22).
    const vis = await ui.call('browser_evaluate', { function: '() => { const rows = [...document.querySelectorAll(".oxd-table-body .oxd-table-card")]; const seen = (el, stop) => { for (let e = el; e && e !== stop; e = e.parentElement) { const s = getComputedStyle(e); if (s.visibility === "hidden" || s.display === "none" || Number(s.opacity) === 0) return false; } return true; }; const shown = rows.filter(r => { const w = r.querySelector(".oxd-checkbox-input"); return Boolean(w) && seen(w, r); }); const hidden = rows.filter(r => !shown.includes(r)).map(r => (r.querySelector(".oxd-table-cell:nth-child(2)") || r).innerText.trim().split("\\n")[0]); return JSON.stringify({ rows: rows.length, shown: shown.length, hidden }); }' });
    let v = JSON.parse((vis.body.match(/### Result\s*\n([\s\S]*?)\n###/) || [])[1]); if (typeof v === 'string') v = JSON.parse(v);
    c.check('Every row shows a selection checkbox', v.shown === v.rows, `${v.shown} of ${v.rows} rows show one${v.hidden.length ? `; not shown on: ${v.hidden.join(', ')}` : ''} (${withBox} have one in the DOM)`);
    c.check('Every row has delete and edit icons', withTwo === n, `${withTwo} of ${n} rows`);
    const lab = countLabel(s);
    c.check('"(n) Records Found" equals meta.total', lab === api1.body.meta.total, `label ${lab}, API ${api1.body.meta.total}`);
    c.did('Opened System Users and read filters, buttons, columns, rows and the record label');
    c.say(`Label (${lab}) Records Found, API total ${api1.body.meta.total}, ${n} rows`);
  });
  await tc('TC-ADM-002', 'ui', async (c) => {
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users');
    await ui.type(inp('Username'), 'Admin'); await ui.click('button[type="submit"]'); await ui.pause(2.5);
    const s = await ui.snap(); const body = await ui.snap('.oxd-table-body');
    c.did('Typed "Admin" in Username and clicked Search');
    c.check('"(1) Record Found"', s.includes('(1) Record Found'), (s.match(/\(\d+\) Records? Found|No Records Found/) || ['none'])[0]);
    c.check('One row: Username Admin, role Admin', rows(body) === 1 && /cell "Admin"[\s\S]*cell "Admin"/.test(body), `${rows(body)} row(s)`);
  });
  await tc('TC-ADM-003', 'ui', async (c) => {
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users');
    await ui.type(inp('Username'), 'Adm'); await ui.click('button[type="submit"]'); await ui.pause(2.5);
    const s = await ui.snap(); const body = await ui.snap('.oxd-table-body');
    c.did('Typed "Adm" in Username and clicked Search');
    c.check('"No Records Found" shown', s.includes('No Records Found'));
    c.check('No rows listed', rows(body) === 0, `${rows(body)} rows`);
  });
  await tc('TC-ADM-004', 'ui', async (c) => {
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users');
    await choose(ui, 'User Role', 'ESS');
    await ui.click('button[type="submit"]'); await ui.pause(2.5);
    const s = await ui.snap(); const body = await ui.snap('.oxd-table-body'); const api2 = await ui.get('/admin/users?limit=50&offset=0&userRoleId=2');
    const n = rows(body); const ess = (body.match(/- row [\s\S]*?(?=- row |$)/g) || []).filter((r) => /cell "ESS"/.test(r)).length;
    c.did('Selected User Role ESS and clicked Search');
    c.check('Every listed row shows role ESS', n > 0 && ess === n, `${ess} of ${n}`);
    c.check('Count equals the API total for userRoleId=2', countLabel(s) === api2.body.meta.total, `label ${countLabel(s)}, API ${api2.body.meta.total}`);
  });
  await tc('TC-ADM-005', 'ui', async (c) => {
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users');
    await choose(ui, 'Status', 'Disabled');
    await ui.click('button[type="submit"]'); await ui.pause(2.5);
    const s = await ui.snap(); const body = await ui.snap('.oxd-table-body'); const n = rows(body);
    const dis = (body.match(/- row [\s\S]*?(?=- row |$)/g) || []).filter((r) => /cell "Disabled"/.test(r)).length;
    c.did('Selected Status Disabled and clicked Search');
    c.check('Only Disabled rows, or "No Records Found"', n === 0 ? s.includes('No Records Found') : dis === n, n === 0 ? 'no disabled users' : `${dis} of ${n}`);
  });
  await tc('TC-ADM-006', 'ui', async (c) => {
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users'); await ui.pause(1.5);
    const before = countLabel(await ui.snap());
    await ui.type(inp('Username'), 'Admin');
    await choose(ui, 'Status', 'Enabled');
    await ui.click('button[type="submit"]'); await ui.pause(2);
    await ui.click('button:has-text("Reset")'); await ui.pause(2.5);
    const s = await ui.snap(); const g = await ui.snap(grp('Username')); const st = await ui.snap(grp('Status'));
    c.did('Filled Username and Status, searched, then clicked Reset');
    c.check('Username filter empty', !/textbox[^\n]*: Admin/.test(g), g.slice(0, 80));
    c.check('Status back to "-- Select --"', st.includes('-- Select --'));
    c.check('Full list restored', countLabel(s) === before, `before ${before}, after ${countLabel(s)}`);
  });
  await tc('TC-ADM-008', 'ui', async (c) => {
    const users = await ui.get('/admin/users?limit=50&offset=0');
    const hit = (users.body.data || []).find((u) => /[<>]/.test(`${u.employee?.firstName} ${u.employee?.lastName}`));
    c.did('Looked for a user whose employee name contains HTML-like text');
    if (!hit) throw new Error('No test data: no user with an HTML-like employee name exists at run time (visitor data; creating one is not in the approved plan)');
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users');
    const s = await ui.snap('.oxd-table-body');
    c.check('Name shown literally as text', s.includes(hit.employee.firstName.slice(0, 10)));
  });

  // ── User Management (typing only) ──
  await tc('TC-ADM-007', 'ui', async (c) => {
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users');
    await ui.click(sel('User Role')); const f = opts(await ui.snap('.oxd-select-dropdown')); await ui.key('Escape');
    await ui.go('/admin/saveSystemUser'); await ui.waitText('Add User');
    await ui.click(sel('User Role')); const a = opts(await ui.snap('.oxd-select-dropdown')); await ui.key('Escape');
    c.did('Opened the User Role dropdown on the filter and on Add User');
    c.check('Filter offers only Admin and ESS', JSON.stringify(f) === '["Admin","ESS"]', f.join(', '));
    c.check('Add User offers only Admin and ESS', JSON.stringify(a) === '["Admin","ESS"]', a.join(', '));
  });
  await tc('TC-ADM-009', 'ui', async (c) => {
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users');
    await ui.click('button:has-text("Add")'); await ui.waitText('Add User');
    const url = await ui.url(); const s = await ui.snap('form');
    c.check('URL /admin/saveSystemUser', url.endsWith('/admin/saveSystemUser'), url);
    for (const f of ['User Role', 'Employee Name', 'Status', 'Username', 'Password', 'Confirm Password']) c.check(`Field ${f}*`, s.includes(`${f}*`) || s.includes(`text: ${f}`));
    c.check('Buttons Cancel and Save', /button "Cancel"/.test(s) && /button "Save"/.test(s));
    await ui.click('button:has-text("Cancel")'); await ui.waitText('System Users');
    c.check('Cancel returns to System Users', (await ui.url()).endsWith('/admin/viewSystemUsers'));
    c.did('Clicked Add, read the form, clicked Cancel');
  });
  const AU = { path: '/admin/saveSystemUser', wait: 'Add User' };
  const PW = { ...AU, label: 'Password', field: 'input[type="password"] >> nth=0', group: '.user-password-row' };
  await tc('TC-ADM-010', 'ui', (c) => validation(c, ui, { ...AU, label: 'Username', cases: [['abcd', 'Should be at least 5 characters'], ['qaaib', null, 'Should be at least']] }));
  await tc('TC-ADM-011', 'ui', (c) => validation(c, ui, { ...AU, label: 'Username', cases: [['qaai' + 'b'.repeat(36), null, 'Should not exceed'], ['qaai' + 'b'.repeat(37), 'Should not exceed 40 characters']] }));
  await tc('TC-ADM-013', 'ui', (c) => validation(c, ui, { ...AU, label: 'Username', settle: 4, cases: [['Admin', 'Already exists'], ['admin', 'Already exists']] }));
  await tc('TC-ADM-015', 'ui', (c) => validation(c, ui, { ...PW, cases: [['Abcde1', 'Should have at least 7 characters'], ['Abcdef1', null, 'Should have at least']] }));
  await tc('TC-ADM-016', 'ui', (c) => validation(c, ui, { ...PW, cases: [['abcdefgh', 'Your password must contain minimum 1 number']] }));
  await tc('TC-ADM-017', 'ui', (c) => validation(c, ui, { ...PW, cases: [['Abc def1!x', 'Your password should not contain spaces']] }));
  await tc('TC-ADM-018', 'ui', (c) => validation(c, ui, { ...PW, cases: [['Aa1!' + 'x'.repeat(60), null, 'Should not exceed'], ['Aa1!' + 'x'.repeat(61), 'Should not exceed 64 characters']] }));
  await tc('TC-ADM-019', 'ui', async (c) => {
    await ui.go(AU.path); await ui.waitText(AU.wait);
    await ui.type('input[type="password"] >> nth=0', 'Qa_Ai_Strong#2026'); await ui.type('input[type="password"] >> nth=1', 'Qa_Ai_Strong#2027');
    await ui.key('Tab'); await ui.pause(1.5); const s = await ui.snap('.user-password-row');
    c.did('Typed a password and a different confirmation');
    c.check('"Passwords do not match" under Confirm Password', s.includes('Passwords do not match'));
  });
  await tc('TC-ADM-022', 'ui', (c) => validation(c, ui, { ...AU, label: 'Employee Name', settle: 3, cases: [['zzqqxxnomatch', 'Invalid']] }));

  // ── Empty Save (cannot create data) ──
  await tc('TC-ADM-023', 'ui', async (c) => {
    await ui.go(AU.path); await ui.waitText(AU.wait);
    await ui.click('button[type="submit"]'); await ui.pause(2);
    const s = await ui.snap('form'); const req = (s.match(/Required/g) || []).length;
    c.did('Clicked Save on the empty Add User form');
    c.check('Form stays open', (await ui.url()).endsWith('/admin/saveSystemUser'));
    c.check('"Required" under all six fields', req >= 6, `${req} "Required" messages`);
  });
  await tc('TC-ADM-110', 'ui', async (c) => {
    const forms = [['/admin/saveJobTitle', 'Add Job Title', 'Job Title'], ['/admin/payGrade', 'Add Pay Grade', 'Pay Grade'], ['/admin/saveEmploymentStatus', 'Add Employment Status', 'Employment Status'],
      ['/admin/saveJobCategory', 'Add Job Category', 'Job Category'], ['/admin/saveWorkShifts', 'Add Work Shift', 'Work Shift'], ['/admin/saveLocation', 'Add Location', 'Location'],
      ['/admin/saveSkills', 'Add Skill', 'Skill'], ['/admin/saveEducation', 'Add Education', 'Education'], ['/admin/saveLicenses', 'Add License', 'License'],
      ['/admin/saveLanguages', 'Add Language', 'Language'], ['/admin/saveMemberships', 'Add Membership', 'Membership'], ['/admin/saveNationality', 'Add Nationality', 'Nationality']];
    for (const [path, wait, name] of forms) {
      await ui.go(path); await ui.waitText(wait);
      await ui.click('button[type="submit"]'); await ui.pause(1.5);
      const s = await ui.snap('form'); const stay = (await ui.url()).endsWith(path);
      c.check(`${name}: blocked with "Required"`, stay && s.includes('Required'), `${stay ? 'stayed' : 'navigated away'}; ${(s.match(/Required/g) || []).length} Required`);
    }
    c.did('Clicked Save on twelve empty Add forms');
  });

  // ── Job ──
  const jt = await ui.get('/admin/job-titles?limit=50'); const jtNames = jt.body.data.map((x) => x.title);
  await tc('TC-ADM-040', 'ui', async (c) => {
    await ui.go('/admin/viewJobTitleList'); await ui.waitText('Job Titles'); await ui.pause(1.5);
    const s = await ui.snap();
    for (const h of ['Job Titles', 'Job Description', 'Actions']) c.check(`Column "${h}"`, new RegExp(`columnheader "${h}[^"]*"`).test(s));
    const desc = await ui.get('/admin/job-titles?limit=50&sortField=jt.jobTitleName&sortOrder=DESC');
    await ui.click('.oxd-table-header-sort'); await ui.click('.oxd-table-header-sort-dropdown-item:has-text("Descending")'); await ui.pause(2);
    const first = firstText(await ui.snap('.oxd-table-body'));
    c.check('Descending puts the API\'s last title first', first === dec(desc.body.data[0].title), `first row "${first}", API DESC first "${desc.body.data[0].title}"`);
    await ui.click('.oxd-table-header-sort'); await ui.click('.oxd-table-header-sort-dropdown-item:has-text("Ascending")'); await ui.pause(2);
    const firstA = firstText(await ui.snap('.oxd-table-body'));
    const asc = await ui.get('/admin/job-titles?limit=50&sortField=jt.jobTitleName&sortOrder=ASC');
    c.check('Ascending puts the API\'s first title first', firstA === dec(asc.body.data[0].title), `first row "${firstA}", API ASC first "${asc.body.data[0].title}"`);
    c.did('Read the columns, sorted Job Titles descending then ascending');
  });
  const JT = { path: '/admin/saveJobTitle', wait: 'Add Job Title' };
  await tc('TC-ADM-042', 'ui', (c) => validation(c, ui, { ...JT, label: 'Job Title', cases: [['Q'.repeat(100), null, 'Should not exceed'], ['Q'.repeat(101), 'Should not exceed 100 characters']] }));
  await tc('TC-ADM-043', 'ui', async (c) => {
    await ui.go(JT.path); await ui.waitText(JT.wait);
    for (const f of ['Job Description', 'Note']) {
      const s = await typed(ui, area(f), grp(f), 'Q'.repeat(401)); c.did(`Typed 401 characters in ${f}`);
      c.check(`${f}: "Should not exceed 400 characters"`, s.includes('Should not exceed 400 characters'));
    }
  });
  await tc('TC-ADM-044', 'ui', (c) => validation(c, ui, { ...JT, label: 'Job Title', settle: 4, cases: [[plain(jt.body.data, 'title'), 'Already exists']] }));
  const es = await ui.get('/admin/employment-statuses?limit=50'); const jc = await ui.get('/admin/job-categories?limit=50'); const ws = await ui.get('/admin/work-shifts?limit=50');
  await tc('TC-ADM-061', 'ui', (c) => validation(c, ui, { path: '/admin/saveEmploymentStatus', wait: 'Add Employment Status', label: 'Name', cases: [['Q'.repeat(50), null, 'Should not exceed'], ['Q'.repeat(51), 'Should not exceed 50 characters']] }));
  await tc('TC-ADM-062', 'ui', (c) => validation(c, ui, { path: '/admin/saveEmploymentStatus', wait: 'Add Employment Status', label: 'Name', settle: 4, cases: [[plain(es.body.data), 'Already exists']] }));
  await tc('TC-ADM-064', 'ui', (c) => validation(c, ui, { path: '/admin/saveJobCategory', wait: 'Add Job Category', label: 'Name', cases: [['Q'.repeat(50), null, 'Should not exceed'], ['Q'.repeat(51), 'Should not exceed 50 characters']] }));
  await tc('TC-ADM-065', 'ui', (c) => validation(c, ui, { path: '/admin/saveJobCategory', wait: 'Add Job Category', label: 'Name', settle: 4, cases: [[plain(jc.body.data), 'Already exists']] }));
  await tc('TC-ADM-067', 'ui', (c) => validation(c, ui, { path: '/admin/saveWorkShifts', wait: 'Add Work Shift', label: 'Shift Name', cases: [['Q'.repeat(50), null, 'Should not exceed'], ['Q'.repeat(51), 'Should not exceed 50 characters']] }));
  await tc('TC-ADM-068', 'ui', (c) => validation(c, ui, { path: '/admin/saveWorkShifts', wait: 'Add Work Shift', label: 'Shift Name', settle: 4, cases: [[plain(ws.body.data), 'Already exists']] }));

  // ── Organization ──
  await tc('TC-ADM-070', 'ui', async (c) => {
    await ui.go('/admin/viewOrganizationGeneralInformation'); await ui.waitText('General Information'); await ui.pause(2);
    const s = await ui.snap();
    for (const f of ['Organization Name', 'Number of Employees', 'Registration Number', 'Tax ID', 'Phone', 'Fax', 'Email', 'Address Street 1', 'Address Street 2', 'City', 'State/Province', 'Zip/Postal Code', 'Country', 'Notes']) c.check(`Field "${f}"`, s.includes(f));
    const disabled = (s.match(/textbox[^\n]*\[disabled\]/g) || []).length;
    c.check('Fields cannot be typed in until Edit is on', disabled >= 10 && /checkbox "Edit"(?! \[checked\])/.test(s), `${disabled} disabled textboxes; Edit switch off`);
    c.did('Opened General Information and read the fields (Edit switch not touched)');
  });
  const loc = await ui.get('/admin/locations?limit=50');
  await tc('TC-ADM-074', 'ui', async (c) => {
    const L0 = loc.body.data.find((x) => /^[A-Za-z][A-Za-z ,.&'-]{2,40}$/.test(x.name) && x.city) || loc.body.data.find((x) => /^[A-Za-z][A-Za-z ,.&'-]{2,40}$/.test(x.name));
    if (!L0) throw new Error('Blocked (no data): no location with a plain name exists');
    L0.countryName = L0.country?.countryName; L0.countryCode = L0.country?.countryCode;
    c.did(`Filtered by name, city and country of "${L0.name}"`);
    for (const [label, value, field] of [['Name', L0.name, 'name'], ['City', L0.city, 'city']]) {
      await ui.go('/admin/viewLocations'); await ui.waitText('Locations');
      if (!value) { c.check(`${label} filter`, true, `location has no ${label}; skipped`); continue; }
      await ui.type(inp(label), value); await ui.click('button[type="submit"]'); await ui.pause(2.5);
      const b = await ui.snap('.oxd-table-body'); const api1 = await ui.get(`/admin/locations?limit=50&${field}=${encodeURIComponent(value)}`);
      c.check(`${label} filter lists the matching locations`, rows(b) === api1.body.meta.total && b.includes(L0.name), `${rows(b)} rows, API ${api1.body.meta.total}`);
    }
    await ui.go('/admin/viewLocations'); await ui.waitText('Locations');
    await choose(ui, 'Country', L0.countryName);
    await ui.click('button[type="submit"]'); await ui.pause(2.5);
    const b = await ui.snap('.oxd-table-body'); const api3 = await ui.get(`/admin/locations?limit=50&countryCode=${L0.countryCode}`);
    c.check('Country filter lists the matching locations', rows(b) === api3.body.meta.total && b.includes(L0.name), `${rows(b)} rows, API ${api3.body.meta.total}`);
  });
  await tc('TC-ADM-075', 'ui', (c) => validation(c, ui, { path: '/admin/saveLocation', wait: 'Add Location', label: 'Name', cases: [['Q'.repeat(100), null, 'Should not exceed'], ['Q'.repeat(101), 'Should not exceed 100 characters']] }));
  await tc('TC-ADM-076', 'ui', (c) => validation(c, ui, { path: '/admin/saveLocation', wait: 'Add Location', label: 'Zip/Postal Code', cases: [['1'.repeat(30), null, 'Should not exceed'], ['1'.repeat(31), 'Should not exceed 30 characters']] }));
  await tc('TC-ADM-077', 'ui', (c) => validation(c, ui, { path: '/admin/saveLocation', wait: 'Add Location', label: 'Phone', cases: [['abc-phone', 'Allows numbers and only + - / ( )'], ['+1 (555) 010-2030', null, 'Allows numbers']] }));
  const su = await ui.get('/admin/subunits'); const units = flatten(Array.isArray(su.body.data) ? su.body.data : [su.body.data]);
  await tc('TC-ADM-080', 'ui', async (c) => {
    await ui.go('/admin/viewCompanyStructure'); await ui.waitText('Organization Structure'); await ui.pause(2);
    for (let i = 0; i < 30; i++) { const r = await ui.call('browser_click', { element: 'expand a collapsed unit', target: '.oxd-tree-node-toggle:has(.bi-chevron-down) button >> nth=0' }, { soft: true }); if (r.err) break; await ui.pause(0.7); }
    c.did('Expanded every collapsed unit in the tree (display only)');
    const s = await ui.snap(); const names = units.map((u) => dec(u.name));
    const missing = names.filter((n) => !s.includes(n));
    c.check('Heading "Organization Structure"', /heading "Organization Structure"/.test(s));
    c.check('Root "OrangeHRM"', s.includes('OrangeHRM'));
    c.check('Same unit names as the API', !missing.length, `${names.length} API units${missing.length ? '; missing: ' + missing.join(', ') : ''}`);
    c.did('Opened Structure and compared the tree with GET /admin/subunits');
  });
  await tc('TC-ADM-082', 'ui', async (c) => {
    await ui.go('/admin/viewCompanyStructure'); await ui.waitText('Organization Structure');
    await ui.click('.oxd-switch-input'); await ui.pause(1); await ui.click('.org-structure-card button:has-text("Add") >> nth=0').catch(async () => ui.click('button:has-text("Add") >> nth=0'));
    await ui.waitText('Add Organization Unit');
    const D = '.oxd-dialog-sheet';
    for (const [f, n, max] of [['Unit Id', 101, 100], ['Name', 101, 100], ['Description', 401, 400]]) {
      const target = f === 'Description' ? `${D} ${area(f)}` : `${D} ${inp(f)}`;
      await ui.type(target, 'Q'.repeat(n)); await ui.key('Tab'); await ui.pause(1);
      const s = await ui.snap(`${D} ${grp(f)}`);
      c.check(`${f}: "Should not exceed ${max} characters"`, s.includes(`Should not exceed ${max} characters`));
    }
    await ui.click(`${D} button:has-text("Cancel")`); await ui.pause(1); await ui.click('.oxd-switch-input');
    c.did('Edit on, opened Add under the root, typed over-limit values, cancelled, Edit off');
  });
  await tc('TC-ADM-083', 'ui', async (c) => {
    const existing = units.find((u) => u.id !== 1 && /^[A-Za-z][A-Za-z &'-]{2,40}$/.test(u.name))?.name;
    await ui.go('/admin/viewCompanyStructure'); await ui.waitText('Organization Structure');
    await ui.click('.oxd-switch-input'); await ui.pause(1); await ui.click('button:has-text("Add") >> nth=0');
    await ui.waitText('Add Organization Unit');
    const D = '.oxd-dialog-sheet';
    await ui.type(`${D} ${inp('Name')}`, existing); await ui.key('Tab'); await ui.pause(3.5);
    const s = await ui.snap(`${D} ${grp('Name')}`);
    c.check(`"${existing}": "Already exists"`, s.includes('Already exists'), s.includes('Already exists') ? 'shown' : `not shown; message displayed: ${msgs(s).join(' | ') || 'none'}`);
    await ui.click(`${D} button:has-text("Cancel")`); await ui.pause(1); await ui.click('.oxd-switch-input');
    c.did(`Typed the existing unit name "${existing}" in the Add dialog, cancelled`);
  });

  // ── Qualifications, Nationalities ──
  const sk = await ui.get('/admin/skills?limit=50'), ed = await ui.get('/admin/educations?limit=50'), la = await ui.get('/admin/languages?limit=50'), me = await ui.get('/admin/memberships?limit=50'), na = await ui.get('/admin/nationalities?limit=200');
  await tc('TC-ADM-091', 'ui', async (c) => {
    await validation(c, ui, { path: '/admin/saveSkills', wait: 'Add Skill', label: 'Name', cases: [['Q'.repeat(120), null, 'Should not exceed'], ['Q'.repeat(121), 'Should not exceed 120 characters']] });
    const s = await typed(ui, area('Description'), grp('Description'), 'Q'.repeat(401)); c.did('Typed 401 characters in Description');
    c.check('Description 401: "Should not exceed 400 characters"', s.includes('Should not exceed 400 characters'));
  });
  await tc('TC-ADM-092', 'ui', (c) => validation(c, ui, { path: '/admin/saveSkills', wait: 'Add Skill', label: 'Name', settle: 4, cases: [[plain(sk.body.data), 'Already exists']] }));
  await tc('TC-ADM-094', 'ui', (c) => validation(c, ui, { path: '/admin/saveEducation', wait: 'Add Education', label: 'Level', cases: [['Q'.repeat(100), null, 'Should not exceed'], ['Q'.repeat(101), 'Should not exceed 100 characters']] }));
  await tc('TC-ADM-095', 'ui', (c) => validation(c, ui, { path: '/admin/saveEducation', wait: 'Add Education', label: 'Level', settle: 4, cases: [[plain(ed.body.data), 'Already exists']] }));
  await tc('TC-ADM-097', 'ui', (c) => validation(c, ui, { path: '/admin/saveLicenses', wait: 'Add License', label: 'Name', cases: [['Q'.repeat(100), null, 'Should not exceed'], ['Q'.repeat(101), 'Should not exceed 100 characters']] }));
  await tc('TC-ADM-100', 'ui', (c) => validation(c, ui, { path: '/admin/saveLanguages', wait: 'Add Language', label: 'Name', cases: [['Q'.repeat(120), null, 'Should not exceed'], ['Q'.repeat(121), 'Should not exceed 120 characters']] }));
  await tc('TC-ADM-101', 'ui', (c) => validation(c, ui, { path: '/admin/saveLanguages', wait: 'Add Language', label: 'Name', settle: 4, cases: [[plain(la.body.data), 'Already exists']] }));
  await tc('TC-ADM-104', 'ui', (c) => validation(c, ui, { path: '/admin/saveMemberships', wait: 'Add Membership', label: 'Name', settle: 4, cases: [[plain(me.body.data), 'Already exists']] }));
  await tc('TC-ADM-106', 'ui', async (c) => {
    await ui.go('/admin/nationality'); await ui.waitText('Nationalities'); await ui.pause(2);
    const s = await ui.snap(); const n = countLabel(s); const total = na.body.meta.total;
    c.check('"(n) Records Found" equals meta.total', n === total, `label ${n}, API ${total}`);
    const pages = Math.ceil(total / 50); const pageBtns = [...s.matchAll(/button "(\d+)"/g)].map((m) => Number(m[1]));
    c.check('Pager shows the pages', Math.max(...pageBtns, 1) === pages, `pager up to ${Math.max(...pageBtns, 1)}, expected ${pages}`);
    await ui.click(`.oxd-pagination-page-item:text-is("${pages}")`); await ui.pause(2.5);
    const last = rows(await ui.snap('.oxd-table-body')); const expectLast = total - (pages - 1) * 50;
    c.check('Last page holds the remaining records', last === expectLast, `${last} rows, expected ${expectLast}`);
    c.did('Read the record label and pager, opened the last page');
  });
  await tc('TC-ADM-108', 'ui', (c) => validation(c, ui, { path: '/admin/saveNationality', wait: 'Add Nationality', label: 'Name', cases: [['Q'.repeat(100), null, 'Should not exceed'], ['Q'.repeat(101), 'Should not exceed 100 characters']] }));
  await tc('TC-ADM-109', 'ui', (c) => validation(c, ui, { path: '/admin/saveNationality', wait: 'Add Nationality', label: 'Name', settle: 4, cases: [[plain(na.body.data), 'Already exists']] }));

  // ── Configuration (read-only views) ──
  await tc('TC-ADM-120', 'ui', async (c) => {
    const th = await ui.get('/admin/theme'); const v = th.body.data.variables || {};
    const hex2rgb = (h) => { const x = String(h).replace('#', ''); return `rgb(${parseInt(x.slice(0, 2), 16)}, ${parseInt(x.slice(2, 4), 16)}, ${parseInt(x.slice(4, 6), 16)})`; };
    await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users');
    const r = await ui.call('browser_evaluate', { function: '() => getComputedStyle(document.querySelector(".oxd-topbar-header") || document.body).backgroundImage' });
    const bg = (r.body.match(/### Result\s*\n([\s\S]*?)\n###/) || [])[1] || r.body;
    const a = hex2rgb(v.primaryGradientStartColor), b = hex2rgb(v.primaryGradientEndColor);
    c.check('Header gradient uses the theme\'s two gradient colours', bg.includes(a) && bg.includes(b), `theme ${v.primaryGradientStartColor} → ${v.primaryGradientEndColor}; header ${bg.slice(0, 90)}`);
    c.did('Read GET /admin/theme and the header\'s computed background');
    c.shots.push({ path: await ui.shot('TC-ADM-120_header-uses-theme-colours_PASS.png'), label: 'TC-ADM-120 - header colours - final screen' });
  });
  await tc('TC-ADM-124', 'ui', async (c) => {
    const api1 = await ui.get('/admin/email-subscriptions'); await ui.go('/admin/viewEmailNotification'); await ui.waitText('Email Subscriptions'); await ui.pause(2);
    const s = await ui.snap('.oxd-table-body'); const names = api1.body.data.map((x) => x.name);
    c.check('Five notification types listed', rows(s) === 5 && names.length === 5, `${rows(s)} rows, API ${names.length}`);
    c.check('Every API type is on the page', names.every((n) => s.includes(n)), names.join(', '));
    c.did('Compared the Email Subscriptions page with GET /admin/email-subscriptions');
  });
  await tc('TC-ADM-125', 'ui', async (c) => {
    const lc = await ui.get('/admin/localization'); const fmt = lc.body.data.dateFormat;
    const ph = fmt.replace('Y', 'yyyy').replace('m', 'mm').replace('d', 'dd');
    const emp = (await ui.get('/pim/employees?limit=50&includeEmployees=onlyCurrent')).body.data.find((e) => e.empNumber !== 7);
    await ui.go(`/pim/viewJobDetails/empNumber/${emp.empNumber}`); await ui.waitText('Job Details'); await ui.pause(2);
    const j = await ui.snap(grp('Joined Date'));
    await ui.go('/leave/viewLeaveList'); await ui.waitText('Leave List'); await ui.pause(2);
    const l = await ui.snap(grp('From Date'));
    c.check(`Joined Date placeholder "${ph}"`, j.includes(ph), (j.match(/textbox "([^"]*)"/) || [])[1]);
    c.check(`Leave From Date placeholder "${ph}"`, l.includes(ph), (l.match(/textbox "([^"]*)"/) || [])[1]);
    c.did(`Read dateFormat "${fmt}"; opened an existing employee's Job tab (no save) and Leave List`);
  });
  await tc('TC-ADM-127', 'ui', async (c) => {
    await ui.go('/admin/languagePackage'); await ui.waitText('Language Packages'); await ui.pause(2);
    const net = (await ui.call('browser_network_requests', { filter: '/api/v2/admin/i18n' })).body;
    const url = (net.match(/\[GET\] \S+?(\/api\/v2(\/admin\/i18n\/languages\S*)) => \[200\]/) || [])[2];
    const api1 = await ui.get(url.replace(/^\/api\/v2/, '')); const s = await ui.snap();
    c.check('Packages listed equal the API', countLabel(s) === api1.body.meta.total, `label ${countLabel(s)}, API ${api1.body.meta.total}`);
    c.did('Compared Language Packages with the page\'s own API call');
  });
  await tc('TC-ADM-129', 'ui', async (c) => {
    const m = (await ui.get('/admin/modules')).body.data; await ui.go('/admin/viewModules'); await ui.waitText('Module Configuration'); await ui.pause(2);
    const s = await ui.snap('form'); const keys = ['leave', 'time', 'recruitment', 'performance', 'maintenance', 'mobile', 'directory', 'claim', 'buzz'];
    for (const k of ['Leave', 'Time', 'Recruitment', 'Performance', 'Maintenance', 'Mobile', 'Directory', 'Claim', 'Buzz']) c.check(`Toggle "${k}"`, s.includes(k));
    const checked = (s.match(/checkbox[^\n]*\[checked\]/g) || []).length; const on = Object.values(m).filter(Boolean).length; const locked = (s.match(/checkbox[^\n]*\[disabled\]/g) || []).length;
    c.check('Switch states match the API', checked === on, `${checked} switches on in UI (${locked} locked: Admin and PIM), ${on} modules true in API`);
    c.did('Compared Module Configuration with GET /admin/modules (no toggle touched)');
  });
  await tc('TC-ADM-132', 'ui', async (c) => {
    await ui.go('/admin/registerOAuthClient'); await ui.waitText('OAuth Client List'); await ui.pause(2);
    const s = await ui.snap();
    for (const h of ['Name', 'Redirect URI', 'Status']) c.check(`Column "${h}"`, new RegExp(`columnheader "${h}[^"]*"`).test(s));
    const oc = ((await ui.get('/admin/oauth-clients?limit=50')).body.data || []).find((x) => x.clientId === 'orangehrm_mobile_app');
    c.check('Client "orangehrm_mobile_app" listed', oc && s.includes(dec(oc.name)), oc ? `listed by its name "${dec(oc.name)}" (client id orangehrm_mobile_app per API; the expected result quotes the id)` : 'client id not returned by the API');
    c.did('Opened Register OAuth Client and read the list');
  });
  await tc('TC-ADM-134', 'ui', async (c) => {
    const api1 = await ui.get('/auth/openid-providers?limit=50'); await ui.go('/admin/openIdProvider'); await ui.waitText('Provider List'); await ui.pause(2);
    const s = await ui.snap();
    c.check('Heading "Provider List"', /heading "Provider List"/.test(s));
    c.check(api1.body.meta.total === 0 ? '"No Records Found" when none exist' : 'Providers listed', api1.body.meta.total === 0 ? s.includes('No Records Found') : countLabel(s) === api1.body.meta.total, `API total ${api1.body.meta.total}`);
    c.did('Opened Social Media Authentication');
  });

  // ── Dependencies (read-only, other modules only for Admin data) ──
  const emp = (await ui.get('/pim/employees?limit=50&includeEmployees=onlyCurrent')).body.data.find((e) => e.empNumber !== 7);
  const optionsAt = async (path, wait, label, opener) => {
    await ui.go(path); await ui.waitText(wait); await ui.pause(2);
    if (opener) { await ui.click(opener); await ui.pause(1.5); }
    await ui.click(sel(label)); await ui.pause(1);
    const o = opts(await ui.snap('.oxd-select-dropdown')); await ui.key('Escape'); return o;
  };
  await tc('TC-ADM-140', 'ui', async (c) => {
    const api1 = (await ui.get('/admin/job-titles?limit=200')).body.data.map((x) => x.title);
    const places = [['PIM list filter', '/pim/viewEmployeeList', 'Employee Information'], [`Job tab (employee ${emp.empNumber})`, `/pim/viewJobDetails/empNumber/${emp.empNumber}`, 'Job Details'],
      ['Recruitment Add Vacancy', '/recruitment/addJobVacancy', 'Add Vacancy'], ['Performance Add KPI', '/performance/saveKpi', 'Add Key Performance Indicator'], ['Directory filter', '/directory/viewDirectory', 'Directory']];
    for (const [name, path, wait] of places) { const o = await optionsAt(path, wait, 'Job Title'); const r = sameSet(o, api1); c.check(`${name} offers exactly the Admin job titles`, r.ok, r.detail); }
    c.did('Opened the Job Title dropdown in five places (nothing saved)');
  });
  await tc('TC-ADM-141', 'ui', async (c) => {
    const st = (await ui.get('/admin/employment-statuses?limit=200')).body.data.map((x) => x.name);
    const ct = (await ui.get('/admin/job-categories?limit=200')).body.data.map((x) => x.name);
    const lo = (await ui.get('/admin/locations?limit=200')).body.data.map((x) => x.name);
    const sus = flatten((await ui.get('/admin/subunits')).body.data);
    const all = sus.map((u) => u.name), noRoot = sus.filter((u) => u.id !== 1).map((u) => u.name);
    const J = [`/pim/viewJobDetails/empNumber/${emp.empNumber}`, 'Job Details'];
    for (const [where, path, wait, label, want] of [
      ['PIM list Employment Status', '/pim/viewEmployeeList', 'Employee Information', 'Employment Status', st], ['Job tab Employment Status', ...J, 'Employment Status', st],
      ['Job tab Job Category', ...J, 'Job Category', ct], ['PIM list Sub Unit (with root)', '/pim/viewEmployeeList', 'Employee Information', 'Sub Unit', all],
      ['Job tab Sub Unit (without root)', ...J, 'Sub Unit', noRoot], ['Leave List Sub Unit (without root)', '/leave/viewLeaveList', 'Leave List', 'Sub Unit', noRoot],
      ['Job tab Location', ...J, 'Location', lo], ['Directory Location', '/directory/viewDirectory', 'Directory', 'Location', lo]]) {
      const o = await optionsAt(path, wait, label); const r = sameSet(o, want); c.check(`${where} matches Admin`, r.ok, r.detail);
    }
    c.did('Opened eight dropdowns in PIM, Directory and Leave (nothing saved)');
  });
  await tc('TC-ADM-142', 'ui', async (c) => {
    const pg = (await ui.get('/admin/pay-grades?limit=200')).body.data.map((x) => x.name);
    const skl = (await ui.get('/admin/skills?limit=200')).body.data.map((x) => x.name);
    const mem = (await ui.get('/admin/memberships?limit=200')).body.data.map((x) => x.name);
    const nat = (await ui.get('/admin/nationalities?limit=300')).body.data.map((x) => x.name);
    const has = ((await ui.get(`/pim/employees/${emp.empNumber}/skills?limit=50`)).body.data || []).map((x) => x.skill?.name);
    const r1 = sameSet(await optionsAt(`/pim/viewSalaryList/empNumber/${emp.empNumber}`, 'Assigned Salary Components', 'Pay Grade', '.orangehrm-action-header:has(h6:text-is("Assigned Salary Components")) button'), pg);
    c.check('Salary Pay Grade matches Admin pay grades', r1.ok, r1.detail);
    const r2 = sameSet(await optionsAt(`/pim/viewQualifications/empNumber/${emp.empNumber}`, 'Qualifications', 'Skill', '.orangehrm-action-header:has(h6:text-is("Skills")) button'), skl.filter((x) => !has.includes(x)));
    c.check('Skills = Admin skills minus the employee\'s own', r2.ok, r2.detail);
    const r3 = sameSet(await optionsAt(`/pim/viewMemberships/empNumber/${emp.empNumber}`, 'Assigned Memberships', 'Membership', '.orangehrm-action-header:has(h6:text-is("Assigned Memberships")) button'), mem);
    c.check('Memberships match Admin memberships', r3.ok, r3.detail);
    const r4 = sameSet(await optionsAt(`/pim/viewPersonalDetails/empNumber/${emp.empNumber}`, 'Personal Details', 'Nationality'), nat);
    c.check('Nationality matches Admin nationalities', r4.ok, r4.detail);
    c.did(`Opened the Add forms on employee ${emp.empNumber} and read the dropdowns (nothing saved)`);
  });
  await tc('TC-ADM-146', 'ui', async (c) => {
    await ui.go('/pim/addEmployee'); await ui.waitText('Add Employee');
    await ui.click('.oxd-switch-input'); await ui.pause(1);
    const s = await typed(ui, inp('Username'), grp('Username'), 'Admin', 4);
    c.check('"Username already exists"', s.includes('Username already exists'));
    await ui.click('button:has-text("Cancel")');
    c.did('PIM Add Employee: switched Create Login Details on, typed "Admin", cancelled');
  });

  // ── API (HTTP client; GET only) ──
  const EP = ['/admin/users', '/admin/job-titles', '/admin/pay-grades', '/admin/employment-statuses', '/admin/job-categories', '/admin/work-shifts', '/admin/organization',
    '/admin/locations', '/admin/subunits', '/admin/skills', '/admin/educations', '/admin/licenses', '/admin/languages', '/admin/memberships', '/admin/nationalities',
    '/admin/email-configuration', '/admin/email-subscriptions', '/admin/localization', '/admin/modules', '/admin/theme', '/admin/oauth-clients', '/admin/ldap-config', '/auth/openid-providers'];
  const attempt = (c, label, r) => c.attempts.push({ label, started_at: r.started_at, ended_at: r.ended_at, request_full: r.request_full, response_full: r.response_full });
  await tc('TC-API-001', 'api', async (c) => {
    const r = await anon.get('/core/public/version', { auth: false }); attempt(c, 'GET /core/public/version (no session)', r);
    c.did('GET /api/v2/core/public/version without a session');
    c.check('200 with data.version', r.status === 200 && Boolean(r.json?.data?.version), `${r.status}, version ${r.json?.data?.version}`);
    c.say(`${r.status} — version ${r.json?.data?.version}`);
  });
  await tc('TC-API-002', 'api', async (c) => {
    const bad = [];
    for (const p of EP) { const r = await api.get(p); attempt(c, `GET ${p}`, r); const okShape = Array.isArray(r.json?.data) ? typeof r.json?.meta?.total === 'number' : r.json?.data && typeof r.json.data === 'object'; if (r.status !== 200 || !okShape) bad.push(`${p} ${r.status}`); }
    c.did(`GET ${EP.length} Admin endpoints with the Admin session`);
    c.check(`All ${EP.length} return 200 with the documented envelope`, !bad.length, bad.join(', ') || 'all 200');
    c.say(`${EP.length - bad.length}/${EP.length} OK`);
  });
  await tc('TC-API-003', 'api', async (c) => {
    const bad = [];
    for (const p of EP) { const r = await anon.get(p, { auth: false }); attempt(c, `GET ${p} (no session)`, r); if (r.status !== 401 || JSON.stringify(r.json) !== '{"error":{"status":401,"message":"Session expired"}}') bad.push(`${p} ${r.status}`); }
    c.did(`GET the same ${EP.length} endpoints without a session`);
    c.check('Every call returns 401 {"error":{"status":401,"message":"Session expired"}}', !bad.length, bad.join(', ') || 'all 401');
  });
  await tc('TC-API-004', 'api', async (c) => {
    const a = await api.get('/admin/nationalities?limit=50&offset=0'), b = await api.get('/admin/nationalities?limit=50&offset=50');
    attempt(c, 'Page 1 (offset 0)', a); attempt(c, 'Page 2 (offset 50)', b);
    const ia = a.json.data.map((x) => x.id), ib = b.json.data.map((x) => x.id);
    c.check('50 records on each page', ia.length === 50 && ib.length === 50, `${ia.length} / ${ib.length}`);
    c.check('No id on both pages', !ia.some((x) => ib.includes(x)));
    c.check('Same full meta.total on both', a.json.meta.total === b.json.meta.total && a.json.meta.total > 100, `${a.json.meta.total} / ${b.json.meta.total}`);
    c.did('GET two pages of /admin/nationalities');
  });
  await tc('TC-API-005', 'api', async (c) => {
    const a = await api.get('/admin/users?limit=50&sortField=u.userName&sortOrder=ASC'), d = await api.get('/admin/users?limit=50&sortField=u.userName&sortOrder=DESC');
    attempt(c, 'ASC', a); attempt(c, 'DESC', d);
    const A = a.json.data.map((x) => x.userName), D = d.json.data.map((x) => x.userName);
    c.check('DESC is the exact reverse of ASC', JSON.stringify(A) === JSON.stringify([...D].reverse()));
    const firsts = A.map((x) => x[0].toLowerCase()).filter((ch) => /[a-z]/.test(ch));
    c.check('ASC is ascending, ignoring letter case', firsts.every((ch, i) => i === 0 || firsts[i - 1] <= ch), A.slice(0, 6).join(', '));
    c.did('GET /admin/users sorted by u.userName ASC and DESC');
  });
  await tc('TC-API-006', 'api', async (c) => {
    const u = await api.get('/admin/users?limit=50&username=Admin'), r = await api.get('/admin/users?limit=50&userRoleId=1'), s = await api.get('/admin/users?limit=50&status=false');
    attempt(c, 'username=Admin', u); attempt(c, 'userRoleId=1', r); attempt(c, 'status=false', s);
    c.check('username=Admin: one record "Admin"', u.json.meta.total === 1 && u.json.data[0].userName === 'Admin', `${u.json.meta.total}`);
    c.check('userRoleId=1: every record role Admin', r.json.data.every((x) => x.userRole.id === 1), `${r.json.meta.total} records`);
    c.check('status=false: every record status false', s.json.data.every((x) => x.status === false), `${s.json.meta.total} records`);
    c.did('GET /admin/users with three filters');
  });
  await tc('TC-API-007', 'api', async (c) => {
    const r = await api.get('/admin/users?foo=bar'); attempt(c, '?foo=bar', r);
    c.check('422 with Invalid Parameter and invalidParamKeys ["foo"]', r.status === 422 && JSON.stringify(r.json) === '{"error":{"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["foo"]}}}', `${r.status} ${JSON.stringify(r.json)}`);
    c.did('GET /admin/users?foo=bar');
  });
  await tc('TC-API-008', 'api', async (c) => {
    for (const [p, key] of [['/admin/job-categories?sortField=bad', 'sortField'], ['/admin/users?sortOrder=UP', 'sortOrder'], ['/admin/users?limit=-1', 'limit'], ['/admin/users/abc', 'id']]) {
      const r = await api.get(p); attempt(c, p, r);
      c.check(`${p}: 422 naming "${key}"`, r.status === 422 && r.json?.error?.message === 'Invalid Parameter' && (r.json?.error?.data?.invalidParamKeys || []).includes(key), `${r.status} ${JSON.stringify(r.json?.error?.data || {})}`);
    }
    c.did('GET four invalid-parameter requests');
  });
  await tc('TC-API-009', 'api', async (c) => {
    const users = await api.get('/admin/users?limit=50&sortField=u.userName&sortOrder=ASC'); const jts = await api.get('/admin/job-titles?limit=200');
    c.check('Id 999999 is not in use', !users.json.data.some((x) => x.id === 999999) && !jts.json.data.some((x) => x.id === 999999));
    for (const p of ['/admin/users/999999', '/admin/job-titles/999999']) { const r = await api.get(p); attempt(c, p, r); c.check(`${p}: 404 Record Not Found`, r.status === 404 && JSON.stringify(r.json) === '{"error":{"status":"404","message":"Record Not Found"}}', `${r.status} ${JSON.stringify(r.json)}`); }
    c.did('GET two unknown ids');
  });
  await tc('TC-API-010', 'api', async (c) => {
    for (const [v, want] of [['Admin', false], ['admin', false], ['QA_AI_1030free', true]]) {
      const r = await api.get(`/admin/validation/user-name?userName=${encodeURIComponent(v)}`); attempt(c, v, r);
      c.check(`${v}: {"valid":${want}}`, r.status === 200 && r.json?.data?.valid === want, JSON.stringify(r.json?.data));
    }
    c.did('GET /admin/validation/user-name with three values');
  });
  await tc('TC-API-011', 'api', async (c) => {
    const existing = plain(jt.body.data, 'title');
    for (const [v, want] of [[existing, false], ['QA_AI_1030free', true]]) {
      const r = await api.get(`/core/validation/unique?entityName=JobTitle&attributeName=jobTitleName&value=${encodeURIComponent(v)}`); attempt(c, v, r);
      c.check(`"${v}": {"valid":${want}}`, r.status === 200 && r.json?.data?.valid === want, JSON.stringify(r.json?.data));
    }
    c.did('GET /core/validation/unique (the query the Add Job Title form sends)');
  });
  await tc('TC-API-012', 'api', async (c) => {
    const e = await api.get('/admin/email-configuration'), l = await api.get('/admin/ldap-config'), o = await api.get('/admin/oauth-clients?limit=50');
    attempt(c, 'email-configuration', e); attempt(c, 'ldap-config', l); attempt(c, 'oauth-clients', o);
    c.check('No SMTP password in email-configuration', !/password/i.test(JSON.stringify(Object.keys(e.json.data || {}))), Object.keys(e.json.data || {}).join(', '));
    c.check('ldap-config has hasBindUserPassword but no password', 'hasBindUserPassword' in (l.json.data || {}) && !Object.keys(l.json.data || {}).some((k) => /^bindUserPassword$|^password$/i.test(k)), Object.keys(l.json.data || {}).join(', '));
    c.check('No client secret in oauth-clients', !/secret/i.test(JSON.stringify(o.json.data || [])), Object.keys((o.json.data || [])[0] || {}).join(', '));
    c.did('GET three settings endpoints and inspected the field names');
  });
}
