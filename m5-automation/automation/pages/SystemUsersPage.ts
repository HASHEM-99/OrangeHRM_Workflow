import { expect, type Page, type Response } from '@playwright/test';
import { APP } from '../support/env';
import { formReady, input, recordLabel, rowWith } from '../support/oxd';

const isUserList = (r: Response) => r.request().method() === 'GET' && /\/api\/v2\/admin\/users\?/.test(r.url());

export class SystemUsersPage {
  constructor(readonly page: Page) {}

  get heading() { return this.page.getByRole('heading', { name: 'System Users', exact: true }); }
  get addButton() { return this.page.getByRole('button', { name: 'Add' }); }
  get searchButton() { return this.page.getByRole('button', { name: 'Search' }); }
  get resetButton() { return this.page.getByRole('button', { name: 'Reset' }); }

  /** Opens the page and returns the list response the page itself loaded. */
  async goto(): Promise<any> {
    const resp = this.page.waitForResponse(isUserList);
    await this.page.goto(`${APP}/admin/viewSystemUsers`);
    await expect(this.heading).toBeVisible();
    const json = await (await resp).json();
    await expect(recordLabel(this.page).first()).toBeVisible();
    return json;
  }

  async searchUsername(username: string) {
    await input(this.page, 'Username').fill(username);
    const resp = this.page.waitForResponse(isUserList);
    await this.searchButton.click();
    await resp;
    await expect(recordLabel(this.page).first()).toBeVisible();
  }

  row(username: string) { return rowWith(this.page, username); }

  /** Clicks the row's trash icon and returns the confirmation dialog (not yet confirmed). */
  async openDelete(username: string) {
    await this.row(username).locator('button:has(.bi-trash)').click(); // icon-only button, no accessible name
    const dialog = this.page.locator('.oxd-dialog-sheet'); // OXD dialog container
    await expect(dialog).toBeVisible();
    return dialog;
  }

  async confirmDelete() {
    const resp = this.page.waitForResponse((r) => r.request().method() === 'DELETE' && /\/api\/v2\/admin\/users$/.test(r.url()));
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
    return (await resp).status();
  }

  async ready() { await formReady(this.page); }
}
