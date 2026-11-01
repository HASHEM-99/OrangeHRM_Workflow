// M6 deliverable 4: m6-final-reporting/deliverables/final-submission/workflow-diagram.html (inline SVG, self-contained), generated from
// m6-final-reporting/reports/model.json. Part A: the end-to-end workflow. Part B: one flowchart per milestone (plan v0.2 §4.4).
// Part C: sequence diagrams for M4 and M5 (F1-4).
//   node m6-final-reporting/scripts/build-diagram.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { OUT, loadModel, esc, footer } from './common.mjs';

const m = loadModel();
const wrap = (s, n) => { const out = []; let line = ''; for (const w of String(s).split(/\s+/)) { if ((line + ' ' + w).trim().length > n) { if (line) out.push(line); line = w; } else line = (line + ' ' + w).trim(); } if (line) out.push(line); return out; };
const text = (x, y, lines, cls = '', lh = 15, anchor = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join('')}</text>`;
const arrowDefs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="ahead"/></marker></defs>`;

// ── Part A: end to end ──
const A = (() => {
  const W = 980, rowH = 168, top = 20, H = top + m.milestones.length * rowH;
  const g = m.milestones.map((x, i) => {
    const y = top + i * rowH, gate = x.id === 'M6' ? 'Final sign-off (F2): pending' : `Approval: ${x.statusRecorded.split(':')[0]}`;
    const prod = wrap(x.outputs.join('; '), 66), prodLines = prod.length > 3 ? [...prod.slice(0, 2), `${prod[2].slice(0, 40)} … (more in the workbook)`] : prod;
    const box = `<rect x="20" y="${y}" width="380" height="118" rx="10" class="ms ${x.status === 'Approved' ? 'ok' : 'wip'}"/>`
      + text(36, y + 26, [`${x.id}  ${x.name}`], 'h') + text(36, y + 48, wrap(`Skills: ${x.skills.join(', ')}`, 52).slice(0, 2), 's')
      + text(36, y + 86, wrap(gate, 54).slice(0, 2), 's') + `<text x="388" y="${y + 110}" class="st" text-anchor="end">${esc(x.status)}</text>`;
    const io = text(440, y + 18, ['Receives'], 'k') + text(440, y + 36, wrap(x.inputs.join('; '), 70).slice(0, 2), 's')
      + text(440, y + 74, ['Produces'], 'k') + text(440, y + 92, prodLines, 's');
    const next = i < m.milestones.length - 1 ? `<line x1="210" y1="${y + 118}" x2="210" y2="${y + rowH}" class="ar" marker-end="url(#ah)"/>` + text(222, y + 146, [`approved outputs → ${m.milestones[i + 1].id}`], 't') : '';
    const loop = `<path d="M400,${y + 40} C430,${y + 40} 430,${y + 80} 400,${y + 80}" class="lp" marker-end="url(#ah)"/>`;
    return `<g data-milestone="${x.id}" data-status="${esc(x.status)}">${box}${loop}${io}${next}</g>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="End-to-end workflow M0 to M6">${arrowDefs}${g}</svg>`;
})();
const trace = (() => {
  const items = [['REQ', 'PRD requirement'], ['TC', 'Test case (CSV)'], ['Result', 'M4 / M5 execution'], ['DEF', 'Defect (if confirmed)'], ['Spec', 'Playwright test title']];
  return `<svg viewBox="0 0 980 90" role="img" aria-label="Traceability chain">${arrowDefs}${items.map(([k, d], i) => `<rect x="${10 + i * 196}" y="15" width="160" height="56" rx="8" class="ms ok"/>${text(90 + i * 196, 40, [k], 'h', 15, 'middle')}${text(90 + i * 196, 60, [d], 's', 15, 'middle')}${i < 4 ? `<line x1="${170 + i * 196}" y1="43" x2="${206 + i * 196}" y2="43" class="ar" marker-end="url(#ah)"/>` : ''}`).join('')}</svg>`;
})();

// ── Part B: one flowchart per milestone ──
const flowSvg = (id) => {
  const steps = m.flows[id], W = 340, nodeH = 44, gap = 24, H = 16 + steps.length * (nodeH + gap);
  const nodes = steps.map(([label, kind, gateId], i) => {
    const y = 10 + i * (nodeH + gap), lines = wrap(gateId ? `${gateId} · ${label}` : label, 42).slice(0, 2);
    const shape = kind === 'gate' ? `<polygon points="${30},${y + nodeH / 2} ${50},${y} ${W - 50},${y} ${W - 30},${y + nodeH / 2} ${W - 50},${y + nodeH} ${50},${y + nodeH}" class="n gate"/>` : `<rect x="20" y="${y}" width="${W - 40}" height="${nodeH}" rx="${kind === 'output' ? 2 : 10}" class="n ${kind}"/>`;
    return shape + text(W / 2, y + (lines.length > 1 ? 18 : 27), lines, 'nt', 14, 'middle') + (i < steps.length - 1 ? `<line x1="${W / 2}" y1="${y + nodeH}" x2="${W / 2}" y2="${y + nodeH + gap}" class="ar" marker-end="url(#ah)"/>` : '');
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${id} reusable solution flow">${arrowDefs}${nodes}</svg>`;
};
const B = m.milestones.map((x) => `<article class="card" data-flow="${x.id}"><h3>${esc(x.id)} ${esc(x.name)} <span class="st2">${esc(x.status)}</span></h3>${flowSvg(x.id)}<p class="note">Skills: ${esc(x.skills.join(', '))}. Scripts: ${esc(x.scripts.slice(0, 4).join(', '))}${x.scripts.length > 4 ? ' …' : ''}.</p></article>`).join('');

// ── Part C: sequence diagrams ──
const seqSvg = (key) => {
  const s = m.sequences[key], n = s.actors.length, colW = 175, W = 30 + n * colW, top = 20, headH = 64, rowH = 62, H = top + headH + 30 + s.messages.length * rowH;
  const cx = (i) => 30 + i * colW + colW / 2 - 15;
  const heads = s.actors.map((a, i) => `<rect x="${cx(i) - 78}" y="${top}" width="156" height="${headH}" rx="8" class="ms ok"/>${text(cx(i), top + 20, wrap(a, 22).slice(0, 3), 's', 15, 'middle')}<line x1="${cx(i)}" y1="${top + headH}" x2="${cx(i)}" y2="${H - 10}" class="ll"/>`).join('');
  const msgs = s.messages.map(([f, t, label, kind], k) => { const y = top + headH + 48 + k * rowH, reply = kind === 'reply';
    return `<line x1="${cx(f)}" y1="${y}" x2="${cx(t)}" y2="${y}" class="ar${reply ? ' rp' : ''}" marker-end="url(#ah)"/>` + text((cx(f) + cx(t)) / 2, y - 34, wrap(`${k + 1}. ${label}`, Math.max(28, Math.floor(Math.abs(cx(t) - cx(f)) / 6.4))).slice(0, 3), 't', 13, 'middle'); }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.title)}" data-sequence="${key}">${arrowDefs}${heads}${msgs}</svg>`;
};

const css = `:root{--bg:#f7f8fa;--fg:#1d2430;--mut:#5b6575;--card:#fff;--line:#c9d1de;--acc:#2f5fb3;--ok:#e8f1e9;--okb:#1e7a3c;--wip:#fdf3d8;--wipb:#9a6700;--skill:#e3ecfb;--tool:#f4f6f9;--out:#eef2f8;--gate:#fde8e6;--gateb:#b3261e}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#12151b;--fg:#e6e9ef;--mut:#a3acbb;--card:#1b2029;--line:#3a4352;--acc:#8fb3ff;--ok:#1d2b22;--okb:#5cc98a;--wip:#2d2614;--wipb:#e3b341;--skill:#1c2840;--tool:#20252f;--out:#222937;--gate:#33201f;--gateb:#ff8a80}}
:root[data-theme="dark"]{--bg:#12151b;--fg:#e6e9ef;--mut:#a3acbb;--card:#1b2029;--line:#3a4352;--acc:#8fb3ff;--ok:#1d2b22;--okb:#5cc98a;--wip:#2d2614;--wipb:#e3b341;--skill:#1c2840;--tool:#20252f;--out:#222937;--gate:#33201f;--gateb:#ff8a80}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
header,main,footer{max-width:1200px;margin:0 auto;padding:16px}h1{margin:6px 0}section{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px;margin:14px 0}
.note{color:var(--mut)}svg{width:100%;height:auto;display:block}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}.card{border:1px solid var(--line);border-radius:10px;padding:10px}.card h3{margin:4px 0 8px;font-size:1rem}
.st2{float:right;font-size:.8rem;color:var(--mut)}.legend{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:.85rem}.legend span::before{content:"";display:inline-block;width:14px;height:10px;margin-right:6px;border:1px solid var(--line);vertical-align:middle}
.l-skill::before{background:var(--skill)}.l-step::before{background:var(--card)}.l-tool::before{background:var(--tool);border-style:dashed!important}.l-output::before{background:var(--out)}.l-gate::before{background:var(--gate);border-color:var(--gateb)!important}
.ms{stroke:var(--line);stroke-width:1.2}.ms.ok{fill:var(--ok);stroke:var(--okb)}.ms.wip{fill:var(--wip);stroke:var(--wipb)}
.n{stroke:var(--line);stroke-width:1.2;fill:var(--card)}.n.skill{fill:var(--skill);stroke:var(--acc)}.n.tool{fill:var(--tool);stroke-dasharray:5 3}.n.output{fill:var(--out)}.n.gate{fill:var(--gate);stroke:var(--gateb)}
.ar{stroke:var(--fg);stroke-width:1.3}.ar.rp{stroke-dasharray:5 4}.ahead{fill:var(--fg)}.lp{fill:none;stroke:var(--acc);stroke-width:1.3;stroke-dasharray:4 3}.ll{stroke:var(--line);stroke-dasharray:4 4}
text{fill:var(--fg);font-family:system-ui,Segoe UI,sans-serif}.h{font-size:15px;font-weight:700}.s{font-size:12px}.k{font-size:12px;font-weight:700;fill:var(--acc)}.t{font-size:11.5px;fill:var(--mut)}.nt{font-size:12.5px}.st{font-size:12px;font-weight:700;fill:var(--okb)}`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Workflow Diagram</title><style>${css}</style></head><body>
<header><p class="note">OrangeHRM Admin module · AI-assisted QA workflow</p><h1>Workflow Diagram</h1><p class="note">How the reusable workflow runs from M0 to M6 (Part A), how the reusable solution of each milestone works (Part B), and the M4 and M5 interactions (Part C). Statuses and skills are taken from the same data model as the final QA report and the workbook.</p></header>
<main>
<section id="part-a"><h2>Part A · End-to-end workflow</h2><p class="note">Each milestone receives the outputs of the one before it and ends at a reviewer gate. The dashed loop on each milestone is the review cycle: approve, request changes, or decide (logged as R-/D- entries). Green: approved. Amber: in progress.</p>${A}
<h3>Traceability chain</h3>${trace}</section>
<section id="part-b"><h2>Part B · Reusable solution per milestone</h2><div class="legend"><span class="l-skill">Skill</span><span class="l-step">Step</span><span class="l-tool">Script or tool</span><span class="l-output">Output</span><span class="l-gate">Approval gate</span></div><div class="grid">${B}</div></section>
<section id="part-c"><h2>Part C · Sequence diagrams</h2><p class="note">Solid arrows are requests or actions; dashed arrows are results or replies. Sources: M4 from R4.0 to R4.2 and D-040; M5 from the G3 full-run checklist §4, D-053 and the healing process.</p>
${['M4', 'M5'].map((k) => `<h3>${esc(m.sequences[k].title)}</h3><div style="overflow-x:auto"><div style="min-width:760px">${seqSvg(k)}</div></div>`).join('')}</section>
</main><footer class="note" data-fingerprint="${esc(m.meta.fingerprint)}">${esc(footer(m))}</footer></body></html>`;
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/workflow-diagram.html`, html);
console.log(`${OUT}/workflow-diagram.html: ${(html.length / 1024).toFixed(0)} KB; ${m.milestones.length} milestones, ${Object.keys(m.flows).length} flows, ${Object.keys(m.sequences).length} sequences`);
