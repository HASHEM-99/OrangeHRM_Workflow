// TC-ADM-044. Typing only; the form is left with Cancel.
import { test, expect } from '../../fixtures';
import { ENTITIES } from '../../data/entities';
import { ReferenceListPage } from '../../pages/ReferenceListPage';
import { decode } from '../../support/api';
import { input } from '../../support/oxd';

test('TC-ADM-044 Existing job title is flagged as already existing', async ({ page, api }) => {
  // an existing title read at run time (visitor data changes, F-03); a plain name avoids typing issues
  const titles = (await api.list('/admin/job-titles?limit=200')).map((t: any) => decode(t.title));
  const existing = titles.find((t) => /^[A-Za-z][A-Za-z .&'-]{2,40}$/.test(t));
  expect(existing, 'an existing job title with a plain name').toBeTruthy();

  const jt = new ReferenceListPage(page, ENTITIES.jobTitle, api);
  await jt.gotoAdd();
  await input(page, 'Job Title').fill(existing!);
  await input(page, 'Job Title').press('Tab');

  await expect(jt.message()).toHaveText('Already exists');
  await page.getByRole('button', { name: 'Cancel' }).click();
});
