# Failure handoff: run 20261031T184619Z

Written by `m5-automation/scripts/failure-handoff.mjs` from `test-results/20261031T184619Z/results.json`. Input for `/qa-automation-healing 20261031T184619Z` (needs H1 approval).
Facts only: no root cause is classified here and no test was changed.

| | |
|---|---|
| Run | 20261031T184619Z |
| Started (UTC) | 2026-10-31T18:46:28.829Z |
| Failed or Blocked | 3 of 28 selected cases |

## TC-NAV-002: Admin top menu lists every Admin page

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/navigation.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T18:47:08.872Z, 18 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | EXP-021: **Incorrect automation implementation** (tentative) — `Shell.topMenuItems()` assumes OrangeHRM's top-menu dropdown toggles closed on a second click of the same control, which four independent read-only checks did not confirm for any of the closing methods tried (second click on the `<li>`, second click on the inner label, `Escape`, clicking elsewhere, clicking a different tab). Data/environment and a locator mismatch are ruled out (the element exists and is found correctly; the demo was reachable throughout). Not ruled out: an application defect in this version's dropdown close behaviour, or a closing interaction this investigation didn't try (e.g. a specific delay, a different event type, or the dropdown closing only via SPA navigation). (**Unresolved**)<br>EXP-025: **Incorrect automation implementation** (Confirmed): `Shell.topMenuItems()` assumes the tab toggles its dropdown closed, and the application does not behave that way. Ruled out: locator (the tab and menu are found correctly), timing (the existing `toHaveCount(0)` waits 10 s and a same-tab click never closes, even after 800 ms), data and environment (read-only; reproduced in two separate probes). Whether "a second click does not close it" is intended product behaviour is not a TC-NAV-002 expected result and stays an open question for the reviewer (Q-032); nothing in the PRD or test design requires it. (**Accepted.** It passes for the stated reason: the menus now close via an outside click, which the app supports, and the unchanged `toHaveCount(0)` guard confirms each one is closed before the next is read. Validation preserved (same assertions and expected values).) |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T184619Z/output/specs-readonly-navigation--3d9e4-menu-lists-every-Admin-page-readonly/error-context.md`<br>trace: `test-results/20261031T184619Z/output/specs-readonly-navigation--3d9e4-menu-lists-every-Admin-page-readonly/trace.zip` |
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
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('.oxd-dropdown-menu')
Expected: 0
Received: 1
Timeout:  10000ms

