// User lifecycle on this run's own records (A5, A6, A8, C5, C6), in the plan's order (v0.3 §4):
// TC-ADM-012 → TC-AUTH-004 → TC-ADM-030 → 031 → 025 → 148.
// TC-ADM-014 (D-059), TC-ADM-021, TC-ADM-034 (D-060) and TC-ADM-032 (D-061) were removed from automation by reviewer
// decision; they stay manual test cases.
// Serial: a failure skips the rest of the chain (reported Blocked); data.teardown.ts still removes every
// tracked record by id, behind the ownership gate. Passwords and captured user bodies stay in memory.
import { test, expect, recordUnconfirmed, blocked, loginInNewContext, adminContext, closeSession } from '../../fixtures';
import { employeeIdFor, names } from '../../data/entities';
import { AddEmployeePage, EmployeeListPage } from '../../pages/PimPages';
import { Shell } from '../../pages/Shell';
import { ApiClient } from '../../support/api';
import { APP, runId } from '../../support/env';
import { choose, generatePassword, recordLabel } from '../../support/oxd';
import { runPrefix, track, untrack } from '../../support/state';

test.describe.configure({ mode: 'serial' });
test.use({ trace: 'off' }); // this chain types passwords

let prefix = '';
let n: ReturnType<typeof names>;
let R20 = 0, R21 = 0, R22 = 0;
let pw21 = '';
let userBody: Record<string, unknown> | null = null; // holds a password: memory only

const usersNamed = async (api: ApiClient, username: string) =>
  (await api.list(`/admin/users?limit=50&username=${encodeURIComponent(username)}`)).filter((u: any) => u.userName.toLowerCase() === username.toLowerCase());

test.beforeAll(async ({ browser }) => {
  prefix = runPrefix();
  n = names(prefix);
  // precondition of TC-ADM-012: our employee R-20 (plan 3.1), with a run-specific Employee Id (D-065, EXP-034)
  const admin = await adminContext(browser);
  try {
    R20 = await new AddEmployeePage(admin.page).create(prefix, n.employeeLast, employeeIdFor(runId()));
    track({ kind: 'employee', path: '/pim/employees', id: R20, name: `${prefix} ${n.employeeLast}`, createdBy: 'precondition of TC-ADM-012 (R-20)' });
  } finally { await admin.context.close(); }
});

test('TC-ADM-012 Admin creates an ESS user for our own employee', async ({ api, users, userForm }) => {
  pw21 = generatePassword();
  await userForm.gotoAdd();
  await userForm.fillNew({ role: 'ESS', employeeTyped: prefix, employeeOption: new RegExp(`${prefix}\\s+${n.employeeLast}`), status: 'Enabled', username: n.ess, password: pw21 });
  const { request, toast } = await userForm.save();
  userBody = request.postDataJSON();

  const created = (await usersNamed(api, n.ess))[0];
  expect(created, 'user saved').toBeTruthy();
  R21 = created.id;
  track({ kind: 'user', path: '/admin/users', id: R21, name: n.ess, createdBy: 'TC-ADM-012 (R-21)' });
  expect(toast, 'a success message appears').toBeTruthy();
  recordUnconfirmed('Success message after Save', toast);

  await users.searchUsername(n.ess);
  const row = users.row(n.ess);
  await expect(row).toHaveCount(1);
  await expect(row.getByRole('cell').nth(1)).toHaveText(n.ess);
  await expect(row.getByRole('cell').nth(2)).toHaveText('ESS');
  await expect(row.getByRole('cell').nth(3)).toHaveText(new RegExp(`^${prefix}\\s+${n.employeeLast}$`));
  await expect(row.getByRole('cell').nth(4)).toHaveText('Enabled');
});

test('TC-AUTH-004 Disabled user cannot log in, and can again after being re-enabled', async ({ page, browser, userForm }) => {
  if (!R21) blocked('R-21 was not created (TC-ADM-012)');
  await userForm.gotoEdit(R21, n.ess);
  await choose(page, 'Status', 'Disabled');
  await userForm.save();

  const s1 = await loginInNewContext(browser, n.ess, pw21);
  try {
    expect(s1.outcome.loggedIn, 'login refused while Disabled').toBe(false);
    await expect(s1.page).toHaveURL(/\/auth\/login$/);
    expect(s1.outcome.alert, 'a message is shown on the login page').toBeTruthy();
    recordUnconfirmed('Message for a disabled account', s1.outcome.alert);
  } finally { await closeSession(s1, 'ESS login while Disabled'); }

  await userForm.gotoEdit(R21, n.ess);
  await choose(page, 'Status', 'Enabled');
  await userForm.save();

  const s2 = await loginInNewContext(browser, n.ess, pw21);
  try {
    expect(s2.outcome.loggedIn, `login after re-enable (${s2.outcome.alert ?? ''})`).toBe(true);
    await expect(s2.page).toHaveURL(/\/dashboard\/index$/);
  } finally { await closeSession(s2, 'ESS login after re-enable'); }
});

