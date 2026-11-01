# Failure handoff: run 20261031T214713Z

Written by `m5-automation/scripts/failure-handoff.mjs` from `test-results/20261031T214713Z/results.json`. Input for `/qa-automation-healing 20261031T214713Z` (needs H1 approval).
Facts only: no root cause is classified here and no test was changed.

| | |
|---|---|
| Run | 20261031T214713Z |
| Started (UTC) | 2026-10-31T21:47:16.239Z |
| Failed or Blocked | 1 of 28 selected cases |

## TC-NAV-002: Admin top menu lists every Admin page

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/navigation.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T21:47:24.503Z, 20 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | EXP-028: **Test data or environment issue** (Confirmed): the shared demo delivered its two main script bundles too slowly (or not at all) within the 20 s `actionTimeout`. Ruled out: the EXP-025 change (the failure happens in `users.goto()`, before `topMenuItems()` is called), locator and test logic (`users.goto()` passed for this case in run 20261031T184619Z and for other cases in earlier runs), session (the setup login passed each time). Consistent with F-03 and EXP-023. (**No code change; rerun when conditions allow**) |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T214713Z/output/specs-readonly-navigation--3d9e4-menu-lists-every-Admin-page-readonly/error-context.md`<br>trace: `test-results/20261031T214713Z/output/specs-readonly-navigation--3d9e4-menu-lists-every-Admin-page-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
User Management: Users.
Job: Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts.
Organization: General Information, Locations, Structure.
Qualifications: Skills, Education, Licenses, Languages, Memberships.
Nationalities and Corporate Branding are direct items.
Configuration: Email Configuration, Email Subscriptions, Localization, Language Packages, Modules, Social Media Authentication, Register OAuth Client, LDAP Configuration.
```

**Error:**

```
TimeoutError: page.waitForResponse: Timeout 20000ms exceeded while waiting for event "response"

   at pages\SystemUsersPage.ts:17

  15 |   /** Opens the page and returns the list response the page itself loaded. */
  16 |   async goto(): Promise<any> {
> 17 |     const resp = this.page.waitForResponse(isUserList);
     |                            ^
  18 |     await this.page.goto(`${APP}/admin/viewSystemUsers`);
  19 |     await expect(this.heading).toBeVisible();
  20 |     const json = await (await resp).json();
    at SystemUsersPage.goto (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\SystemUsersPage.ts:17:28)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\navigation.spec.ts:17:15
Error: page.goto: Test ended.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers", waiting until "load"


   at pages\SystemUsersPage.ts:18

  16 |   async goto(): Promise<any> {
  17 |     const resp = this.page.waitForResponse(isUserList);
> 18 |     await this.page.goto(`${APP}/admin/viewSystemUsers`);
     |                     ^
  19 |     await expect(this.heading).toBeVisible();
```

## For the healing session

- Check the environment first: failure time vs the demo resets (00:00 and 12:00 UTC), and the sweeps in `test-results/<runId>/state/`.
- Traces (`trace.zip`) and error-context files are local only. They can contain page text from the login page and must not be copied.
