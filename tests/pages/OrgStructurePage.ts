import { expect, type Page } from '@playwright/test';
import { APP } from '../support/env';
import { formReady, input } from '../support/oxd';

export class OrgStructurePage {
  constructor(readonly page: Page) {}

  get dialog() { return this.page.locator('.oxd-dialog-sheet'); } // OXD dialog container
  node(name: string) { return this.page.locator('.oxd-tree-node-content').filter({ hasText: name }); } // tree nodes have no role

  async gotoEditMode() {
    await this.page.goto(`${APP}/admin/viewCompanyStructure`);
    await expect(this.page.getByRole('heading', { name: 'Organization Structure', exact: true })).toBeVisible();
    await formReady(this.page);
    await this.page.locator('.oxd-switch-input').click(); // the Edit switch is a styled checkbox without a label link
    await expect(this.page.getByRole('button', { name: 'Add' }).first()).toBeVisible();
  }

  async addUnderRoot(name: string) {
    await this.gotoEditMode();
    await this.page.getByRole('button', { name: 'Add' }).first().click();
    await expect(this.dialog.getByText('Add Organization Unit')).toBeVisible();
    await input(this.dialog, 'Name').fill(name);
    await formReady(this.page);
    await this.dialog.getByRole('button', { name: 'Save' }).click();
    await expect(this.dialog).toHaveCount(0, { timeout: 30_000 });
  }

  /** Renames a unit. Returns whether the dialog closed after Save (DEF-001 leaves it loading). */
  async rename(from: string, to: string): Promise<boolean> {
    await this.gotoEditMode();
    await this.node(from).locator('button:has(.bi-pencil-fill)').click();
    await expect(input(this.dialog, 'Name')).toHaveValue(from);
    await formReady(this.page);
    await input(this.dialog, 'Name').fill(to);
    await this.dialog.getByRole('button', { name: 'Save' }).click();
    const closed = await expect(this.dialog).toHaveCount(0, { timeout: 20_000 }).then(() => true, () => false);
    if (!closed) await this.page.keyboard.press('Escape');
    return closed;
  }

  async delete(name: string) {
    await this.gotoEditMode();
    await expect(this.node(name)).toHaveCount(1);
    await this.node(name).locator('button:has(.bi-trash-fill)').click(); // tree uses the filled trash icon
    const resp = this.page.waitForResponse((r) => r.request().method() === 'DELETE' && /\/api\/v2\/admin\/subunits\/\d+$/.test(r.url()));
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
    expect((await resp).status(), 'DELETE status').toBe(200);
  }
}
