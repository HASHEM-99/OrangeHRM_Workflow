# QA Execution Report — test-data/test-cases.csv — 28 UI cases selected for automation (D-049)

**Environment:** OrangeHRM OS 5.9 public demo (shared; resets about 00:00 and 12:00 UTC); Playwright Test 1.64.1 + Chromium 156.0.8078.4 (revision 1248); executed by Claude Code in IntelliJ IDEA (connection recorded in environment.json) &middot; https://opensource-demo.orangehrmlive.com/
**Supplier:** OrangeHRM OS 5.9 (API 2.8.0)  **Credentials Selector:** Admin (.env) + run-generated QA_AI_ users
**Started:** 2026-11-01T09:24:38.836Z
**Project Type:** UI
**Ended:** 2026-11-01T09:26:18.947Z
**Status:** COMPLETE
**Prior runs:** 20261031T173300Z, 20261031T182711Z, 20261031T184619Z, 20261031T190729Z, 20261031T192338Z, 20261031T214603Z, 20261031T214713Z, 20261031T214959Z, 20261101T091932Z

## Summary

- Test cases logged: 6 of 28 planned
- Passed: 6
- Failed: 0
- Blocked: 0

## Test case results

### TC-AUTH-004 — PASS

- **Test Case:** Disabled user cannot log in, and can again after being re-enabled
- **Category:** Negative
- **Feature:** Authentication
- **Steps performed:** As Admin, open Admin &gt; User Management &gt; Users and edit &lt;RUN&gt;_ess. Set Status to "Disabled" and click "Save". In the second browser context, log in as &lt;RUN&gt;_ess. Note the message shown. As Admin, edit &lt;RUN&gt;_ess again, set Status to "Enabled" and click "Save". In the second context, log in as &lt;RUN&gt;_ess again.
- **Observed:** Message for a disabled account: Account disabled; Message for a disabled account: Account disabled
- **Expected:** Step 3: login is refused, the login page stays open and shows "Account disabled" (exact text Needs confirmation).
Step 6: login succeeds and the Dashboard opens.
- **Actual:** All assertions held. Recorded only (Needs confirmation, Q-026): Message for a disabled account: Account disabled; Message for a disabled account: Account disabled
- **Status:** PASS
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261101T092436Z [TC-AUTH-004 - ESS login while Disabled](../../../evidence/m5/20261101T092436Z/TC-AUTH-004-ess-login-while-disabled.png), [TC-AUTH-004 - ESS login after re-enable](../../../evidence/m5/20261101T092436Z/TC-AUTH-004-ess-login-after-re-enable.png), [TC-AUTH-004 - final-screen](../../../evidence/m5/20261101T092436Z/TC-AUTH-004-final-screen.png)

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
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261101T092436Z [TC-ADM-012 - final-screen](../../../evidence/m5/20261101T092436Z/TC-ADM-012-final-screen.png)

### TC-ADM-025 — PASS

- **Test Case:** Admin deletes our ESS user
- **Category:** Positive
- **Feature:** User Management
- **Steps performed:** On System Users, click the trash icon on the &lt;RUN&gt;_ess row. Read the confirmation dialog and confirm. Search for &lt;RUN&gt;_ess. GET /api/v2/admin/users?username=&lt;RUN&gt;_ess. In a second context, try to log in as &lt;RUN&gt;_ess.
- **Observed:** Confirmation dialog text: × Are you Sure? The selected record will be permanently deleted. Are you sure you want to continue? No, Cancel Yes, Delete; Confirmation dialog text: × Are you Sure? The selected record will be permanently deleted. Are you sure you want to continue? No, Cancel Yes, Delete
- **Expected:** A confirmation dialog is shown (text Needs confirmation).
After confirming, the search shows "No Records Found" and the API returns meta.total 0.
Login as &lt;RUN&gt;_ess is refused.
- **Actual:** All assertions held. Recorded only (Needs confirmation, Q-026): Confirmation dialog text: × Are you Sure? The selected record will be permanently deleted. Are you sure you want to continue? No, Cancel Yes, Delete; Confirmation dialog text: × Are you Sure? The selected record will be permanently deleted. Are you sure you want to continue? No, Cancel Yes, Delete
- **Status:** PASS
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261101T092436Z [TC-ADM-025 - ESS session](../../../evidence/m5/20261101T092436Z/TC-ADM-025-ess-session.png), [TC-ADM-025 - final-screen](../../../evidence/m5/20261101T092436Z/TC-ADM-025-final-screen.png)

