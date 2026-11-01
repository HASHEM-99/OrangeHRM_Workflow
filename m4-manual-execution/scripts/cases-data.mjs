// M4 group B: approved data cases (m3-test-design/docs/test-data-plan.md, A1–A11; exclusions D-035). Every record
// created here is named QA_AI_<MMDD><letter>_..., tracked by the id captured at creation, and removed
// by the run itself. Deletes only ever click a selector that matches exactly one element (Playwright
// strict mode), so an ambiguous match fails instead of touching someone else's record.
import { tc, begin, end, UI, API, secrets, append, phase } from './harness.mjs';
import { join } from 'node:path';

const L = (label) => `label:text-matches("^${label}\\*?$")`;
const grp = (label) => `.oxd-input-group:has(${L(label)})`;
const inp = (label) => `${grp(label)} input`;
const area = (label) => `${grp(label)} textarea`;
const sel = (label) => `.oxd-input-group:has(label:text-is("${label}")) .oxd-select-text`;
const opts = (snap) => [...snap.matchAll(/option "([^"]*)"/g)].map((m) => m[1].trim()).filter((x) => x && !/^-- ?Select ?--$/.test(x));
const flatten = (nodes, out = []) => { for (const n of nodes || []) { out.push(n); flatten(n.children, out); } return out; };
const gen = () => 'Qa' + Math.random().toString(36).slice(2, 10) + '7!';

