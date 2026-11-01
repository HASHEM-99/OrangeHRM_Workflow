---
name: qa-deep-exploration
description: In-depth, evidence-based exploration of one in-scope module (UI pages, forms, validations, settings, workflows, API endpoints with sanitized request/response examples, auth) plus its proven dependencies on other modules. Produces the exploration findings, API endpoint inventory, dependency map, and updated traceability for Milestone 2. Use only after the M1 scope decision is logged.
argument-hint: "[module, e.g. admin]"
disable-model-invocation: true
---

# Detailed UI and API Exploration (Milestone 2)

## Purpose
Turn the approved scope into verified knowledge that test design (M3) can rely on: what each page and form actually does, which validations and messages exist, which API endpoints back the UI and how they authenticate, and how the module depends on and affects other modules. Breadth was covered in M1. This stage is about depth, and about **proof**.

## Required inputs
| Input | Location | Required state |
|---|---|---|
| Approval to start M2 + scope decision | `docs/logs/review-log.md`, `docs/logs/decision-log.md` | Logged (for this project: D-019 Admin-only, D-020 no data changes) |
| PRD and inventory | `docs/PRD.md`, `docs/application-inventory.md` | M1 versions |
| Playwright MCP | `.mcp.json`; tools loaded in the session, or `scripts/mcp-run.mjs` | Verified |
| Official source tag matching the AUT version | `https://github.com/orangehrm/orangehrm/tree/v5.9` | Version confirmed on the login page |

Stop and ask if the scope decision is missing or if a step would need data changes that haven't been approved.

## Expected outputs
| Output | Location |
|---|---|
| Plans (reusable) | `scripts/plans/m2-*.json` |
| UI evidence (snapshots, screenshots, API lists, response bodies) | `evidence/m2/<NN>-<run>/` |
| Source extracts with line-linked citations | `evidence/m2/source/` |
| API probes (unauthenticated and authenticated, sanitized) | `evidence/m2/api-probes/` |
| Findings | `docs/exploration-findings.md` |
| API endpoint inventory | `docs/api-endpoint-inventory.md` |
| Dependency map (table + diagram) | `docs/admin-dependency-map.md` |
| Sanitized request/response examples | `api/examples/*.json` |
| Test data needs proposal (no execution) | `docs/test-data-proposal.md` |
| Updated scope, PRD, RTM | `docs/test-scope-proposal.md`, `docs/PRD.md`, `docs/rtm-scope.json` → `docs/requirements-traceability.md` |

## Instructions
1. Read `docs/progress.md` and the decision log. Write down the scope boundary and the data rule in one line each before starting.
2. **List the module's surface from official source.** Use the plugin's `config/routes.yaml` for pages and API paths. This is a checklist of what to visit, not proof of behavior.
3. **UI pass (read-only).** For every page in the list: navigate, wait for content (`browser_wait_for`), snapshot, screenshot, and record the API calls with their response bodies (`visit` macro with `bodies: true`). Add/edit forms are opened, never saved.
4. **Validation pass (read-only).** Trigger client-side validation without submitting: type and clear a required field, type over-length values, and type values that already exist (uniqueness checks are GETs). Never click Save/Submit/Delete/Confirm. Capture the exact message text.
5. **API pass.**
   - Unauthenticated: probe each GET for 401 and record the body.
   - Authenticated: only GETs, reusing the session (the runner, or the browser's own calls).
   - Record the method, path, query params, status, top-level response shape (`data`, `meta`, `rels`), and paging/sort/filter params actually observed.
   - Write endpoints (POST/PUT/DELETE) are documented **from source only**, and labelled so, until data changes are approved.
6. **Dependency pass.** For each Admin entity or setting, look for evidence in two directions:
   - (a) another module's page calls the Admin endpoint, or displays its data (UI network evidence)
   - (b) the source shows an FK, service call, or config consumer
   
   Label each link Proven (UI), Proven (source), Partially proven, or Not found. Never draw a link without one of these.
7. **Regression risks.** Derive them only from proven dependencies and delete/update behavior. State the trigger, the affected area, and the evidence.
8. **Test data proposal.** List the scenarios that need data, the minimal data set, why, its isolation (`QA_AI_` prefix), cleanup, and the residual risk. Do **not** create anything.
9. Update the PRD (new or changed requirements with sources), `rtm-scope.json`, and regenerate the RTM (`node scripts/build-rtm.mjs`).
10. Self-review against the checklist, log the decisions and experiments, update `docs/progress.md`, and report with the six-item milestone report. Then STOP.

## Rules specific to this stage
- **Read-only on the shared demo** unless a specific data action is approved (D-020). Opening a form is fine. Saving it is not.
- **Source code proves design, the demo proves behavior.** When they disagree, the demo wins for expected results, and the difference is logged as a finding.
- Other modules are visited only to evidence a dependency. They get no findings of their own beyond that.
- Response bodies contain demo personal data (names). That's acceptable as evidence from a public demo, but **never** save request headers, cookies, or tokens.
- Wait for SPA content before every snapshot (EXP-001). The demo's data changes while you work (inventory §6), so record counts with a timestamp.

## Quality checklist
- [ ] Every page in the module's `routes.yaml` is either visited with evidence or listed as not visited, with the reason
- [ ] Every endpoint in the inventory has a source link and, for GETs, an observed status
- [ ] Every validation message quoted is observed, or marked "per source, not observed"
- [ ] Every dependency has a direction, mechanism, evidence, and confidence label. Nothing is drawn from assumption.
- [ ] Regression risks reference proven dependencies only
- [ ] No data was created, modified, or deleted (state how this was ensured)
- [ ] Secret scan clean (`grep` for password, cookie, token, Authorization)
- [ ] PRD, rtm-scope.json, and RTM are consistent (`build-rtm.mjs --check` passes)
- [ ] Unresolved questions are listed with an owner and the milestone that needs the answer
- [ ] Writing follows `.claude/skills/qa-prd-generation/references/writing-rules.md`
