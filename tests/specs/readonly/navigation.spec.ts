// TC-NAV-001..003. Read-only: pages are opened, never edited (global settings pages included, D-035).
import { test, expect } from '../../fixtures';
import { APP } from '../../support/env';

test('TC-NAV-001 Admin entry in the side panel opens System Users', async ({ page, shell }) => {
  await page.goto(`${APP}/dashboard/index`);
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();

  expect(await shell.sidePanelItems()).toEqual(['Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info', 'Performance', 'Dashboard', 'Directory', 'Maintenance', 'Claim', 'Buzz']);

  await shell.openSideItem('Admin');
  await expect(page).toHaveURL(/\/web\/index\.php\/admin\/viewSystemUsers$/);
  await expect(page.getByRole('heading', { name: 'System Users', exact: true })).toBeVisible();
});

test('TC-NAV-002 Admin top menu lists every Admin page', async ({ shell, users }) => {
  await users.goto();
  const expected: Record<string, string[]> = {
    'User Management': ['Users'],
    Job: ['Job Titles', 'Pay Grades', 'Employment Status', 'Job Categories', 'Work Shifts'],
    Organization: ['General Information', 'Locations', 'Structure'],
    Qualifications: ['Skills', 'Education', 'Licenses', 'Languages', 'Memberships'],
    Configuration: ['Email Configuration', 'Email Subscriptions', 'Localization', 'Language Packages', 'Modules', 'Social Media Authentication', 'Register OAuth Client', 'LDAP Configuration'],
  };
  for (const [menu, items] of Object.entries(expected)) expect(await shell.topMenuItems(menu), menu).toEqual(items);

  await expect(shell.topNav.getByText('Nationalities', { exact: true })).toBeVisible();
  await expect(shell.topNav.getByText('Corporate Branding', { exact: true })).toBeVisible();
});

// [path, heading] for every page in TC-NAV-002 (headings from M2 exploration)
const PAGES: [string, string][] = [
  ['/admin/viewSystemUsers', 'System Users'], ['/admin/viewJobTitleList', 'Job Titles'], ['/admin/viewPayGrades', 'Pay Grades'],
  ['/admin/employmentStatus', 'Employment Status'], ['/admin/jobCategory', 'Job Categories'], ['/admin/workShift', 'Work Shifts'],
  ['/admin/viewOrganizationGeneralInformation', 'General Information'], ['/admin/viewLocations', 'Locations'], ['/admin/viewCompanyStructure', 'Organization Structure'],
  ['/admin/viewSkills', 'Skills'], ['/admin/viewEducation', 'Education'], ['/admin/viewLicenses', 'Licenses'], ['/admin/viewLanguages', 'Languages'],
  ['/admin/membership', 'Memberships'], ['/admin/nationality', 'Nationalities'], ['/admin/addTheme', 'Corporate Branding'],
  ['/admin/listMailConfiguration', 'Email Configuration'], ['/admin/viewEmailNotification', 'Email Subscriptions'], ['/admin/localization', 'Localization'],
  ['/admin/languagePackage', 'Language Packages'], ['/admin/viewModules', 'Module Configuration'], ['/admin/openIdProvider', 'Provider List'],
  ['/admin/registerOAuthClient', 'OAuth Client List'], ['/admin/ldapConfiguration', 'LDAP Configuration'],
];

test('TC-NAV-003 Every Admin page opens and loads its data', async ({ page }) => {
  test.setTimeout(600_000);
  const calls: { url: string; status: number }[] = [];
  page.on('response', (r) => { if (/\/api\/v2\/admin\//.test(r.url())) calls.push({ url: r.url().replace(/^.*\/api\/v2/, ''), status: r.status() }); });

  for (const [path, heading] of PAGES) {
    await test.step(`${path} shows "${heading}"`, async () => {
      await page.goto(APP + path);
      // Most Admin page titles are a heading role, but "Email Configuration" renders as a <p> (EXP-012); text
      // match works for both without weakening the check (still exact, still the specific page title).
      await expect(page.getByText(heading, { exact: true }).first()).toBeVisible({ timeout: 30_000 });
      await expect(page.locator('.oxd-toast--error'), 'error message').toHaveCount(0); // error toasts have no role
    });
  }
  expect(calls.length, 'Admin API calls made by the pages').toBeGreaterThan(0);
  expect(calls.filter((c) => c.status !== 200), 'Admin API calls that did not return 200').toEqual([]);
});
