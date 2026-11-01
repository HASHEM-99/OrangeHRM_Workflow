import { expect, type Page, type Request } from '@playwright/test';
import { APP } from '../support/env';
import { autocomplete, choose, fillSecret, formReady, input } from '../support/oxd';

export type NewUser = { role: 'Admin' | 'ESS'; employeeTyped: string; employeeOption: string | RegExp; status: 'Enabled' | 'Disabled'; username: string; password: string };

export class UserFormPage {
  constructor(readonly page: Page) {}

  get saveButton() { return this.page.getByRole('button', { name: 'Save' }); }
  get cancelButton() { return this.page.getByRole('button', { name: 'Cancel' }); }

  async gotoAdd() {
    await this.page.goto(`${APP}/admin/saveSystemUser`);
    await expect(this.page.getByRole('heading', { name: 'Add User', exact: true })).toBeVisible();
    await formReady(this.page);
  }

  async gotoEdit(id: number, username: string) {
    await this.page.goto(`${APP}/admin/saveSystemUser/${id}`);
    await expect(this.page.getByRole('heading', { name: 'Edit User', exact: true })).toBeVisible();
    await expect(input(this.page, 'Username')).toHaveValue(username); // stored values load asynchronously
    await formReady(this.page);
  }

  async fillNew(u: NewUser) {
    await choose(this.page, 'User Role', u.role);
    await autocomplete(input(this.page, 'Employee Name'), u.employeeTyped, u.employeeOption);
    await choose(this.page, 'Status', u.status);
    await input(this.page, 'Username').fill(u.username);
    await fillSecret(input(this.page, 'Password'), u.password);
    await fillSecret(input(this.page, 'Confirm Password'), u.password);
  }

  /** Saves and waits for the list page. Returns the POST/PUT request the form sent and the toast text. */
  async save(): Promise<{ request: Request; toast: string | null }> {
    await formReady(this.page);
    const req = this.page.waitForRequest((r) => ['POST', 'PUT'].includes(r.method()) && /\/api\/v2\/admin\/users(\/\d+)?$/.test(r.url()));
    const toast = this.page.locator('.oxd-toast').first().innerText({ timeout: 15_000 }).then((t) => t.replace(/\s+/g, ' ').trim()).catch(() => null);
    await this.saveButton.click();
    const request = await req;
    await expect(this.page).toHaveURL(/\/admin\/viewSystemUsers$/, { timeout: 30_000 });
    return { request, toast: await toast };
  }
}
