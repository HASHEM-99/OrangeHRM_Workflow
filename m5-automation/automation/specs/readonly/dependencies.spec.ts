// TC-ADM-140, 141, 142. Admin lists compared with the dropdowns of other modules and of an existing
// employee's forms, which are opened but never saved (DropdownProbe has no save action).
import { test, expect } from '../../fixtures';
import { places, type DropdownProbe, type Place } from '../../pages/DropdownProbe';
import { ApiClient, decode, flatten, type Unit } from '../../support/api';
import { compareSets } from '../../support/oxd';
import { otherEmployee as anyOtherEmployee } from '../../support/people';

const names = async (api: ApiClient, path: string, key = 'name') => (await api.list(path)).map((x: any) => decode(x[key]));

/** Each place must offer exactly the Admin list. Soft assertions so every place is checked; a miss still fails the test. */
async function checkAll(probe: DropdownProbe, list: Place[], want: string[], what: string) {
  for (const p of list) {
    await test.step(`${p.where}: ${p.label}`, async () => {
      const r = compareSets(await probe.options(p), want);
      expect.soft(r.same, `${p.where} ${p.label} offers exactly the Admin ${what} (${r.detail})`).toBe(true);
    });
  }
}

test('TC-ADM-140 Job title options in PIM, Recruitment, Performance and Directory match Admin\'s list', async ({ api, probe }) => {
  test.setTimeout(600_000);
  const at = places(await anyOtherEmployee(api));
  const titles = await names(api, '/admin/job-titles?limit=500', 'title');
  await checkAll(probe, at.jobTitle, titles, 'job titles');
});

test('TC-ADM-141 Employment status, job category, sub unit and location options match Admin', async ({ api, probe }) => {
  test.setTimeout(600_000);
  const at = places(await anyOtherEmployee(api));
  const statuses = await names(api, '/admin/employment-statuses?limit=500');
  const categories = await names(api, '/admin/job-categories?limit=500');
  const locations = await names(api, '/admin/locations?limit=500');
  const units = flatten((await api.get('/admin/subunits')).json?.data as Unit[]);
  const withRoot = units.map((u) => decode(u.name)), noRoot = units.filter((u) => u.id !== 1).map((u) => decode(u.name));

  await checkAll(probe, at.empStatus, statuses, 'employment statuses');
  await checkAll(probe, at.jobCat, categories, 'job categories');
  await checkAll(probe, at.subunitWithRoot, withRoot, 'sub units (with the root)');
  await checkAll(probe, at.subunitNoRoot, noRoot, 'sub units (without the root)');
  await checkAll(probe, at.location, locations, 'locations');
});

test('TC-ADM-142 Pay grade, skill, membership and nationality options in PIM match Admin', async ({ api, probe }) => {
  test.setTimeout(600_000);
  const emp = await anyOtherEmployee(api);
  const at = places(emp);
  const own = (await api.list(`/pim/employees/${emp}/skills?limit=50`)).map((s: any) => decode(s.skill?.name));

  await checkAll(probe, at.payGrade, await names(api, '/admin/pay-grades?limit=500'), 'pay grades');
  await checkAll(probe, at.skill, (await names(api, '/admin/skills?limit=500')).filter((s) => !own.includes(s)), 'skills minus the employee\'s own');
  await checkAll(probe, at.membership, await names(api, '/admin/memberships?limit=500'), 'memberships');
  await checkAll(probe, at.nationality, await names(api, '/admin/nationalities?limit=500'), 'nationalities');
});
