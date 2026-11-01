import { expect, type Page } from '@playwright/test';
import { APP } from '../support/env';
import { fillSecret } from '../support/oxd';

export type LoginOutcome = { loggedIn: boolean; url: string; alert: string | null };

export class LoginPage {
  constructor(readonly page: Page) {}

  get heading() { return this.page.getByRole('heading', { name: 'Login', exact: true }); }
  // the login labels are not linked to their inputs; the name attributes are stable (M1–M4)
  get username() { return this.page.locator('input[name="username"]'); }
  get password() { return this.page.locator('input[name="password"]'); }
  get submit() { return this.page.getByRole('button', { name: 'Login' }); }
  get alert() { return this.page.getByRole('alert'); }
  get headerUserName() { return this.page.locator('.oxd-userdropdown-name'); } // header name has no role

  async goto() {
    await this.page.goto(`${APP}/auth/login`);
    await expect(this.heading).toBeVisible();
  }

  /** Submits the credentials and waits until the app either opens the Dashboard or shows an alert. */
  async attempt(user: string, pass: string): Promise<LoginOutcome> {
    await this.username.fill(user);
    await fillSecret(this.password, pass);
    await this.submit.click();
    await expect(this.alert.or(this.headerUserName)).toBeVisible({ timeout: 30_000 });
    const loggedIn = await this.headerUserName.isVisible();
    return { loggedIn, url: this.page.url(), alert: loggedIn ? null : (await this.alert.innerText()).trim() };
  }

  async login(user: string, pass: string) {
    await this.goto();
    const r = await this.attempt(user, pass);
    if (!r.loggedIn) throw new Error(`login refused: ${r.alert}`);
    await expect(this.page).toHaveURL(/\/dashboard\/index$/);
  }
}
