// QA_AI_ sweep of the shared demo (plan §6.3). Read-only by default.
//   node m4-manual-execution/scripts/sweep.mjs                       → lists every QA_AI_ record in the lists the plan touches
//   node m4-manual-execution/scripts/sweep.mjs --delete <path>:<id>  → removes ONE of our own records by id (plan C6),
//                                                    only after re-reading it and confirming its name starts with QA_AI_
import { UI, API, redact } from './harness.mjs';
import { join } from 'node:path';

const flatten = (nodes, out = []) => { for (const n of nodes || []) { out.push(n); flatten(n.children, out); } return out; };
const ui = new UI(join('m4-manual-execution', 'evidence', 'sweep', new Date().toISOString().replace(/[:.]/g, '-')));
const api = new API();
try {
  await ui.init();
  const creds = await ui.demoCredentials();
  if (!(await api.login(creds.user, creds.pass)).ok) throw new Error('API login failed');
  const hits = [];
  for (const p of ['/admin/job-titles', '/admin/pay-grades', '/admin/employment-statuses', '/admin/job-categories', '/admin/work-shifts', '/admin/locations', '/admin/skills', '/admin/educations', '/admin/licenses', '/admin/languages', '/admin/memberships', '/admin/nationalities']) {
    const r = await api.get(`${p}?limit=500`); if (r.status !== 200) hits.push({ path: p, error: `HTTP ${r.status}` });
    for (const x of r.json?.data || []) if (/QA_AI_/.test(x.name || x.title)) hits.push({ path: p, id: x.id, name: x.name || x.title });
  }
  for (const u of flatten((await api.get('/admin/subunits')).json?.data)) if (/QA_AI_/.test(u.name)) hits.push({ path: '/admin/subunits', id: u.id, name: u.name });
  for (const u of (await api.get('/admin/users?limit=500')).json?.data || []) if (/QA_AI_/i.test(u.userName)) hits.push({ path: '/admin/users', id: u.id, name: u.userName });
  for (const e of (await api.get('/pim/employees?limit=500&nameOrId=QA_AI_&includeEmployees=currentAndPast')).json?.data || []) hits.push({ path: '/pim/employees', id: e.empNumber, name: `${e.firstName} ${e.lastName}` });
  console.log(JSON.stringify({ at: new Date().toISOString(), hits }, null, 1));

  const i = process.argv.indexOf('--delete');
  if (i > 0) {
    const [path, idStr] = process.argv[i + 1].split(':'); const id = Number(idStr);
    const hit = hits.find((h) => h.path === path && h.id === id);
    if (!hit || !/^QA_AI_/.test(hit.name)) throw new Error(`refusing: ${path}#${id} is not one of our QA_AI_ records`);
    const r = path === '/admin/subunits' ? await api.del(`${path}/${id}`) : await api.del(path, { ids: [id] });
    const after = path === '/admin/subunits' ? flatten((await api.get('/admin/subunits')).json?.data).some((u) => u.id === id) : (await api.get(`${path}/${id}`)).status === 200;
    console.log(`deleted ${path}#${id} "${hit.name}": HTTP ${r.status}; still present: ${after}`);
  }
} catch (e) { console.error(redact(String(e.message || e))); process.exitCode = 1; }
finally { await ui.close(); }