Call log:
  - Expect "toHaveCount" locator('.oxd-dropdown-menu') with timeout 10000ms
  - waiting for locator('.oxd-dropdown-menu')
    23 × locator resolved to 1 element
       - unexpected value "1"


   at pages\Shell.ts:29

  27 |     const texts = (await items.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  28 |     await tab.click(); // the tab toggles its dropdown
> 29 |     await expect(this.page.locator('.oxd-dropdown-menu')).toHaveCount(0);
     |                                                           ^
  30 |     return texts;
  31 |   }
  32 |
    at Shell.topMenuItems (C:\Hashem\1- Software Testing\Orange_HRM\tests\pages\Shell.ts:29:59)
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\navigation.spec.ts:25:64
```

## TC-ADM-023: Saving an empty Add User form flags every required field

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/readonly/system-users.spec.ts`, project `readonly` |
| Failing step | — |
| Started (UTC), duration | 2026-10-31T18:47:53.542Z, 19 s |
| Previous result (M4 manual) | Passed |
| Related defect | none known |
| Healing log | EXP-022: **Incorrect or outdated test expectation** (tentative) — the test design (`m3-test-design/test-data/test-cases.csv`, TC-ADM-023) expects "Required" under every field including Confirm Password for a fully empty form; the app instead shows "Passwords do not match" for Confirm Password specifically. This could mean the expected result needs the same kind of correction as D-041 (TC-ADM-001/083, TC-API-002), or it could mean the app's validation order is itself a defect (an empty field should fail its own "Required" check before a cross-field "match" check runs). Determining which needs reading the form's validation source (as D-041's corrections did), which is a test-design decision, not an automation fix. (**Referred to reviewer (Q-031); test not changed**) |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T184619Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/error-context.md`<br>trace: `test-results/20261031T184619Z/output/specs-readonly-system-user-f4764--flags-every-required-field-readonly/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
The form stays open. "Required" appears under User Role, Employee Name, Status, Username, Password and Confirm Password. No user is created.
```

**Error:**

```
Error: Confirm Password: <REDACTED>

expect(locator).toHaveText(expected) failed

Locator:  locator('.oxd-input-group').filter({ has: locator('label').filter({ hasText: /^Confirm Password\*?$/ }) }).locator('.oxd-input-field-error-message')
Expected: "Required"
Received: "Passwords do not match"
Timeout:  10000ms

Call log:
  - Confirm Password: <REDACTED>\*?$/ }) }).locator('.oxd-input-field-error-message') with timeout 10000ms
  - waiting for locator('.oxd-input-group').filter({ has: locator('label').filter({ hasText: /^Confirm Password\*?$/ }) }).locator('.oxd-input-field-error-message')
    23 × locator resolved to <span data-v-7b563373="" data-v-957b4417="" class="oxd-text oxd-text--span oxd-input-field-error-message oxd-input-group__message">Passwords do not match</span>
       - unexpected value "Passwords do not match"


  122 |   await expect(page).toHaveURL(/\/admin\/saveSystemUser$/);
  123 |   for (const f of ['User Role', 'Employee Name', 'Status', 'Username', 'Password', 'Confirm Password']) {
> 124 |     await expect(fieldMessage(page, f), `${f}: Required`).toHaveText('Required');
      |                                                           ^
  125 |   }
  126 |   await users.goto();
  127 |   expect(await recordCount(page), 'user count unchanged').toBe(before);
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\readonly\system-users.spec.ts:124:59
```

## TC-ADM-144: New, renamed and deleted employment status, job category, location and sub unit are reflected in PIM, Directory and Leave

| Field | Value |
|---|---|
| Status | **Failed** |
| Spec | `specs/data/20-reference-propagation.spec.ts`, project `data` |
| Failing step | subunit |
| Started (UTC), duration | 2026-10-31T18:49:35.700Z, 95 s |
| Previous result (M4 manual) | Failed |
| Related defect | **Confirmed application defect: DEF-001** (EXP-027) |
| Healing log | EXP-027: **Application defect** (DEF-001, confirmed) (**Accepted** (classification only; test intentionally left failing, no code change)) |
| Evidence (local, git-ignored) | error-context: `test-results/20261031T184619Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/error-context.md`<br>trace: `test-results/20261031T184619Z/output/specs-data-20-reference-pr-76341--in-PIM-Directory-and-Leave-data/trace.zip` |
| Annotations | none |

**Expected (test design CSV):**

```
Each record is offered after create, offered under its new name after rename, and gone after delete.
```

**Error:**

```
Error: sub unit renamed (dialog stayed in its loading state; known lead: DEF-001)

expect(received).toBe(expected) // Object.is equality

Expected: "QA_AI_1031a_Unit_Ed"
Received: "QA_AI_1031a_Unit"

  46 |
  47 |     const closed = await org.rename(name, renamed);
> 48 |     expect((await stored(unit!.id))?.name, `sub unit renamed (dialog ${closed ? 'closed' : 'stayed in its loading state'}; known lead: DEF-001)`).toBe(renamed);
     |                                                                                                                                                   ^
  49 |     await probe.checkOffered('subunit after rename', unitPlaces, [renamed], [name]);
  50 |
  51 |     await org.delete(renamed);
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\20-reference-propagation.spec.ts:48:147
    at C:\Hashem\1- Software Testing\Orange_HRM\tests\specs\data\20-reference-propagation.spec.ts:35:3
```

## For the healing session

- Check the environment first: failure time vs the demo resets (00:00 and 12:00 UTC), and the sweeps in `test-results/<runId>/state/`.
- Traces (`trace.zip`) and error-context files are local only. They can contain page text from the login page and must not be copied.
