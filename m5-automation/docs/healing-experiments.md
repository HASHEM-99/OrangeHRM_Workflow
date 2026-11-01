# Healing Experiments: OrangeHRM Admin M5 Suite

| | |
|---|---|
| Owner | Skill `qa-automation-healing` (`.claude/skills/qa-automation-healing/SKILL.md`, D-050). The automation skill never changes a failing test. |
| Project rules | `docs/healing-process.md` |
| Where healing runs | **IntelliJ IDEA only** (Claude Code started in IntelliJ's terminal, `/ide` connected), like every execution. VS Code is for development only (R5.1). |
| Approval | **H1** per healing session (named failures). **H2** for anything beyond it: broader reruns, shared code (`tests/support`, `tests/pages`), data or config changes, `fixme`. |
| IDs | Continue the project's `EXP-NNN` numbering (`docs/logs/experiment-log.md` ends at EXP-011, so the next is **EXP-012**) |
| Read by | `scripts/m5/build-report.mjs` and `build-index.mjs`: the Classification, Decision, Failing run and Related fields feed the report's failure classification, defect list and healing references. Keep the field names exactly as in the template. |

## 1. Methodology (summary of the skill, steps 1–8)

1. **Prepare.**
   - Confirm H1 and the exact failures in scope.
   - Read `reports/m5/<runId>/failure-handoff.md` and the earlier entries below.
   - Note the code state before any change.
2. **Collect evidence before changing anything.** Gather:
   - the error and the failing step
   - the masked screenshots and the trace (local only)
   - network responses and console errors
   - a read-only manual or API check of the same step
   - the case's earlier result (M4 or an earlier run)
   - the environment: reset windows, the sweeps in `test-results/<runId>/state/`
   - the expected result and its evidence status
3. **Classify the root cause.** Exactly one class, with evidence:

   | Class | What it means |
   |---|---|
   | Application defect | The application doesn't meet a confirmed expected result |
   | Test data or environment issue | Reset, a shared record changed, an outage, a missing precondition |
   | Incorrect automation implementation | Wrong logic, step order or fixture in the test code |
   | Locator issue | The element exists, but the locator misses it or matches too many |
   | Synchronisation or timing issue | The assertion ran before the app reached the expected state |
   | Incorrect or outdated test expectation | The design's expected result is wrong |
   | Unclear requirement or expected behaviour | It can't be decided what is correct |

   An application defect needs data, environment, implementation, locator and timing ruled out first.
4. **Act on the class:**
   - **Locator, timing or implementation:** run an experiment (step 5).
   - **Data or environment:** no code change to hide it.
   - **Application defect:** the test isn't touched. Record the defect in `docs/defects.md` and keep the test failing.
   - **Expectation or requirement:** the test isn't touched. Ask the reviewer; a correction is a test design change (as with D-041).
5. **Experiment:** one hypothesis and one minimal change.
   - Rerun only the affected test: `npx playwright test --grep "<TC-ID>" --retries=0`. Serial-chain tests need H2, because their earlier tests must run too.
   - Check that validation is preserved: the same assertion count and expected values, no broader matcher, no new `try/catch`, `expect.soft` or conditional that skips a check, no fixed sleep.
6. **Decide:**
   - **Accepted:** it passes for the stated reason, with validation preserved.
   - **Rejected:** the change is reverted, and the entry is kept.
   - **Unresolved:** the cause isn't established, or 3 experiments on the same failure didn't resolve it.
7. **Never:**
   - change an expected result
   - weaken or remove an assertion
   - hide a defect
   - delete or rewrite an earlier entry (a correction is a new entry referencing the old one)
8. **Close the session.**
   - Write a summary per failure.
   - Have `qa-playwright-automation` regenerate the report (`node scripts/m5/build-report.mjs <runId>`).
   - Update traceability and the logs, report, and STOP.

## 2. Index

| Experiment | Test case | Run | Classification | Decision | Date (UTC) |
|---|---|---|---|---|---|
| EXP-012 | TC-NAV-003 | 20261031T173300Z (rerun 20261031T182711Z) | Locator issue | Accepted | 2026-10-31 |
| EXP-013 | TC-ADM-001 | 20261031T173300Z (rerun 20261031T184619Z) | Locator issue | Accepted | 2026-10-31 |
| EXP-014 | TC-ADM-002 | 20261031T173300Z (rerun 20261031T184619Z) | Locator issue | Accepted | 2026-10-31 |
| EXP-015 | TC-ADM-009 | 20261031T173300Z (rerun 20261031T184619Z) | Locator issue | Accepted | 2026-10-31 |
| EXP-016 | TC-ADM-041 | 20261031T173300Z (rerun 20261031T184619Z) | Locator issue | Accepted | 2026-10-31 |
| EXP-017 | TC-ADM-144 | 20261031T173300Z (rerun 20261031T184619Z) | Locator issue (locator fixed; test still fails on DEF-001, unrelated) | Accepted | 2026-10-31 |
| EXP-018 | TC-NAV-002 | 20261031T173300Z (rerun 20261031T184619Z) | Locator issue (locator fixed; test still fails on a new issue, see EXP-021) | Accepted | 2026-10-31 |
| EXP-019 | TC-ADM-140 | 20261031T173300Z (rerun 20261031T184619Z) | Locator issue | Accepted | 2026-10-31 |
| EXP-020 | TC-ADM-143 | 20261031T173300Z (rerun 20261031T184619Z) | Locator issue | Accepted | 2026-10-31 |
| EXP-021 | TC-NAV-002 | 20261031T184619Z | Incorrect automation implementation (investigated; fix not yet applied) | Unresolved | 2026-10-31 |
| EXP-022 | TC-ADM-023 | 20261031T184619Z | Incorrect or outdated test expectation | Referred to reviewer (Q-031); test not changed | 2026-10-31 |
| EXP-023 | TC-ADM-012 | 20261031T173300Z (rerun 20261031T190729Z) | Test data or environment issue | No code change; resolved on rerun | 2026-10-31 |
| EXP-024 | TC-AUTH-004 | 20261031T190729Z, 20261031T192338Z | Unclear (reproduced twice, identically; see entry) | Unresolved | 2026-10-31 |
| EXP-025 | TC-NAV-002 | 20261031T184619Z (verified 20261101T091932Z) | Incorrect automation implementation | Accepted | 2026-11-01 |
| EXP-026 | TC-AUTH-004 | 20261031T190729Z, 20261031T192338Z (verified 20261101T092436Z) | Incorrect automation implementation | Accepted | 2026-11-01 |
| EXP-027 | TC-ADM-144 | 20261031T184619Z | Application defect (DEF-001) | Accepted (classification only; test intentionally left failing, no code change) | 2026-10-31 |
| EXP-028 | TC-NAV-002 | 20261031T214603Z, 20261031T214713Z, 20261031T214959Z | Test data or environment issue | No code change; rerun when the demo delivers its scripts in time | 2026-10-31 |
| EXP-029 | TC-ADM-144 | 20261101T123748Z | Application defect (DEF-001) | Accepted (classification only; test intentionally left failing, no code change) | 2026-11-01 |
| EXP-030 | TC-ADM-001 | 20261101T123748Z (rerun 20261101T130006Z) | Test data or environment issue | No code change; resolved on rerun | 2026-11-01 |
| EXP-031 | TC-ADM-002 | 20261101T123748Z (rerun 20261101T130006Z) | Test data or environment issue | No code change; resolved on rerun | 2026-11-01 |
| EXP-032 | TC-ADM-143 | 20261101T123748Z (rerun 20261101T130006Z) | Test data or environment issue | No code change; resolved on rerun | 2026-11-01 |
| EXP-033 | TC-ADM-012 | 20261101T131208Z | Test data or environment issue (race on the auto-filled Employee Id) | Investigation; **resolved by EXP-034** (H2 approved, D-065; Accepted, verified in run 20261101T134209Z). Index updated 2026-11-01 (R5.27); the entry below is kept as recorded. | 2026-11-01 |
| EXP-034 | TC-ADM-012 | 20261101T131208Z (verified 20261101T134209Z) | Test data or environment issue (fix for EXP-033: run-specific Employee Id, H2) | Accepted | 2026-11-01 |
| EXP-035 | TC-ADM-144 | 20261101T131208Z | Application defect (DEF-001) | Accepted (classification only; test intentionally left failing, no code change) | 2026-11-01 |
| EXP-036 | TC-ADM-144 | 20261101T134209Z | Application defect (DEF-001) | Accepted (classification only; test intentionally left failing, no code change) | 2026-11-01 |
| EXP-037 | TC-ADM-148 | 20261101T134209Z | Test data or environment issue (shared demo reset mid-run) | Accepted (classification only under H1; no rerun; result stays Failed) | 2026-11-01 |

## 3. Entry template (copy below the index, one section per experiment)

```markdown
## EXP-NNN: TC-XXX-NNN <short description of the failure>

| Field | Value |
|---|---|
| Experiment ID | EXP-NNN |
| Test case | TC-XXX-NNN (spec: tests/specs/<file>.spec.ts:<line>) |
| Failing run | <runId>, <UTC time> |
| Original failure | <error message, failing step or assertion> |
| Evidence | <paths: masked screenshot, trace (local), network, console; result of the read-only check> |
| Classification | <one of the seven classes> |
| Root cause investigation | <what was checked, what it showed, what was ruled out (data, environment, defect)> |
| Proposed fix | <one sentence, and why it addresses the cause; "none" for defect or expectation cases> |
| Changes made | <file:line, before → after (short diff); "none" for defect or expectation cases> |
| Validation preserved | <assertion count and expected values compared before and after; result> |
| Result after the fix | <rerun id: Passed / Failed, with evidence path> |
| Decision | Accepted / Rejected (change reverted) / Unresolved |
| Risks and remaining limitations | <e.g. the locator relies on a visible label> |
| Related | <DEF-NNN, earlier EXP-NNN, Q-NNN> |
```

## 4. Experiments

## EXP-012: TC-NAV-003 "Email Configuration" heading not found

| Field | Value |
|---|---|
| Experiment ID | EXP-012 |
| Test case | TC-NAV-003 (spec: tests/specs/readonly/navigation.spec.ts:43, failing step at line 51) |
| Failing run | 20261031T173300Z, 2026-10-31T17:53:07Z (step `/admin/listMailConfiguration shows "Email Configuration"`, 2026-10-31T17:54:51Z approx.) |
| Original failure | `expect(locator).toBeVisible()` failed: `getByRole('heading', { name: 'Email Configuration', exact: true }).first()`, timeout 30000ms, element(s) not found |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-readonly-navigation--4a7ea-ge-opens-and-loads-its-data-readonly/error-context.md` (accessibility snapshot shows `paragraph: Email Configuration`, not a heading); live read-only re-check (Playwright MCP, 2026-10-31) confirmed `document.querySelectorAll('p')` contains an element with `textContent.trim() === 'Email Configuration'` while no `h1–h6` on that page matches it; the other 23 pages in TC-NAV-003's `PAGES` array were spot-checked live and all use a real heading element (`<h6>`) for their title, so this is isolated to this one page |
| Classification | Locator issue |
| Root cause investigation | OrangeHRM's `/admin/listMailConfiguration` page renders its title ("Email Configuration") as a plain `<p>` element instead of the `<h6>` heading component every other checked Admin page uses. `getByRole('heading', ...)` structurally cannot match a `<p>`, so the assertion times out regardless of how long it waits. Ruled out: timing (confirmed live, instant, not a late render), environment/reset (not near a reset window), and session (the setup project's fresh login for this test passed, and the page loaded other content normally — only the role-based title check failed). Not an application defect: the page itself works correctly, this is a page-title markup inconsistency on the live app that the test's locator didn't anticipate. |
| Proposed fix | Replace the heading-role check with a text check (`getByText(heading, { exact: true })`), which matches the title regardless of its tag, per the project's locator-preference order (role, then label, then text) — text is the next preference once role is shown not to generalize to this page. |
| Changes made | `tests/specs/readonly/navigation.spec.ts:51`: `await expect(page.getByRole('heading', { name: heading, exact: true }).first()).toBeVisible({ timeout: 30_000 });` → `await expect(page.getByText(heading, { exact: true }).first()).toBeVisible({ timeout: 30_000 });`. This file is a spec, not a shared page object/fixture, and the change affects only this one test, so it was made under H1 without needing H2. |
| Validation preserved | Same single assertion per page, same exact expected text (`heading`, unchanged), same `.first()` and 30s timeout. No matcher was broadened (still `toBeVisible` with `exact: true`); the following `.oxd-toast--error` count check is untouched. |
| Result after the fix | Rerun `20261031T182711Z` (`--grep "TC-NAV-003"`, `--retries=0`): setup passed (16.6s), TC-NAV-003 passed (25.9s), all 24 pages in the `PAGES` array opened and showed their title, 0 non-200 Admin API calls. Report: `reports/m5/20261031T182711Z/`. |
| Decision | **Accepted** |
| Risks and remaining limitations | The fix only widens the match from "heading role" to "exact visible text, any role" for the page-title check; it does not loosen the text match itself. Other `PAGES` entries not yet exercised with a `<p>`-titled page would still pass if they ever hit the same inconsistency, since the check is now tag-agnostic. Not checked: whether the OrangeHRM source has this `<p>`-vs-heading inconsistency on other, as-yet-unexercised Admin pages outside `PAGES` (e.g., some `DropdownProbe` places — see the open H2 request). |
| Related | Same underlying defect class as the open H2 request for `tests/pages/DropdownProbe.ts` (Performance "Add Key Performance Indicator" also renders as `<p>`, affecting TC-ADM-140/TC-ADM-143) — not combined into this experiment because that file is shared and needs its own H2-gated experiment. |

## EXP-013 to EXP-018: `recordLabel()` leading-space regex (`tests/support/oxd.ts`, H2)

These six experiments share one root cause, one code change, and one rerun batch, approved together under **H2** (shared support function, used by `SystemUsersPage.ts` and `ReferenceListPage.ts`). Each test case gets its own entry below because the report's per-case classification is keyed by test case, but the investigation, fix and validation are the same for all six.

**Shared evidence and root cause investigation:** the original failures (`Error: expect(locator).toBeVisible() failed`, locator `locator('span').filter({ hasText: /^(\(\d+\) Records? Found|No Records Found)$/ }).first()`, timeout, element(s) not found) all come from `recordLabel()`. The accessibility snapshot of the original failures (e.g. `test-results/20261031T173300Z/output/specs-readonly-system-user-7a808-rs-columns-and-record-count-readonly/error-context.md`) shows the real label text present as `(6) Records Found`. A live, read-only reproduction (a standalone Playwright script logging in and checking the same locator, no `.trim()`) found **0 matches** for the exact test regex against the live page, while a DOM check of the same span's `textContent` showed `" (5) Records Found"` — **a leading space**. Ruled out: timing (a trace-level analysis of two different failures in this run — one where the page's JS bundles took 8+ seconds to load, one where they loaded in ~1 second — showed the identical "wait the full 10000ms, zero matches" pattern both times, which is inconsistent with a late-arriving element and consistent with a pattern that can never match); locator-vs-role mismatch (the element is a real `<span>`, confirmed); application defect (the label's content and logic are correct, it is a pure text-matching defect in the test). Classification: **Locator issue**.

**Proposed fix:** `tests/support/oxd.ts:74`, `recordLabel()`'s regex changed from `/^(\(\d+\) Records? Found|No Records Found)$/` to `/^\s*(\(\d+\) Records? Found|No Records Found)\s*$/`, tolerating the real surrounding whitespace without loosening which two outcomes it matches.

**Validation preserved:** same single regex-based `toBeVisible`/`toHaveText` checks downstream (`SystemUsersPage.goto/searchUsername`, `ReferenceListPage.gotoList/isListed/deleteByName`, `recordCount()`); the two logical outcomes ("(n) Records Found" with a captured count, or "No Records Found") are unchanged; no matcher was broadened.

**Rerun:** `20261031T184619Z` (`--grep` the nine cases below, `--retries=0`); `tsc --noEmit` passed first. Report: `reports/m5/20261031T184619Z/`.

### EXP-013: TC-ADM-001 System Users page shows its filters, columns and record count

| Field | Value |
|---|---|
| Experiment ID | EXP-013 |
| Test case | TC-ADM-001 (spec: tests/specs/readonly/system-users.spec.ts:7) |
| Failing run | 20261031T173300Z, 2026-10-31T17:54:04Z |
| Original failure | see the shared investigation above (`recordLabel`, via `SystemUsersPage.goto()`) |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-readonly-system-user-7a808-rs-columns-and-record-count-readonly/error-context.md`; shared live read-only reproduction above |
| Classification | Locator issue |
| Root cause investigation | See the shared section above |
| Proposed fix | See the shared section above (`tests/support/oxd.ts:74`) |
| Changes made | `tests/support/oxd.ts:74` (shared with EXP-014 to EXP-018) |
| Validation preserved | See the shared section above |
| Result after the fix | Rerun `20261031T184619Z`: **Passed** (6.2s) |
| Decision | **Accepted** |
| Risks and remaining limitations | None specific to this case |
| Related | EXP-014 to EXP-018 (same fix) |

### EXP-014: TC-ADM-002 Searching by an exact username returns only that user

| Field | Value |
|---|---|
| Experiment ID | EXP-014 |
| Test case | TC-ADM-002 (spec: tests/specs/readonly/system-users.spec.ts:42) |
| Failing run | 20261031T173300Z, 2026-10-31T17:54:27Z |
| Original failure | see the shared investigation above (`recordLabel`, via `SystemUsersPage.goto()` and `.searchUsername()`) |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-readonly-system-user-ca7ff-name-returns-only-that-user-readonly/error-context.md`; shared live read-only reproduction above |
| Classification | Locator issue |
| Root cause investigation | See the shared section above |
| Proposed fix | See the shared section above |
| Changes made | `tests/support/oxd.ts:74` (shared with EXP-013, EXP-015 to EXP-018) |
| Validation preserved | See the shared section above |
| Result after the fix | Rerun `20261031T184619Z`: **Passed** (13.6s) |
| Decision | **Accepted** |
| Risks and remaining limitations | None specific to this case |
| Related | EXP-013, EXP-015 to EXP-018 (same fix) |

### EXP-015: TC-ADM-009 Add User form shows the six required fields

| Field | Value |
|---|---|
| Experiment ID | EXP-015 |
| Test case | TC-ADM-009 (spec: tests/specs/readonly/system-users.spec.ts:52) |
| Failing run | 20261031T173300Z, 2026-10-31T17:54:44Z |
| Original failure | see the shared investigation above (`recordLabel`, via `SystemUsersPage.goto()`) |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-readonly-system-user-3cde9-ows-the-six-required-fields-readonly/error-context.md`; shared live read-only reproduction above |
| Classification | Locator issue |
| Root cause investigation | See the shared section above |
| Proposed fix | See the shared section above |
| Changes made | `tests/support/oxd.ts:74` (shared with EXP-013, EXP-014, EXP-016 to EXP-018) |
| Validation preserved | See the shared section above |
| Result after the fix | Rerun `20261031T184619Z`: **Passed** (5.0s) |
| Decision | **Accepted** |
| Risks and remaining limitations | None specific to this case |
| Related | EXP-013, EXP-014, EXP-016 to EXP-018 (same fix) |

### EXP-016: TC-ADM-041 Admin creates, renames and deletes a job title

| Field | Value |
|---|---|
| Experiment ID | EXP-016 |
| Test case | TC-ADM-041 (spec: tests/specs/data/10-job-title.spec.ts:11) |
| Failing run | 20261031T173300Z, 2026-10-31T17:56:41Z |
| Original failure | see the shared investigation above (`recordLabel`, via `ReferenceListPage.isListed()`/`gotoList()`) |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-data-10-job-title-TC-3f3ec-mes-and-deletes-a-job-title-data/error-context.md`; shared live read-only reproduction above |
| Classification | Locator issue |
| Root cause investigation | See the shared section above |
| Proposed fix | See the shared section above |
| Changes made | `tests/support/oxd.ts:74` (shared with EXP-013 to EXP-015, EXP-017, EXP-018) |
| Validation preserved | See the shared section above |
| Result after the fix | Rerun `20261031T184619Z`: **Passed** (24.6s) — created, renamed and deleted its own `QA_AI_` job title, tracked and removed by the test itself |
| Decision | **Accepted** |
| Risks and remaining limitations | None specific to this case |
| Related | EXP-013 to EXP-015, EXP-017, EXP-018 (same fix) |

### EXP-017: TC-ADM-144 New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave

| Field | Value |
|---|---|
| Experiment ID | EXP-017 |
| Test case | TC-ADM-144 (spec: tests/specs/data/20-reference-propagation.spec.ts:12) |
| Failing run | 20261031T173300Z, 2026-10-31T17:58:15Z (failed at the `empStatus` step) |
| Original failure | see the shared investigation above (`recordLabel`, via `ReferenceListPage.gotoList()`) |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/error-context.md`; shared live read-only reproduction above |
| Classification | Locator issue (for the originally-failing `empStatus` step) |
| Root cause investigation | See the shared section above |
| Proposed fix | See the shared section above |
| Changes made | `tests/support/oxd.ts:74` (shared with EXP-013 to EXP-016, EXP-018) |
| Validation preserved | See the shared section above |
| Result after the fix | Rerun `20261031T184619Z`: the `empStatus`, `jobCategory` and `location` stages the original failure blocked now run and pass; the test still **Fails**, but now at the `subunit` stage: "sub unit renamed (dialog stayed in its loading state; known lead: DEF-001)" — **DEF-001** (confirmed, open since M4), not a new issue. `docs/defects.md` updated to record this as DEF-001's fifth reproduction. |
| Decision | **Accepted** (the locator fix itself; the test correctly still fails, on the pre-existing, already-confirmed DEF-001 — per the rules, the test is not changed for a confirmed application defect) |
| Risks and remaining limitations | TC-ADM-144 will keep failing until DEF-001 is fixed on the application and reverified, per `docs/defects.md`'s fix-status rule |
| Related | DEF-001; EXP-013 to EXP-016, EXP-018 (same locator fix) |

### EXP-018: TC-NAV-002 Admin top menu lists every Admin page

| Field | Value |
|---|---|
| Experiment ID | EXP-018 |
| Test case | TC-NAV-002 (spec: tests/specs/readonly/navigation.spec.ts:16) |
| Failing run | 20261031T173300Z, 2026-10-31T17:52:42Z |
| Original failure | see the shared investigation above (`recordLabel`, via `users.goto()`) |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-readonly-navigation--3d9e4-menu-lists-every-Admin-page-readonly/error-context.md`; shared live read-only reproduction above |
| Classification | Locator issue (for the originally-failing `users.goto()` step) |
| Root cause investigation | See the shared section above |
| Proposed fix | See the shared section above |
| Changes made | `tests/support/oxd.ts:74` (shared with EXP-013 to EXP-017) |
| Validation preserved | See the shared section above |
| Result after the fix | Rerun `20261031T184619Z`: `users.goto()` now passes; the test still **Fails**, but now at `Shell.topMenuItems()`'s dropdown-close check — a different, newly-exposed issue, investigated separately as **EXP-021** |
| Decision | **Accepted** (the locator fix itself; a separate, previously-unreached issue is now exposed — see EXP-021) |
| Risks and remaining limitations | None specific to the `recordLabel` fix; see EXP-021 for the new issue |
| Related | EXP-021 (the newly-exposed issue); EXP-013 to EXP-017 (same locator fix) |

## EXP-019 and EXP-020: `DropdownProbe.options()` heading-role mismatch (`tests/pages/DropdownProbe.ts`, H2)

**Shared evidence and root cause investigation:** both original failures show `getByRole('heading', { name: 'Add Key Performance Indicator', exact: true }).first()` timing out. The accessibility snapshot of the original failures shows `paragraph: Add Key Performance Indicator` — a `<p>`, not a heading. A live, read-only DOM check of `https://.../performance/saveKpi` confirmed: `document.querySelectorAll('h1,h2,h3,h4,h5,h6,p')` finds the exact text only inside a `<p>` tag, no `h1`–`h6` match. The other `Place` entries exercised by TC-ADM-140/141/142/143 (Job Details, Employee Information, Directory, Add Vacancy, Assigned Salary Components, Skills, Assigned Memberships, Personal Details, Leave List) were spot-checked live and all use a real heading element. Classification: **Locator issue** (same class as EXP-012, a different shared file).

**Proposed fix:** `tests/pages/DropdownProbe.ts:18`, `options()`'s `getByRole('heading', { name: p.heading, exact: true }).first()` changed to `getByText(p.heading, { exact: true }).first()`, matching the title text regardless of its tag, consistent with the project's locator-preference order once role is shown not to generalize.

**Validation preserved:** still a single `toBeVisible()` check per place, still `exact: true`, still `.first()`; nothing about the subsequent `readOptions()` comparison changed.

**Rerun:** `20261031T184619Z` (same batch as EXP-013 to EXP-018).

### EXP-019: TC-ADM-140 Job title options in PIM, Recruitment, Performance and Directory match Admin's list

| Field | Value |
|---|---|
| Experiment ID | EXP-019 |
| Test case | TC-ADM-140 (spec: tests/specs/readonly/dependencies.spec.ts:21) |
| Failing run | 20261031T173300Z, 2026-10-31T17:51:14Z (step "Performance Add KPI: Job Title") |
| Original failure | see the shared investigation above |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-readonly-dependencie-e8ced-irectory-match-Admin-s-list-readonly/error-context.md`; shared live read-only DOM checks above |
| Classification | Locator issue |
| Root cause investigation | See the shared section above |
| Proposed fix | See the shared section above |
| Changes made | `tests/pages/DropdownProbe.ts:18` (shared with EXP-020) |
| Validation preserved | See the shared section above |
| Result after the fix | Rerun `20261031T184619Z`: **Passed** (25.1s) |
| Decision | **Accepted** |
| Risks and remaining limitations | Other, as-yet-unexercised `Place` entries could have the same `<p>`-vs-heading inconsistency; the fix is tag-agnostic so it would tolerate it if so |
| Related | EXP-020 (same fix), EXP-012 (same defect class in a different file) |

### EXP-020: TC-ADM-143 New, renamed and deleted job title is reflected in the other modules

| Field | Value |
|---|---|
| Experiment ID | EXP-020 |
| Test case | TC-ADM-143 (spec: tests/specs/data/10-job-title.spec.ts:33) |
| Failing run | 20261031T173300Z, 2026-10-31T17:57:05Z (step "after create: Performance Add KPI Job Title") |
| Original failure | see the shared investigation above |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-data-10-job-title-TC-23389-lected-in-the-other-modules-data/error-context.md`; shared live read-only DOM checks above |
| Classification | Locator issue |
| Root cause investigation | See the shared section above |
| Proposed fix | See the shared section above |
| Changes made | `tests/pages/DropdownProbe.ts:18` (shared with EXP-019) |
| Validation preserved | See the shared section above |
| Result after the fix | Rerun `20261031T184619Z`: **Passed** (50.6s) — created, renamed and deleted its own `QA_AI_` job title (R-01b), tracked and removed by the test itself |
| Decision | **Accepted** |
| Risks and remaining limitations | Same as EXP-019 |
| Related | EXP-019 (same fix), EXP-012 (same defect class in a different file) |

## EXP-021: TC-NAV-002 `Shell.topMenuItems()` dropdown does not close on a second click

| Field | Value |
|---|---|
| Experiment ID | EXP-021 |
| Test case | TC-NAV-002 (spec: tests/specs/readonly/navigation.spec.ts:16; helper: tests/pages/Shell.ts:21–31) |
| Failing run | 20261031T184619Z (newly exposed once EXP-018 let the test proceed past `users.goto()`) |
| Original failure | `Error: expect(locator).toHaveCount(expected) failed` — `locator('.oxd-dropdown-menu')`, expected 0, received 1, after `Shell.topMenuItems()` clicks the "User Management" tab a second time to close its dropdown |
| Evidence | error-context: `test-results/20261031T184619Z/output/specs-readonly-navigation--3d9e4-menu-lists-every-Admin-page-readonly/error-context.md` (shows the "User Management" dropdown still open with the breadcrumb still reading "/ User Management"); four read-only, live reproduction scripts (Playwright, logged in as Admin, no state changes): (1) reproduced the exact `Shell.ts` locator sequence — `tab.click()` opens the dropdown (`count 1`), a second `tab.click()` leaves it open (`count 1`, unchanged after 1s and after clicking elsewhere on the page); (2) DOM inspection (`outerHTML` of the tab before/after opening) shows the dropdown `<ul class="oxd-dropdown-menu">` is a **child of the same `<li class="oxd-topbar-body-nav-tab">` the test clicks**, so the `<li>`'s bounding box grows to include the open menu; (3) scoping the click to the inner `.oxd-topbar-body-nav-tab-item` header (the visually-stable clickable label) *still* did not close the dropdown across repeated open/close attempts on 4 different top menus — the `--active` class on the `<li>` and the dropdown's `isVisible()` were unchanged by the second click; (4) neither pressing `Escape` nor clicking elsewhere on the page (the breadcrumb) closed it either, and clicking a *different* tab opened a second `.oxd-dropdown-menu` without removing the first (count went from 1 to 2, with only the newly-opened menu's items readable). |
| Classification | **Incorrect automation implementation** (tentative) — `Shell.topMenuItems()` assumes OrangeHRM's top-menu dropdown toggles closed on a second click of the same control, which four independent read-only checks did not confirm for any of the closing methods tried (second click on the `<li>`, second click on the inner label, `Escape`, clicking elsewhere, clicking a different tab). Data/environment and a locator mismatch are ruled out (the element exists and is found correctly; the demo was reachable throughout). Not ruled out: an application defect in this version's dropdown close behaviour, or a closing interaction this investigation didn't try (e.g. a specific delay, a different event type, or the dropdown closing only via SPA navigation). |
| Proposed fix | **None applied.** The investigation found the test's closing assumption doesn't hold, but not yet a reliable way to close the dropdown, so there is no minimal, evidence-backed change to make yet. A redesign (e.g. not asserting a closed state between menus, or finding the actual closing trigger) needs more investigation and, since `Shell.ts` is shared by every test that reads the Admin top menu, its own H2 approval once a fix is proposed. |
| Changes made | None |
| Validation preserved | N/A (no change made) |
| Result after the fix | N/A (no fix applied); TC-NAV-002 remains Failed |
| Decision | **Unresolved** |
| Risks and remaining limitations | `Shell.ts` is used only by TC-NAV-001/002/003 today, so the blast radius of a future fix is contained, but any change still needs H2 since it is shared. The possibility of a genuine application defect in the dropdown's close behaviour has not been ruled out and would need the same evidence-gathering `qa-automation-healing` already applies to other defects, before being recorded in `docs/defects.md`. |
| Related | EXP-018 (the fix that exposed this) |

## EXP-022: TC-ADM-023 Saving an empty Add User form flags every required field

| Field | Value |
|---|---|
| Experiment ID | EXP-022 |
| Test case | TC-ADM-023 (spec: tests/specs/readonly/system-users.spec.ts:115) |
| Failing run | 20261031T184619Z (newly exposed once EXP-013 to EXP-018 let the test proceed past `users.goto()`) |
| Original failure | `Error: Confirm Password: Required` — `expect(locator).toHaveText(expected)` failed: expected `"Required"`, received `"Passwords do not match"`, for the Confirm Password field's message after saving a completely empty Add User form |
| Evidence | error-context: `test-results/20261031T184619Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/error-context.md`. The loop in the test checks all six required fields in order and only fails at Confirm Password, meaning User Role, Employee Name, Status, Username and Password all correctly showed "Required". |
| Classification | **Incorrect or outdated test expectation** (tentative) — the test design (`test-data/test-cases.csv`, TC-ADM-023) expects "Required" under every field including Confirm Password for a fully empty form; the app instead shows "Passwords do not match" for Confirm Password specifically. This could mean the expected result needs the same kind of correction as D-041 (TC-ADM-001/083, TC-API-002), or it could mean the app's validation order is itself a defect (an empty field should fail its own "Required" check before a cross-field "match" check runs). Determining which needs reading the form's validation source (as D-041's corrections did), which is a test-design decision, not an automation fix. |
| Proposed fix | None — per the rules, an expectation or requirement question is not healed in this skill. Raised as **Q-031** for the reviewer. |
| Changes made | None |
| Validation preserved | N/A (no change made) |
| Result after the fix | N/A; TC-ADM-023 remains Failed against its original expected result, as required (no silent weakening) |
| Decision | **Referred to reviewer (Q-031); test not changed** |
| Risks and remaining limitations | None from this investigation; the open question is purely about the correct expected result |
| Related | Q-031; D-041 (the precedent for this kind of correction) |

## EXP-023: TC-ADM-012 Admin creates an ESS user for our own employee (precondition)

| Field | Value |
|---|---|
| Experiment ID | EXP-023 |
| Test case | TC-ADM-012 (precondition: `tests/specs/data/30-ess-user-lifecycle.spec.ts` `beforeAll`, `AddEmployeePage.create()` in `tests/pages/PimPages.ts:10`) |
| Failing run | 20261031T173300Z, precondition started 2026-10-31T17:59:03Z, timed out 45s later |
| Original failure | `expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+$/)` timed out at 45000ms; the page stayed on `/pim/addEmployee` after clicking Save, with the form still showing the typed name and no visible error toast |
| Evidence | error-context: `test-results/20261031T173300Z/output/specs-data-30-ess-user-lif-77b7c-S-user-for-our-own-employee-data/error-context.md` (no trace: this spec disables tracing, it types passwords); a read-only API check (`GET /api/v2/pim/employees?nameOrId=QA_AI`) confirmed **0** `QA_AI_` employees exist on the demo, so the Save did not create a record server-side — ruling out a client-side-only redirect bug after a real save; a 12-minute, minute-by-minute read-only session-liveness probe (fresh Admin login, repeated `GET /api/v2/admin/users`) found the session itself stays valid for at least 12 minutes, but hit **intermittent `ECONNRESET` (connection reset) errors** at t+9.1min and t+11.1min that self-recovered on the next check (200 again) — i.e. the demo has real, intermittent connectivity failures, not a short, deterministic session timeout |
| Classification | **Test data or environment issue** — the demo's intermittent connection resets are the most likely explanation for the Save request silently failing to complete within the 45s timeout, consistent with the project's documented risk (F-03, the demo is slow/unreliable at times) and the dual-session check that ruled out a "second login invalidates the first" mechanism. No `QA_AI_` residue was left, so the shared-demo safety rule is unaffected. |
| Proposed fix | None — per the rules, an environment issue is not hidden with a code change; the correct action is to rerun the affected test when conditions allow, which H1 covers. |
| Changes made | None |
| Validation preserved | N/A (no change made) |
| Result after the fix | Rerun `20261031T190729Z` (same precondition, a new `QA_AI_` employee and ESS user): **Passed** (23.5s) |
| Decision | **No code change; resolved on rerun** (not "Accepted" in the code-change sense, since nothing was changed — recorded per the skill's rule for environment issues: "rerun when conditions allow") |
| Risks and remaining limitations | The same intermittent connectivity could recur on a future run; this is a property of the shared public demo, not of the test code, and is a standing risk to disclose with any M5 results rather than something automation can fix |
| Related | EXP-024 (a similar, not-yet-resolved symptom later in the same rerun) |

## EXP-024: TC-AUTH-004 Disabled user cannot log in, and can again after being re-enabled

| Field | Value |
|---|---|
| Experiment ID | EXP-024 |
| Test case | TC-AUTH-004 (spec: tests/specs/data/30-ess-user-lifecycle.spec.ts:61; helper: `loginInNewContext` in tests/fixtures/index.ts:61, `LoginPage.goto()` in tests/pages/LoginPage.ts:18) |
| Failing run | 20261031T190729Z (newly exposed once EXP-023's rerun let TC-ADM-012 pass) |
| Original failure | `expect(locator).toBeVisible()` failed: `getByRole('heading', { name: 'Login', exact: true })`, timeout 10000ms, element(s) not found, inside a brand-new, separate browser context opened to log in as the (now disabled) ESS user |
| Evidence | error-context: `test-results/20261031T190729Z/output/specs-data-30-ess-user-lif-fe955-gain-after-being-re-enabled-data/error-context.md`. **Important caveat found during investigation:** this snapshot shows the *original* admin session's page (still on the Edit User screen from the preceding `userForm.gotoEdit()`/`save()` steps, breadcrumb "/ User Management"), not the new context's page the failing assertion actually ran on — Playwright's auto-attached failure snapshot does not distinguish between a test's multiple open pages/contexts, so this file does not show what the new context actually displayed at the time of failure. A separate, read-only reproduction (3 fresh, unauthenticated contexts navigating straight to `/auth/login`) found the real login page renders correctly and promptly (confirmed by its exact body text, including the demo's own published credentials line) within about 2 seconds once given a short wait — well under the 10s timeout — so a structurally broken login page was not reproduced. |
| Classification | **Unclear — not yet distinguishable between environment and a real implementation issue.** Initially tentatively classified as environment (a clean, unrelated reproduction of the login page rendered correctly and promptly). A second, independent rerun (`20261031T192338Z`, fresh `QA_AI_` employee and ESS user, same chain from `TC-ADM-012`) reproduced the **exact same failure**: same locator, same 10000ms timeout, same `LoginPage.goto()` line, same misleading error-context (again shows the original admin page's Edit User screen, not the new context). Two identical reproductions in a row is more consistent with a real, repeatable issue in `loginInNewContext`/`LoginPage.goto()` for this specific scenario (logging in as a user that Admin just disabled, in a brand-new context, immediately after the disable) than with random demo slowness — but the available evidence still cannot show what `s1.page` actually displayed at the moment of failure, because Playwright's auto-attached snapshot does not follow a test's secondary pages/contexts. |
| Proposed fix | None proposed — the cause is not yet established with confidence. The next useful step is not a code fix but **better evidence**: a small, temporary diagnostic (e.g. `s1.page.screenshot()`/`s1.page.url()`/`s1.page.content()` captured deliberately in the test right before the failing assertion, masked the same way `finalScreenshot` already is) to see what the second context is actually showing when this happens. That is itself a test-code change, so it needs its own approval before being added, even though it is diagnostic rather than a fix. |
| Changes made | None |
| Validation preserved | N/A (no change made) |
| Result after the fix | N/A (no fix applied); TC-AUTH-004 Failed both times, and TC-ADM-030/031/032/034/014/021/025/148 did not run (serial chain) either time |
| Decision | **Unresolved** (two reruns did not resolve it; per the skill's rule, a third identical, unexplained repetition without new evidence would not be a productive next step — the next step should add diagnostics, not just retry again) |
| Risks and remaining limitations | The error-context multi-page capture gap found here applies to any test using `loginInNewContext`, not just this one — worth keeping in mind for future healing sessions on this suite. TC-AUTH-004 and its 8 downstream tests remain Blocked/unverified until this is resolved. |
| Related | EXP-023 (same rerun family, same demo-speed pattern initially suspected) |

## EXP-025: TC-NAV-002 Admin top menu dropdown closes on an outside click, not on a second click of its tab

| Field | Value |
|---|---|
| Experiment ID | EXP-025 (follows EXP-021, which stays as recorded) |
| Test case | TC-NAV-002 (spec: tests/specs/readonly/navigation.spec.ts:16; helper: `Shell.topMenuItems()`, tests/pages/Shell.ts:21–31) |
| Failing run | 20261031T184619Z (latest real result; the case was not executed in later runs) |
| Original failure | `expect(locator).toHaveCount(expected)` failed: `locator('.oxd-dropdown-menu')`, expected 0, received 1, after `Shell.ts:28` clicks the "User Management" tab a second time to close its dropdown |
| Evidence | Session: H1 healing, started by the reviewer with `/qa-automation-healing TC-NAV-002` in IntelliJ (`TERMINAL_EMULATOR=JetBrains-JediTerm`, D-053). **Reviewer observation (2026-10-31, Q-032):** the dropdown does not close when the same menu is clicked again; it closes only when another dropdown menu or an empty area is clicked. Read-only probes (Admin session refreshed with the project's `setup` project only; menus opened and closed, nothing saved), 2026-10-31T21:09Z and T21:12Z: `evidence/m5/healing/TC-NAV-002-exp025-probe1-close-methods.json`, `…-probe2-timing-and-dry-run.json`, scripts `…-probe1.cjs`, `…-probe2.cjs`, screenshot `…-escape-leaves-menu-open.png`. **Confirmed results:** (1) a second click on the same tab, or on its inner label, never closes the menu (1 visible menu at 0, 100, 300 and 800 ms; two repetitions); (2) clicking the breadcrumb, the page title, a blank content area or the page body closes it (0 menus), but only after a close transition of about 300–800 ms; (3) clicking another tab opens the new menu and closes the first, with **2** menus present for about 300 ms and 1 afterwards; (4) Escape does not close it. The demo timed out twice during the session (`page.goto` at 21:07Z and 21:11Z, login page reachable at once afterwards), consistent with F-03; it did not affect the results above. |
| Classification | **Incorrect automation implementation** (Confirmed): `Shell.topMenuItems()` assumes the tab toggles its dropdown closed, and the application does not behave that way. Ruled out: locator (the tab and menu are found correctly), timing (the existing `toHaveCount(0)` waits 10 s and a same-tab click never closes, even after 800 ms), data and environment (read-only; reproduced in two separate probes). Whether "a second click does not close it" is intended product behaviour is not a TC-NAV-002 expected result and stays an open question for the reviewer (Q-032); nothing in the PRD or test design requires it. |
| Root cause investigation | Explains EXP-021's different readings: EXP-021 saw the breadcrumb click "not close" the menu and another tab give "count 1 to 2". Both match the transition found here if sampled within about 300–800 ms of the click (Assumption: EXP-021's sampling times were not recorded). The reviewer's observation is consistent with the settled state. |
| Proposed fix | In `Shell.topMenuItems()`, close the menu by clicking the breadcrumb (`.oxd-topbar-header-breadcrumb`, plain text outside the menu) instead of clicking the tab again, and keep the existing `toHaveCount(0)` check. This replaces the one wrong action with the outside click that the app (and the reviewer) shows actually closes it. **Dry run (read-only, outside the test):** the TC-NAV-002 loop with this close action read all 5 menus exactly equal to the expected lists, every menu closed under the same web-first `toHaveCount(0)`, and Nationalities and Corporate Branding were visible. |
| Changes made | **Applied after H2** (reviewer: "H2 approved for EXP-025", 2026-10-31). `tests/pages/Shell.ts:28`: `await tab.click(); // the tab toggles its dropdown` → `await this.page.locator('.oxd-topbar-header-breadcrumb').click();` plus a two-line comment (why, and why CSS: the breadcrumb is an OXD container without a usable role, like `topNav`). Baseline kept for revert (MD5 4dc43d13f760d450ac5e1d6be81de56d). `tsc --noEmit` passes. |
| Validation preserved | **Yes (checked on the diff).** `Shell.ts` has 3 `expect(` calls before and after (`items.first()` visible, `.oxd-dropdown-menu` `toHaveCount(0)`, side panel visible); the spec `navigation.spec.ts` is unchanged (5 `toEqual` menu lists, 2 `toBeVisible` direct items, same expected values). No matcher, timeout or `.not` changed; no `try/catch`, soft assertion or sleep added. Only the close action changed. |
| Result after the fix | Three reruns on 2026-10-31 (`20261031T214603Z`, `20261031T214713Z`, `20261031T214959Z`) were blocked before the change by the environment (EXP-028). **Rerun `20261101T091932Z` (2026-11-01, reviewer: "rerun TC-NAV-002 now"; IntelliJ, `executedInIntelliJ: true`; scripts measured at 1.3–2.8 s first): Passed**, retry 0, 0 errors, 8.0 s. The step list (`evidence/m5/healing/TC-NAV-002-exp025-pass-steps-20261101T091932Z.txt`) shows, for each of the 5 menus: open, first item visible, items read, the close click (breadcrumb), `.oxd-dropdown-menu` `toHaveCount(0)` passed, then `toEqual` against the expected list passed; then both direct items visible. Code at the time of the run is the reviewed one-line diff (re-checked against the baseline). |
| Decision | **Accepted.** It passes for the stated reason: the menus now close via an outside click, which the app supports, and the unchanged `toHaveCount(0)` guard confirms each one is closed before the next is read. Validation preserved (same assertions and expected values). |
| Risks and remaining limitations | The close action relies on the breadcrumb being present on the page `topMenuItems()` is called from (System Users in TC-NAV-002; confirmed there). The about 300–800 ms close transition is absorbed by the web-first `toHaveCount(0)`, not by a sleep. Verified by one passing run; the demo's variable script delivery (EXP-028) can still block the test at its first navigation. The product question (is a non-toggling tab intended?) stays with the reviewer as Q-032. |
| Related | EXP-021 (earlier, Unresolved investigation of the same failure), EXP-018 (exposed it), EXP-028 (environment failure of the verification reruns), Q-032, D-062 |

## EXP-026: TC-AUTH-004 "fresh" second context inherits the Admin session (root cause for EXP-024, confirmed by run 20261101T092436Z)

| Field | Value |
|---|---|
| Experiment ID | EXP-026 |
| Test case | TC-AUTH-004 (spec: tests/specs/data/30-ess-user-lifecycle.spec.ts:62, calls at :68 and :80; helper `loginInNewContext` in tests/fixtures/index.ts:61–62) |
| Failing run | 20261031T190729Z, 20261031T192338Z (the two identical failures recorded in EXP-024) |
| Original failure | As in EXP-024: `getByRole('heading', { name: 'Login', exact: true })` not visible within 10000 ms in `LoginPage.goto()`, inside the second browser context opened to log in as the disabled ESS user |
| Evidence | **Confirmed (source):** Playwright 1.64.1, `node_modules/playwright/lib/index.js`. Line 253 defines the `storageState` option. Lines 333–334 add it to the test's context options. Lines 122–126 (`runBeforeCreateBrowserContext`) copy every such option into **any** `browser.newContext()` call made inside a test that doesn't set it itself. **Confirmed (config):** the `data` project uses `asAdmin` = `{ ...chromium, storageState: ADMIN_STATE }` (playwright.config.ts:10, :40). **Confirmed (code):** `loginInNewContext` calls `browser.newContext({ viewport: VIEWPORT })` with no `storageState` (tests/fixtures/index.ts:62), so the context it creates starts with the saved Admin session. **Consistent with:** (a) two identical failures at the same line (deterministic, not random slowness); (b) EXP-024's read-only reproduction rendered the login page normally, because its contexts were created outside the test runner and so had no inherited session; (c) TC-AUTH-001/002 pass, because `auth.spec.ts:6` sets `storageState: { cookies: [], origins: [] }` explicitly. **Assumption (not observed):** OrangeHRM redirects a request for `/auth/login` that carries a valid session to the Dashboard, so the "Login" heading never appears. |
| Classification | **Incorrect automation implementation** (Confirmed by run 20261101T092436Z; recorded as "proposed, not yet verified by a run" until then). The test's second-context precondition ("in the second browser context, log in as <RUN>_ess") was not met, because the context wasn't logged out; with the context started logged out, TC-AUTH-004 and the chain behind it passed. |
| Root cause investigation | Reviewed EXP-024 and its two runs; traced `loginInNewContext` → `browser.newContext` → Playwright's test fixture hooks (source above); compared with `auth.spec.ts` (explicit empty state, passing) and `adminContext` (explicit `ADMIN_STATE`, unaffected). Ruled out for this failure: demo slowness (two identical deterministic reproductions; the login page renders within about 2 s outside the runner, per EXP-024), and an application defect (the app is behaving as a logged-in session would, per the Assumption above). |
| Proposed fix | Start the second context explicitly logged out: `storageState: { cookies: [], origins: [] }` in `loginInNewContext`. One line. Prepared, **not applied**: `docs/healing-patches/EXP-026-loginInNewContext.patch` (`git apply --check` passes). |
| Changes made | **Applied after H2** (reviewer, 2026-11-01: "I approve H2 for EXP-026, with the following limited scope"). `tests/fixtures/index.ts:62`, exactly the line in `docs/healing-patches/EXP-026-loginInNewContext.patch`: `browser.newContext({ viewport: VIEWPORT })` → `browser.newContext({ viewport: VIEWPORT, storageState: { cookies: [], origins: [] } })` plus its comment. **Unexpected behaviour while applying:** `git apply` (Windows autocrlf) rewrote the LF-only file with CRLF line endings, so the file differed on every line. Restored from the baseline (MD5 d9739661ac0763f0feb36b7cb9c884d7) and the patch's single line applied with LF endings; `diff` against the baseline now shows only line 62, no CR bytes, and `git apply --reverse --check` passes (the file equals the patch's result). `tsc --noEmit` passes. No other file changed. |
| Validation preserved | **Yes.** Only the new context's starting session changed; no assertion, expected result, matcher, timeout or test step changed (diff: one line). It restores the precondition of the test design (a separate login as the ESS user) without relaxing any check. |
| Result after the fix | **Run `20261101T092436Z`** (2026-11-01T09:24:38Z, IntelliJ, `executedInIntelliJ: true`; command `npx playwright test tests/specs/data/30-ess-user-lifecycle.spec.ts --retries=0`; pre-check 09:23Z: demo scripts 0.9–2.3 s, away from reset windows): **9 of 9 entries Passed, 0 retries, 0 errors, 1.7 min.** setup Passed; data-setup Passed (sweep before: no `QA_AI_` records; prefix `QA_AI_1101a`); **TC-ADM-012 Passed**; **TC-AUTH-004 Passed** (the new context showed the real login page with "Account disabled" while disabled, then logged in after re-enable; screenshot `evidence/m5/healing/TC-AUTH-004-exp026-disabled-login-masked.png`, credentials masked); **TC-ADM-030 Passed**; **TC-ADM-031 Passed** (genuine ESS session, `QA_AI_1101a Employee`, no Admin/PIM in the side panel; each Admin URL showed "Credential Required" instead of its content while the URL stayed the same, recorded as "landed on <path>" per Q-026; screenshot `…/TC-ADM-031-exp026-ess-credential-required.png`); **TC-ADM-025 Passed**; **TC-ADM-148 Passed**; data-teardown Passed ("nothing left to clean up"; sweep after: clean). **Cleanup verified independently** (read-only GETs at 09:27Z, `evidence/m5/healing/TC-AUTH-004-exp026-cleanup-check-20261101T092436Z.json`): 0 `QA_AI_` users of 25; 0 `QA_AI_` employees (current and past); both run usernames free again (no user record, soft-deleted or not). The check's separate `current` and `past` employee filters returned 422 (invalid parameter values in the check, not data); the `currentAndPast` query covers both. Report, handoff (0 failures) and summary generated; publication and secret scans clean. Index: 26 Passed, 2 Failed, 0 Blocked of 28. Note: the run's screenshots are inline attachments, so `build-report.mjs` copied none to `evidence/m5/20261101T092436Z/` (not changed here; the two key screenshots were saved to `evidence/m5/healing/` by hand). |
| Decision | **Accepted.** TC-AUTH-004 passes for the stated reason (the second context now starts logged out, so the disabled ESS user is really refused and later really logged in), validation is preserved, and the 5 tests behind it in the chain ran and passed with clean cleanup. EXP-024 stays as recorded (its cause is now explained by this entry). |
| Risks and remaining limitations | Verified by one passing run. TC-ADM-030, 031, 025 and 148 passed in automation for the first time in this run. The demo's variable script delivery (EXP-028) can still block any UI test at its first navigation. The way denials are shown (TC-ADM-031) and the disabled-account message (TC-AUTH-004) remain recorded values (Needs confirmation, Q-026), not assertions. |
| Related | **EXP-024** (original investigation, Unresolved; kept unchanged; EXP-026 proposes the root cause it couldn't establish), EXP-023 |

## EXP-027: TC-ADM-144 sub unit rename fails on DEF-001 (classification of the failure remaining after EXP-017)

| Field | Value |
|---|---|
| Experiment ID | EXP-027 |
| Test case | TC-ADM-144 (spec: tests/specs/data/20-reference-propagation.spec.ts:12, `subunit` step) |
| Failing run | 20261031T184619Z |
| Original failure | `expect(received).toBe(expected)`: "sub unit renamed (dialog stayed in its loading state; known lead: DEF-001)". The stored name is unchanged after Save; the Edit dialog never leaves its loading state. |
| Evidence | Run 20261031T184619Z (`reports/m5/20261031T184619Z/`, raw `test-results/20261031T184619Z/`). The employment status, job category and location stages passed in the same test (EXP-017). DEF-001 in `docs/defects.md`: reproduced in M4 (runs 4, 7, 8 and a dedicated investigation) and again here (its fifth reproduction, recorded under EXP-017). Root cause in the v5.9 source: `PUT /api/v2/admin/subunits/{id}` with `unitId: null`, `description: null` answers 422; `EditOrgUnit.vue` has no error branch. |
| Classification | **Application defect** (DEF-001, confirmed) |
| Root cause investigation | Done in M4 (DEF-001: request, response and source analysis) and confirmed in EXP-017: the same symptom on a unit created without Unit Id and Description, after the locator fix let the test reach this stage. Data and environment ruled out (our own fresh record, the other three entities passed in the same run); automation ruled out (the stored name, read through the API, is unchanged). |
| Proposed fix | None in the test (application defect) |
| Changes made | None |
| Validation preserved | N/A (no change) |
| Result after the fix | N/A. The test stays **Failed** until a new demo build fixes DEF-001 (fix-status rule in `docs/defects.md`). |
| Decision | **Accepted** (classification only; test intentionally left failing, no code change) |
| Risks and remaining limitations | Because the sub unit stage is last, a DEF-001 failure doesn't hide the other three entities' results. The renamed-unit propagation checks for the sub unit can't run until DEF-001 is fixed. |
| Related | DEF-001, EXP-017 |

## EXP-028: TC-NAV-002 verification reruns blocked: the demo's JavaScript bundles did not arrive

| Field | Value |
|---|---|
| Experiment ID | EXP-028 |
| Test case | TC-NAV-002 (spec: tests/specs/readonly/navigation.spec.ts:17, `users.goto()` in tests/pages/SystemUsersPage.ts:17–18) |
| Failing run | 20261031T214603Z, 20261031T214713Z, 20261031T214959Z (the EXP-025 verification reruns, TC-NAV-002 only, IntelliJ, `executedInIntelliJ: true`) |
| Original failure | `TimeoutError: page.waitForResponse: Timeout 20000ms exceeded` (the System Users list API) at `SystemUsersPage.ts:17`, then `page.goto: Test ended` while still waiting for "load"; identical in all three runs, each at 20.4 s |
| Evidence | `evidence/m5/healing/TC-NAV-002-exp028-rerun-network-and-bundle-timings.txt` (network entries from the three traces, and direct download timings). In every trace the page HTML returned 200 in 0.5–0.9 s, the CSS 200 in 1.2–3.4 s, but `/web/dist/js/chunk-vendors.js` and `/web/dist/js/app.js` **never got a response** before the test ended, so the app never started and never called the users API. Direct downloads at 21:49Z took 21.0 s and 24.0 s (1.7 MB and 1.5 MB), then 4–17 s a minute later; the login page answered in under 1.1 s throughout; the setup login took 7–39 s across the runs. Earlier the same session saw two `page.goto` timeouts in read-only probes (21:07Z, 21:11Z). |
| Classification | **Test data or environment issue** (Confirmed): the shared demo delivered its two main script bundles too slowly (or not at all) within the 20 s `actionTimeout`. Ruled out: the EXP-025 change (the failure happens in `users.goto()`, before `topMenuItems()` is called), locator and test logic (`users.goto()` passed for this case in run 20261031T184619Z and for other cases in earlier runs), session (the setup login passed each time). Consistent with F-03 and EXP-023. |
| Root cause investigation | Trace network entries and direct `curl` timings, as above. No request was sent to change data. |
| Proposed fix | **None.** An environment issue is not hidden with a code change (no timeout increase). Rerun TC-NAV-002 when the bundles download well within 20 s. |
| Changes made | None |
| Validation preserved | N/A (no change) |
| Result after the fix | N/A. Three reruns, all blocked identically; a fourth was not attempted in this session (the third was started only after the bundles measured 4–8 s, and still stalled). |
| Decision | **No code change; rerun when conditions allow** |
| Risks and remaining limitations | The demo's script delivery varies from seconds to more than 20 s within minutes, which can block any UI test at its first navigation. This is a property of the shared demo, to disclose with M5 results. |
| Related | EXP-025 (the change these reruns were meant to verify), EXP-023 (same class), F-03 |

## EXP-029: TC-ADM-144 sub unit rename fails on DEF-001 in the full run (classification only, as EXP-027)

| Field | Value |
|---|---|
| Experiment ID | EXP-029 |
| Test case | TC-ADM-144 (spec: tests/specs/data/20-reference-propagation.spec.ts:12, `subunit` step, assertion at :48) |
| Failing run | 20261101T123748Z, 2026-11-01T12:46:07Z (full run of all 28 under G3, R5.16) |
| Original failure | `expect(received).toBe(expected)`: "sub unit renamed (dialog stayed in its loading state; known lead: DEF-001)". Expected "QA_AI_1101a_Unit_Ed", received "QA_AI_1101a_Unit". |
| Evidence | `reports/m5/20261101T123748Z/failure-handoff.md`; raw (local, git-ignored) `test-results/20261101T123748Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/` (error-context, trace). **Confirmed (trace network, read locally, extract deleted afterwards):** `POST /api/v2/admin/subunits` → 200 at 12:47:20Z; `PUT /api/v2/admin/subunits/17` → **422** at 12:47:30Z. **Confirmed (code):** the unit is created with Name only (`OrgStructurePage.addUnderRoot`, tests/pages/OrgStructurePage.ts:19–27), i.e. without Unit Id and Description, as in DEF-001. The employment status, job category and location stages passed in the same test. |
| Classification | **Application defect** (DEF-001, confirmed). Matched on all four criteria set by the reviewer (R5.15): the sub unit rename stage; the dialog stays in its loading state; the stored name unchanged; a 422 on the PUT (captured). Not matched by test case ID alone. |
| Root cause investigation | As in DEF-001 and EXP-027. Data ruled out: our own fresh record (pre-run sweep empty). Environment ruled out for this step: the other stages and the surrounding requests completed; the PUT returned a definite 422, not a timeout. Automation ruled out: the stored name is read back through the API. |
| Proposed fix | None in the test (application defect) |
| Changes made | None |
| Validation preserved | N/A (no change) |
| Result after the fix | N/A. The test stays **Failed** until a new demo build fixes DEF-001. Cleanup: the left-over sub unit was removed by `data-teardown` (`created-records.json` empty afterwards; final sweep at 12:49:51Z: no `QA_AI_` hits). |
| Decision | **Accepted** (classification only; test intentionally left failing, no code change). Approved conditionally by the reviewer before the run (R5.15, checklist §7 decision 3). |
| Risks and remaining limitations | Same as EXP-027. DEF-001's sixth reproduction. |
| Related | DEF-001, EXP-027, EXP-017 |

## EXP-030 and EXP-031: TC-ADM-001 and TC-ADM-002 in the full run: the demo's JavaScript bundles did not arrive

Shared context (H1, reviewer 2026-11-01: "H1 approved for TC-ADM-001, TC-ADM-002 and TC-ADM-143"). Both tests failed in the first step, `SystemUsersPage.goto()` (tests/pages/SystemUsersPage.ts:17–18), 22 s apart, with the same signature as EXP-028: the page document arrived, but `dist/js/app.js` (and in TC-ADM-001 also `chunk-vendors.js`) never finished downloading within the test, so the app never started and never requested the user list. Code state before the session: `SystemUsersPage.ts` MD5 d68315d1f3a9bdda151d8c8aa62a9f66, `system-users.spec.ts` MD5 b3e90a3b6701e64001fc605cb47445e4 (unchanged afterwards).

### EXP-030: TC-ADM-001 System Users page did not start (scripts not delivered)

| Field | Value |
|---|---|
| Experiment ID | EXP-030 |
| Test case | TC-ADM-001 (spec: tests/specs/readonly/system-users.spec.ts:7; page object tests/pages/SystemUsersPage.ts:17–18) |
| Failing run | 20261101T123748Z, 2026-11-01T12:41:36Z |
| Original failure | `TimeoutError: page.waitForResponse: Timeout 20000ms exceeded` (the user list `GET /api/v2/admin/users?…`), then `page.goto: Test ended` while still waiting for "load" |
| Evidence | **Confirmed (trace network, local; summary saved):** `evidence/m5/healing/TC-ADM-001-002-exp030-031-network-20261101T123748Z.txt`. 12:41:36.340 document `GET /admin/viewSystemUsers` 200 in 662 ms; CSS 200 in 3.4–4.4 s; `chunk-vendors.js` and `app.js` **never completed** (no response before the test ended); no API request at all. Raw: `test-results/20261101T123748Z/output/specs-readonly-system-user-7a808-…/` (git-ignored). **History:** passed in run 20261031T184619Z and in the rerun below. **Environment:** 41 min after the 12:00Z reset; script delivery measured at 12:59Z varied from 10.6 s to 0.8 s within a minute. |
| Classification | **Test data or environment issue** (the demo's script delivery; same class and signature as EXP-028 and F-03) |
| Root cause investigation | The test never reached any check: the app's own scripts did not arrive, so neither the heading nor the list request could happen. Locator and timing ruled out (no element of the app was rendered; the request the test waits for is made by the app only after its scripts load). Implementation ruled out (unchanged code passed before and after). Application defect ruled out (static file delivery of the shared demo, not Admin behaviour). |
| Proposed fix | None in the test; rerun when the demo delivers its scripts in time |
| Changes made | None |
| Validation preserved | N/A (no change) |
| Result after the fix | **Rerun `20261101T130006Z`** (13:00Z, IntelliJ, `--grep` for TC-ADM-001, TC-ADM-002 and TC-ADM-143 only, `--retries=0`, started after scripts measured 0.8–0.9 s): **Passed** (5.1 s). |
| Decision | **No code change; resolved on rerun** |
| Risks and remaining limitations | As EXP-028: variable script delivery can block any UI test at its first navigation. A longer wait would hide slowness rather than fix anything, so none was added. |
| Related | EXP-031 (same cause, same run), EXP-028, EXP-023, F-03 |

### EXP-031: TC-ADM-002 System Users page did not start (scripts not delivered)

| Field | Value |
|---|---|
| Experiment ID | EXP-031 |
| Test case | TC-ADM-002 (spec: tests/specs/readonly/system-users.spec.ts:42; page object tests/pages/SystemUsersPage.ts:17–18) |
| Failing run | 20261101T123748Z, 2026-11-01T12:41:58Z |
| Original failure | `TimeoutError: page.waitForResponse: Timeout 20000ms exceeded` (user list), then `page.goto: Test ended` while still waiting for "load" |
| Evidence | **Confirmed (trace network, local; summary saved):** same file as EXP-030. 12:41:58.417 document 200 in 457 ms; CSS 200 in 3.4 s; `chunk-vendors.js` 200 after **17.5 s**; `app.js` **never completed**; no API request. **History:** passed in run 20261031T184619Z and in the rerun below. |
| Classification | **Test data or environment issue** (the demo's script delivery, as EXP-030) |
| Root cause investigation | As EXP-030: the failure happened before the app started, in the first navigation; the next test (TC-ADM-009, 12:42Z) passed on the same page once delivery recovered. |
| Proposed fix | None in the test; rerun |
| Changes made | None |
| Validation preserved | N/A (no change) |
| Result after the fix | **Rerun `20261101T130006Z`: Passed** (10.8 s). |
| Decision | **No code change; resolved on rerun** |
| Risks and remaining limitations | As EXP-030. |
| Related | EXP-030, EXP-028, F-03 |

## EXP-032: TC-ADM-143 Add Vacancy showed "403 Module Forbidden" once, after the delete

| Field | Value |
|---|---|
| Experiment ID | EXP-032 |
| Test case | TC-ADM-143 (spec: tests/specs/data/10-job-title.spec.ts:33, failing call :49 `checkOffered('after delete', …)`; page object tests/pages/DropdownProbe.ts:20) |
| Failing run | 20261101T123748Z, 2026-11-01T12:45:52Z |
| Original failure | Step "after delete: Recruitment Add Vacancy Job Title": `expect(getByText('Add Vacancy', { exact: true }).first()).toBeVisible()` failed after 10000 ms, element not found. Because this is a hard check inside `options()`, the remaining after-delete places (Performance Add KPI, Directory) were not checked in that run. |
| Evidence | **Confirmed (error-context page snapshot, local only):** at the failure the page showed the normal top bar for Recruitment and the body **"403 / Module Forbidden / The page you're trying to access has restricted access"**, for the Admin session; the side panel still listed Recruitment. **Confirmed (trace network, saved):** `evidence/m5/healing/TC-ADM-143-exp032-network-20261101T123748Z.txt`. The same URL, `/recruitment/addJobVacancy`, loaded normally in the same test at 12:45:28 (after create) and 12:45:43 (after rename), each followed by `GET /api/v2/admin/job-titles`; at 12:45:52 the document was 200 and the scripts loaded from cache, but no API request followed. The job title create, rename and delete calls all returned 200. **Confirmed (read-only probe outside the runner, 12:58Z):** `evidence/m5/healing/TC-ADM-143-exp032-probe.cjs` → `…-probe-20261101T1258Z.json`: Add Vacancy opened with its title in 3 of 3 visits (plus Vacancies and Add KPI), never 403; `GET /api/v2/admin/modules` → 200 with every module enabled, Recruitment included. **History:** TC-ADM-143 passed in run 20261031T184619Z (EXP-019/020) and in the rerun below. |
| Classification | **Test data or environment issue** (a transient state of the shared demo that denied the Admin session the Recruitment screen for one request). **Needs confirmation:** what caused the denial. **Assumption:** a visitor changed shared configuration for a short time (e.g. the module settings; F-02 records visitors changing global settings). Not observed. |
| Root cause investigation | Locator ruled out: the page didn't contain the title at all; it showed the 403 page. Timing ruled out: the 403 page was fully rendered, not loading. Implementation ruled out: the same direct navigation worked 9 s earlier in the same test, in 3 of 3 later visits outside the runner, and in the rerun. Test data ruled out: our job title calls succeeded, and a job title can't change screen access. **Application defect not established:** one occurrence, not reproduced, and the module configuration is a shared setting that visitors can change. If a 403 for Admin recurs with all modules enabled, it should be investigated as a possible defect. |
| Proposed fix | None in the test; rerun |
| Changes made | None |
| Validation preserved | N/A (no change) |
| Result after the fix | **Rerun `20261101T130006Z`: Passed** (44.0 s): all five places offered the new name after create, the new name only after rename, and neither after delete. Data: prefix `QA_AI_1101a`; sweeps before (13:00:40Z) and after (13:01:31Z) empty; `created-records.json` empty. |
| Decision | **No code change; resolved on rerun** |
| Risks and remaining limitations | The cause of the 403 is unknown (Needs confirmation). A hard failure in one place still stops the later places of the same stage from being checked; that is existing test design, not changed here. |
| Related | EXP-019, EXP-020 (earlier TC-ADM-143 fixes), EXP-023, F-02 |

## EXP-033: TC-ADM-012 precondition: the auto-filled Employee Id was taken by another visitor before Save

| Field | Value |
|---|---|
| Experiment ID | EXP-033 |
| Test case | TC-ADM-012 (spec: tests/specs/data/30-ess-user-lifecycle.spec.ts:28–37, `beforeAll`, precondition R-20; page object tests/pages/PimPages.ts:10–20 `AddEmployeePage.create`, used only here) |
| Failing run | 20261101T131208Z, 2026-11-01T13:18:50Z |
| Original failure | `expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+$/)` timed out after 45000 ms; the page stayed on `/pim/addEmployee`. The 5 chain tests after it were Blocked. |
| Evidence | **Confirmed (error-context page snapshot, local only; this spec records no trace because it types passwords):** the form still showed First Name `QA_AI_1101a`, Last Name `Employee`, the auto-filled Employee Id **`0475`** and the field message **"Employee Id already exists"**. **Confirmed (read-only probes, saved):** `evidence/m5/healing/TC-ADM-012-exp033-probe-form.cjs` → `…-probe-form-20261101T1323Z.json`: at 13:23Z the form offered `0481` in 3 of 3 openings, with no field message, and `GET /core/validation/unique` for `0481` → valid. `…-probe-ids.cjs` → `…-probe-ids-20261101T1324Z.json`: Employee Id `0475` belongs to empNumber 275 (not ours); empNumbers 275–280 hold Employee Ids `0475`–`0480`, none of them ours: 275 existed by 13:18:50Z (our form flagged its Id), and 276–280 were created by 13:23:46Z (the form then offered `0481`). **Observed pattern:** the offered Employee Id is (highest empNumber + 201), zero-padded, so every Add Employee form opened at the same moment is offered the same Id. **Data:** no employee was created by our run (`created-records.json` empty; final sweep empty). **History:** EXP-023 (2026-10-31) recorded the same symptom (page stayed on `/pim/addEmployee`) without a visible message, and was resolved on rerun. |
| Classification | **Test data or environment issue** (a race with another visitor on the shared demo: the Employee Id the form offers isn't reserved, and another visitor's new employee took it while our form was open). **Needs confirmation:** that the same race explains EXP-023 (no message was visible then). |
| Root cause investigation | Locator, timing and implementation ruled out: the form was filled and Save was clicked; the app refused it with a field message. Application defect not established: refusing a duplicate Employee Id is correct behaviour; offering an Id that a concurrent form may also use is a design limitation of the shared counter, and visible only under concurrent creation. Test data: our own names were valid; the conflicting record is another visitor's. |
| Proposed fix | **Pending reviewer approval (H2: changes approved test data).** Option A (recommended, fixes the cause): R-20 gets an explicit, run-specific Employee Id typed into the form (e.g. `QA` + `<MMDD><letter>` = `QA1101a`, 7 characters; the field's length limit is not yet checked, Needs confirmation) instead of the shared auto-filled one, so no other visitor's form is offered it. One change in `AddEmployeePage.create` and its call; TC-ADM-148 already reads the Id back through the API before deleting by it. Option B (within H1, treats the symptom): rerun only. Option C (not recommended): reopen the form and retry once when the message appears; it hides a real race rather than removing it. |
| Changes made | None yet |
| Validation preserved | N/A (no change yet) |
| Result after the fix | Not yet run |
| Decision | **Open: awaiting the reviewer's choice (H2 for option A)** |
| Risks and remaining limitations | Without option A, any run can fail this way while another visitor is creating employees (at least 5 were created in under 5 minutes). With option A, a left-over R-20 from an earlier run would make the Id "already exist"; the pre-run sweep already stops the data tests in that case. |
| Related | EXP-023 (same symptom), EXP-026, F-03 |

## EXP-034: TC-ADM-012 precondition: R-20 gets a run-specific Employee Id (H2, fix for EXP-033)

| Field | Value |
|---|---|
| Experiment ID | EXP-034 |
| Test case | TC-ADM-012 (spec: tests/specs/data/30-ess-user-lifecycle.spec.ts:28–37, `beforeAll`, precondition R-20); the chain after it (TC-AUTH-004, TC-ADM-030, 031, 025, 148) depends on it |
| Failing run | 20261101T131208Z (the failure investigated in EXP-033) |
| Original failure | As EXP-033: Save on PIM Add Employee refused with "Employee Id already exists" for the auto-filled Id `0475`, which another visitor's employee took while our form was open |
| Evidence | **H2 approval:** reviewer, 2026-11-01 (R5.21 decisions): "H2 approved conditionally … first verify that the Employee Id field accepts 7 characters. Use a unique ID associated with the current run rather than a fixed value that could be reused. Preserve the existing ID retrieval and ownership checks used by TC-ADM-148." **Length check (non-test, nothing saved):** `evidence/m5/healing/TC-ADM-012-exp034-employee-id-length.cjs` → `…-employee-id-length-20261101T1335Z.json`: on the Add Employee form a 7-character Id (`QAFNZC8`) and a 10-character Id gave no message; 11 and 12 characters gave **"Should not exceed 10 characters"**; the input has no `maxlength` attribute; Save was never clicked (`saveClicked: false`); `GET /core/validation/unique` for `QAFNZC8` → valid; no employee holds it. **Unit check of the new helper:** `…-employee-id-unit-check.cjs` → `…-employee-id-unit-check.txt`: 9 of 9 checks pass (format, 7 characters, 188,279 sampled run ids give 188,279 distinct Ids, bad formats and out-of-range dates refused). **Why the run prefix isn't used:** `QA_AI_1101a` was chosen by all three runs today (the setup reuses a prefix once its records are cleaned up), so a prefix-based Id would be reused. |
| Classification | **Test data or environment issue** (as EXP-033); the fix removes the test's dependence on the shared auto-filled Id |
| Root cause investigation | See EXP-033. The form's auto-filled Id follows the highest empNumber, so concurrent forms are offered the same value; typing our own unique Id avoids the shared counter. TC-ADM-148 reads R-20's Employee Id back through `GET /pim/employees/{R20}` and deletes by it, so it works with any Id. |
| Proposed fix | Type a run-specific Employee Id into the Add Employee form: `QA` + the run's start second since 2026-01-01T00:00Z in base 36 (5 characters), derived from `M5_RUN_ID`, e.g. run 20261101T131208Z → `QAFNZC8`. Unique per run until 2027-11 (the helper refuses dates outside that range). |
| Changes made | Baseline MD5s: `tests/pages/PimPages.ts` 52b9c8f58899ca2e7e7b100505db2438, `tests/data/entities.ts` 23afd2ec7bc814d7042bb4a7466f527e, `tests/specs/data/30-ess-user-lifecycle.spec.ts` 66e4dde4fe19337fbd7dee147f54fa56. (1) `tests/data/entities.ts`: new `employeeIdFor(runId)` (above `names`). (2) `tests/pages/PimPages.ts` `AddEmployeePage.create(first, last, employeeId)`: after the names, waits for the auto-filled Id (`not.toHaveValue('')`), so the app can't overwrite ours afterwards, fills `employeeId` through the existing `input(page, 'Employee Id')` helper, and checks `toHaveValue(employeeId)` before Save. (3) The spec's `beforeAll` passes `employeeIdFor(runId())` (imports `employeeIdFor` and `runId`). No other file changed. `tsc --noEmit` passes; `--list` shows 31 entries. |
| Validation preserved | **Yes, and two checks added.** No assertion, expected value, matcher, timeout or test step of TC-ADM-012 or any chain test changed; the 45 s URL check after Save is unchanged. TC-ADM-148's Id retrieval (`GET /pim/employees/{R20}` → `e.employeeId`), its ownership gate (empNumber, first name, exactly one linked user `<RUN>_ess2`, no supervisors or subordinates) and the delete by Employee Id are unchanged. The two new checks are in the precondition only (the auto-fill arrived; our Id is in the field). |
| Result after the fix | **Full run `20261101T134209Z`** (G3, R5.23–R5.25; 13:51–14:00Z, IntelliJ; Employee Id `QAFO0Q9`): **TC-ADM-012 Passed** (13:58:54Z, 13.3 s): the auto-fill arrived, our Id was in the field (`toHaveValue`), Save opened the new employee's Personal Details. **TC-AUTH-004, TC-ADM-030, TC-ADM-031, TC-ADM-025 Passed** after it. **TC-ADM-148 Failed** at 14:00:12–14:00:32Z, in its first step (opening Add User showed the login page): the shared demo was **reset at about 14:00Z** (employees 192 → 95, highest empNumber 280+ → 166, 4 users; `evidence/m5/healing/run-20261101T134209Z-demo-reset-evidence-1402Z.json`), which ended the Admin session and removed R-20; unrelated to this change. Cleanup checked independently after a fresh login: no `QA_AI_` records and no employee with Id `QAFO0Q9` (`…/run-20261101T134209Z-cleanup-check-1402Z.json`). |
| Decision | **Accepted.** TC-ADM-012 passed for the stated reason (our run-specific Id was typed and saved, so no other visitor's form could hold it), validation is preserved, and the chain ran on it. Verified by one run; TC-ADM-148 still needs a run without a reset to complete the chain with this change. |
| Risks and remaining limitations | If a run fails between creating R-20 and deleting it, the teardown removes R-20 by empNumber; a later run gets a new Id anyway. The new `not.toHaveValue('')` check depends on the form auto-filling an Id, which it did in every observation (EXP-033, EXP-034). The base-36 Id is short but not readable at a glance; `employeeIdFor` documents how to decode it. |
| Related | EXP-033 (investigation), EXP-023 (same symptom), D-065, data plan R-20 |

## EXP-035: TC-ADM-144 sub unit rename fails on DEF-001 in run 20261101T131208Z (classification only, as EXP-029)

| Field | Value |
|---|---|
| Experiment ID | EXP-035 |
| Test case | TC-ADM-144 (spec: tests/specs/data/20-reference-propagation.spec.ts:12, `subunit` step, assertion at :48) |
| Failing run | 20261101T131208Z, 2026-11-01T13:16:57Z |
| Original failure | `expect(received).toBe(expected)`: "sub unit renamed (dialog stayed in its loading state; known lead: DEF-001)". Expected "QA_AI_1101a_Unit_Ed", received "QA_AI_1101a_Unit". |
| Evidence | `reports/m5/20261101T131208Z/failure-handoff.md` (failing step `subunit`). **Confirmed (trace network, read locally, extract deleted):** `evidence/m5/healing/TC-ADM-144-exp035-network-20261101T131208Z.txt`: `POST /api/v2/admin/subunits` → 200 at 13:18:10Z; `PUT /api/v2/admin/subunits/18` → **422** at 13:18:21Z. **Confirmed (code, unchanged):** the unit is created with Name only (`OrgStructurePage.addUnderRoot`, tests/pages/OrgStructurePage.ts:19–27). The employment status, job category and location stages passed in the same test. |
| Classification | **Application defect** (DEF-001, confirmed). Matched on all four criteria (R5.15, reapproved in the R5.21 decisions): (1) the sub unit rename stage; (2) the dialog stayed in its loading state (the test's own message); (3) the stored name unchanged; (4) a 422 on the PUT (captured). Not matched by test case ID alone. |
| Root cause investigation | As DEF-001, EXP-027 and EXP-029. Data ruled out (our own fresh record, pre-run sweep empty); environment ruled out for this step (definite 422, not a timeout); automation ruled out (the stored name is read back through the API). |
| Proposed fix | None in the test (application defect) |
| Changes made | None |
| Validation preserved | N/A (no change) |
| Result after the fix | N/A. Stays **Failed** until a new demo build fixes DEF-001. The left-over sub unit was removed by `data-teardown` (final sweep 13:19:55Z empty). |
| Decision | **Accepted** (classification only; test intentionally left failing, no code change) |
| Risks and remaining limitations | As EXP-027. DEF-001's seventh reproduction. |
| Related | DEF-001, EXP-029, EXP-027, EXP-017 |

## EXP-036: TC-ADM-144 sub unit rename fails on DEF-001 in run 20261101T134209Z (classification only, as EXP-035)

| Field | Value |
|---|---|
| Experiment ID | EXP-036 |
| Test case | TC-ADM-144 (spec: tests/specs/data/20-reference-propagation.spec.ts:12, `subunit` step at :35, assertion at :48) |
| Failing run | 20261101T134209Z, 2026-11-01T13:57:18Z |
| Original failure | `expect(received).toBe(expected)`: "sub unit renamed (dialog stayed in its loading state; known lead: DEF-001)". Expected "QA_AI_1101a_Unit_Ed", received "QA_AI_1101a_Unit". |
| Evidence | **Confirmed (results.json, local):** the error and the steps (the `subunit` step fails after its three "after create" checks passed). **Confirmed (trace network, read locally, extract deleted):** `evidence/m5/healing/TC-ADM-144-exp036-network-20261101T134209Z.txt`: `POST /api/v2/admin/subunits` → 200 at 13:58:19Z; `PUT /api/v2/admin/subunits/19` → **422** at 13:58:28Z. The trace didn't record the request or response bodies, so the null fields themselves are not evidenced for this run. |
| Classification | **Application defect** (DEF-001, confirmed). Matched on all four criteria, each from this run's own evidence (reviewer decision D3, R6.2): (1) the sub unit rename stage; (2) the dialog stayed in its loading state (the test's own message); (3) the stored name unchanged (read back through the API: "QA_AI_1101a_Unit"); (4) a 422 on the PUT (trace). Not matched by test case ID alone. |
| Root cause investigation | As DEF-001, EXP-027, EXP-029 and EXP-035. Data ruled out (our own fresh record, pre-run sweep empty); environment ruled out for this step (a definite 422 at 13:58:28Z, before the demo reset at ~14:00Z); automation ruled out (the stored name is read back through the API). |
| Proposed fix | None in the test (application defect) |
| Changes made | None |
| Validation preserved | N/A (no change) |
| Result after the fix | N/A. Stays **Failed** until a new demo build fixes DEF-001. The sub unit was later removed by the demo reset (the teardown found it gone; cleanup check at 14:02Z clean). |
| Decision | **Accepted** (classification only; test intentionally left failing, no code change) |
| Risks and remaining limitations | As EXP-027. DEF-001's eighth reproduction. |
| Related | DEF-001, EXP-035, EXP-029, EXP-027 |

## EXP-037: TC-ADM-148 fails because the shared demo was reset mid-run, run 20261101T134209Z (classification only, H1)

| Field | Value |
|---|---|
| Experiment ID | EXP-037 |
| Test case | TC-ADM-148 (spec: tests/specs/data/30-ess-user-lifecycle.spec.ts:132, precondition step "create R-22", `userForm.gotoAdd()` at :135) |
| Failing run | 20261101T134209Z, 2026-11-01T14:00:12Z |
| Original failure | `expect(locator).toBeVisible()` failed: `getByRole('heading', { name: 'Add User', exact: true })` not found within 10 s. |
| Evidence | `evidence/m5/healing/TC-ADM-148-exp037-failure-summary-20261101T134209Z.txt`. **Confirmed (error-context page snapshot, local):** the page was the demo login page (heading "Login", textbox "Username", button "Login"). **Confirmed (teardown annotations):** every list read returned HTTP 401 from 14:00:33Z. **Confirmed (read-only GETs after a fresh Admin login):** `run-20261101T134209Z-demo-reset-evidence-1402Z.json`: employees 192 (13:24:47Z) → 95 (14:02:47Z), highest empNumber 280 → 166; `run-20261101T134209Z-cleanup-check-1402Z.json`: no `QA_AI_` record left. TC-ADM-025 passed at 14:00:12Z, so the reset fell between 14:00:12Z and 14:00:32Z. |
| Classification | **Test data or environment issue** (Confirmed): the shared OrangeHRM demo was reset during the run (reviewer decision D4, R6.2, under H1). The reset ended the Admin session, so TC-ADM-148's precondition found the login page, and it removed this run's records. Outside the documented 00:00 and 12:00 UTC reset windows. Ruled out: locator (the same `gotoAdd()` passed earlier in this run, in TC-ADM-012), automation, application defect (no Admin behaviour was exercised). |
| Root cause investigation | The data drop (employee count and highest empNumber back to a fresh-demo state) and the session loss at the same moment identify a demo reset. The test's behaviour (Admin user removal after the employee's deletion) was not reached. |
| Proposed fix | None (environment) |
| Changes made | None |
| Validation preserved | N/A (no change) |
| Result after the fix | **No rerun** (reviewer decision D4: no further runs are planned). The result **stays Failed**; this classification explains its cause and does not change it. TC-ADM-148 last passed in M4. |
| Decision | **Accepted** (classification only under H1; no rerun; result stays Failed) |
| Risks and remaining limitations | The case's behaviour is unverified by M5 automation. The teardown's 401 handling is a known limitation (`docs/m5-automation-summary.md` §7). |
| Related | EXP-023, EXP-028, EXP-030 to EXP-032 (environment class), F-03 |
