// EXP-025 read-only probe 2: (1) immediate vs settled sampling, to explain EXP-021's different readings;
// (2) the TC-NAV-002 loop with the proposed close action (click the breadcrumb), compared with the expected lists.
// Opens and closes menus only; never saves. Usage (project root): node <this file> <outDir>
const path = require('path');
const fs = require('fs');
const { chromium, expect } = require(path.join(process.cwd(), 'node_modules', '@playwright', 'test'));
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const APP = 'https://opensource-demo.orangehrmlive.com/web/index.php';
const EXPECTED = { // copied from tests/specs/readonly/navigation.spec.ts (TC-NAV-002), unchanged
  'User Management': ['Users'],
  Job: ['Job Titles', 'Pay Grades', 'Employment Status', 'Job Categories', 'Work Shifts'],
  Organization: ['General Information', 'Locations', 'Structure'],
  Qualifications: ['Skills', 'Education', 'Licenses', 'Languages', 'Memberships'],
  Configuration: ['Email Configuration', 'Email Subscriptions', 'Localization', 'Language Packages', 'Modules', 'Social Media Authentication', 'Register OAuth Client', 'LDAP Configuration'],
};

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ storageState: 'tests/.auth/storageState.admin.json', viewport: { width: 1920, height: 1080 } });
  const page = await ctx.newPage();
  const log = [];
  const reset = async () => {
    await page.goto(`${APP}/admin/viewSystemUsers`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (/auth\/login/.test(page.url())) throw new Error('session expired');
    await page.getByRole('heading', { name: 'System Users', exact: true }).waitFor({ timeout: 60000 });
  };
  const tab = (m) => page.locator('.oxd-topbar-body-nav-tab').filter({ hasText: m });
  const menus = page.locator('.oxd-dropdown-menu');
  const sample = async () => {
    const n = await menus.count(); const v = [];
    for (let i = 0; i < n; i++) v.push((await menus.nth(i).isVisible()) ? 'V' : 'h');
    return `${n} [${v.join('')}]`;
  };
  const series = async (label, act) => { // sample at 0, 100, 300, 800 ms after the action
    const t0 = Date.now(); await act(); const out = [];
    for (const at of [0, 100, 300, 800]) { const w = at - (Date.now() - t0); if (w > 0) await page.waitForTimeout(w); out.push(`${at}ms:${await sample()}`); }
    log.push(`${label} → ${out.join(' ')}`);
  };

  // (1) timing series, repeated twice each
  for (const rep of [1, 2]) {
    await reset();
    await tab('User Management').click(); await expect(menus).toHaveCount(1);
    await series(`rep${rep} same tab again`, () => tab('User Management').click());
    await series(`rep${rep} other tab (Job)`, () => tab('Job').click());
    await series(`rep${rep} breadcrumb`, () => page.locator('.oxd-topbar-header-breadcrumb').click());
  }

  // (2) TC-NAV-002 loop with the proposed close: click the breadcrumb, then the same web-first check as Shell.ts
  await reset();
  const results = {};
  for (const [menu, want] of Object.entries(EXPECTED)) {
    await tab(menu).click();
    const items = page.locator('.oxd-dropdown-menu li');
    await expect(items.first()).toBeVisible();
    const got = (await items.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
    await page.locator('.oxd-topbar-header-breadcrumb').click();
    let closed = true; try { await expect(menus).toHaveCount(0); } catch { closed = false; }
    results[menu] = { equal: JSON.stringify(got) === JSON.stringify(want), closed, got };
  }
  const direct = {};
  for (const name of ['Nationalities', 'Corporate Branding']) direct[name] = await page.locator('.oxd-topbar-body-nav').getByText(name, { exact: true }).isVisible();
  log.push({ loop: results, directItemsVisible: direct, url: page.url().replace(/^.*index\.php/, '') });

  fs.writeFileSync(path.join(OUT, 'probe2.json'), JSON.stringify(log, null, 1));
  for (const l of log) console.log(typeof l === 'string' ? l : JSON.stringify(l));
  await browser.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
