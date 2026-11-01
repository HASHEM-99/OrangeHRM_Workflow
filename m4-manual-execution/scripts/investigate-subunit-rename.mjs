// Investigation of TC-ADM-081 (sub unit rename hangs). Repeats the approved plan step D1 1.4 once on our
// own QA_AI_ unit and captures the update request and response the dialog sends. The unit is deleted by
// id afterwards (plan C6) and the demo is swept.
import { UI, API, redact } from './harness.mjs';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const L = (label) => `label:text-matches("^${label}\\*?$")`;
const inp = (label) => `.oxd-input-group:has(${L(label)}) input`;
const D = '.oxd-dialog-sheet';
const flatten = (nodes, out = []) => { for (const n of nodes || []) { out.push(n); flatten(n.children, out); } return out; };
const out = join('m4-manual-execution', 'evidence', 'investigation-TC-ADM-081');
const ui = new UI(out); const api = new API();
const name = `QA_AI_${new Date().toISOString().slice(5, 10).replace('-', '')}inv_Unit`;
const notes = []; let id = null;
try {
  await ui.init(); const c = await ui.demoCredentials(); await ui.login(c.user, c.pass);
  if (!(await api.login(c.user, c.pass)).ok) throw new Error('API login failed');
  const editOn = async () => { await ui.go('/admin/viewCompanyStructure'); await ui.waitText('Organization Structure'); await ui.formReady(); await ui.click('.oxd-switch-input'); await ui.pause(1); };
  await editOn(); await ui.click('button:has-text("Add") >> nth=0'); await ui.waitText('Add Organization Unit'); await ui.formReady();
  await ui.type(`${D} ${inp('Name')}`, name); await ui.pause(2); await ui.click(`${D} button[type="submit"]`);
  await ui.waitText('Successfully', 15).catch(() => {}); await ui.pause(2);
  id = flatten((await api.get('/admin/subunits')).json?.data).find((u) => u.name === name)?.id;
  notes.push(`created "${name}" (id ${id})`);
  if (!id) throw new Error('create did not save');
  await editOn(); await ui.click(`.oxd-tree-node-content:has-text("${name}") button:has(.bi-pencil-fill)`);
  await ui.waitText('Edit Organization Unit', 15).catch(() => {}); await ui.pause(6); // generous: let the dialog load fully
  await ui.type(`${D} ${inp('Name')}`, `${name}_Ed`); await ui.pause(3);
  await ui.click(`${D} button[type="submit"]`); await ui.pause(8);
  const net = (await ui.call('browser_network_requests', { filter: '/api/v2/admin/subunits' })).body;
  const calls = [...net.matchAll(/^(\d+)\. \[(GET|POST|PUT|DELETE)\] (\S+) => \[(\d+)\]/gm)].map((m) => ({ i: Number(m[1]), method: m[2], url: m[3].replace(/^.*api\/v2/, ''), status: m[4] }));
  const pending = [...net.matchAll(/^(\d+)\. \[(PUT|POST)\] (\S+)\s*$/gm)].map((m) => ({ i: Number(m[1]), method: m[2], url: m[3].replace(/^.*api\/v2/, ''), status: 'no response' }));
  notes.push(`subunit API calls: ${JSON.stringify([...calls, ...pending])}`);
  for (const k of [...calls, ...pending].filter((x) => x.method === 'PUT')) {
    for (const part of ['request-body', 'response-body']) {
      const r = await ui.call('browser_network_request', { index: k.i, part }, { soft: true });
      notes.push(`PUT ${k.url} ${part}: ${redact(r.body).replace(/\s+/g, ' ').slice(0, 600)}`);
    }
  }
  const dlg = await ui.call('browser_snapshot', { target: D }, { soft: true });
  notes.push(`dialog still open after Save: ${!dlg.err}`);
  const vis = await ui.call('browser_evaluate', { function: '() => [...document.querySelectorAll(".oxd-loading-spinner")].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; }).length' }, { soft: true });
  notes.push(`visible spinners: ${(vis.body.match(/### Result\s*\n(\d+)/) || [])[1]}`);
  const stored = flatten((await api.get('/admin/subunits')).json?.data).find((u) => u.id === id);
  notes.push(`stored name after Save: ${stored?.name}`);
  await ui.take?.();
  await ui.call('browser_take_screenshot', { filename: join(out, 'TC-ADM-081_rename-dialog-after-save.png') }, { soft: true });
  const cons = await ui.call('browser_console_messages', {}, { soft: true });
  notes.push(`console: ${redact(cons.body).replace(/\s+/g, ' ').slice(0, 800)}`);
} catch (e) { notes.push(`ERROR ${redact(String(e.message || e))}`); }
finally {
  if (id) { const r = await api.del(`/admin/subunits/${id}`); notes.push(`cleanup: DELETE /admin/subunits/${id} → HTTP ${r.status}`); }
  writeFileSync(join(out, 'findings.md'), `# TC-ADM-081 investigation\n\n${notes.map((n) => `- ${n}`).join('\n')}\n`);
  console.log(notes.join('\n'));
  await ui.close();
}
