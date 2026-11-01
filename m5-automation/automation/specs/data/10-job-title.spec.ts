// TC-ADM-041, TC-ADM-143 on this run's own job titles R-01 and R-01b (A1, A4; Q-030). Each record is
// tracked by id as soon as it exists; data.teardown.ts removes anything a failed test leaves behind.
import { test, expect, recordUnconfirmed } from '../../fixtures';
import { ENTITIES, names } from '../../data/entities';
import { places } from '../../pages/DropdownProbe';
import { ReferenceListPage } from '../../pages/ReferenceListPage';
import { rowWith } from '../../support/oxd';
import { otherEmployee } from '../../support/people';
import { runPrefix, saveBody, track, untrack } from '../../support/state';

test('TC-ADM-041 Admin creates, renames and deletes a job title', async ({ page, api }) => {
  const name = names(runPrefix()).jobTitle, renamed = `${name}_Ed`;
  const jt = new ReferenceListPage(page, ENTITIES.jobTitle, api);

  const { id, request } = await jt.create(name);
  expect(id, `"${name}" saved`).toBeTruthy();
  track({ kind: 'jobTitle', path: '/admin/job-titles', id: id!, name, createdBy: 'TC-ADM-041' });
  saveBody('jobTitle', request.postDataJSON()); // reused by TC-ADM-034 (no secrets in this body)

  expect(await jt.isListed(name), `"${name}" listed`).toBe(true);
  await expect(rowWith(page, name)).toContainText('QA_AI test record');

  await jt.rename(id!, name, renamed);
  expect(await jt.isListed(renamed), 'new name listed').toBe(true);
  expect(await jt.isListed(name), 'old name no longer listed').toBe(false);

  await jt.deleteByName(renamed);
  expect(await jt.isListed(renamed), 'no longer listed after delete').toBe(false);
  untrack('/admin/job-titles', id!);
  recordUnconfirmed(`GET /admin/job-titles/${id} after the (soft) delete`, `HTTP ${(await api.get(`/admin/job-titles/${id}`)).status}`);
});

test('TC-ADM-143 New, renamed and deleted job title is reflected in the other modules', async ({ page, api, probe }) => {
  test.setTimeout(900_000);
  const name = names(runPrefix()).jobTitle143, renamed = `${name}_Ed`;
  const jt = new ReferenceListPage(page, ENTITIES.jobTitle, api);
  const at = places(await otherEmployee(api)).jobTitle;

  const { id } = await jt.create(name);
  expect(id, `"${name}" saved`).toBeTruthy();
  track({ kind: 'jobTitle', path: '/admin/job-titles', id: id!, name, createdBy: 'TC-ADM-143' });
  await probe.checkOffered('after create', at, [name], []);

  await jt.rename(id!, name, renamed);
  await probe.checkOffered('after rename', at, [renamed], [name]);

  await jt.deleteByName(renamed);
  untrack('/admin/job-titles', id!);
  await probe.checkOffered('after delete', at, [], [renamed]);
});
