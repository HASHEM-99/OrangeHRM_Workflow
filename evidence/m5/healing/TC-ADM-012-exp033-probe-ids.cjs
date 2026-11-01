// EXP-033 read-only lookup: who holds Employee Id 0475 (the id the form offered at 13:18:50Z), and the highest empNumbers.
// GET only. Prints ids, empNumbers and whether a name is ours; no other personal data.
const path = require('path');
const { request } = require(path.join(process.cwd(), 'node_modules', '@playwright', 'test'));
const API = 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2';
(async () => {
  const api = await request.newContext({ storageState: 'tests/.auth/storageState.admin.json' });
  const out = { at: new Date().toISOString() };
  const r = await api.get(`${API}/pim/employees?limit=50&nameOrId=0475&includeEmployees=currentAndPast`, { timeout: 60000 });
  out.holders0475 = ((await r.json()).data ?? []).filter((e) => e.employeeId === '0475').map((e) => ({ empNumber: e.empNumber, employeeId: e.employeeId, past: !!e.terminationId, ours: /QA_AI_/.test(`${e.firstName} ${e.lastName}`) }));
  const all = await api.get(`${API}/pim/employees?limit=500&includeEmployees=currentAndPast&sortField=employee.empNumber&sortOrder=DESC`, { timeout: 60000 });
  const data = (await all.json()).data ?? [];
  out.total = data.length;
  out.topByEmpNumber = data.slice().sort((a, b) => b.empNumber - a.empNumber).slice(0, 12).map((e) => ({ empNumber: e.empNumber, employeeId: e.employeeId, ours: /QA_AI_/.test(`${e.firstName} ${e.lastName}`) }));
  out.numericIdsNear = data.filter((e) => /^\d+$/.test(e.employeeId || '') && Number(e.employeeId) >= 470).map((e) => ({ employeeId: e.employeeId, empNumber: e.empNumber })).sort((a, b) => a.employeeId.localeCompare(b.employeeId));
  console.log(JSON.stringify(out, null, 1));
  await api.dispose();
})().catch((e) => { console.error(e.message); process.exit(1); });
