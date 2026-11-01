// Logs in once as Admin and saves the session for the other projects (storage state is git-ignored).
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ADMIN_STATE, adminCredentials } from '../support/env';

setup.use({ trace: 'off' }); // this step types the Admin password

setup('authenticate as Admin', async ({ page }) => {
  const { user, pass } = adminCredentials();
  await new LoginPage(page).login(user, pass);
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
  await page.context().storageState({ path: ADMIN_STATE });
});