export async function runDataCases({ ui, api, anon, creds, slug }) {
  const d = new Date(); const RUN = `QA_AI_${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}a`;
  const created = []; // { kind, path, id, name }
  const track = (kind, path, id, name) => { created.push({ kind, path, id, name }); append({ type: 'cleanup', kind: 'qa_ai_record', pnr: `${kind} #${id} ${name}`, related_tc_id: null, note: 'created by this run; removed by the run (see final sweep)' }); };
  const untrack = (id, path) => { const i = created.findIndex((c) => c.id === id && c.path === path); if (i >= 0) created.splice(i, 1); };
  const bodies = {};

  // ── helpers ──
  const choose = async (label, option) => { await ui.click(sel(label)); await ui.pause(1); await ui.click(`.oxd-select-dropdown :text-is("${option}")`); await ui.pause(0.5); };
  const saved = async () => { await ui.waitText('Successfully', 15).catch(() => {}); await ui.pause(1.5); };
  const findId = async (path, name, key = 'name') => ((await ui.get(`${path}?limit=500`)).body.data || []).find((x) => x[key] === name)?.id;
  const captureBody = async (pathRe) => {
    const net = (await ui.call('browser_network_requests', { filter: '/api/v2/' })).body;
    const m = [...net.matchAll(/^(\d+)\. \[(POST|PUT)\] (\S+) => \[(\d+)\]/gm)].filter((x) => pathRe.test(x[3])).at(-1);
    if (!m) return null;
    const r = await ui.call('browser_network_request', { index: Number(m[1]), part: 'request-body' }, { soft: true });
    const j = r.body.slice(r.body.indexOf('{'), r.body.lastIndexOf('}') + 1);
    try { return JSON.parse(j); } catch { return null; }
  };
  const optionsAt = async (path, wait, label, opener) => {
    await ui.go(path); await ui.waitText(wait); await ui.pause(2);
    if (opener) { await ui.click(opener); await ui.pause(1.5); }
    await ui.click(sel(label)); await ui.pause(1);
    const o = opts(await ui.snap('.oxd-select-dropdown')); await ui.key('Escape'); return o;
  };
  // Reads the list's table once it has rendered (long lists render after the heading on a slow machine).
  const tableBody = async (sec = 25) => {
    const t0 = Date.now();
    for (;;) {
      const r = await ui.call('browser_snapshot', { target: '.oxd-table-body' }, { soft: true });
      if (!r.err) return r.body;
      if (Date.now() - t0 > sec * 1000) throw new Error(`list table not rendered within ${sec}s`);
      await ui.pause(1);
    }
  };
  const rowPageFind = async (listPath, heading, name) => {
    await ui.go(listPath); await ui.waitText(heading); await ui.formReady();
    for (let p = 1; p <= 10; p++) {
      if ((await tableBody()).includes(name)) return true;
      const nxt = await ui.call('browser_click', { element: 'next page', target: `.oxd-pagination-page-item:text-is("${p + 1}")` }, { soft: true });
      if (nxt.err) return false; await ui.pause(2);
    }
    return false;
  };
  const deleteRow = async (listPath, heading, name) => {
    if (!(await rowPageFind(listPath, heading, name))) throw new Error(`row "${name}" not found for delete`);
    await ui.click(`.oxd-table-card:has-text("${name}") button:has(.bi-trash)`, `delete ${name}`);
    await ui.waitText('Yes, Delete', 15); const dlg = await ui.snap('.oxd-dialog-sheet');
    await ui.click('button:has-text("Yes, Delete")'); await ui.waitText('Successfully', 15).catch(() => {}); await ui.pause(1.5);
    return dlg;
  };
  const listHas = async (listPath, heading, name) => rowPageFind(listPath, heading, name);
  // Edit forms load their stored values asynchronously: wait until the value is shown before typing.
  const waitValue = async (groupSel, value, sec = 25) => {
    await ui.formReady(sec); // the form also fetches lists for its validation rules before it accepts Save
    const t0 = Date.now();
    while (Date.now() - t0 < sec * 1000) {
      const r = await ui.call('browser_snapshot', { target: groupSel }, { soft: true }); // the form may still be rendering
      if (!r.err && r.body.includes(value)) return; await ui.pause(1);
    }
    throw new Error(`stored value "${value}" not loaded in the form within ${sec}s`);
  };

  // ── pre-run sweep (read-only) ──
  phase('Test Data Preparation', 'start');
  const sweep = async () => {
    const hits = [];
    for (const p of ['/admin/job-titles', '/admin/pay-grades', '/admin/employment-statuses', '/admin/job-categories', '/admin/work-shifts', '/admin/locations', '/admin/skills', '/admin/educations', '/admin/licenses', '/admin/languages', '/admin/memberships', '/admin/nationalities']) {
      const r = await api.get(`${p}?limit=500`); if (r.status !== 200) hits.push(`sweep could not read ${p} (HTTP ${r.status})`);
      for (const x of r.json?.data || []) if (/QA_AI_/.test(x.name || x.title)) hits.push(`${p} #${x.id} ${x.name || x.title}`);
    }
    const su = await api.get('/admin/subunits'), us = await api.get('/admin/users?limit=500'), em = await api.get('/pim/employees?limit=500&nameOrId=QA_AI_&includeEmployees=currentAndPast');
    for (const [n, r] of [['subunits', su], ['users', us], ['employees', em]]) if (r.status !== 200) hits.push(`sweep could not read ${n} (HTTP ${r.status})`);
    for (const u of flatten(su.json?.data)) if (/QA_AI_/.test(u.name)) hits.push(`/admin/subunits #${u.id} ${u.name}`);
    for (const u of us.json?.data || []) if (/QA_AI_/i.test(u.userName)) hits.push(`/admin/users #${u.id} ${u.userName}`);
    for (const e of em.json?.data || []) hits.push(`/pim/employees #${e.empNumber} ${e.firstName} ${e.lastName}`);
    return hits;
  };
  const pre = await sweep();
  console.log(`pre-run sweep: ${pre.length ? pre.join('; ') : 'no QA_AI_ records'}`);
  if (pre.length) throw new Error(`Stop: QA_AI_ leftovers exist before the run (${pre.join('; ')}). Ask the reviewer.`);
  phase('Test Data Preparation', 'end');

  // Re-runs only: M4_ENTITIES=key,key limits the reference-data entities; M4_SKIP_D3=1 skips the user chain.
  const only = process.env.M4_ENTITIES ? new Set(process.env.M4_ENTITIES.split(',')) : null;
  const want = (k) => !only || only.has(k);
  const apiDup = begin('TC-API-014', 'api'); // duplicate names through the API, one sub-check per entity
  const prop143 = begin('TC-ADM-143', 'ui'), prop144 = begin('TC-ADM-144', 'ui'), prop145 = begin('TC-ADM-145', 'ui');
  const emp = (await api.get('/pim/employees?limit=50&includeEmployees=onlyCurrent')).json.data.find((e) => e.empNumber !== 7);
  const J = [`/pim/viewJobDetails/empNumber/${emp.empNumber}`, 'Job Details'];
  const Q = [`/pim/viewQualifications/empNumber/${emp.empNumber}`, 'Qualifications'];
  const where = {
    jobTitle: [['PIM list', '/pim/viewEmployeeList', 'Employee Information', 'Job Title'], ['Job tab', ...J, 'Job Title'], ['Recruitment vacancy', '/recruitment/addJobVacancy', 'Add Vacancy', 'Job Title'], ['Performance KPI', '/performance/saveKpi', 'Add Key Performance Indicator', 'Job Title'], ['Directory', '/directory/viewDirectory', 'Directory', 'Job Title']],
    empStatus: [['PIM list', '/pim/viewEmployeeList', 'Employee Information', 'Employment Status'], ['Job tab', ...J, 'Employment Status']],
    jobCat: [['Job tab', ...J, 'Job Category']],
    location: [['Job tab', ...J, 'Location'], ['Directory', '/directory/viewDirectory', 'Directory', 'Location']],
    subunit: [['PIM list', '/pim/viewEmployeeList', 'Employee Information', 'Sub Unit'], ['Job tab', ...J, 'Sub Unit'], ['Leave list', '/leave/viewLeaveList', 'Leave List', 'Sub Unit']],
    payGrade: [['Salary', `/pim/viewSalaryList/empNumber/${emp.empNumber}`, 'Assigned Salary Components', 'Pay Grade', '.orangehrm-action-header:has(h6:text-is("Assigned Salary Components")) button']],
    skill: [['Qualifications Skills', ...Q, 'Skill', '.orangehrm-action-header:has(h6:text-is("Skills")) button']],
    education: [['Qualifications Education', ...Q, 'Level', '.orangehrm-action-header:has(h6:text-is("Education")) button']],
    license: [['Qualifications License', ...Q, 'License Type', '.orangehrm-action-header:has(h6:text-is("License")) button']],
    language: [['Qualifications Languages', ...Q, 'Language', '.orangehrm-action-header:has(h6:text-is("Languages")) button']],
    membership: [['Memberships', `/pim/viewMemberships/empNumber/${emp.empNumber}`, 'Assigned Memberships', 'Membership', '.orangehrm-action-header:has(h6:text-is("Assigned Memberships")) button']],
    nationality: [['Personal Details', `/pim/viewPersonalDetails/empNumber/${emp.empNumber}`, 'Personal Details', 'Nationality']],
  };
  const propCtx = { jobTitle: prop143, empStatus: prop144, jobCat: prop144, location: prop144, subunit: prop144 };
  // Each propagation case must see all three stages (create, rename, delete) for every entity in its
  // scope; if a lifecycle stopped early, the case is incomplete and is BLOCKED, never a partial PASS.
  const stagesSeen = {};
  const propagate = async (key, name, shouldExist, stage) => {
    const c = propCtx[key] || prop145;
    (stagesSeen[key] = stagesSeen[key] || new Set()).add(stage);
    for (const [w, path, wait, label, opener] of where[key] || []) {
      try { const o = await optionsAt(path, wait, label, opener); c.check(`${key} ${stage}: ${w} ${shouldExist ? 'offers' : 'no longer offers'} "${name}"`, o.includes(name) === shouldExist, `${o.length} options`); }
      catch (e) { c.check(`${key} ${stage}: ${w}`, false, `dropdown could not be opened (${String(e.message).slice(0, 80)})`); c.harness = true; }
    }
  };

  // ── D1 + D2: reference data lifecycle ──
  const ENT = [
    { key: 'jobTitle', tc: 'TC-ADM-041', list: '/admin/viewJobTitleList', head: 'Job Titles', add: '/admin/saveJobTitle', addHead: 'Add Job Title', edit: '/admin/saveJobTitle/', field: 'Job Title', api: '/admin/job-titles', k: 'title', suffix: 'JobTitle', extra: async () => ui.type(area('Job Description'), 'QA_AI test record'), soft: true },
    { key: 'empStatus', tc: 'TC-ADM-060', list: '/admin/employmentStatus', head: 'Employment Status', add: '/admin/saveEmploymentStatus', addHead: 'Add Employment Status', edit: '/admin/saveEmploymentStatus/', field: 'Name', api: '/admin/employment-statuses', suffix: 'EmpStatus' },
    { key: 'jobCat', tc: 'TC-ADM-063', list: '/admin/jobCategory', head: 'Job Categories', add: '/admin/saveJobCategory', addHead: 'Add Job Category', edit: '/admin/saveJobCategory/', field: 'Name', api: '/admin/job-categories', suffix: 'JobCat' },
    { key: 'workShift', tc: 'TC-ADM-066', list: '/admin/workShift', head: 'Work Shifts', add: '/admin/saveWorkShifts', addHead: 'Add Work Shift', edit: '/admin/saveWorkShifts/', field: 'Shift Name', api: '/admin/work-shifts', suffix: 'Shift' },
    { key: 'location', tc: 'TC-ADM-073', list: '/admin/viewLocations', head: 'Locations', add: '/admin/saveLocation', addHead: 'Add Location', edit: '/admin/saveLocation/', field: 'Name', api: '/admin/locations', suffix: 'Location', extra: async () => { await choose('Country', 'Canada'); } },
    { key: 'skill', tc: 'TC-ADM-090', list: '/admin/viewSkills', head: 'Skills', add: '/admin/saveSkills', addHead: 'Add Skill', edit: '/admin/saveSkills/', field: 'Name', api: '/admin/skills', suffix: 'Skill', extra: async () => ui.type(area('Description'), 'QA_AI test record') },
    { key: 'education', tc: 'TC-ADM-093', list: '/admin/viewEducation', head: 'Education', add: '/admin/saveEducation', addHead: 'Add Education', edit: '/admin/saveEducation/', field: 'Level', api: '/admin/educations', suffix: 'Edu' },
    { key: 'license', tc: 'TC-ADM-096', list: '/admin/viewLicenses', head: 'Licenses', add: '/admin/saveLicenses', addHead: 'Add License', edit: '/admin/saveLicenses/', field: 'Name', api: '/admin/licenses', suffix: 'License' },
    { key: 'language', tc: 'TC-ADM-099', list: '/admin/viewLanguages', head: 'Languages', add: '/admin/saveLanguages', addHead: 'Add Language', edit: '/admin/saveLanguages/', field: 'Name', api: '/admin/languages', suffix: 'Lang' },
    { key: 'membership', tc: 'TC-ADM-102', list: '/admin/membership', head: 'Memberships', add: '/admin/saveMemberships', addHead: 'Add Membership', edit: '/admin/saveMemberships/', field: 'Name', api: '/admin/memberships', suffix: 'Member' },
    { key: 'nationality', tc: 'TC-ADM-107', list: '/admin/nationality', head: 'Nationalities', add: '/admin/saveNationality', addHead: 'Add Nationality', edit: '/admin/saveNationality/', field: 'Name', api: '/admin/nationalities', suffix: 'Nation' },
  ];
  phase('Test Execution', 'start');
  for (const e of ENT) {
    if (!want(e.key)) continue;
    const c = begin(e.tc, 'ui'); const name = `${RUN}_${e.suffix}`, renamed = `${name}_Ed`;
    try {
      await ui.go(e.add); await ui.waitText(e.addHead);
      await ui.type(inp(e.field), name); if (e.extra) await e.extra();
      await ui.formReady(); await ui.click('button[type="submit"]'); await saved();
      // capture the UI's own request body before any full navigation clears the network log
      bodies[e.key] = await captureBody(new RegExp(`${e.api.replace(/\//g, '\\/')}$`));
      const id = await findId(e.api, name, e.k || 'name'); c.did(`Created "${name}" on ${e.addHead}`);
      if (id) track(e.key, e.api, id, name); // tracked for cleanup as soon as it exists
      if (!c.check(`"${name}" saved and listed`, id && await listHas(e.list, e.head, name), id ? `id ${id}` : 'not found')) throw new Error('create did not save; lifecycle stopped');
      await propagate(e.key, name, true, 'after create');
      // duplicate through the API while our record exists (TC-API-014), location excluded (Q-020)
      if (e.key !== 'location') {
        if (!bodies[e.key]) { apiDup.check(`${e.key}: duplicate rejected`, false, 'UI request body not captured; not sent (no invented payloads)'); apiDup.harness = true; }
        else { const r = await api.post(e.api, bodies[e.key]); apiDup.attempts.push({ label: `${e.key} duplicate "${name}"`, started_at: r.started_at, ended_at: r.ended_at, request_full: r.request_full, response_full: r.response_full });
          const dupId = r.status === 200 ? r.json?.data?.id : null; if (dupId) { track(e.key, e.api, dupId, `${name} (duplicate)`); await api.del(e.api, { ids: [dupId] }); untrack(dupId, e.api); }
          apiDup.check(`${e.key}: duplicate "${name}" rejected`, r.status !== 200, `HTTP ${r.status} ${JSON.stringify(r.json?.error || {}).slice(0, 80)}`); }
      }
      if (e.key === 'workShift') await tc('TC-ADM-069', 'ui', async (w) => {
        await ui.go(e.edit + id); await ui.waitText('Edit Work Shift'); await waitValue(grp('Shift Name'), name);
        for (const [from, to, label] of [['05:00 PM', '09:00 AM', 'To earlier than From'], ['09:00 AM', '09:00 AM', 'From equal to To']]) {
          await ui.type(inp('From'), from); await ui.type(inp('To'), to); await ui.key('Tab'); await ui.pause(1);
          const msg = await ui.snap(grp('To')); await ui.click('button[type="submit"]'); await ui.pause(2.5);
          const stay = (await ui.url()).includes('/admin/saveWorkShifts/'); const after = (await ui.get(`/admin/work-shifts/${id}`)).body.data;
          w.did(`Set From ${from} and To ${to}, clicked Save`);
          if (label === 'To earlier than From') w.check('"To time should be after from time" shown', msg.includes('To time should be after from time'));
          w.check(`${label}: not saved`, stay && after.startTime?.startsWith('09:00') && after.endTime?.startsWith('17:00'), `stayed on form: ${stay}; stored ${after.startTime}–${after.endTime}`);
          if (label !== 'To earlier than From') w.say(`Message for equal times: ${(msg.match(/Should|after from time|[A-Z][a-z]+ [a-z ]+/) || ['none'])[0]}`);
        }
      });
      if (e.key === 'license') await tc('TC-ADM-098', 'ui', async (w) => {
        await ui.go(e.add); await ui.waitText(e.addHead); await ui.type(inp('Name'), name); await ui.key('Tab'); await ui.pause(4);
        w.did(`Typed our license "${name}" on Add License`); w.check('"Already exists" under Name', (await ui.snap(grp('Name'))).includes('Already exists'));
      });
      // rename
      await ui.go(e.edit + id); await waitValue(grp(e.field), name); await ui.type(inp(e.field), renamed); await ui.formReady(); await ui.click('button[type="submit"]'); await saved();
      c.did(`Renamed it to "${renamed}"`);
      c.check('Only the new name is listed', await listHas(e.list, e.head, renamed) && (await findId(e.api, name, e.k || 'name')) === undefined);
      await propagate(e.key, renamed, true, 'after rename');
      // delete
      const dlg = await deleteRow(e.list, e.head, renamed); c.did('Deleted it from the list and confirmed');
      c.say(`Delete dialog: ${(dlg.match(/text: ([^\n]+)/g) || []).join(' ').slice(0, 160)}`);
      const gone = !(await listHas(e.list, e.head, renamed)); const g = await api.get(`${e.api}/${id}`);
      c.check('No longer listed after delete', gone);
      if (e.key === 'jobTitle') c.say(`GET by id after soft delete: HTTP ${g.status} (expected result Needs confirmation)`);
      else c.check('GET by id returns 404', g.status === 404, `HTTP ${g.status}`);
      if (gone) untrack(id, e.api);
      await propagate(e.key, renamed, false, 'after delete');
    } catch (err) { c.blocked = String(err.message || err); }
    end(c);
  }

  // ── Pay grade: lifecycle + currency rules + duplicate name (R-02) ──
  if (want('payGrade')) {
    const c = begin('TC-ADM-050', 'ui'); const name = `${RUN}_PayGrade`;
    try {
      await ui.go('/admin/payGrade'); await ui.waitText('Add Pay Grade'); await ui.type(inp('Name'), name);
      await ui.formReady(); await ui.click('button[type="submit"]'); await saved();
      bodies.payGrade = await captureBody(/\/admin\/pay-grades$/);
      const id = await findId('/admin/pay-grades', name); c.did(`Created pay grade "${name}"`);
      if (id) track('payGrade', '/admin/pay-grades', id, name);
      if (!c.check(`"${name}" saved`, id, id ? `id ${id}` : 'not found')) throw new Error('create did not save');
      if (bodies.payGrade) { const r = await api.post('/admin/pay-grades', bodies.payGrade); apiDup.attempts.push({ label: `payGrade duplicate "${name}"`, started_at: r.started_at, ended_at: r.ended_at, request_full: r.request_full, response_full: r.response_full }); if (r.status === 200 && r.json?.data?.id) await api.del('/admin/pay-grades', { ids: [r.json.data.id] }); apiDup.check(`payGrade: duplicate "${name}" rejected`, r.status !== 200, `HTTP ${r.status}`); }
      await propagate('payGrade', name, true, 'after create');
      await tc('TC-ADM-056', 'ui', async (w) => { await ui.go('/admin/payGrade'); await ui.waitText('Add Pay Grade'); await ui.type(inp('Name'), name); await ui.key('Tab'); await ui.pause(4); w.did(`Typed our pay grade "${name}"`); w.check('"Already exists" under Name', (await ui.snap(grp('Name'))).includes('Already exists')); });
      const cur = async () => ((await ui.get(`/admin/pay-grades/${id}/currencies?limit=50`)).body.data || []);
      const openAdd = async () => { await ui.go(`/admin/payGrade/${id}`); await ui.waitText('Edit Pay Grade'); await ui.formReady(); await ui.click('.orangehrm-action-header:has-text("Currencies") button:has-text("Add")'); await ui.pause(1.5); };
      const curForm = 'form:has(label:has-text("Minimum Salary"))';
      const pick = async (cname) => { await ui.click(`${curForm} .oxd-select-text`); await ui.pause(1); await ui.click(`.oxd-select-dropdown :text-is("${cname}")`); await ui.pause(0.5); };
      await tc('TC-ADM-051', 'ui', async (w) => {
        await openAdd(); await pick('EUR - Euro'); await ui.type(`${curForm} ${inp('Minimum Salary')}`, '2000'); await ui.type(`${curForm} ${inp('Maximum Salary')}`, '1000');
        await ui.key('Tab'); await ui.pause(1); const msg = await ui.snap(curForm); await ui.click(`${curForm} button[type="submit"]`); await ui.pause(2.5);
        w.did('Added a currency with minimum 2000 and maximum 1000, clicked Save');
        w.check('Not saved', (await cur()).length === 0, `${(await cur()).length} currencies stored`);
        w.say(`Message: ${(msg.match(/text: (Should[^\n]*)/) || [, 'none'])[1]}`);
      });
      await openAdd(); await pick('EUR - Euro'); await ui.type(`${curForm} ${inp('Minimum Salary')}`, '1000'); await ui.type(`${curForm} ${inp('Maximum Salary')}`, '2000');
      await ui.click(`${curForm} button[type="submit"]`); await saved();
      c.did('Added currency EUR - Euro, minimum 1000, maximum 2000');
      c.check('Currency 1000–2000 stored', (await cur()).some((x) => Number(x.minSalary) === 1000 && Number(x.maxSalary) === 2000));
      await tc('TC-ADM-052', 'ui', async (w) => {
        const editCur = async (max) => { await ui.go(`/admin/payGrade/${id}`); await ui.waitText('Edit Pay Grade'); await ui.formReady(); await ui.click('.oxd-table-card:has-text("Euro") button:has(.bi-pencil-fill)'); await ui.formReady(); await ui.type(`${curForm} ${inp('Minimum Salary')}`, '1'); await ui.type(`${curForm} ${inp('Maximum Salary')}`, max); await ui.key('Tab'); await ui.pause(1); const m = await ui.snap(curForm); await ui.click(`${curForm} button[type="submit"]`); await ui.pause(2.5); return m; };
        await editCur('999999999.99'); const a = (await cur())[0]; w.did('Edited the currency to maximum 999999999.99');
        w.check('999999999.99 accepted', Number(a?.maxSalary) === 999999999.99, `stored ${a?.maxSalary}`);
        for (const v of ['1000000000', '1.234']) { const m = await editCur(v); const b = (await cur())[0]; w.did(`Edited the maximum to ${v}`); w.check(`${v} rejected`, Number(b?.maxSalary) === 999999999.99, `stored ${b?.maxSalary}; message ${(m.match(/text: (Should[^\n]*|[A-Z][^\n]*decimal[^\n]*)/) || [, 'none'])[1]}`); }
      });
      await ui.go(`/admin/payGrade/${id}`); await ui.waitText('Edit Pay Grade'); await waitValue(`form:has(${L('Name')}) ${grp('Name')} >> nth=0`, name);
      await ui.type(`form:has(${L('Name')}) ${inp('Name')} >> nth=0`, `${name}_Ed`); await ui.click(`form:has(${L('Name')}) button[type="submit"] >> nth=0`); await saved();
      c.did(`Renamed it to "${name}_Ed"`); c.check('Renamed', (await findId('/admin/pay-grades', `${name}_Ed`)) === id);
      await propagate('payGrade', `${name}_Ed`, true, 'after rename');
      await deleteRow('/admin/viewPayGrades', 'Pay Grades', `${name}_Ed`); c.did('Deleted it and confirmed');
      const g = await api.get(`/admin/pay-grades/${id}`); c.check('Gone after delete (GET 404)', g.status === 404, `HTTP ${g.status}`); if (g.status === 404) untrack(id, '/admin/pay-grades');
      await propagate('payGrade', `${name}_Ed`, false, 'after delete');
    } catch (err) { c.blocked = String(err.message || err); }
    end(c);
  }

  // ── Sub unit under the root (R-07) ──
  if (want('subunit')) {
    const c = begin('TC-ADM-081', 'ui'); const name = `${RUN}_Unit`; const D = '.oxd-dialog-sheet';
    try {
      const editOn = async () => { await ui.go('/admin/viewCompanyStructure'); await ui.waitText('Organization Structure'); await ui.pause(2); await ui.click('.oxd-switch-input'); await ui.pause(1); };
      await editOn(); await ui.click('button:has-text("Add") >> nth=0'); await ui.waitText('Add Organization Unit');
      await ui.type(`${D} ${inp('Name')}`, name); await ui.formReady(); await ui.click(`${D} button[type="submit"]`); await saved();
      const unit = flatten((await ui.get('/admin/subunits')).body.data).find((u) => u.name === name);
      c.did(`Added "${name}" under the root`);
      if (unit) track('subunit', '/admin/subunits', unit.id, name);
      if (!c.check('Saved under the root', unit && unit.level === 1, unit ? `id ${unit.id}, level ${unit.level}` : 'not found')) throw new Error('create did not save');
      await propagate('subunit', name, true, 'after create');
      await editOn(); await ui.click(`.oxd-tree-node-content:has-text("${name}") button:has(.bi-pencil-fill)`); await waitValue(`${D} ${grp('Name')}`, name);
      await ui.type(`${D} ${inp('Name')}`, `${name}_Ed`); await ui.pause(2); await ui.formReady(); await ui.click(`${D} button[type="submit"]`); await saved();
      // Wait for the outcome of Save: either the dialog closes (saved) or it stays in its loading state.
      // Investigation (m4-manual-execution/evidence/investigation-TC-ADM-081): for a unit created without Unit Id and
      // Description the dialog sends nulls, the API answers 422 and the dialog never leaves loading (DEF-001).
      let open = true; for (let i = 0; i < 10 && open; i++) { open = !(await ui.call('browser_snapshot', { target: D }, { soft: true })).err; if (open) await ui.pause(1.5); }
      const ren = flatten((await ui.get('/admin/subunits')).body.data).find((u) => u.id === unit.id);
      c.did(`Renamed it to "${name}_Ed" and clicked Save`);
      c.check('Renamed', ren?.name === `${name}_Ed`, ren?.name === `${name}_Ed` ? 'saved' : `not saved: stored name "${ren?.name}"; the dialog ${open ? 'stayed open in its loading state' : 'closed'} (DEF-001: PUT /admin/subunits/{id} answers 422 for unitId/description null)`);
      const current = ren?.name || name;
      if (open) { c.did('Closed the hung dialog with Escape and reloaded the page'); await ui.key('Escape'); }
      await propagate('subunit', `${name}_Ed`, true, 'after rename');
      await editOn(); await ui.click(`.oxd-tree-node-content:has-text("${current}") button:has(.bi-trash-fill)`); await ui.click('button:has-text("Yes, Delete")'); await saved();
      const gone = !flatten((await ui.get('/admin/subunits')).body.data).some((u) => u.id === unit.id);
      const root = flatten((await ui.get('/admin/subunits')).body.data).find((u) => u.id === 1);
      c.did('Deleted it and confirmed'); c.check('Gone; root unchanged', gone && root?.name === 'OrangeHRM'); if (gone) untrack(unit.id, '/admin/subunits');
      await propagate('subunit', current, false, 'after delete');
    } catch (err) { c.blocked = String(err.message || err); }
    end(c);
  }
  const scope = new Map([[prop143, ['jobTitle']], [prop144, ['empStatus', 'jobCat', 'location', 'subunit']], [prop145, ['payGrade', 'skill', 'education', 'license', 'language', 'membership', 'nationality']]]);
  for (const pc of [prop143, prop144, prop145]) {
    if (!scope.get(pc).some(want)) continue; // not part of this (re-)run
    const missing = scope.get(pc).filter((k) => (stagesSeen[k]?.size || 0) < 3);
    if (missing.length) pc.blocked = `incomplete: the lifecycle of ${missing.join(', ')} stopped before all three stages (create, rename, delete) could be checked`;
    else if (pc.harness) pc.blocked = 'one or more dropdowns could not be opened (see Actual)';
    end(pc);
  }
  if (apiDup.harness) apiDup.blocked = 'one or more request bodies could not be captured from the UI (see Actual)';
  apiDup.did('POST each entity\'s captured create body again with our own record\'s exact name');
  if (!only) end(apiDup); // a filtered re-run covers only some entities: not logged, the full run's result stands

  // ── D3/D5/D4: our employee and ESS users ──
  const essApi = new API();
  let R20 = null, R21 = null, R22 = null, pw21 = gen(); secrets.add(pw21);
  const addEmployee = async (last) => {
    await ui.go('/pim/addEmployee'); await ui.waitText('Add Employee'); await ui.type('input[name="firstName"]', RUN); await ui.type('input[name="lastName"]', last);
    await ui.click('button[type="submit"]'); await ui.waitText('Personal Details', 40); await ui.pause(2);
    const n = Number(((await ui.url()).match(/empNumber\/(\d+)/) || [])[1]); if (!n) throw new Error('employee not created');
    track('employee', '/pim/employees', n, `${RUN} ${last}`); return n;
  };
  const addUser = async (username, pw, empLast) => {
    await ui.go('/admin/saveSystemUser'); await ui.waitText('Add User');
    await choose('User Role', 'ESS');
    await ui.type(`${grp('Employee Name')} input`, RUN); await ui.pause(3); await ui.click(`.oxd-autocomplete-option:has-text("${empLast}")`);
    await choose('Status', 'Enabled');
    await ui.type(inp('Username'), username); await ui.type('input[type="password"] >> nth=0', pw); await ui.type('input[type="password"] >> nth=1', pw);
    await ui.pause(2); await ui.formReady(); await ui.click('button[type="submit"]'); await saved();
    lastUserBody = await captureBody(/\/admin\/users$/);
    const u = ((await ui.get(`/admin/users?limit=50&username=${encodeURIComponent(username)}`)).body.data || [])[0];
    if (u) track('user', '/admin/users', u.id, username); return u;
  };
  // One browser only (memory is tight on this machine): switch users by logging out and in.
  const uiLogout = async () => { ui.who = null; await ui.call('browser_navigate', { url: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/logout' }, { soft: true }); await ui.waitText('Login', 30).catch(() => {}); };
  const uiLogin = async (user, pw) => {
    await uiLogout(); await ui.type('input[name="username"]', user); await ui.type('input[name="password"]', pw); await ui.click('button[type="submit"]');
    const t0 = Date.now(); let url = '', snap = '';
    while (Date.now() - t0 < 40000) { await ui.pause(2); url = await ui.url(); snap = await ui.snap(); if (/dashboard/.test(url) || (/auth\/login/.test(url) && /alert|Invalid credentials|disabled|terminated/i.test(snap))) break; }
    if (/dashboard/.test(url)) ui.who = { user, pass: pw }; // the user to restore if the session is lost
    return { url, snap };
  };
  const asAdmin = async () => { const l = await uiLogin(creds.user, creds.pass); if (!/dashboard/.test(l.url)) throw new Error('Admin re-login failed'); };
  const sideItems = async () => [...(await ui.snap('.oxd-sidepanel-body')).matchAll(/link "([^"]+)"/g)].map((m) => m[1]);
  const editUser = async (id, username, fn) => { await ui.go(`/admin/saveSystemUser/${id}`); await ui.waitText('Edit User'); await waitValue(grp('Username'), username); await fn(); await ui.formReady(); await ui.click('button[type="submit"]'); await saved(); };
  let lastUserBody = null;
  try {
    if (process.env.M4_SKIP_D3) throw new Error('D3/D4/D5 skipped in this run (M4_SKIP_D3: re-run of reference-data cases only)');
    R20 = await addEmployee('Employee');
    await tc('TC-ADM-012', 'ui', async (c) => {
      c.did(`Precondition: created employee ${RUN} Employee (empNumber ${R20}) in PIM`);
      R21 = await addUser(`${RUN}_ess`, pw21, 'Employee'); c.did(`Added user ${RUN}_ess (ESS, Enabled) linked to it`);
      bodies.user = lastUserBody;
      c.check('User saved', R21, R21 ? `id ${R21.id}` : 'not found');
      await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users'); await ui.type(inp('Username'), `${RUN}_ess`); await ui.click('button[type="submit"]'); await ui.pause(2.5);
      const b = await ui.snap('.oxd-table-body');
      c.check('Listed: username, ESS, employee name, Enabled', b.includes(`${RUN}_ess`) && b.includes('ESS') && b.includes(RUN) && b.includes('Enabled'));
    });
    if (!R21) throw new Error('R-21 not created; user-dependent cases blocked');
    await tc('TC-ADM-021', 'api', async (c) => {
      if (!bodies.user) throw new Error('Add User request body not captured; API attempts not sent (no invented payloads)');
      const pws = [['6 characters', 'Abcde1'], ['no number', 'Abcdefgh!'], ['contains a space', 'Abc def1!x'], ['65 characters', 'Aa1!' + 'x'.repeat(61)]];
      for (const [i, [label, pw]] of pws.entries()) {
        const body = { ...bodies.user, username: `${RUN}_pw${i + 1}`, password: pw };
        const r = await api.post('/admin/users', body); c.attempts.push({ label, started_at: r.started_at, ended_at: r.ended_at, request_full: r.request_full, response_full: r.response_full });
        if (r.status === 200 && r.json?.data?.id) { track('user', '/admin/users', r.json.data.id, body.username); await api.del('/admin/users', { ids: [r.json.data.id] }); untrack(r.json.data.id, '/admin/users'); }
        c.check(`${label}: rejected`, r.status !== 200, `HTTP ${r.status} ${JSON.stringify(r.json?.error || {}).slice(0, 100)}`);
      }
      c.did('POST /admin/users four times with policy-breaking passwords');
    });
    await tc('TC-ADM-014', 'api', async (c) => {
      if (!bodies.user) throw new Error('Add User request body not captured; API attempt not sent');
      const body = { ...bodies.user, username: `${RUN}_ESS`, password: gen() }; secrets.add(body.password);
      const r = await api.post('/admin/users', body); c.attempts.push({ label: `${RUN}_ESS`, started_at: r.started_at, ended_at: r.ended_at, request_full: r.request_full, response_full: r.response_full });
      if (r.status === 200 && r.json?.data?.id) { track('user', '/admin/users', r.json.data.id, body.username); await api.del('/admin/users', { ids: [r.json.data.id] }); untrack(r.json.data.id, '/admin/users'); }
      c.check('Rejected (not 200)', r.status !== 200, `HTTP ${r.status} ${JSON.stringify(r.json?.error || {}).slice(0, 100)}`);
      const n = ((await api.get(`/admin/users?limit=50&username=${RUN}_ESS`)).json?.data || []).length;
      c.check('Still only one user with that name (any case)', n === 1, `${n} found`);
      c.did(`POST /admin/users with username ${RUN}_ESS`);
    });
    await tc('TC-ADM-024', 'ui', async (c) => {
      const pwNew = gen(); secrets.add(pwNew);
      await editUser(R21.id, `${RUN}_ess`, async () => { await ui.click('.oxd-input-group:has-text("Change Password") .oxd-checkbox-input', 'Change Password ? Yes'); await ui.pause(1); await ui.type('input[type="password"] >> nth=0', pwNew); await ui.type('input[type="password"] >> nth=1', pwNew); await ui.pause(1.5); });
      c.did('Edited the user, ticked Change Password, entered a new password, saved');
      const old = await new API().login(`${RUN}_ess`, pw21), neu = await new API().login(`${RUN}_ess`, pwNew);
      c.check('Old password refused', !old.ok, old.location.replace(/^.*index\.php/, ''));
      c.check('New password logs in', neu.ok, neu.location.replace(/^.*index\.php/, ''));
      if (neu.ok) pw21 = pwNew;
    });
    // D5: ESS access (A8) — same browser: log out Admin, log in as our ESS user
    const essLogin = await uiLogin(`${RUN}_ess`, pw21);
    await tc('TC-ADM-030', 'ui', async (c) => {
      c.did(`Logged in as ${RUN}_ess (ESS)`); c.check('Logged in', /dashboard/.test(essLogin.url), essLogin.url.replace(/^.*index\.php/, ''));
      const items = await sideItems();
      c.check('No "Admin" in the side panel', !items.includes('Admin'), items.join(', '));
    });
    await tc('TC-ADM-031', 'ui', async (c) => {
      for (const [p, mark] of [['/admin/viewSystemUsers', 'System Users'], ['/admin/viewJobTitleList', 'Job Titles'], ['/admin/localization', 'Localization']]) {
        await ui.go(p); await ui.pause(4); const s = await ui.snap(); const url = await ui.url();
        c.check(`${p}: Admin content not shown`, !new RegExp(`heading "${mark}"`).test(s), `landed on ${url.replace(/^.*index\.php/, '')}; ${(s.match(/heading "([^"]+)"/g) || []).slice(0, 3).join(' ')}`);
      }
      c.did('As ESS, opened three Admin URLs directly');
    });
    await asAdmin();
    const el = await essApi.login(`${RUN}_ess`, pw21);
    await tc('TC-ADM-032', 'api', async (c) => {
      if (!el.ok) throw new Error('ESS API login failed');
      for (const p of ['/admin/users', '/admin/job-titles']) { const r = await essApi.get(p); c.attempts.push({ label: p, started_at: r.started_at, ended_at: r.ended_at, request_full: r.request_full, response_full: r.response_full }); c.check(`${p}: denied (not 200 with data)`, !(r.status === 200 && r.json?.data), `HTTP ${r.status} ${JSON.stringify(r.json?.error || {}).slice(0, 80)}`); }
      c.did('As ESS, GET /admin/users and /admin/job-titles');
    });
    await tc('TC-ADM-033', 'api', async (c) => {
      const r = await essApi.get('/admin/educations?limit=50'); c.attempts.push({ label: '/admin/educations', started_at: r.started_at, ended_at: r.ended_at, request_full: r.request_full, response_full: r.response_full });
      c.check('educations: 200 with the list', r.status === 200 && Array.isArray(r.json?.data), `HTTP ${r.status}, ${r.json?.data?.length} items`);
      const g = await essApi.get('/core/data-groups'); c.attempts.push({ label: '/core/data-groups', started_at: g.started_at, ended_at: g.ended_at, request_full: g.request_full, response_full: g.response_full });
      const adminWrite = JSON.stringify(g.json || {}).match(/"(admin_[a-z_]+|system_users|job_titles)"[^}]*"(canCreate|canUpdate|canDelete)":true/);
      c.check('data-groups: no create/update/delete on Admin data groups', g.status === 200 && !adminWrite, adminWrite ? adminWrite[0].slice(0, 80) : `HTTP ${g.status}`);
      c.did('As ESS, GET /admin/educations and /core/data-groups');
    });
    await tc('TC-ADM-034', 'api', async (c) => {
      if (!bodies.jobTitle) throw new Error('Job title request body not captured in TC-ADM-041; not sent');
      const body = { ...bodies.jobTitle, title: `${RUN}_EssWrite` };
      const r = await essApi.post('/admin/job-titles', body); c.attempts.push({ label: 'POST as ESS', started_at: r.started_at, ended_at: r.ended_at, request_full: r.request_full, response_full: r.response_full });
      if (r.status === 200 && r.json?.data?.id) { track('jobTitle', '/admin/job-titles', r.json.data.id, body.title); await api.del('/admin/job-titles', { ids: [r.json.data.id] }); untrack(r.json.data.id, '/admin/job-titles'); }
      c.check('Denied (not 200)', r.status !== 200, `HTTP ${r.status} ${JSON.stringify(r.json?.error || {}).slice(0, 80)}`);
      c.check(`No job title ${RUN}_EssWrite exists`, !(await findId('/admin/job-titles', `${RUN}_EssWrite`, 'title')));
      c.did(`As ESS, POST /admin/job-titles with title ${RUN}_EssWrite`);
    });
    // D5b: Supervisor via a second employee (A10)
    let R23 = null;
    await tc('TC-ADM-035', 'ui', async (c) => {
      R23 = await addEmployee('Subordinate'); c.did(`Created employee ${RUN} Subordinate (empNumber ${R23})`);
      await ui.go(`/pim/viewReportToDetails/empNumber/${R23}`); await ui.waitText('Assigned Supervisors'); await ui.pause(2);
      await ui.click('.orangehrm-action-header:has(h6:text-is("Assigned Supervisors")) button'); await ui.pause(1.5);
      await ui.type(`${grp('Name')} input`, RUN); await ui.pause(3); await ui.click('.oxd-autocomplete-option:has-text("Employee")');
      await choose('Reporting Method', 'Direct');
      await ui.click('form:has(label:has-text("Reporting Method")) button[type="submit"]'); await saved();
      const sup = (await api.get(`/pim/employees/${R23}/supervisors`)).json?.data || [];
      c.check('Report-to saved (R-20 supervises R-23)', sup.some((s) => s.supervisor?.empNumber === R20), `${sup.length} supervisor(s)`);
      c.did('Set R-20 as the Direct supervisor of R-23 (Report-to)');
      const l = await uiLogin(`${RUN}_ess`, pw21); const side = await sideItems();
      c.check('Supervisor still has no "Admin" in the side panel', /dashboard/.test(l.url) && !side.includes('Admin'), side.join(', '));
      const sApi = new API(); await sApi.login(`${RUN}_ess`, pw21);
      for (const p of ['/admin/job-titles', '/admin/employment-statuses', '/admin/subunits']) { const r = await sApi.get(p); c.attempts.push({ label: p, started_at: r.started_at, ended_at: r.ended_at, request_full: r.request_full, response_full: r.response_full }); c.check(`${p}: 200 with data`, r.status === 200 && r.json?.data, `HTTP ${r.status}`); }
      const u = await sApi.get('/admin/users'); c.attempts.push({ label: '/admin/users', started_at: u.started_at, ended_at: u.ended_at, request_full: u.request_full, response_full: u.response_full });
      c.check('/admin/users: denied', !(u.status === 200 && u.json?.data), `HTTP ${u.status}`);
      c.did('Logged in again as R-21 (now a Supervisor) and checked the menu and APIs');
      await asAdmin(); await deletePimEmployee(R23); c.did('Cleanup: deleted R-23 in PIM');
      if ((await api.get(`/pim/employees/${R23}`)).status === 404) untrack(R23, '/pim/employees');
    });
    // A9: role change ESS → Admin → ESS
    await tc('TC-ADM-029', 'ui', async (c) => {
      const setRole = async (role) => editUser(R21.id, `${RUN}_ess`, async () => { await choose('User Role', role); });
      await setRole('Admin'); await uiLogin(`${RUN}_ess`, pw21); const a = await sideItems();
      c.check('With role Admin: "Admin" in the side panel', a.includes('Admin'), a.slice(0, 4).join(', '));
      await asAdmin(); await setRole('ESS'); await uiLogin(`${RUN}_ess`, pw21); const b = await sideItems();
      c.check('Back to ESS: "Admin" gone', !b.includes('Admin'), b.slice(0, 4).join(', '));
      await asAdmin(); c.did('Changed R-21 to Admin, logged in, changed back to ESS, logged in again');
    });
    // A6: disable / enable
    await tc('TC-AUTH-004', 'ui', async (c) => {
      const setStatus = async (s) => editUser(R21.id, `${RUN}_ess`, async () => { await choose('Status', s); });
      await setStatus('Disabled'); const l1 = await uiLogin(`${RUN}_ess`, pw21);
      const msg = (l1.snap.match(/(Account disabled|Invalid credentials|Employee is terminated)/i) || [])[1] || '';
      c.check('Disabled: login refused', /auth\/login/.test(l1.url), l1.url.replace(/^.*index\.php/, ''));
      c.check('Message "Account disabled"', /Account disabled/i.test(l1.snap), msg || 'no message captured');
      await asAdmin(); await setStatus('Enabled'); const l2 = await uiLogin(`${RUN}_ess`, pw21);
      c.check('Re-enabled: login succeeds', /dashboard/.test(l2.url), l2.url.replace(/^.*index\.php/, ''));
      await asAdmin(); c.did('Disabled R-21, tried to log in, re-enabled it, logged in');
    });
    // 3.7: delete R-21
    await tc('TC-ADM-025', 'ui', async (c) => {
      await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users'); await ui.type(inp('Username'), `${RUN}_ess`); await ui.click('button[type="submit"]'); await ui.pause(2.5);
      await ui.click(`.oxd-table-card:has-text("${RUN}_ess") button:has(.bi-trash)`); await ui.waitText('Yes, Delete', 15); const dlg = await ui.snap('.oxd-dialog-sheet');
      c.check('Confirmation dialog shown', /Are you Sure/i.test(dlg), (dlg.match(/text: ([^\n]+)/g) || []).join(' ').slice(0, 140));
      await ui.click('button:has-text("Yes, Delete")'); await saved();
      await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users'); await ui.type(inp('Username'), `${RUN}_ess`); await ui.click('button[type="submit"]'); await ui.pause(2.5);
      c.check('Search shows "No Records Found"', (await ui.snap()).includes('No Records Found'));
      const t = (await api.get(`/admin/users?limit=50&username=${RUN}_ess`)).json?.meta?.total; c.check('API total 0', t === 0, `total ${t}`);
      const l = await new API().login(`${RUN}_ess`, pw21); c.check('Login refused', !l.ok, l.location.replace(/^.*index\.php/, ''));
      if (t === 0) untrack(R21.id, '/admin/users'); c.did('Deleted R-21 from the list, searched, checked the API and tried to log in');
    });
    // 3.8: R-22
    const pw22 = gen(); secrets.add(pw22); R22 = await addUser(`${RUN}_ess2`, pw22, 'Employee');
    // C5 + TC-ADM-148 (ownership gate first; D-037)
    await tc('TC-ADM-148', 'ui', async (c) => {
      const e = await api.get(`/pim/employees/${R20}`); const us = (await api.get(`/admin/users?limit=50&empNumber=${R20}`)).json?.data || [];
      const sup = (await api.get(`/pim/employees/${R20}/supervisors`)).json?.data || [], sub = (await api.get(`/pim/employees/${R20}/subordinates`)).json?.data || [];
      const gate = e.json?.data?.empNumber === R20 && e.json?.data?.firstName === RUN && us.length === 1 && us[0].id === R22?.id && !sup.length && !sub.length;
      c.did('Ownership gate: GET the employee, its users, supervisors and subordinates');
      c.say(`Gate: empNumber ${e.json?.data?.empNumber}, first name ${e.json?.data?.firstName}, users ${us.map((u) => u.userName).join(',')}, supervisors ${sup.length}, subordinates ${sub.length}`);
      if (!gate) { c.blocked = 'Ownership/dependency gate failed: not deleted (D-037). Reviewer to decide.'; return; }
      await deletePimEmployee(R20); c.did('Deleted R-20 in PIM');
      // "Gone from PIM" = not in the employee list, current or past. (A GET by id of a deleted employee
      // answers 422, not 404: the id no longer passes the "accessible employee" rule. Recorded, not asserted.)
      const g = await api.get(`/pim/employees/${R20}`);
      const still = ((await api.get(`/pim/employees?limit=50&nameOrId=${RUN}&includeEmployees=currentAndPast`)).json?.data || []).some((x) => x.empNumber === R20);
      c.check('R-20 gone from PIM (current and past)', !still, `not in the employee list; GET by id answered HTTP ${g.status}`);
      await ui.go('/admin/viewSystemUsers'); await ui.waitText('System Users'); await ui.type(inp('Username'), `${RUN}_ess2`); await ui.click('button[type="submit"]'); await ui.pause(2.5);
      c.check('User search shows "No Records Found"', (await ui.snap()).includes('No Records Found'));
      const t = (await api.get(`/admin/users?limit=50&username=${RUN}_ess2`)).json?.meta?.total; c.check('API total 0', t === 0, `total ${t}`);
      if (!still) untrack(R20, '/pim/employees'); if (t === 0) untrack(R22?.id, '/admin/users');
    });
  } catch (err) {
    console.error('D3 chain stopped:', String(err.message || err));
  } finally {
    // C6: remove anything of ours still present, by id (documented bulk DELETE {ids})
    phase('Finalization', 'start');
    for (const r of [...created].reverse()) {
      try {
        const exists = r.path === '/admin/subunits' ? flatten((await api.get('/admin/subunits')).json?.data).some((u) => u.id === r.id) : (await api.get(`${r.path}/${r.id}`)).status === 200;
        if (!exists) { untrack(r.id, r.path); continue; }
        const d = r.path === '/admin/subunits' ? await api.del(`/admin/subunits/${r.id}`) : await api.del(r.path, { ids: [r.id] });
        console.log(`cleanup ${r.kind} #${r.id} ${r.name}: HTTP ${d.status}`); if (d.status === 200) untrack(r.id, r.path);
      } catch (e) { console.log(`cleanup failed ${r.kind} #${r.id}: ${e.message}`); }
    }
    const post = await sweep();
    append({ type: 'overhead_detail', from: new Date().toISOString(), label: 'Final QA_AI_ sweep', steps: [post.length ? `Leftovers: ${post.join('; ')}` : 'No QA_AI_ records left in any list touched'] });
    console.log(`final sweep: ${post.length ? post.join('; ') : 'clean'}`);
    phase('Finalization', 'end');
  }

  async function deletePimEmployee(empNumber) {
    const e = (await api.get(`/pim/employees/${empNumber}`)).json?.data; if (!e) throw new Error(`employee ${empNumber} not found`);
    await ui.go('/pim/viewEmployeeList'); await ui.waitText('Employee Information'); await ui.pause(2);
    await ui.type(inp('Employee Id'), e.employeeId); await ui.click('button[type="submit"]'); await ui.pause(3);
    await ui.click(`.oxd-table-card:has-text("${e.employeeId}") button:has(.bi-trash)`);
    await ui.click('button:has-text("Yes, Delete")'); await saved();
  }
}
