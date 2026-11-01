// Read-only snapshot of demo data volumes (to detect a demo reset). GET only.
import { UI, API, redact } from './harness.mjs';
import { join } from 'node:path';
const ui = new UI(join('m4-manual-execution', 'evidence', 'demo-state', new Date().toISOString().replace(/[:.]/g, '-')));
const api = new API();
try {
  await ui.init(); const c = await ui.demoCredentials(); if (!(await api.login(c.user, c.pass)).ok) throw new Error('API login failed');
  const out = { at: new Date().toISOString() };
  for (const p of ['/admin/users', '/admin/job-titles', '/admin/locations', '/admin/skills', '/pim/employees']) out[p] = (await api.get(`${p}?limit=1`)).json?.meta?.total;
  out.theme = (await api.get('/admin/theme')).json?.data?.name;
  out.lastUsers = ((await api.get('/admin/users?limit=50&sortField=u.userName&sortOrder=ASC')).json?.data || []).map((u) => u.userName).slice(0, 8);
  console.log(JSON.stringify(out, null, 1));
} catch (e) { console.error(redact(String(e.message || e))); process.exitCode = 1; } finally { await ui.close(); }
