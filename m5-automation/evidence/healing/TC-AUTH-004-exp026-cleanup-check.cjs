// EXP-026 independent read-only cleanup check (GET only, Admin session from the run's storage state). Prints no secrets.
const path = require('path');
const { request } = require(path.join(process.cwd(), 'node_modules', '@playwright', 'test'));
const API = 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2';
(async () => {
  const ctx = await request.newContext({ storageState: 'tests/.auth/storageState.admin.json' });
  const get = async (p) => { const r = await ctx.get(API + p, { timeout: 60000 }); return { status: r.status(), json: r.ok() ? await r.json() : null }; };
  const out = { at: new Date().toISOString() };
  const users = await get('/admin/users?limit=500');
  out.users = { status: users.status, total: users.json?.meta?.total, qaai: (users.json?.data ?? []).filter((u) => /QA_AI_/i.test(u.userName)).map((u) => u.userName) };
  for (const scope of ['current', 'currentAndPast', 'past']) {
    const e = await get(`/pim/employees?limit=500&nameOrId=QA_AI_&includeEmployees=${scope}`);
    out[`employees_${scope}`] = { status: e.status, count: (e.json?.data ?? []).length, names: (e.json?.data ?? []).map((x) => `${x.firstName} ${x.lastName}`) };
  }
  for (const u of ['QA_AI_1101a_ess', 'QA_AI_1101a_ess2']) {
    const v = await get(`/admin/validation/user-name?userName=${encodeURIComponent(u)}`);
    out[`usernameFree_${u}`] = { status: v.status, valid: v.json?.data?.valid };
  }
  console.log(JSON.stringify(out, null, 1));
  await ctx.dispose();
})().catch((e) => { console.error(e.message); process.exit(1); });
