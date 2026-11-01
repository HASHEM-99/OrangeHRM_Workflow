// EXP-033 read-only probe for TC-ADM-012's precondition: opens PIM Add Employee as Admin (never saves), reads the
// auto-filled Employee Id and any field message, records the validation request the form makes, and looks the id up
// with GET /pim/employees (current and past). Prints no secrets.
const path = require('path');
const { chromium, request } = require(path.join(process.cwd(), 'node_modules', '@playwright', 'test'));
const WEB = 'https://opensource-demo.orangehrmlive.com/web/index.php';
const STATE = 'tests/.auth/storageState.admin.json';
(async () => {
  const out = { at: new Date().toISOString(), visits: [] };
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ storageState: STATE, viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  const seen = [];
  page.on('response', (r) => { const u = r.url(); if (/api\/v2\/(core\/validation|pim\/employees)/.test(u)) seen.push({ method: r.request().method(), url: u.replace(/.*api\/v2/, ''), status: r.status() }); });
  for (let i = 0; i < 3; i++) {
    await page.goto(`${WEB}/pim/addEmployee`, { timeout: 60000 });
    await page.getByRole('heading', { name: 'Add Employee', exact: true }).waitFor({ timeout: 60000 });
    const idBox = page.locator('.oxd-input-group').filter({ has: page.locator('label', { hasText: /^Employee Id$/ }) }).locator('input');
    await idBox.waitFor({ timeout: 30000 });
    await page.waitForTimeout(0);
    let value = '';
    for (let k = 0; k < 20 && !(value = await idBox.inputValue()); k++) await page.waitForTimeout(250); // probe only: wait for the server value
    const msg = await page.locator('.oxd-input-group').filter({ has: page.locator('label', { hasText: /^Employee Id$/ }) }).locator('.oxd-input-field-error-message').allTextContents();
    out.visits.push({ i, autoEmployeeId: value, fieldMessage: msg });
  }
  out.formRequests = seen.splice(0);
  await browser.close();
  const api = await request.newContext({ storageState: STATE });
  const id = out.visits[0]?.autoEmployeeId;
  for (const scope of ['currentAndPast']) {
    const r = await api.get(`${WEB}/api/v2/pim/employees?limit=50&nameOrId=${encodeURIComponent(id)}&includeEmployees=${scope}`, { timeout: 60000 });
    const j = r.ok() ? await r.json() : null;
    out[`lookup_${scope}`] = { status: r.status(), matches: (j?.data ?? []).filter((e) => e.employeeId === id).map((e) => ({ empNumber: e.empNumber, employeeId: e.employeeId, terminated: !!e.terminationId, qaAi: /QA_AI_/.test(`${e.firstName} ${e.lastName}`) })) };
  }
  const u = await api.get(`${WEB}/api/v2/core/validation/unique?value=${encodeURIComponent(id)}&entityName=Employee&attributeName=employeeId`, { timeout: 60000 });
  out.uniqueCheck = { status: u.status(), body: u.ok() ? await u.json() : null };
  await api.dispose();
  console.log(JSON.stringify(out, null, 1));
})().catch((e) => { console.error(e.message); process.exit(1); });
