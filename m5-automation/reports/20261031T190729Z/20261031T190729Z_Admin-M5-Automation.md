# QA Execution Report — m3-test-design/test-data/test-cases.csv — 28 UI cases selected for automation (D-049)

**Environment:** OrangeHRM OS 5.9 public demo (shared; resets about 00:00 and 12:00 UTC); Playwright Test 1.64.1 + Chromium 156.0.8078.4 (revision 1248); executed by Claude Code in IntelliJ IDEA (connection recorded in environment.json) &middot; https://opensource-demo.orangehrmlive.com/
**Supplier:** OrangeHRM OS 5.9 (API 2.8.0)  **Credentials Selector:** Admin (.env) + run-generated QA_AI_ users
**Started:** 2026-10-31T19:07:48.720Z
**Project Type:** UI
**Ended:** 2026-10-31T19:09:19.430Z
**Status:** COMPLETE
**Prior runs:** 20261031T173300Z, 20261031T182711Z, 20261031T184619Z, 20261031T192338Z, 20261031T214603Z, 20261031T214713Z, 20261031T214959Z, 20261101T091932Z, 20261101T092436Z

## Summary

- Test cases logged: 6 of 28 planned
- Passed: 1
- Failed: 1
- Blocked: 4
- Failed test cases: TC-AUTH-004
- Blocked test cases: TC-ADM-025, TC-ADM-030, TC-ADM-031, TC-ADM-148

## Test case results

### TC-AUTH-004 — FAIL

- **Test Case:** Disabled user cannot log in, and can again after being re-enabled
- **Category:** Negative
- **Feature:** Authentication
- **Steps performed:** As Admin, open Admin &gt; User Management &gt; Users and edit &lt;RUN&gt;_ess. Set Status to "Disabled" and click "Save". In the second browser context, log in as &lt;RUN&gt;_ess. Note the message shown. As Admin, edit &lt;RUN&gt;_ess again, set Status to "Enabled" and click "Save". In the second context, log in as &lt;RUN&gt;_ess again.
- **Observed:** Failed: Error: expect(locator).toBeVisible() failed Locator: getByRole('heading', { name: 'Login', exact: true }) Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Expected:** Step 3: login is refused, the login page stays open and shows "Account disabled" (exact text Needs confirmation).
Step 6: login succeeds and the Dashboard opens.
- **Actual:** Failed: Error: expect(locator).toBeVisible() failed Locator: getByRole('heading', { name: 'Login', exact: true }) Expected: visible Timeout: 10000ms Error: element(s) not found Call log:
- **Status:** FAIL
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T190729Z; healing EXP-024 (**Unresolved** (two reruns did not resolve it; per the skill's rule, a third identical, unexplained repetition without new evidence would not be a productive next step — the next step should add diagnostics, not just retry again)), EXP-026 (**Accepted.** TC-AUTH-004 passes for the stated reason (the second context now starts logged out, so the disabled ESS user is really refused and later really logged in), validation is preserved, and the 5 tests behind it in the chain ran and passed with clean cleanup. EXP-024 stays as recorded (its cause is now explained by this entry).) [TC-AUTH-004 - final-screen](../../evidence/20261031T190729Z/TC-AUTH-004-final-screen.png)

### TC-ADM-012 — PASS

- **Test Case:** Admin creates an ESS user for our own employee
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** On System Users, click "Add". Select User Role "ESS". Type R-20's first name in Employee Name and pick the suggestion. Select Status "Enabled". Enter the username, password and confirmation. Click "Save". Search for &lt;RUN&gt;_ess.
- **Observed:** Success message after Save: Success Successfully Saved ×; Success message after Save: Success Successfully Saved ×
- **Expected:** A success message appears (text Needs confirmation) and the System Users list opens.
The search returns one row: &lt;RUN&gt;_ess, ESS, R-20's name, Enabled.
- **Actual:** All assertions held. Recorded only (Needs confirmation, Q-026): Success message after Save: Success Successfully Saved ×; Success message after Save: Success Successfully Saved ×
- **Status:** PASS
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T190729Z [TC-ADM-012 - final-screen](../../evidence/20261031T190729Z/TC-ADM-012-final-screen.png)

### TC-ADM-025 — BLOCKED

- **Test Case:** Admin deletes our ESS user
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** On System Users, click the trash icon on the &lt;RUN&gt;_ess row. Read the confirmation dialog and confirm. Search for &lt;RUN&gt;_ess. GET /api/v2/admin/users?username=&lt;RUN&gt;_ess. In a second context, try to log in as &lt;RUN&gt;_ess.
- **Observed:** Blocked: prerequisite TC-AUTH-004 failed in the serial chain
- **Expected:** A confirmation dialog is shown (text Needs confirmation).
After confirming, the search shows "No Records Found" and the API returns meta.total 0.
Login as &lt;RUN&gt;_ess is refused.
- **Actual:** Blocked: prerequisite TC-AUTH-004 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T190729Z

### TC-ADM-030 — BLOCKED

- **Test Case:** ESS user has no Admin entry in the side panel
- **Category:** Authorization
- **Feature:** Access Control
- **Steps performed:** After login, read the side panel entries.
- **Observed:** Blocked: prerequisite TC-AUTH-004 failed in the serial chain
- **Expected:** "Admin" is not in the side panel.
- **Actual:** Blocked: prerequisite TC-AUTH-004 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T190729Z

### TC-ADM-031 — BLOCKED

- **Test Case:** ESS user is denied Admin pages opened by URL
- **Category:** Authorization
- **Feature:** Access Control
- **Steps performed:** Open each URL directly in the address bar. Wait for the page to settle.
- **Observed:** Blocked: prerequisite TC-AUTH-004 failed in the serial chain
- **Expected:** None of the Admin pages shows its content (no System Users list, no Job Titles list, no Localization form). How the denial is shown Needs confirmation.
- **Actual:** Blocked: prerequisite TC-AUTH-004 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T190729Z

### TC-ADM-148 — BLOCKED

- **Test Case:** Deleting our employee in PIM removes their system user from Admin
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** Ownership gate (read-only): GET /api/v2/pim/employees/{R-20}. Confirm the empNumber equals the id captured at creation and the first name is this run's QA_AI_&lt;MMDD&gt;&lt;letter&gt;. GET /api/v2/admin/users?empNumber={R-20}. Confirm the only user is &lt;RUN&gt;_ess2 and its id equals the one captured at creation. Dependency gate (read-only): GET /api/v2/pim/employees/{R-20}/supervisors and /subordinates. Confirm both are empty (R-23 from D5b already deleted). If any gate check fails or can't be established: stop, record the case as Not Executed (skipped), and ask the reviewer. Don't delete. Note R-22 in Admin &gt; Users. In PIM, delete R-20 and confirm. Search for &lt;RUN&gt;_ess2 in Admin &gt; Users. GET /api/v2/admin/users?username=&lt;RUN&gt;_ess2.
- **Observed:** Blocked: prerequisite TC-AUTH-004 failed in the serial chain
- **Expected:** Steps 1–3: R-20 and R-22 are confirmed as this run's own records, with no other user or link depending on them.
After the delete: R-20 is gone from PIM, the search shows "No Records Found", and the API total is 0.
- **Actual:** Blocked: prerequisite TC-AUTH-004 failed in the serial chain
- **Status:** BLOCKED
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261031T190729Z

## Findings

No findings logged yet.

## Proposed requirement (PRD) updates

No PRD updates proposed in this run.

## Cleanup / follow-up

Nothing left needing cleanup.

