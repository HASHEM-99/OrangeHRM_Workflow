// Generic Admin list + Add/Edit form (job titles, employment statuses, job categories, locations).
import { expect, type Page, type Request } from '@playwright/test';
import type { Entity } from '../data/entities';
import { ApiClient, decode } from '../support/api';
import { APP } from '../support/env';
import { fieldMessage, formReady, input, recordLabel, rowWith, tableRows } from '../support/oxd';

export class ReferenceListPage {
  constructor(readonly page: Page, readonly e: Entity, readonly api: ApiClient) {}

  async gotoList() {
    await this.page.goto(APP + this.e.listPath);
    await expect(this.page.getByRole('heading', { name: this.e.listHeading, exact: true }).first()).toBeVisible();
    await expect(recordLabel(this.page).first()).toBeVisible();
  }

  async gotoAdd() {
    await this.page.goto(APP + this.e.addPath);
    await expect(this.page.getByRole('heading', { name: this.e.addHeading, exact: true })).toBeVisible();
    await formReady(this.page);
  }

  async idOf(name: string): Promise<number | undefined> {
    const all = await this.api.list(`${this.e.apiPath}?limit=500`);
    return all.find((x: any) => decode(x[this.e.nameKey]) === name)?.id;
  }

  /** Creates the record through the UI. Returns its id and the request body the form sent. */
  async create(name: string): Promise<{ id: number | undefined; request: Request }> {
    await this.gotoAdd();
    await input(this.page, this.e.field).fill(name);
    if (this.e.extra) await this.e.extra(this.page);
    await formReady(this.page);
    const req = this.page.waitForRequest((r) => r.method() === 'POST' && new RegExp(`/api/v2${this.e.apiPath}$`).test(r.url()));
    await this.page.getByRole('button', { name: 'Save' }).click();
    const request = await req;
    await expect(this.page).toHaveURL(new RegExp(`${this.e.listPath}$`), { timeout: 30_000 });
    return { id: await this.idOf(name), request };
  }

  async rename(id: number, from: string, to: string) {
    await this.page.goto(APP + this.e.editPath(id));
    await expect(input(this.page, this.e.field)).toHaveValue(from); // stored values load asynchronously
    await formReady(this.page);
    await input(this.page, this.e.field).fill(to);
    await this.page.getByRole('button', { name: 'Save' }).click();
    await expect(this.page).toHaveURL(new RegExp(`${this.e.listPath}$`), { timeout: 30_000 });
  }

  /** True if a row with exactly this name is on any page of the list. */
  async isListed(name: string): Promise<boolean> {
    await this.gotoList();
    for (let p = 1; p <= 10; p++) {
      if (await rowWith(this.page, name).filter({ has: this.page.getByText(name, { exact: true }) }).count()) return true;
      const next = this.page.locator('.oxd-pagination-page-item').filter({ hasText: new RegExp(`^${p + 1}$`) }); // pager buttons are unnamed
      if (!(await next.count())) return false;
      await next.click();
      await expect(tableRows(this.page).first()).toBeVisible();
    }
    return false;
  }

  /** Deletes the row with exactly this name; returns the confirmation dialog's text. */
  async deleteByName(name: string): Promise<string> {
    if (!(await this.isListed(name))) throw new Error(`row "${name}" not found for delete`);
    const row = rowWith(this.page, name).filter({ has: this.page.getByText(name, { exact: true }) });
    await expect(row).toHaveCount(1); // never act on an ambiguous row
    await row.locator('button:has(.bi-trash)').click(); // icon-only button
    const dialog = this.page.locator('.oxd-dialog-sheet');
    await expect(dialog).toBeVisible();
    const text = (await dialog.innerText()).replace(/\s+/g, ' ').trim();
    const resp = this.page.waitForResponse((r) => r.request().method() === 'DELETE' && new RegExp(`/api/v2${this.e.apiPath}$`).test(r.url()));
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
    expect((await resp).status(), 'DELETE status').toBe(200);
    return text;
  }

  message(label = this.e.field) { return fieldMessage(this.page, label); }
}
