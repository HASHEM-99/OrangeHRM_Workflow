// Shared by the M6 builders: the model, the output folder, the headline facts and the status vocabulary
// (plan v0.2 §5, §7). All four deliverables take their figures and wording from here, so they cannot drift apart.
import { readFileSync } from 'node:fs';

export const OUT = 'm6-final-reporting/deliverables/final-submission';
export const ROOT = '../../../'; // from OUT back to the project root, for links
export const loadModel = () => JSON.parse(readFileSync('m6-final-reporting/reports/model.json', 'utf8'));
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Headline facts: [key, label, value, source]. The verifier compares these across all four deliverables. */
export function facts(m) {
  const c = m.counts;
  return [
    ['reqTotal', 'Requirements in the PRD', c.reqTotal, 'm1-exploration-prd/docs/PRD.md (m2-deep-exploration/scripts/build-rtm.mjs --check)'],
    ['reqInScope', 'Requirements in scope (Admin)', c.reqInScope, 'm2-deep-exploration/docs/rtm-scope.json'],
    ['reqCovered', 'In-scope requirements covered by test cases', c.reqCovered, 'm3-test-design/scripts/build-test-cases.mjs --check'],
    ['tcTotal', 'Test cases designed', c.tcTotal, 'm3-test-design/test-data/test-cases.csv'],
    ['tcValidYes', 'Test cases Valid in Scope = Yes', c.tcValidYes, 'm3-test-design/test-data/test-cases.csv'],
    ['m4Executed', 'M4: test cases executed', c.m4Executed, 'm4-manual-execution/reports/manual-execution-results.csv'],
    ['m4Passed', 'M4: Passed', c.m4Passed, 'm4-manual-execution/reports/manual-execution-results.csv'],
    ['m4Failed', 'M4: Failed', c.m4Failed, 'm4-manual-execution/reports/manual-execution-results.csv'],
    ['m4Blocked', 'M4: Blocked', c.m4Blocked, 'm4-manual-execution/reports/manual-execution-results.csv'],
    ['m4NotExecuted', 'M4: Not Executed (by design)', c.m4NotExecuted, 'm4-manual-execution/reports/manual-execution-results.csv'],
    ['m5Selected', 'M5: test cases automated', c.m5Selected, 'm5-automation/docs/m5-automation-selection.md'],
    ['m5Passed', 'M5 latest result: Passed', c.m5Passed, 'm5-automation/reports/automation-results.csv'],
    ['m5Failed', 'M5 latest result: Failed', c.m5Failed, 'm5-automation/reports/automation-results.csv'],
    ['m5Runs', 'M5: automated runs', c.m5Runs, 'm5-automation/reports/<runId>/summary.json'],
    ['healingTotal', 'Healing experiments (M5)', c.healingTotal, 'm5-automation/docs/healing-experiments.md'],
    ['defects', 'Confirmed application defects', c.defects, 'project/defects.md'],
    ['openQuestions', 'Open questions and manual actions (decision log)', c.openQuestions, 'project/logs/decision-log.md'],
  ];
}

export const statusVocabulary = [
  ['Approved', 'The reviewer approved it', 'An R- or D- entry with an approval'],
  ['Completed, awaiting review', 'Delivered; review outcome not yet recorded', 'An R- entry with outcome "Pending"'],
  ['In progress', 'Started, not delivered', 'M6 until final sign-off (F2)'],
  ['Pending decision', 'Waiting on the reviewer', 'An open D-/Q- item or a "Pending" outcome'],
  ['Planned', 'Defined, not started', 'Plan or brief only'],
  ['Superseded / Deferred / Dropped', 'Replaced or not done, with the decision', 'The superseding D-ID'],
  ['Open question', 'Q-NNN still open', 'Decision log, m5-automation/docs/m5-open-questions.json'],
  ['Known limitation', 'Accepted, documented gap', 'M5 summary §7, D-069'],
  ['Passed / Failed / Blocked / Not Executed', 'Test execution status, kept as executed', 'Run results; a classification or note never changes it'],
];

/** The three M5 failures, in the same words everywhere (D3, D4, D5). */
export function m5Failures(m) {
  const by = (id) => m.cases.find((x) => x.id === id);
  return [
    ['TC-ADM-144', by('TC-ADM-144').m5.status, 'Application defect DEF-001 (EXP-036). The sub unit rename returns HTTP 422 and the dialog keeps loading; confirmed from this run\'s own evidence.'],
    ['TC-ADM-148', by('TC-ADM-148').m5.status, 'Environment: the shared demo was reset during the run (EXP-037). Not rerun; the result stays Failed and the behaviour is unverified by M5.'],
    ['TC-ADM-023', by('TC-ADM-023').m5.status, 'Open question Q-031, not a confirmed defect. Observed: saving an empty Add User form shows "Passwords do not match" under Confirm Password instead of "Required". The expected result is unchanged; whether it is correct still needs confirmation.'],
  ];
}

export const footer = (m) => `Generated ${m.meta.generatedAt} from m6-final-reporting/reports/model.json (fingerprint ${m.meta.fingerprint}) by m6-final-reporting/scripts/. Every figure comes from the project records; nothing was entered by hand.`;
