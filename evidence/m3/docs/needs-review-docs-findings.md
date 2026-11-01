# Needs-review items: findings from official OrangeHRM documentation

- **Date researched:** 2026-10-29 (UTC)
- **Researcher:** Claude (Senior QC role), desk research only. The live demo (opensource-demo.orangehrmlive.com) was **not** contacted.
- **Sources used (official only):**
  - **Starter (Open Source) Help Center:** https://starterhelp.orangehrm.com/hc/en-us. All 62 published articles were read in full through the public Zendesk Help Center API (`/api/v2/help_center/en-us/articles.json`), not only through search.
  - **Official OrangeHRM Starter REST API v2 docs:** https://api-starter.orangehrm.com, which redirects to https://api-starter-orangehrm.readme.io. An OrangeHRM contributor linked it as "our newly published API documentation" in [issue #1709](https://github.com/orangehrm/orangehrm/issues/1709). Its title says "OrangeHRM Starter (Open Source) REST API Documentation" and "This API is compatible with OrangeHRM Starter 5.5 and above."
  - **Official GitHub repo `orangehrm/orangehrm`:** README, wiki (cloned and grepped), release notes, issues and PRs, searched through the GitHub search API.
  - **help.orangehrm.com:** This is the OrangeHRM **commercial** (Advanced) help centre. It is quoted only where it is useful for contrast and is marked **not applicable to Open Source 5.x**.
- **Not used:** third-party blogs and tutorials, community automation repos, and the live demo. Source code was not read as a source. Only the titles and file lists of official PRs were used.
- **Labels:**
  - `Documented` means an exact quote with a URL.
  - `Documented (developer statement)` means a comment by an OrangeHRM MEMBER or CONTRIBUTOR on GitHub. It is official, but it isn't user documentation.
  - `No official statement found` means nothing was found.
- **Note:** OrangeHRM calls the Open Source edition "OrangeHRM Starter" in its help center and API docs.

---

## Q1. Terminating an employee: what happens to the system user account? Can a terminated employee log in or reset the password?

**Status: Documented (partly). Login refusal and password reset are not documented.**

1. **Starter Help Center, "How to Terminate an Employee with a Future Date"** (updated 2023-11-01)
   https://starterhelp.orangehrm.com/hc/en-us/articles/360018657539-How-to-Terminate-an-Employee-with-a-Future-Date
   > "Note - If the termination date is a future date, then the system does not do any changes to the profile. The employee has access to the system until the terminated date is reached. On the day of the termination, the system terminates the employee and disable the employee user account."

   > "Step 5 – Click 'Confirm.' Then the employee is or will be removed from the current employee list based on the date set."

   - The doc wording is "disable the employee user account". It does **not** say whether the user's *Status* field in Admin > Users changes to "Disabled", or whether login is only refused.
   - The note is written for **future-dated** terminations. The article has no separate statement for a termination dated today or in the past.

2. **Starter Help Center, "How to Add a User Account"**
   https://starterhelp.orangehrm.com/hc/en-us/articles/360018588480-How-to-Add-a-User-Account
   > "The status has to be set as "Enabled" in order for the new user to login."

3. **Starter Help Center, "How to Configure Workspace Notifications in OrangeHRM"** (5.9 feature)
   https://starterhelp.orangehrm.com/hc/en-us/articles/28588711327004-How-to-Configure-Workspace-Notifications-in-OrangeHRM
   > "Terminated employees are excluded from all notifications."

   This applies to notifications only, not to login.

4. **GitHub wiki Release Notes (4.x bug-fix list)**
   https://github.com/orangehrm/orangehrm/wiki/Release-Note
   > "When terminated employee/ disabled user login to the system using Google authentication, he is redirected to the page with a "Credentials Required" instead of showing the message in the login panel"

   This is a **4.x** item. It implies that 4.x showed a login-panel message for terminated employees and disabled users, but it does not state that message.

