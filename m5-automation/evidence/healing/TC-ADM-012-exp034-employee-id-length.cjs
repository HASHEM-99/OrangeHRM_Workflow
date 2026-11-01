// EXP-034 non-test validation: does PIM Add Employee accept a 7-character Employee Id? Opens the form as Admin, types
// candidate values into the Employee Id field and reads the field's messages and maxlength attribute. NEVER clicks Save;
// the form is left by navigation, so nothing is created. Also asks GET /core/validation/unique for the 7-character candidate.
// Prints no secrets.
const path = require('path');
const { chromium, request } = require(path.join(process.cwd(), 'node_modules', '@playwright', 'test'));
const WEB = 'https://opensource-demo.orangehrmlive.com/web/index.php';
const STATE = 'tests/.auth/storageState.admin.json';
const candidate = process.argv[2];
const values = [candidate, '1234567890', '12345678901', 'QAZZZZZZZZZZ'];
(async () => {
  const out = { at: new Date().toISOString(), candidate, candidateLength: candidate.length, checks: [] };
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ storageState: STATE, viewport: { width: 1366, height: 900 } })).newPage();
  await page.goto(`${WEB}/pim/addEmployee`, { timeout: 60000 });
  await page.getByRole('heading', { name: 'Add Employee', exact: true }).waitFor({ timeout: 60000 });
  const group = page.locator('.oxd-input-group').filter({ has: page.locator('label', { hasText: /^Employee Id$/ }) });
  const box = group.locator('input');
  await box.waitFor();
  for (let k = 0; k < 20 && !(await box.inputValue()); k++) await page.waitForTimeout(250); // probe only
  out.autoFilled = await box.inputValue();
  out.maxlengthAttribute = await box.getAttribute('maxlength');
  for (const v of values) {
    await box.fill(v);
    await box.blur();
    await page.waitForTimeout(1500); // probe only: let the field's async validation settle
    out.checks.push({ typed: v, length: v.length, fieldValue: await box.inputValue(), messages: await group.locator('.oxd-input-field-error-message').allTextContents() });
  }
  out.saveClicked = false;
  await page.goto(`${WEB}/dashboard/index`, { timeout: 60000 }); // leave the form unsaved
  await browser.close();
  const api = await request.newContext({ storageState: STATE });
  const u = await api.get(`${WEB}/api/v2/core/validation/unique?value=${encodeURIComponent(candidate)}&entityName=Employee&attributeName=employeeId`, { timeout: 60000 });
  out.uniqueCheck = { status: u.status(), valid: u.ok() ? (await u.json()).data?.valid : null };
  const l = await api.get(`${WEB}/api/v2/pim/employees?limit=50&nameOrId=${encodeURIComponent(candidate)}&includeEmployees=currentAndPast`, { timeout: 60000 });
  out.existingWithCandidate = l.ok() ? ((await l.json()).data ?? []).filter((e) => e.employeeId === candidate).length : null;
  await api.dispose();
  console.log(JSON.stringify(out, null, 1));
})().catch((e) => { console.error(e.message); process.exit(1); });
