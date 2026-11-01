// Helpers for OrangeHRM's OXD widgets.
// Locator note: OXD form labels are not associated with their inputs (no for/id), so getByLabel cannot
// find them (exploration, M4 harness). Fields are scoped by their `.oxd-input-group`, filtered by the
// label text; CSS is used only where no role or label exists, and each such place says why.
import { expect, type Locator, type Page } from '@playwright/test';

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pageOf = (scope: Page | Locator): Page => (typeof (scope as Locator).page === 'function' ? (scope as Locator).page() : (scope as Page));

/** The `.oxd-input-group` whose label reads exactly `label` (a trailing required "*" is allowed). */
export function group(scope: Page | Locator, label: string): Locator {
  const page = pageOf(scope);
  return scope.locator('.oxd-input-group').filter({ has: page.locator('label').filter({ hasText: new RegExp(`^${esc(label)}\\*?$`) }) });
}
export const input = (scope: Page | Locator, label: string) => group(scope, label).locator('input');
export const textarea = (scope: Page | Locator, label: string) => group(scope, label).locator('textarea');

/**
 * Types a secret into a field without exposing it. Playwright titles fill/type steps with the typed
 * value ('Fill "{value}"'), and reports and traces keep those titles; an evaluate step is titled only
 * "Evaluate". So the value is set in the page and the same input/change events a user's typing fires
 * are dispatched, which is what OXD's v-model listens to.
 */
export async function fillSecret(field: Locator, value: string) {
  await field.click();
  await field.evaluate((el, v) => {
    const i = el as HTMLInputElement;
    i.value = v;
    i.dispatchEvent(new Event('input', { bubbles: true }));
    i.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

/** Visible OXD form loaders (a hidden spinner element can stay in the DOM permanently). */
export async function formReady(page: Page) {
  await expect(page.locator('.oxd-form-loader, .oxd-loading-spinner').filter({ visible: true })).toHaveCount(0, { timeout: 30_000 });
}

/** Opens an OXD select and picks the option with exactly this text. */
export async function choose(scope: Page | Locator, label: string, option: string) {
  const page = pageOf(scope);
  await group(scope, label).locator('.oxd-select-text').click(); // the select has no role or label link
  await page.locator('.oxd-select-dropdown').getByRole('option', { name: option, exact: true }).click();
}

/** Reads the options of an OXD select without choosing one ("-- Select --" excluded). */
export async function readOptions(scope: Page | Locator, label: string): Promise<string[]> {
  const page = pageOf(scope);
  await group(scope, label).locator('.oxd-select-text').click();
  const options = page.locator('.oxd-select-dropdown').getByRole('option');
  // options are fetched when the form loads; wait until more than the placeholder is there
  await expect.poll(() => options.count(), { timeout: 20_000 }).toBeGreaterThan(1);
  const texts = (await options.allInnerTexts()).map((t) => t.trim()).filter((t) => t && !/^-- ?Select ?--$/.test(t));
  await page.keyboard.press('Escape');
  await expect(page.locator('.oxd-select-dropdown')).toHaveCount(0);
  return texts;
}

/** Types into an OXD autocomplete and picks the suggestion containing `optionText`. */
export async function autocomplete(field: Locator, typed: string, optionText: string | RegExp) {
  await field.fill(typed);
  // suggestions render in a floating list with no accessible name; scoped by the OXD class
  await field.page().locator('.oxd-autocomplete-option').filter({ hasText: optionText }).first().click();
}

/** Message area under a field (validation text). */
export const fieldMessage = (scope: Page | Locator, label: string) => group(scope, label).locator('.oxd-input-field-error-message');

/** Table rows of an OXD list (the cards carry the row role only on an inner element). */
export const tableRows = (page: Page) => page.locator('.oxd-table-body .oxd-table-card');
export const rowWith = (page: Page, text: string) => tableRows(page).filter({ hasText: text });

/** "(n) Records Found" / "No Records Found" label of a list (a span; the toast uses a <p>). The rendered
 *  span has a leading space (EXP-013), so the match must tolerate surrounding whitespace. */
export const recordLabel = (page: Page) => page.locator('span').filter({ hasText: /^\s*(\(\d+\) Records? Found|No Records Found)\s*$/ });
export async function recordCount(page: Page): Promise<number> {
  const t = (await recordLabel(page).first().innerText()).trim();
  return /No Records/.test(t) ? 0 : Number((t.match(/\((\d+)\)/) || [])[1]);
}

/** Text of the success toast, if one appears (recorded only; message texts are Needs confirmation). */
export async function toastText(page: Page): Promise<string | null> {
  return page.locator('.oxd-toast').first().innerText({ timeout: 8_000 }).then((t) => t.replace(/\s+/g, ' ').trim()).catch(() => null);
}

/** Set comparison of UI option texts with API values (API text decoded, both trimmed). */
export function compareSets(ui: string[], api: string[]) {
  const A = new Set(ui.map((x) => x.trim())), B = new Set(api.map((x) => x.trim()));
  const missing = [...B].filter((x) => !A.has(x)), extra = [...A].filter((x) => !B.has(x));
  return { same: !missing.length && !extra.length, missing, extra, detail: `UI ${A.size} / API ${B.size}${missing.length ? `; missing in UI: ${missing.slice(0, 5).join(', ')}` : ''}${extra.length ? `; extra in UI: ${extra.slice(0, 5).join(', ')}` : ''}` };
}

/** Policy-compliant generated password (≥ 7 characters, a number, no spaces). Kept in memory only. */
export const generatePassword = () => 'Qa' + Math.random().toString(36).slice(2, 10) + '7!';