5. **GitHub PR #633 (merged, base 4.3.5)**
   https://github.com/orangehrm/orangehrm/pull/633
   - Title only: "OHRM-582: Handle terminated employee and disabled user messages in login screen". The PR has no body text, and it is **4.x**.

- **Can a terminated employee's user reset the password (Forgot Password)?** No official statement found.
- **Does the Users list show the user as "Enabled" after termination?** No official statement found.
- **Commercial product only (not applicable to OS 5.x):** help.orangehrm.com has "How To Terminate An Employee In OrangeHRM" (https://help.orangehrm.com/hc/en-us/articles/5047072674969) and an FAQ titled "System gives an error as account is disabled and Can't login to the system." (https://help.orangehrm.com/hc/en-us/articles/900000048506). These describe the commercial edition.

---

## Q2. Password policy in OrangeHRM Open Source 5.x

**Status: Partly documented. The composition guidance and the existence of policy enforcement are documented. The default minimum length and default strength are not officially documented for OS. There is no UI to configure the policy (developer statement).**

1. **Starter Help Center, "How to Add a User Account"**
   https://starterhelp.orangehrm.com/hc/en-us/articles/360018588480-How-to-Add-a-User-Account
   > "The user can enter the desired password. However, the password should consist of upper- and lower-case characters, symbols and numbers"

2. **Starter Help Center, "How to Add an Employee"** (Create Login Details)
   https://starterhelp.orangehrm.com/hc/en-us/articles/360018588500-How-to-Add-an-Employee
   > "Enter a strong password."

3. **Starter Help Center, "Installing OrangeHRM Starter"** (AWS guide)
   https://starterhelp.orangehrm.com/hc/en-us/articles/12109282607388-Installing-OrangeHRM-Starter
   > "You will be redirected to a "Change Weak Password" screen. You can set a stronger password here and use it to log in to the system."

4. **Starter Help Center, "Enable HTTPS"** (AWS guide)
   https://starterhelp.orangehrm.com/hc/en-us/articles/12109749981084-Enable-HTTPS
   > "The mobile application will not work with a weak password (like the one generated during installation)."

5. **GitHub Release v5.4 and wiki Release Notes**
   https://github.com/orangehrm/orangehrm/releases/tag/v5.4 and https://github.com/orangehrm/orangehrm/wiki/Release-Note
   > "Password Policy Enforcement
   > - Enables admins to configure password policies for users and automatically enforce those policies whenever a user creates a new password."

   GitHub Release v5.6.1 (https://github.com/orangehrm/orangehrm/releases/tag/v5.6.1) adds:
   > "Password strength validation in CLI installer"

6. **GitHub issue #1686 (closed)**, "Issues where you can't set a password policy with an admin account" (5.4). Documented (developer statement) by ManulMax, CONTRIBUTOR, 2023-05-09.
   https://github.com/orangehrm/orangehrm/issues/1686
   > "In our application currently we don't have admin screen for change the configurations of password policies. So you have to change values in database table."

   The same comment lists these `hs_hr_config` keys:
   - `auth.password_policy.default_required_password_strength` with "Supported values ... veryWeak, weak, better, strong, strongest"
   - `auth.password_policy.is_spaces_allowed`
   - `auth.password_policy.min_lowercase_letters`
   - `auth.password_policy.min_numbers_in_password`
   - `auth.password_policy.min_password_length`
   - `auth.password_policy.min_special_characters`
   - `auth.password_policy.min_uppercase_letters`

   The values in that comment (for example `'12'` and `'better'`) are **examples of how to change** the settings. They are **not stated as defaults**.

   ManulMax also wrote on 2023-05-16:
   > "For the moment we don't have any plan for a password policy management screen."

7. **Official API docs, Create a User / Update a User**
   https://api-starter-orangehrm.readme.io/reference/create-a-user and https://api-starter-orangehrm.readme.io/reference/update-a-user
   - OpenAPI schema: `password: {"type":"string","maxLength":64}` and `username: {"type":"string","maxLength":40,"minLength":5}`.
   - The schema gives **no minLength for password**.

- **Default minimum length for OS 5.x:** No official statement found.
  - In issue #1169 (https://github.com/orangehrm/orangehrm/issues/1169, open, OS 4.1), a non-member mentions "8" and "medium" in the 4.x `PasswordHelper.php`. That is a user comment, not official.
- **Whether special characters are mandatory by default for OS 5.x:** No official statement found. The help text says "should consist of ... symbols", and the config key `min_special_characters` exists.
- **Commercial product only (not applicable to OS 5.x):** help.orangehrm.com, "OrangeHRM Standard Password Policy" (https://help.orangehrm.com/hc/en-us/articles/18362108734361-OrangeHRM-Standard-Password-Policy):
  > "A strong password must be at least 8 characters long."

  Its defaults table lists "Minimum Number of Characters | 8" and "Password Strength Calculation | Medium". This describes the commercial edition.

---

## Q3. Pay Grades: maximum name length; warning about deleting a pay grade assigned to salaries

**Status: No official statement found for either point.**

- **Official API docs, Create a Pay Grade**
  https://api-starter-orangehrm.readme.io/reference/create-a-pay-grade
  - Schema: `name: {"type":"string"}` (required).
  - **No maxLength is given.** Other Admin entities in the same docs do declare one, so this is a doc gap.
- **Official API docs, Update a Pay Grade**
  https://api-starter-orangehrm.readme.io/reference/update-a-pay-grade
  - Same: `name: {"type":"string"}` with no maxLength.
- **Official API docs, Delete Pay Grades**
  https://api-starter-orangehrm.readme.io/reference/delete-pay-grades
  - Documents only `200` (Success, "The given list of numerical IDs") and `404` ("Record Not Found").
  - **There is no mention of a pay grade that is assigned to employee salaries.**
- **Starter Help Center, "Create master data for employee job information"**
  https://starterhelp.orangehrm.com/hc/en-us/articles/360018594080-Create-master-data-for-employee-job-information
  - The article body is **only an embedded YouTube video**. There is no text to quote.
- **GitHub (related, but not about name length or delete warnings):**
  - PR #1852, merged into 5.7: https://github.com/orangehrm/orangehrm/pull/1852
    > "OHRM5X-2528: [CRB][BE][API][Pay Grade] 500 error is thrown when creating a pay grade with already existed name."

    > "OHRM5X-738: [API] User able to add data with characters more than the maximum values from the APIs."

    Neither item states the limit.
  - PR #1854, merged into 5.7: https://github.com/orangehrm/orangehrm/pull/1854
    > "OHRM5X-2523: [CRB][Currency]Currency under Edit Pay Grade can be created/updated with Maximum less than Minimum Salary"
  - Issue #1897, open, 5.7: https://github.com/orangehrm/orangehrm/issues/1897. A user reports that editing min/max for one pay grade's currency propagates to other pay grades with the same currency. There is no official response.

---

## Q4. Locations: are location names required to be unique?

**Status: No official statement found.**

- **Official API docs, Create a Location**
  https://api-starter-orangehrm.readme.io/reference/create-a-location
  - Schema: `name: {"type":"string"}`. Required fields are `name,countryCode`.
  - **There is no uniqueness note and no maxLength.**
- **Official API docs, Update a Location**
  https://api-starter-orangehrm.readme.io/reference/update-a-location
  - Same as Create: no uniqueness note.
- **For contrast:** the same API docs *do* state uniqueness for Subunits (see Q5). Leaving it out for Locations is a documented difference, not proof of the behaviour either way.
- **Starter Help Center:** No article covers Locations in text.
  - "How to Assign Employee Job Details" (https://starterhelp.orangehrm.com/hc/en-us/articles/360018592300-How-to-Assign-Employee-Job-Details) says only:
    > "Job Titles, Employment Status, Job Category, Sub Unit, Location needs to be preconfigured in admin module before assigning them to employees."
- **GitHub:** The searches "location duplicate", "duplicate location", "location unique" and "location same name" returned no relevant issue. PR #837 (Admin > Locations implementation, https://github.com/orangehrm/orangehrm/pull/837) does not mention uniqueness.

---

## Q5. Deleting reference data: effect on employees who have it assigned, or a warning before deletion

**Status: No official statement found for the Admin reference data listed. There are two related documented points.**

- **Official API docs: Delete endpoints** for Skills, Education, Licenses, Languages, Memberships, Employment Statuses, Job Categories, Work Shifts and Locations:
  - https://api-starter-orangehrm.readme.io/reference/delete-skills
  - https://api-starter-orangehrm.readme.io/reference/delete-education-records
  - https://api-starter-orangehrm.readme.io/reference/delete-licenses
  - https://api-starter-orangehrm.readme.io/reference/delete-language-records
  - https://api-starter-orangehrm.readme.io/reference/delete-memberships
  - https://api-starter-orangehrm.readme.io/reference/delete-employment-statuses
  - https://api-starter-orangehrm.readme.io/reference/delete-job-categories
  - https://api-starter-orangehrm.readme.io/reference/delete-work-shifts
  - https://api-starter-orangehrm.readme.io/reference/delete-locations

  Each one documents only `200` and `404`. None of them describes any effect on assigned employees.
- **Official API docs, Delete Subunits**
  https://api-starter-orangehrm.readme.io/reference/delete-subunits
  - Path parameter `id: {"type":"integer","minimum":"2"}`.
  - The schema states only the minimum id. It does not explain why, and it says nothing about what happens to employees in the subunit.
- **Official API docs, Create a Subunit / Update a Subunit**
  https://api-starter-orangehrm.readme.io/reference/create-a-subunit and https://api-starter-orangehrm.readme.io/reference/update-a-subunit
  - Name descriptions: "Should be unique" (create) and "String should be unique" (update).
  - `maxLength` is 100 for name and unitId, and 400 for description.
- **Related (PIM, outside Admin scope): Starter Help Center, "How to Create Custom Fields"**
  https://starterhelp.orangehrm.com/hc/en-us/articles/360018591280-How-to-Create-Custom-Fields
  > "Note - Custom fields can be deleted only if no data saved under them in PIM for any employee."

  This is the only documented "in-use" deletion rule found. It applies to PIM custom fields, **not** to Admin reference data.
- **Starter Help Center:** There is no text on deleting Admin reference data. The master-data article is video-only (see Q3).
- **GitHub:** Searches for "cannot delete", "sub unit delete", "work shift", "employment status", "job category" and "delete pay grade" found no official statement about effects on employees.

---

## Q6. Memberships: documented maximum name length

**Status: Documented (API docs).**

- **Official API docs, Create a Membership**
  https://api-starter-orangehrm.readme.io/reference/create-a-membership
  - Schema: `name: {"type":"string","maxLength":100}` (required).
- **Official API docs, Update a Membership**
  https://api-starter-orangehrm.readme.io/reference/update-a-membership
  - Schema: `name: {"type":"string","maxLength":100}`.
- The Starter Help Center has no Membership article with text.

**Other name maxLength values in the same API docs:**

| Entity | maxLength | Source |
|---|---|---|
| Skill name | 120 | https://api-starter-orangehrm.readme.io/reference/create-a-skill |
| Language name | 120 | https://api-starter-orangehrm.readme.io/reference/create-a-language |
| License name | 100 | https://api-starter-orangehrm.readme.io/reference/create-a-license |
| Education name | 100 | https://api-starter-orangehrm.readme.io/reference/create-an-education-record |
| Employment Status name | 50 | https://api-starter-orangehrm.readme.io/reference/create-an-employment-status |
| Job Category name | 50 | https://api-starter-orangehrm.readme.io/reference/create-a-job-category |
| Subunit name | 100 | https://api-starter-orangehrm.readme.io/reference/create-a-subunit |
| Pay Grade, Location, Work Shift name | not stated | see Q3 and Q4 |

---

## Q7. "Demo mode" of OrangeHRM, and whether the public demo protects the default Admin account

**Status: Documented (PR titles and developer statements only). Demo mode itself has no prose definition.**

1. **GitHub PR #1400 (merged 2022-07-26, base 5.2)**, "OHRM5X-1632: Restrict default admin password changing in demo mode"
   https://github.com/orangehrm/orangehrm/pull/1400
   - The PR has no body. Files changed include `src/lib/config/Config.php`, `UserAPI.php`, `UserService.php`, `UpdatePasswordAPI.php` and `UserDecorator.php`.
2. **GitHub PR #1418 (merged 2022-08-22, base 5.2)**, "OHRM5X-1678: Restrict default admin password changing in demo mode"
   https://github.com/orangehrm/orangehrm/pull/1418
   - The PR has no body. Files changed include `SystemUser.vue`, `Employee.vue`, `UserDao.php`, `UserService.php`, `ResetPasswordService.php`, `EmployeeAPI.php` and `EmployeeService.php`.
   - The specific restrictions are not described in prose. They exist only in code, which was not used as a source.
3. **GitHub issue #1399**, "unable to login to orangeHRM" (demo). Documented (developer statement) by Super-Chama, MEMBER.
   https://github.com/orangehrm/orangehrm/issues/1399
   - 2022-07-23:
     > "as it's a public demo anyone can change the credentials. but it automatically reset every 24 hours."
   - 2022-09-09:
     > "This is fixed in https://github.com/orangehrm/orangehrm/pull/1418 and update [demo](https://opensource-demo.orangehrmlive.com) is available."
4. **GitHub issue #1150.** Documented (developer statement) by RajithaKumara, MEMBER, 2022-03-04.
   https://github.com/orangehrm/orangehrm/issues/1150
   > "The demo will reset every one hour."

   This conflicts with the "every 24 hours" statement in #1399, which came later. **The current reset interval is not officially documented.**
5. **GitHub issue #1759.** Documented (developer statement) by RajithaKumara, MEMBER, 2023-10-16.
   https://github.com/orangehrm/orangehrm/issues/1759
   - The comment refers to product modes in `src/lib/config/Config.php`: "should not be `MODE_PROD`" and "change it to `MODE_TEST`".
   - It does not mention a demo mode.
6. **README**
   https://github.com/orangehrm/orangehrm/blob/main/README.md
   > "Live demo is available at : https://opensource-demo.orangehrmlive.com"

   The README has no statement about demo-mode protections.

- **What "demo mode" is (definition, how it is enabled, and the full list of restrictions):** No official statement found.
- **Starter Help Center:** No article mentions "demo".
- **Secret-handling note:** The official API docs page "Try It Yourself!" (https://api-starter-orangehrm.readme.io/reference/try-it-yourself) publishes a demo OAuth2 bearer token. It is deliberately **not reproduced** here.

---

## Q8. Bulk delete of system users; protection of one's own account and the default admin

**Status: No official statement found.**

- **Official API docs, Delete Users**
  https://api-starter-orangehrm.readme.io/reference/delete-users
  - Request body `ids` is described as "Array containing IDs to be deleted".
  - Only `200` and `404` are documented.
  - **There is no mention of self-deletion or of protection for the default admin.**
- **Starter Help Center, "How to Add a User Account"** covers Add and Filter only. It has nothing on deleting users.
- **GitHub:** Searches for "delete user", "delete admin user", "own account", "self delete", "delete own user" and "default admin" found no issue or PR describing self-delete or default-admin delete protection.
  - The only default-admin protection found is about **password changing in demo mode** (PR #1400 and #1418, Q7).

---

## Q9. GitHub issues in orangehrm/orangehrm on specific topics

The searches used the GitHub search API, scoped to `repo:orangehrm/orangehrm`, on 2026-10-29.

| Topic | Queries used | Result |
|---|---|---|
| Pay grade name length 50 vs 60/100 | "pay grade", "pay grade name", "delete pay grade", "length 50", "60 characters", "100 characters", "max length", "should not exceed", "characters limit" | **No official statement found.** No issue mentions a pay-grade name length. Related items: PR #1852 (duplicate pay grade name gave a 500 error; API accepted over-max values), PR #1854, issues #1697 and #1897 (currency values, not name). |
| Location duplicate names | "location name", "duplicate location", "location duplicate", "location unique", "location same name", "duplicate name", "unique name", "already exists" | **No official statement found.** Related: PR #1723 "OHRM5X-2088: Refactor Admin FE unique validation to BE validation" (https://github.com/orangehrm/orangehrm/pull/1723, merged 5.6). It has no body and does not name which entities. |
| Error response `status` type (string vs number) | "status code string", "error status", "error status string", "status 422", `"status": "422"`, "invalidParamKeys" | **No GitHub issue found.** The **official API docs themselves are inconsistent** (see below). |
| Terminated employee's user still "Enabled" | "terminated", "terminate user", "terminated login", "terminated user enabled", "enabled terminated", "disabled user" | **No official statement found.** The only related item is the 4.x PR #633 (Q1). |

**Error `status` type: Documented, and the docs are inconsistent.** Official API docs, "Common API Error Responses":
https://api-starter-orangehrm.readme.io/reference/common-api-error-responses

- 400 example: `"status": "400"` (string)
- 403 example: `"status": 403` (**number**)
- 404 example: `"status": "404"` (string)
- 422 example: `"status": "422"`, `"message": "Invalid Parameter"`, `"data": {"invalidParamKeys": [...]}` (string)
- The 422 explanation: "This error occurs when a parameter is given a value that it cannot take (for example putting a string when the parameter requires a number) or additional parameters are incorrectly added. The parameters that cause the error will be listed in the `invalidParamKeys` array."
- The `RecordNotFound` schema on the Delete endpoints (for example https://api-starter-orangehrm.readme.io/reference/delete-users) declares `status: {"type":"string","default":"404"}`.

---

## Summary table

| Q | Topic | Status | Key URL |
|---|---|---|---|
| 1 | Termination → user account | Documented: "disable the employee user account" on the termination day. Login message and password reset are not documented. | https://starterhelp.orangehrm.com/hc/en-us/articles/360018657539 |
| 2 | Password policy | Partly documented: "upper- and lower-case characters, symbols and numbers"; 5.4 "Password Policy Enforcement"; no admin UI (DB config only, developer statement); password maxLength 64. **No OS default minimum length.** | https://github.com/orangehrm/orangehrm/issues/1686 |
| 3 | Pay grade name length; delete warning | No official statement found. The API docs give no maxLength. | https://api-starter-orangehrm.readme.io/reference/create-a-pay-grade |
| 4 | Location name uniqueness | No official statement found. Subunit uniqueness *is* documented, location uniqueness is not. | https://api-starter-orangehrm.readme.io/reference/create-a-location |
| 5 | Deleting reference data | No official statement found. Only PIM custom-field and subunit `id ≥ 2` notes exist. | https://api-starter-orangehrm.readme.io/reference/delete-subunits |
| 6 | Membership name max length | Documented: maxLength 100 (API docs). | https://api-starter-orangehrm.readme.io/reference/create-a-membership |
| 7 | Demo mode | Documented only as PR titles "Restrict default admin password changing in demo mode" plus MEMBER comments on resets. There is no prose definition. | https://github.com/orangehrm/orangehrm/pull/1418 |
| 8 | Bulk delete, own account, default admin | No official statement found. | https://api-starter-orangehrm.readme.io/reference/delete-users |
| 9 | GitHub issues | None found for the four topics. The API docs show `status` as a string for 400/404/422 and as a number for 403. | https://api-starter-orangehrm.readme.io/reference/common-api-error-responses |
