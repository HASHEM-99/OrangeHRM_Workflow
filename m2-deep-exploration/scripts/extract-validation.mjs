// Turns the form snapshots of a validation pass (m2-deep-exploration/plans/m2-02-*.json,
// run by mcp-run.mjs) into a markdown table: case | field value(s) typed |
// message(s) shown | password strength label | step errors.
//
//   node m2-deep-exploration/scripts/extract-validation.mjs m2-deep-exploration/evidence/02-admin-validation [> table.md]

import { readdirSync, readFileSync } from 'node:fs';

const dir = process.argv[2];
const files = readdirSync(dir).sort((a, b) => parseInt(a) - parseInt(b));
const forms = files.filter((f) => f.endsWith('-form.md'));
const STRENGTH = new Set(['Very Weak', 'Weak', 'Better', 'Strong', 'Strongest']);

console.log('| Case | Typed (field: value, truncated) | Message(s) shown | Strength label | Errors |');
console.log('|---|---|---|---|---|');
for (const f of forms) {
  const name = f.replace(/^\d+-/, '').replace(/-form\.md$/, '');
  const text = readFileSync(`${dir}/${f}`, 'utf8');
  // Sequence of textbox and text entries, in snapshot order.
  const seq = [];
  for (const line of text.split('\n')) {
    let m = line.match(/- textbox(?: "([^"]*)")?(?: \[[^\]]*\])*(?:: (.*))?$/);
    if (m) { seq.push({ t: 'box', value: (m[2] || '').trim() }); continue; }
    m = line.match(/- generic(?: \[[^\]]*\])*: (.+)$/);
    if (m) seq.push({ t: 'text', value: m[1].replace(/^"|"$/g, '').trim() });
  }
  const typed = []; const messages = []; const strength = [];
  for (let i = 0; i < seq.length; i++) {
    const e = seq[i];
    if (e.t !== 'box') continue;
    // The label is the closest preceding text that isn't a message or strength label.
    let j = i - 1; while (j >= 0 && (seq[j].t !== 'text' || STRENGTH.has(seq[j].value))) j--;
    const label = j >= 0 ? seq[j].value.replace(/\*$/, '') : '?';
    if (e.value) typed.push(`${label}: ${e.value.length > 24 ? e.value.slice(0, 12) + `…(${e.value.length} chars)` : e.value}`);
    // Messages: texts directly after the box, up to the next label (a text followed by a box or a select).
    for (let k = i + 1; k < seq.length && seq[k].t === 'text'; k++) {
      const v = seq[k].value;
      const next = seq[k + 1];
      const isLabel = /\*$/.test(v) || (next && (next.t === 'box' || next.value === '-- Select --'));
      if (STRENGTH.has(v)) { strength.push(v); continue; }
      if (isLabel || v === '-- Select --') break;
      // Only validation wording counts as a message. This skips static text such as
      // the file-upload widget labels ("Browse", "No file chosen") under textareas.
      if (/required|should|exist|invalid|match|must|contain|exceed|least|after|greater|allowed|format|number|space/i.test(v)) {
        messages.push(`${label}: "${v}"`);
      }
    }
  }
  // Text messages after selects (e.g. "Required" under a select) are not needed for these cases.
  const stepErrors = files.filter((x) => x.includes(`-${name}-`) && readFileSync(`${dir}/${x}`, 'utf8').includes('### Error')).length;
  console.log(`| ${name} | ${typed.join('; ') || '–'} | ${messages.join('; ') || '**none**'} | ${strength.join(', ') || '–'} | ${stepErrors || ''} |`);
}
