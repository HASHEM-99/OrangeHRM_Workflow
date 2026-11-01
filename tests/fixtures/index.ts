// Test fixtures: page objects and an Admin API client that shares the page's session.
import { test as base, expect, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { ApiClient } from '../support/api';
import { ADMIN_STATE } from '../support/env';
import { LoginPage, type LoginOutcome } from '../pages/LoginPage';
import { Shell } from '../pages/Shell';
import { SystemUsersPage } from '../pages/SystemUsersPage';
import { UserFormPage } from '../pages/UserFormPage';
import { DropdownProbe } from '../pages/DropdownProbe';

type Fixtures = { api: ApiClient; shell: Shell; users: SystemUsersPage; userForm: UserFormPage; probe: DropdownProbe; finalScreenshot: void };

/**
 * Screenshot with the demo-credentials panel masked. The login page shows the demo credentials in
 * `<oxd-sheet class="orangehrm-demo-credentials">` (v5.9 Login.vue L32–39); CLAUDE.md requires evidence to
 * redact them, and Playwright's automatic screenshots cannot mask, so they are off (playwright.config.ts).
 */
export async function maskedScreenshot(page: Page, name: string) {
  if (page.isClosed()) return;
  const body = await page.screenshot({
    mask: [page.locator('.orangehrm-demo-credentials'), page.getByText(/^(Username|Password)\s*:/)],
    maskColor: '#5f6b7a',
  }).catch(() => null);
  if (body) await test.info().attach(name, { body, contentType: 'image/png' });
}

export const test = base.extend<Fixtures>({
  api: async ({ page }, use) => { await use(new ApiClient(page.request)); },
  shell: async ({ page }, use) => { await use(new Shell(page)); },
  users: async ({ page }, use) => { await use(new SystemUsersPage(page)); },
  userForm: async ({ page }, use) => { await use(new UserFormPage(page)); },
  probe: async ({ page }, use) => { await use(new DropdownProbe(page)); },
  // evidence for every test, passed or failed: the final screen of the test's page, credentials masked
  finalScreenshot: [async ({ page }, use) => {
    await use();
    await maskedScreenshot(page, 'final-screen');
  }, { auto: true }],
});
export { expect };

export const VIEWPORT = { width: 1920, height: 1080 };

/** Closes a second-user session after keeping its final screen (masked) as evidence. */
export async function closeSession(s: { context: BrowserContext; page: Page }, label: string) {
  await maskedScreenshot(s.page, label);
  await s.context.close();
}

/** Records a value whose expected text is "Needs confirmation" (Q-026: documented, never asserted). */
export function recordUnconfirmed(what: string, observed: string | number | null | undefined) {
  test.info().annotations.push({ type: 'needs-confirmation', description: `${what}: ${observed ?? '(nothing observed)'}` });
}
/** Records the reason a case could not reach its checks (reported as Blocked). */
export function blocked(reason: string): never {
  test.info().annotations.push({ type: 'blocked', description: reason });
  test.skip(true, `Blocked: ${reason}`);
  throw new Error('unreachable');
}

/** A separate browser context logged in as another user (second-context logins in the test design). */
export async function loginInNewContext(browser: Browser, user: string, pass: string): Promise<{ context: BrowserContext; page: Page; outcome: LoginOutcome }> {
  const context = await browser.newContext({ viewport: VIEWPORT, storageState: { cookies: [], origins: [] } }); // start logged out: inside a test, newContext() inherits the project storageState (the Admin session), EXP-026
  const page = await context.newPage();
  const login = new LoginPage(page);
  await login.goto();
  const outcome = await login.attempt(user, pass);
  return { context, page, outcome };
}

/** A context with the saved Admin session, for setup work outside a test's own page. */
export async function adminContext(browser: Browser) {
  const context = await browser.newContext({ viewport: VIEWPORT, storageState: ADMIN_STATE });
  return { context, page: await context.newPage(), api: new ApiClient(context.request) };
}
