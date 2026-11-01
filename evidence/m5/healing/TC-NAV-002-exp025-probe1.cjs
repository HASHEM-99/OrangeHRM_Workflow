// EXP-025 read-only probe: how does an OXD top-menu dropdown close? Opens and closes menus only; never saves.
// Usage (from the project root): node <this file> <outDir>
const path = require('path');
const { chromium } = require(path.join(process.cwd(), 'node_modules', '@playwright', 'test'));
const OUT = process.argv[2];
const APP = 'https://opensource-demo.orangehrmlive.com/web/index.php';
const fs = require('fs');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ storageState: 'tests/.auth/storageState.admin.json', viewport: { width: 1920, height: 1080 } });
  const page = await ctx.newPage();
  const log = [];
  await page.goto(`${APP}/admin/viewSystemUsers`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  if (/auth\/login/.test(page.url())) { console.log(JSON.stringify({ sessionExpired: true })); await browser.close(); return; }
  await page.getByRole('heading', { name: 'System Users', exact: true }).waitFor({ timeout: 60000 });

  const tab = (m) => page.locator('.oxd-topbar-body-nav-tab').filter({ hasText: m });
  const state = async (label) => {
    const menus = page.locator('.oxd-dropdown-menu');
    const n = await menus.count();
    const detail = [];
    for (let i = 0; i < n; i++) {
      const m = menus.nth(i);
      detail.push({ visible: await m.isVisible(), items: (await m.locator('li').allInnerTexts()).map((t) => t.trim()).slice(0, 3) });
    }
    const active = await page.locator('.oxd-topbar-body-nav-tab.--visited, .oxd-topbar-body-nav-tab.--active').allInnerTexts().catch(() => []);
    const s = { step: label, menuCount: n, visibleMenus: detail.filter((d) => d.visible).length, menus: detail, activeTabs: active.map((t) => t.trim().split('\n')[0]) };
    log.push(s);
    return s;
  };
  const settle = () => page.waitForTimeout(800); // probe only: lets a CSS transition finish before sampling (not test code)
  const reset = async () => { await page.goto(`${APP}/admin/viewSystemUsers`, { waitUntil: 'domcontentloaded', timeout: 60000 }); await page.getByRole('heading', { name: 'System Users', exact: true }).waitFor({ timeout: 60000 }); };

  // A. same tab clicked twice (what Shell.ts does today)
  await tab('User Management').click(); await settle(); await state('A1 open User Management');
  await tab('User Management').click(); await settle(); await state('A2 click User Management again');
  // also the inner label
  await tab('User Management').locator('.oxd-topbar-body-nav-tab-item').click(); await settle(); await state('A3 click inner label');

  // B. click another dropdown menu (reviewer: closes the first)
  await reset();
  await tab('User Management').click(); await settle(); await state('B1 open User Management');
  await tab('Job').click(); await settle(); await state('B2 click Job');
  await tab('Organization').click(); await settle(); await state('B3 click Organization');

  // C. empty areas (reviewer: closes it). Coordinates of blank space are measured, not guessed.
  const areas = {
    'C-breadcrumb (EXP-021)': async () => page.locator('.oxd-topbar-header-breadcrumb').click(),
    'C-main content blank area': async () => {
      const box = await page.locator('.oxd-layout-context').boundingBox();
      await page.mouse.click(box.x + box.width - 20, box.y + box.height - 20);
    },
    'C-page title "System Users"': async () => page.getByRole('heading', { name: 'System Users', exact: true }).click(),
    'C-body element': async () => page.locator('body').click({ position: { x: 1900, y: 1060 } }),
  };
  for (const [name, act] of Object.entries(areas)) {
    await reset();
    await tab('User Management').click(); await settle(); await state(`${name}: open`);
    await act(); await settle(); await state(`${name}: after click`);
  }

  // D. Escape
  await reset();
  await tab('Job').click(); await settle(); await state('D1 open Job');
  await page.keyboard.press('Escape'); await settle(); await state('D2 Escape');

  // E. what an element under the blank point is (to explain C)
  const box = await page.locator('.oxd-layout-context').boundingBox();
  const hit = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? `${e.tagName.toLowerCase()}.${[...e.classList].join('.')}` : null; }, [box.x + box.width - 20, box.y + box.height - 20]);
  log.push({ step: 'E element at main-content blank point', element: hit });

  await page.screenshot({ path: path.join(OUT, 'final.png') });
  fs.writeFileSync(path.join(OUT, 'probe.json'), JSON.stringify(log, null, 1));
  console.log(JSON.stringify(log.map((s) => s.element ? s : `${s.step} | count ${s.menuCount} visible ${s.visibleMenus} | ${s.menus.map((m) => `${m.visible ? 'V' : 'h'}:${m.items[0] ?? ''}`).join(', ')}`), null, 1));
  await browser.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