test('TC-ADM-030 ESS user has no Admin entry in the side panel', async ({ browser }) => {
  if (!R21) blocked('R-21 was not created (TC-ADM-012)');
  const s = await loginInNewContext(browser, n.ess, pw21);
  try {
    expect(s.outcome.loggedIn, `ESS login (${s.outcome.alert ?? ''})`).toBe(true);
    expect(await new Shell(s.page).sidePanelItems()).not.toContain('Admin');
  } finally { await closeSession(s, 'ESS session'); }
});

test('TC-ADM-031 ESS user is denied Admin pages opened by URL', async ({ browser }) => {
  if (!R21) blocked('R-21 was not created (TC-ADM-012)');
  const s = await loginInNewContext(browser, n.ess, pw21);
  try {
    expect(s.outcome.loggedIn, `ESS login (${s.outcome.alert ?? ''})`).toBe(true);
    for (const [path, heading] of [['/admin/viewSystemUsers', 'System Users'], ['/admin/viewJobTitleList', 'Job Titles'], ['/admin/localization', 'Localization']]) {
      await test.step(path, async () => {
        await s.page.goto(APP + path);
        await s.page.waitForLoadState('networkidle'); // let the page settle before asserting that content is absent
        await expect(s.page.getByRole('heading', { name: heading, exact: true }), `${heading} content not shown`).toHaveCount(0);
        recordUnconfirmed(`How the denial of ${path} is shown`, `landed on ${s.page.url().replace(APP, '')}`);
      });
    }
  } finally { await closeSession(s, 'ESS session'); }
});

test('TC-ADM-025 Admin deletes our ESS user', async ({ page, api, browser, users }) => {
  if (!R21) blocked('R-21 was not created (TC-ADM-012)');
  await users.goto();
  await users.searchUsername(n.ess);
  const dialog = await users.openDelete(n.ess);
  await expect(dialog, 'confirmation dialog').toBeVisible();
  recordUnconfirmed('Confirmation dialog text', (await dialog.innerText()).replace(/\s+/g, ' ').trim());
  expect(await users.confirmDelete(), 'DELETE status').toBe(200);

  await users.goto();
  await users.searchUsername(n.ess);
  await expect(recordLabel(page).first()).toHaveText('No Records Found');
  const total = (await api.get(`/admin/users?limit=50&username=${encodeURIComponent(n.ess)}`)).json?.meta?.total;
  expect(total, 'API total').toBe(0);
  untrack('/admin/users', R21);

  const s = await loginInNewContext(browser, n.ess, pw21);
  try { expect(s.outcome.loggedIn, `login as ${n.ess} is refused`).toBe(false); } finally { await closeSession(s, 'ESS session'); }
});

test('TC-ADM-148 Deleting our employee in PIM removes their system user from Admin', async ({ page, api, users, userForm }) => {
  if (!R20) blocked('R-20 was not created');
  await test.step('precondition: create R-22 linked to R-20 (plan 3.8)', async () => {
    await userForm.gotoAdd();
    await userForm.fillNew({ role: 'ESS', employeeTyped: prefix, employeeOption: new RegExp(`${prefix}\\s+${n.employeeLast}`), status: 'Enabled', username: n.ess2, password: generatePassword() });
    await userForm.save();
    const u = (await usersNamed(api, n.ess2))[0];
    expect(u, 'R-22 saved').toBeTruthy();
    R22 = u.id;
    track({ kind: 'user', path: '/admin/users', id: R22, name: n.ess2, createdBy: 'precondition of TC-ADM-148 (R-22)' });
  });

  // steps 1–4: read-only ownership and dependency gate (D-037)
  const e = (await api.get(`/pim/employees/${R20}`)).json?.data;
  const linked = await api.list(`/admin/users?limit=50&empNumber=${R20}`);
  const sup = await api.list(`/pim/employees/${R20}/supervisors`), sub = await api.list(`/pim/employees/${R20}/subordinates`);
  const gate = e?.empNumber === R20 && e?.firstName === prefix && linked.length === 1 && linked[0].userName === n.ess2 && linked[0].id === R22 && !sup.length && !sub.length;
  if (!gate) {
    test.info().annotations.push({ type: 'gate-failed', description: `empNumber ${e?.empNumber}, first name ${e?.firstName}, users ${linked.map((u: any) => u.userName).join(',')}, supervisors ${sup.length}, subordinates ${sub.length}` });
    test.skip(true, 'Ownership/dependency gate failed: not deleted (D-037). Not Executed; ask the reviewer.');
  }

  await users.goto();
  await users.searchUsername(n.ess2); // step 5: note R-22 in Admin > Users
  await expect(users.row(n.ess2)).toHaveCount(1);

  expect(await new EmployeeListPage(page).deleteByEmployeeId(e.employeeId), 'PIM delete status').toBe(200);

  const still = (await api.list(`/pim/employees?limit=50&nameOrId=${encodeURIComponent(prefix)}&includeEmployees=currentAndPast`)).some((x: any) => x.empNumber === R20);
  expect(still, 'R-20 gone from PIM (current and past)').toBe(false);
  untrack('/pim/employees', R20);
  await users.goto();
  await users.searchUsername(n.ess2);
  await expect(recordLabel(page).first()).toHaveText('No Records Found');
  expect((await api.get(`/admin/users?limit=50&username=${encodeURIComponent(n.ess2)}`)).json?.meta?.total, 'API total').toBe(0);
  untrack('/admin/users', R22);
});
