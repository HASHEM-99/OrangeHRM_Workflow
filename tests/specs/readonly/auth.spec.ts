// TC-AUTH-001, TC-AUTH-002. Fresh context with its own login, so the shared Admin session is untouched.
import { test, expect } from '../../fixtures';
import { LoginPage } from '../../pages/LoginPage';
import { adminCredentials } from '../../support/env';

test.use({ storageState: { cookies: [], origins: [] }, trace: 'off' }); // these tests type the Admin password

test('TC-AUTH-001 Admin logs in with valid credentials', async ({ page }) => {
  const login = new LoginPage(page);
  const { user, pass } = adminCredentials();
  await login.goto();
  await expect(login.username).toBeVisible();
  await expect(login.password).toBeVisible();
  const outcome = await login.attempt(user, pass);

  expect(outcome.loggedIn, `login refused: ${outcome.alert}`).toBe(true);
  await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index$/);
  await expect(login.headerUserName).toHaveText(/\S+/);
});

test('TC-AUTH-002 Admin logs out from the user menu', async ({ page, shell }) => {
  const { user, pass } = adminCredentials();
  await new LoginPage(page).login(user, pass); // precondition: logged in as Admin

  await shell.logout();

  await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
});
