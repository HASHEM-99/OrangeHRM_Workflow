// M6 deliverable 3: m6-final-reporting/deliverables/final-submission/implementation-summary.xlsx (Node built-ins only, F1-2),
// generated from m6-final-reporting/reports/model.json. Sheet order per F1-3: Milestone Summary first, then the supporting sheets.
//   node m6-final-reporting/scripts/build-workbook.mjs
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { OUT, loadModel, facts, statusVocabulary, footer } from './common.mjs';
import { writeXlsx } from './xlsx.mjs';

const m = loadModel();
const lines = (a) => (a || []).map((x) => `• ${x}`).join('\n');
export const SHEETS = ['Milestone Summary', 'Milestone Steps', 'Deliverables', 'Test Results', 'Defects and Open Items', 'Decisions', 'About'];

export function workbookSheets(model) {
  const msSheet = { name: SHEETS[0], columns: [
    { header: 'Milestone', width: 10 }, { header: 'Name', width: 22 }, { header: 'Goal', width: 40 }, { header: 'Inputs', width: 34 }, { header: 'How it was implemented', width: 70 },
    { header: 'Reusable solution (skills)', width: 30 }, { header: 'Scripts', width: 40 }, { header: 'Tools and MCP servers', width: 34 }, { header: 'Outputs', width: 44 },
    { header: 'Review rounds', width: 22 }, { header: 'Approval as recorded', width: 44 }, { header: 'Status', width: 14 }, { header: 'Evidence', width: 30 },
    { header: 'Reviewer (HASHEM) contribution', width: 60 }, { header: 'Claude (Claude Code) contribution', width: 46 }, { header: 'External', width: 30 }, { header: 'Limitations, not done or not verified', width: 50 },
  ], rows: model.milestones.map((x) => [x.id, x.name, x.goal, lines(x.inputs), lines(x.activities), lines(x.skills), lines(x.scripts), lines(x.tools), lines(x.outputs),
    x.reviews.join(', ') || 'none recorded', `${x.statusRecorded}${x.approvedOn && x.approvedOn !== '—' ? ` (on ${x.approvedOn})` : ''}`, x.status, lines(x.evidence), lines(x.reviewer), lines(x.claude), lines(x.external) || '—', lines(x.limitations) || '—']) };
  const steps = [];
  for (const x of model.milestones) for (const s of model.skills.filter((k) => k.milestone === x.id)) {
    if (!s.steps.length) steps.push([x.id, s.name, '', s.vendored ? 'Vendored skill used through the project wrappers (D-039); its own instructions are not used directly' : 'No numbered instructions', `.claude/skills/${s.name}/SKILL.md`]);
    s.steps.forEach((st, i) => steps.push([x.id, s.name, i + 1, st, `.claude/skills/${s.name}/SKILL.md`]));
  }
  return [msSheet,
    { name: SHEETS[1], columns: [{ header: 'Milestone', width: 10 }, { header: 'Skill', width: 26 }, { header: 'Step', width: 6 }, { header: 'Instruction (from the skill)', width: 100 }, { header: 'Source', width: 44 }], rows: steps },
    { name: SHEETS[2], columns: [{ header: 'Milestone', width: 10 }, { header: 'Expected output (brief)', width: 40 }, { header: 'Delivered at', width: 60 }, { header: 'Exists', width: 8 }, { header: 'Status', width: 34 }, { header: 'Note', width: 50 }],
      rows: model.deliverables.map((d) => [d.milestone, d.expected, d.path, d.exists ? 'yes' : 'no', d.status, d.note]) },
    { name: SHEETS[3], columns: [{ header: 'Test case', width: 13 }, { header: 'Title', width: 50 }, { header: 'Area', width: 18 }, { header: 'Requirements', width: 26 }, { header: 'Priority', width: 9 }, { header: 'Phase', width: 11 },
      { header: 'Interface', width: 10 }, { header: 'Valid in Scope', width: 13 }, { header: 'Needs Automation', width: 13 }, { header: 'M4 status', width: 12 }, { header: 'M4 note', width: 50 }, { header: 'M4 defect', width: 10 },
      { header: 'M5 automated', width: 11 }, { header: 'M5 status (latest)', width: 13 }, { header: 'M5 classification', width: 50 }, { header: 'M5 defect', width: 10 }, { header: 'Healing', width: 30 }, { header: 'M5 run', width: 18 }],
      rows: model.cases.map((x) => [x.id, x.title, x.area, x.reqs, x.priority, x.phase, x.interface, x.valid, x.auto, x.m4.status, x.m4.note, x.m4.defect, x.m5.selected ? 'yes' : 'no', x.m5.status || '', x.m5.classification || '', x.m5.defect || '', x.m5.healing || '', x.m5.run || '']) },
    { name: SHEETS[4], columns: [{ header: 'Item', width: 16 }, { header: 'Kind', width: 26 }, { header: 'Summary', width: 60 }, { header: 'State', width: 44 }, { header: 'Note / later record', width: 60 }],
      rows: [...model.defects.map((d) => [d.id, 'Defect', d.title, `${d.status} | ${d.fixStatus}`, `Severity: ${d.severity}. M5: ${d.m5.join(', ')}`]),
        ...model.openItems.filter((o) => !o.kind.startsWith('Defect')).map((o) => [o.id, o.kind, o.summary, o.state, o.note])] },
    { name: SHEETS[5], columns: [{ header: 'Decision', width: 9 }, { header: 'Date', width: 11 }, { header: 'Title (from the log)', width: 70 }, { header: 'Source', width: 34 }, { header: 'Takes effect in', width: 18 }, { header: 'Status', width: 44 }],
      rows: model.decisions.map((d) => [d.id, d.date, d.title, d.source, d.effect, d.status]) },
    { name: SHEETS[6], columns: [{ header: 'Item', width: 36 }, { header: 'Value', width: 100 }], rows: [
      ['Title', 'Implementation summary: how each milestone was implemented'], ['Project', model.meta.project], ['Application under test', model.meta.aut], ['Scope', model.meta.scope],
      ['Roles', `${model.meta.reviewer}: reviewer and decision-maker. ${model.meta.agent}: AI agent. Contributions are attributed only as the records show them.`],
      ['Data model fingerprint', model.meta.fingerprint], ['Generated', model.meta.generatedAt], ['Generated by', 'm6-final-reporting/scripts/build-workbook.mjs (Node.js built-in modules only)'],
      ...facts(model).map(([k, label, v, src]) => [`Figure: ${label}`, `${v} (${src})`]),
      ...statusVocabulary.map(([s, meaning, set]) => [`Status: ${s}`, `${meaning}. Set by: ${set}`]),
      ['Sources', model.meta.sources.join('; ')], ['Note', footer(model)]] },
  ];
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  mkdirSync(OUT, { recursive: true });
  const sheets = workbookSheets(m);
  writeXlsx(`${OUT}/implementation-summary.xlsx`, { title: 'Implementation summary: OrangeHRM Admin QA', creator: 'm6-final-reporting/scripts/build-workbook.mjs', sheets });
  console.log(`${OUT}/implementation-summary.xlsx: ${sheets.map((s) => `${s.name} (${s.rows.length})`).join(', ')}`);
}