### TC-ADM-030 — PASS

- **Test Case:** ESS user has no Admin entry in the side panel
- **Category:** Authorization
- **Feature:** Access Control
- **Steps performed:** After login, read the side panel entries.
- **Observed:** All assertions held.
- **Expected:** "Admin" is not in the side panel.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261101T092436Z [TC-ADM-030 - ESS session](../../../evidence/m5/20261101T092436Z/TC-ADM-030-ess-session.png), [TC-ADM-030 - final-screen](../../../evidence/m5/20261101T092436Z/TC-ADM-030-final-screen.png)

### TC-ADM-031 — PASS

- **Test Case:** ESS user is denied Admin pages opened by URL
- **Category:** Authorization
- **Feature:** Access Control
- **Steps performed:** /admin/viewSystemUsers → /admin/viewJobTitleList → /admin/localization
- **Observed:** How the denial of /admin/viewSystemUsers is shown: landed on /admin/viewSystemUsers; How the denial of /admin/viewJobTitleList is shown: landed on /admin/viewJobTitleList; How the denial of /admin/localization is shown: landed on /admin/localization; How the denial of /admin/viewSystemUsers is shown: landed on /admin/viewSystemUsers; How the denial of /admin/viewJobTitleList is shown: landed on /admin/viewJobTitleList; How the denial of /admin/localization is shown: landed on /admin/localization
- **Expected:** None of the Admin pages shows its content (no System Users list, no Job Titles list, no Localization form). How the denial is shown Needs confirmation.
- **Actual:** All assertions held. Recorded only (Needs confirmation, Q-026): How the denial of /admin/viewSystemUsers is shown: landed on /admin/viewSystemUsers; How the denial of /admin/viewJobTitleList is shown: landed on /admin/viewJobTitleList; How the denial of /admin/localization is shown: landed on /admin/localization; How the denial of /admin/viewSystemUsers is shown: landed on /admin/viewSystemUsers; How the denial of /admin/viewJobTitleList is shown: landed on /admin/viewJobTitleList; How the denial of /admin/localization is shown: landed on /admin/localization
- **Status:** PASS
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261101T092436Z [TC-ADM-031 - ESS session](../../../evidence/m5/20261101T092436Z/TC-ADM-031-ess-session.png), [TC-ADM-031 - final-screen](../../../evidence/m5/20261101T092436Z/TC-ADM-031-final-screen.png)

### TC-ADM-148 — PASS

- **Test Case:** Deleting our employee in PIM removes their system user from Admin
- **Category:** Integration
- **Feature:** Dependencies
- **Steps performed:** precondition: create R-22 linked to R-20 (plan 3.8)
- **Observed:** All assertions held.
- **Expected:** Steps 1–3: R-20 and R-22 are confirmed as this run's own records, with no other user or link depending on them.
After the delete: R-20 is gone from PIM, the search shows "No Records Found", and the API total is 0.
- **Actual:** All assertions held.
- **Status:** PASS
- **Evidence:** Spec specs/data/30-ess-user-lifecycle.spec.ts; Playwright run 20261101T092436Z [TC-ADM-148 - final-screen](../../../evidence/m5/20261101T092436Z/TC-ADM-148-final-screen.png)

## Findings

No findings logged yet.

## Proposed requirement (PRD) updates

No PRD updates proposed in this run.

## Cleanup / follow-up

Nothing left needing cleanup.

