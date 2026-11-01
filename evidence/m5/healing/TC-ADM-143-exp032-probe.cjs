// EXP-030 read-only probe for TC-ADM-143: opens Recruitment Add Vacancy (and two siblings) as Admin from the saved
// storage state, and reads GET /admin/modules. No clicks, no saves. Prints no secrets (no cookies, no page text beyond titles).
const path = require('path');
const { chromium, request } = require(path.join(process.cwd(), 'node_modules', '@playwright', 'test'));
const WEB = 'https://opensource-demo.orangehrmlive.com/web/index.php';
const STATE = 'tests/.auth/storageState.admin.json';
(async () => {
  const out = { at: new Date().toISOString(), visits: [] };
  const api = await request.newContext({ storageState: STATE });
  const m = await api.get(`${WEB}/api/v2/admin/modules`, { timeout: 60000 });
  out.modules = { status: m.status(), data: m.ok() ? (await m.json()).data : null };
  await api.dispose();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ storageState: STATE, viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  const targets = ['/recruitment/addJobVacancy', '/recruitment/viewJobVacancy', '/recruitment/addJobVacancy', '/performance/saveKpi', '/recruitment/addJobVacancy'];
  for (const t of targets) {
    const t0 = Date.now(); let docStatus = null;
    page.once('response', (r) => { if (r.request().resourceType() === 'document') docStatus = r.status(); });
    try { await page.goto(WEB + t, { timeout: 60000 }); } catch (e) { out.visits.push({ t, error: e.message.split('\n')[0] }); continue; }
    const forbidden = page.getByText('Module Forbidden', { exact: true });
    const title = page.getByText(t.includes('saveKpi') ? 'Add Key Performance Indicator' : t.includes('add') ? 'Add Vacancy' : 'Vacancies', { exact: true }).first();
    const login = page.getByRole('heading', { name: 'Login', exact: true });
    let state = 'unknown';
    try { await Promise.race([forbidden.waitFor({ timeout: 30000 }).then(() => (state = 'forbidden-403')), title.waitFor({ timeout: 30000 }).then(() => (state = 'title-visible')), login.waitFor({ timeout: 30000 }).then(() => (state = 'login-page'))]); } catch { state = 'neither within 30 s'; }
    out.visits.push({ t, at: new Date().toISOString(), docStatus, finalPath: new URL(page.url()).pathname.replace('/web/index.php', ''), state, ms: Date.now() - t0 });
  }
  await browser.close();
  console.log(JSON.stringify(out, null, 1));
})().catch((e) => { console.error(e.message); process.exit(1); });
