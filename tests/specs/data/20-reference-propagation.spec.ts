// TC-ADM-144 on this run's own records R-03, R-04, R-06, R-07 (A1 + A4). The sub unit is checked last:
// its rename is known to fail on DEF-001 (open), and the test is left to fail there, not relaxed.
import { test, expect } from '../../fixtures';
import { ENTITIES, names } from '../../data/entities';
import { places } from '../../pages/DropdownProbe';
import { OrgStructurePage } from '../../pages/OrgStructurePage';
import { ReferenceListPage } from '../../pages/ReferenceListPage';
import { flatten, type Unit } from '../../support/api';
import { otherEmployee } from '../../support/people';
import { runPrefix, track, untrack } from '../../support/state';

test('TC-ADM-144 New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave', async ({ page, api, probe }) => {
  test.setTimeout(1_800_000);
  const n = names(runPrefix());
  const at = places(await otherEmployee(api));

  for (const key of ['empStatus', 'jobCat', 'location'] as const) {
    await test.step(key, async () => {
      const name = n[key], renamed = `${name}_Ed`;
      const list = new ReferenceListPage(page, ENTITIES[key], api);
      const { id } = await list.create(name);
      expect(id, `"${name}" saved`).toBeTruthy();
      track({ kind: key, path: ENTITIES[key].apiPath, id: id!, name, createdBy: 'TC-ADM-144' });
      await probe.checkOffered(`${key} after create`, at[key], [name], []);

      await list.rename(id!, name, renamed);
      await probe.checkOffered(`${key} after rename`, at[key], [renamed], [name]);

      await list.deleteByName(renamed);
      untrack(ENTITIES[key].apiPath, id!);
      await probe.checkOffered(`${key} after delete`, at[key], [], [renamed]);
    });
  }

  await test.step('subunit', async () => {
    const name = n.unit, renamed = `${name}_Ed`;
    const unitPlaces = [...at.subunitWithRoot, ...at.subunitNoRoot];
    const org = new OrgStructurePage(page);
    const stored = async (id: number) => flatten((await api.get('/admin/subunits')).json?.data as Unit[]).find((u) => u.id === id);

    await org.addUnderRoot(name);
    const unit = flatten((await api.get('/admin/subunits')).json?.data as Unit[]).find((u) => u.name === name);
    expect(unit, `"${name}" saved under the root`).toBeTruthy();
    track({ kind: 'subunit', path: '/admin/subunits', id: unit!.id, name, createdBy: 'TC-ADM-144' });
    await probe.checkOffered('subunit after create', unitPlaces, [name], []);

    const closed = await org.rename(name, renamed);
    expect((await stored(unit!.id))?.name, `sub unit renamed (dialog ${closed ? 'closed' : 'stayed in its loading state'}; known lead: DEF-001)`).toBe(renamed);
    await probe.checkOffered('subunit after rename', unitPlaces, [renamed], [name]);

    await org.delete(renamed);
    expect(await stored(unit!.id), 'sub unit deleted').toBeUndefined();
    untrack('/admin/subunits', unit!.id);
    await probe.checkOffered('subunit after delete', unitPlaces, [], [renamed]);
  });
});
