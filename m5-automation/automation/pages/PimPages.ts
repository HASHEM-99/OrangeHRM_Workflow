// PIM screens used only to create and remove this run's own employee (data plan R-20).
import { expect, type Page } from '@playwright/test';
import { APP } from '../support/env';
import { formReady, input, rowWith } from '../support/oxd';

export class AddEmployeePage {
  constructor(readonly page: Page) {}

  /** Creates an employee with this Employee Id (no photo, no login details) and returns its empNumber. */
  async create(first: string, last: string, employeeId: string): Promise<number> {
    await this.page.goto(`${APP}/pim/addEmployee`);
    await expect(this.page.getByRole('heading', { name: 'Add Employee', exact: true })).toBeVisible();
    await formReady(this.page);
    // name inputs have placeholders but no linked labels; the name attributes are stable
    await this.page.locator('input[name="firstName"]').fill(first);
    await this.page.locator('input[name="lastName"]').fill(last);
    // Our run-specific Id replaces the auto-filled one, which every form opened at the same time is offered, so a
    // concurrent visitor could take it first (EXP-033, EXP-034). Wait for the auto-fill so it can't overwrite ours.
    const id = input(this.page, 'Employee Id');
    await expect(id).not.toHaveValue('');
    await id.fill(employeeId);
    await expect(id).toHaveValue(employeeId);
    await this.page.getByRole('button', { name: 'Save' }).click();
    await expect(this.page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+$/, { timeout: 45_000 });
    return Number(this.page.url().match(/empNumber\/(\d+)/)![1]);
  }
}

export class EmployeeListPage {
  constructor(readonly page: Page) {}

  async deleteByEmployeeId(employeeId: string) {
    await this.page.goto(`${APP}/pim/viewEmployeeList`);
    await expect(this.page.getByRole('heading', { name: 'Employee Information', exact: true })).toBeVisible();
    await formReady(this.page);
    await input(this.page, 'Employee Id').fill(employeeId);
    const list = this.page.waitForResponse((r) => r.request().method() === 'GET' && /\/api\/v2\/pim\/employees\?/.test(r.url()));
    await this.page.getByRole('button', { name: 'Search' }).click();
    await list;
    const row = rowWith(this.page, employeeId);
    await expect(row).toHaveCount(1); // never act on an ambiguous row
    await row.locator('button:has(.bi-trash)').click();
    const del = this.page.waitForResponse((r) => r.request().method() === 'DELETE' && /\/api\/v2\/pim\/employees$/.test(r.url()));
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
    return (await del).status();
  }
}
