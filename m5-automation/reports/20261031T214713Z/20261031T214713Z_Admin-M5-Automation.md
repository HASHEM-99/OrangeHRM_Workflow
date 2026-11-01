# QA Execution Report — m3-test-design/test-data/test-cases.csv — 28 UI cases selected for automation (D-049)

**Environment:** OrangeHRM OS 5.9 public demo (shared; resets about 00:00 and 12:00 UTC); Playwright Test 1.64.1 + Chromium 156.0.8078.4 (revision 1248); executed by Claude Code in IntelliJ IDEA (connection recorded in environment.json) &middot; https://opensource-demo.orangehrmlive.com/
**Supplier:** OrangeHRM OS 5.9 (API 2.8.0)  **Credentials Selector:** Admin (.env) + run-generated QA_AI_ users
**Started:** 2026-10-31T21:47:16.239Z
**Project Type:** UI
**Ended:** 2026-10-31T21:47:45.220Z
**Status:** COMPLETE
**Prior runs:** 20261031T173300Z, 20261031T182711Z, 20261031T184619Z, 20261031T190729Z, 20261031T192338Z, 20261031T214603Z, 20261031T214959Z, 20261101T091932Z, 20261101T092436Z

## Summary

- Test cases logged: 1 of 28 planned
- Passed: 0
- Failed: 1
- Blocked: 0
- Failed test cases: TC-NAV-002

## Test case results

### TC-NAV-002 — FAIL

- **Test Case:** Admin top menu lists every Admin page
- **Category:** Positive
- **Feature:** Navigation
- **Steps performed:** Open each top-menu dropdown in turn and read its items: User Management, Job, Organization, Qualifications, Configuration. Read the single items Nationalities and Corporate Branding.
- **Observed:** Failed: TimeoutError: page.waitForResponse: Timeout 20000ms exceeded while waiting for event "response"    at pages\SystemUsersPage.ts:17   15 |   /** Opens the page and returns the list response the page itself loaded. */   16 |   async goto(): Promise&lt;any&gt; { &gt; 17 |     const resp = this.page.waitForResponse(isUserList);      |                            ^
- **Expected:** User Management: Users.
Job: Job Titles, Pay Grades, Employment Status, Job Categories, Work Shifts.
Organization: General Information, Locations, Structure.
Qualifications: Skills, Education, Licenses, Languages, Memberships.
Nationalities and Corporate Branding are direct items.
Configuration: Email Configuration, Email Subscriptions, Localization, Language Packages, Modules, Social Media Authentication, Register OAuth Client, LDAP Configuration.
- **Actual:** Failed: TimeoutError: page.waitForResponse: Timeout 20000ms exceeded while waiting for event "response"    at pages\SystemUsersPage.ts:17   15 |   /** Opens the page and returns the list response the page itself loaded. */   16 |   async goto(): Promise&lt;any&gt; { &gt; 17 |     const resp = this.page.waitForResponse(isUserList);      |                            ^
- **Status:** FAIL
- **Evidence:** Spec specs/readonly/navigation.spec.ts; Playwright run 20261031T214713Z; healing EXP-028 (**No code change; rerun when conditions allow**) [TC-NAV-002 - final-screen](../../evidence/20261031T214713Z/TC-NAV-002-final-screen.png)

## Findings

No findings logged yet.

## Proposed requirement (PRD) updates

No PRD updates proposed in this run.

## Cleanup / follow-up

Nothing left needing cleanup.

