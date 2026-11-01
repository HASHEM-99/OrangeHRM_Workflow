// Read-only QA_AI_ sweep (data plan §6.3) and cleanup of this run's own records by id (C6).
import { ApiClient, flatten, type Unit } from './api';
import { tracked, untrack, type Tracked } from './state';

const LISTS = ['/admin/job-titles', '/admin/pay-grades', '/admin/employment-statuses', '/admin/job-categories', '/admin/work-shifts',
  '/admin/locations', '/admin/skills', '/admin/educations', '/admin/licenses', '/admin/languages', '/admin/memberships', '/admin/nationalities'];

/** Every QA_AI_ record visible in the lists this suite can touch. Unreadable lists are reported too. */
export async function sweep(api: ApiClient): Promise<string[]> {
  const hits: string[] = [];
  for (const p of LISTS) {
    const r = await api.get(`${p}?limit=500`);
    if (r.status !== 200) { hits.push(`could not read ${p} (HTTP ${r.status})`); continue; }
    for (const x of r.json?.data ?? []) if (/QA_AI_/.test(x.name ?? x.title ?? '')) hits.push(`${p} #${x.id} ${x.name ?? x.title}`);
  }
  const su = await api.get('/admin/subunits'), us = await api.get('/admin/users?limit=500'), em = await api.get('/pim/employees?limit=500&nameOrId=QA_AI_&includeEmployees=currentAndPast');
  for (const [n, r] of [['subunits', su], ['users', us], ['employees', em]] as const) if (r.status !== 200) hits.push(`could not read ${n} (HTTP ${r.status})`);
  for (const u of flatten(su.json?.data as Unit[])) if (/QA_AI_/.test(u.name)) hits.push(`/admin/subunits #${u.id} ${u.name}`);
  for (const u of us.json?.data ?? []) if (/QA_AI_/i.test(u.userName)) hits.push(`/admin/users #${u.id} ${u.userName}`);
  for (const e of em.json?.data ?? []) hits.push(`/pim/employees #${e.empNumber} ${e.firstName} ${e.lastName}`);
  return hits;
}

async function exists(api: ApiClient, r: Tracked): Promise<boolean> {
  if (r.path === '/admin/subunits') return flatten((await api.get('/admin/subunits')).json?.data as Unit[]).some((u) => u.id === r.id);
  if (r.path === '/pim/employees') return ((await api.get(`/pim/employees?limit=50&nameOrId=${encodeURIComponent(r.name.split(' ')[0])}&includeEmployees=currentAndPast`)).json?.data ?? []).some((e: any) => e.empNumber === r.id);
  return (await api.get(`${r.path}/${r.id}`)).status === 200;
}

/**
 * Ownership gate for an employee (D-037): it must be this run's (first name = run prefix), and every
 * user linked to it must be one of this run's tracked users, and it must have no supervisor or subordinate.
 */
export async function employeeGate(api: ApiClient, empNumber: number, prefix: string): Promise<{ ok: boolean; detail: string }> {
  const e = (await api.get(`/pim/employees/${empNumber}`)).json?.data;
  const users = (await api.get(`/admin/users?limit=50&empNumber=${empNumber}`)).json?.data ?? [];
  const sup = (await api.get(`/pim/employees/${empNumber}/supervisors`)).json?.data ?? [];
  const sub = (await api.get(`/pim/employees/${empNumber}/subordinates`)).json?.data ?? [];
  const ours = new Set(tracked().filter((t) => t.path === '/admin/users').map((t) => t.id));
  const ok = e?.empNumber === empNumber && e?.firstName === prefix && users.every((u: any) => ours.has(u.id)) && !sup.length && !sub.length;
  return { ok, detail: `empNumber ${e?.empNumber}, first name ${e?.firstName}, users ${users.map((u: any) => `${u.userName}#${u.id}`).join(',') || 'none'}, supervisors ${sup.length}, subordinates ${sub.length}` };
}

/** Deletes whatever this run created and still exists, newest first, by id. Returns a line per record. */
export async function cleanupTracked(api: ApiClient, prefix: string | null): Promise<string[]> {
  const log: string[] = [];
  for (const r of [...tracked()].reverse()) {
    if (!(await exists(api, r))) { untrack(r.path, r.id); log.push(`${r.kind} #${r.id} ${r.name}: already gone`); continue; }
    if (r.path === '/pim/employees') {
      const gate = prefix ? await employeeGate(api, r.id, prefix) : { ok: false, detail: 'no run prefix' };
      if (!gate.ok) { log.push(`${r.kind} #${r.id} ${r.name}: NOT deleted, ownership gate failed (${gate.detail})`); continue; }
    }
    const d = r.path === '/admin/subunits' ? await api.del(`/admin/subunits/${r.id}`) : await api.del(r.path, { ids: [r.id] });
    if (d.status === 200) untrack(r.path, r.id);
    log.push(`${r.kind} #${r.id} ${r.name}: DELETE by id → HTTP ${d.status}`);
  }
  return log;
}
