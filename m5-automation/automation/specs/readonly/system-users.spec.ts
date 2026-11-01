// TC-ADM-001, 002, 009, 010, 011, 013, 015, 016, 017, 023. Read-only or typing only; forms are left
// with Cancel. TC-ADM-023 presses Save on an empty form, which cannot create a record.
import { test, expect } from '../../fixtures';
import { adminCredentials } from '../../support/env';
import { fieldMessage, group, input, recordCount, recordLabel, tableRows } from '../../support/oxd';

test('TC-ADM-001 System Users page shows its filters, columns and record count', async ({ page, users }) => {
  const list = await users.goto();
  const total: number = list.meta.total;

  for (const f of ['Username', 'User Role', 'Employee Name', 'Status']) await expect(group(page, f), `filter ${f}`).toBeVisible();
  await expect(input(page, 'Employee Name')).toHaveAttribute('placeholder', 'Type for hints...');
  for (const b of ['Reset', 'Search', 'Add']) await expect(page.getByRole('button', { name: b }), `button ${b}`).toBeVisible();
  for (const h of ['Username', 'User Role', 'Employee Name', 'Status', 'Actions']) await expect(page.getByRole('columnheader', { name: new RegExp(`^${h}`) }), `column ${h}`).toBeVisible();

  const rows = tableRows(page);
  const n = await rows.count();
  expect(n).toBeGreaterThan(0);
  const own = adminCredentials().user;
  for (let i = 0; i < n; i++) {
    const row = rows.nth(i);
    const username = (await row.getByRole('cell').nth(1).innerText()).trim();
    await expect(row.locator('button:has(.bi-trash)'), `${username}: delete icon`).toHaveCount(1); // icon-only buttons
    await expect(row.locator('button:has(.bi-pencil-fill)'), `${username}: edit icon`).toHaveCount(1);
    // "shown" = the checkbox and every ancestor up to the row are rendered and not transparent; the
    // protected row hides its checkbox inside an opacity-0 wrapper (F-22), which toBeVisible would accept
    const shown = await row.evaluate((r) => {
      const box = r.querySelector('.oxd-checkbox-input');
      for (let e: Element | null = box; e && e !== r; e = e.parentElement) {
        const s = getComputedStyle(e);
        if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false;
      }
      return Boolean(box);
    });
    if (username === own) expect(shown, `${username} (logged-in user): no selection checkbox`).toBe(false);
    else expect(shown, `${username}: selection checkbox shown`).toBe(true);
  }

  expect(await recordCount(page), '"(n) Records Found" equals meta.total').toBe(total);
});

test('TC-ADM-002 Searching by an exact username returns only that user', async ({ page, users }) => {
  await users.goto();
  await users.searchUsername('Admin');

  await expect(recordLabel(page).first()).toHaveText('(1) Record Found');
  await expect(tableRows(page)).toHaveCount(1);
  await expect(tableRows(page).first().getByRole('cell').nth(1)).toHaveText('Admin');
  await expect(tableRows(page).first().getByRole('cell').nth(2)).toHaveText('Admin');
});

test('TC-ADM-009 Add User form shows the six required fields', async ({ page, users }) => {
  await users.goto();
  await users.addButton.click();

  await expect(page).toHaveURL(/\/web\/index\.php\/admin\/saveSystemUser$/);
  await expect(page.getByRole('heading', { name: 'Add User', exact: true })).toBeVisible();
  for (const f of ['User Role', 'Employee Name', 'Status', 'Username', 'Password', 'Confirm Password']) {
    // OXD marks required fields with this class on the label; the "*" is drawn by CSS
    await expect(group(page, f).locator('label'), `${f}*`).toHaveClass(/oxd-input-field-required/);
  }
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();

  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page).toHaveURL(/\/admin\/viewSystemUsers$/);
  await expect(users.heading).toBeVisible();
});

test.describe('Add User validation (typing only, never saved)', () => {
  test.beforeEach(async ({ userForm }) => { await userForm.gotoAdd(); });
  test.afterEach(async ({ userForm }) => { await userForm.cancelButton.click(); });

  /** Types a value, leaves the field, and returns the field's message locator. */
  const type = async (page: import('@playwright/test').Page, label: string, value: string) => {
    await input(page, label).fill(value);
    await input(page, label).press('Tab');
    return fieldMessage(page, label);
  };

  test('TC-ADM-010 Username shorter than 5 characters is rejected', async ({ page }) => {
    await expect(await type(page, 'Username', 'abcd')).toHaveText('Should be at least 5 characters');
    await expect(await type(page, 'Username', 'qaaib')).toHaveCount(0);
  });

  test('TC-ADM-011 Username longer than 40 characters is rejected', async ({ page }) => {
    const forty = 'qaai' + 'b'.repeat(36);
    await expect(await type(page, 'Username', forty)).toHaveCount(0);
    await expect(await type(page, 'Username', forty + 'b')).toHaveText('Should not exceed 40 characters');
  });

  test('TC-ADM-013 Existing username is flagged whatever its letter case', async ({ page }) => {
    await expect(await type(page, 'Username', 'Admin')).toHaveText('Already exists');
    // clear in between, so the second check cannot pass on the first value's message
    await type(page, 'Username', '');
    await expect(group(page, 'Username')).not.toContainText('Already exists');
    await expect(await type(page, 'Username', 'admin')).toHaveText('Already exists');
  });

  test('TC-ADM-015 Password shorter than 7 characters is rejected by the form', async ({ page }) => {
    await expect(await type(page, 'Password', 'Abcde1')).toHaveText('Should have at least 7 characters');
    await type(page, 'Password', 'Abcdef1');
    await expect(group(page, 'Password'), 'no length message').not.toContainText('Should have at least');
  });

  test('TC-ADM-016 Password without a number is rejected by the form', async ({ page }) => {
    await expect(await type(page, 'Password', 'abcdefgh')).toHaveText('Your password must contain minimum 1 number');
  });

  test('TC-ADM-017 Password containing a space is rejected by the form', async ({ page }) => {
    await expect(await type(page, 'Password', 'Abc def1!x')).toHaveText('Your password should not contain spaces');
  });
});

test('TC-ADM-023 Saving an empty Add User form flags every required field', async ({ page, users, userForm }) => {
  await users.goto();
  const before = await recordCount(page);
  await userForm.gotoAdd();

  await userForm.saveButton.click();

  await expect(page).toHaveURL(/\/admin\/saveSystemUser$/);
  for (const f of ['User Role', 'Employee Name', 'Status', 'Username', 'Password', 'Confirm Password']) {
    await expect(fieldMessage(page, f), `${f}: Required`).toHaveText('Required');
  }
  await users.goto();
  expect(await recordCount(page), 'user count unchanged').toBe(before);
});
