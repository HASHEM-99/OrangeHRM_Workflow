# Decision Brief: Test Cases Marked Valid in Scope = Needs Review

| | |
|---|---|
| Date | 2026-10-29 |
| Purpose | More information for the reviewer's decisions on the 34 `Valid in Scope = Needs Review` cases. **No classification has been changed.** These are recommendations only. |
| How it was gathered | Read-only only: no Save, no delete, no setting changed, no test case executed or given a verdict |
| Evidence | See the table below |

| Key | Location | What it holds |
|---|---|---|
| **EX1** | `m3-test-design/evidence/01-needs-review-exploration/` | Pages without a session; System Users actions; Structure in edit mode; General Information; Email Configuration |
| **EX2** | `m3-test-design/evidence/02-unselectable-ids/` | The server's list of users that can't be deleted |
| **EX3** | `m3-test-design/evidence/03-open-rules-readonly/` | Visitor data scan; error shapes; password field validation call |
| **SRC** | `m3-test-design/evidence/source/needs-review-source-findings.md` | v5.9 source, line-linked. I re-checked the decisive claims myself: demo mode, termination, delete guards, root guard. |
| **DOC** | `m3-test-design/evidence/docs/needs-review-docs-findings.md` | Official help centre, official Starter API docs, GitHub. I re-checked two key quotes live. |

## 1. New facts

| # | Fact | Status | Evidence |
|---|---|---|---|
| N-1 | Opening an Admin page without a session lands on `/web/index.php/auth/login` with the Login form. The framework remembers the page and returns to it after login. | **Confirmed** (EX1) + Source | EX1 `04/08-nosession-*`; SRC §I |
| N-2 | **The demo runs in demo mode (answers Q-018).** The public login page has `:is-demo-mode="true"`. The System Users page gets `unselectable-ids = [1, 1]`: the logged-in user's id, plus the default admin's id, which is added only in demo mode. | **Confirmed** | EX2; login page HTML; SRC §G, §J (`UserService.php#L251-L264`, re-checked) |
| N-3 | In demo mode the default admin can't be deleted, and edits to installer-created users are **silently not saved** | Source (re-checked `UserService.php#L78-L82`) | SRC §G |
| N-4 | On System Users, the `Admin` row has **no selection checkbox**, but its **trash icon is still shown**. Clicking it shows a "cannot be deleted" toast before any dialog or request. The API also rejects those ids (422). | Confirmed (checkbox, icon) + Source (toast, 422) | EX1 `users.png`; `SystemUser.vue#L310-L316` (re-checked) |
| N-5 | In Structure edit mode, the root "OrangeHRM" shows **only "+ Add"**, with no edit or delete. The API refuses DELETE for id ≤ 1. | **Confirmed** (EX1) + Source | EX1 `structure-edit-mode.png`; `SubunitAPI.php` GREATER_THAN 1 (re-checked) |
| N-6 | Terminating an employee **doesn't change** the user's Enabled status. Login is refused with "Employee is terminated", but only after the password matches. Sessions already open are ended on the next request. A password reset request shows no error. | Source (status change re-checked) | SRC §A |
| N-7 | The user guide says: "On the day of the termination, the system terminates the employee and disable the employee user account." | **Documented** (quote re-checked live) | DOC §1 |
| N-8 | Password: the v5.4 installer default is minimum 8 characters, with upper case, lower case, a number and a special character. **The demo's server-side check accepts "Abcdefg1"** (no special character; HTTP 200, no message), and the form says "Weak". There's no Admin screen for the policy; it's set in configuration (OrangeHRM contributor, GitHub #1686). So **the demo is configured differently from the default.** | Confirmed (EX3) + Source + Documented | EX3 `16/17-*`; SRC §E; DOC §2 |
| N-9 | Name lengths: the official API docs give membership **100**. Pay grade has no documented limit. The pay grade database column is **60** and unique; no later migration changes it. | Documented (re-checked live) + Source | DOC §6, §3; SRC §B |
| N-10 | Location uniqueness: the UI checks it through `/core/validation/unique`. The API has no rule, and there's no unique index. The official API docs state uniqueness for **subunits** ("Should be unique") but **not for locations**. | Source + Documented | SRC §C; DOC §4 |
| N-11 | **No Admin delete checks whether the record is in use, and nothing warns.** The only dialog is the generic one: "Are you Sure? / The selected record will be permanently deleted. Are you sure you want to continue?" No official doc describes the effect on employees. | Source + Documented (absence) | SRC §D; DOC §5 |
| N-12 | Error envelope: the source hard-codes `"404"` and `"422"` as strings, and uses the integer 401 for an expired session. **The official API docs show the same mix** (strings for 400, 404 and 422, number for 403). **New:** an unknown API route returns 404 with **no JSON body** at all. | Source + Documented + Confirmed (EX3) | SRC §F; DOC §9; EX3 `09-*` |
| N-13 | Visitor data contains no pay grade or membership name over 50 characters, and no duplicate location names. This **can't** settle Q-019 or Q-020 read-only. | Confirmed (inconclusive) | EX3 `09-*` |
| N-14 | General Information fields are **disabled** until the Edit switch is on. Email Configuration is **always editable**, with Save and a "Send Test Mail" option. | Confirmed | EX1 `38-*`, `44-*` |
| N-15 | The bulk delete button is labelled "Delete Selected", shown with "(n) Records Selected" | Source | SRC §H2 |

## 2. Recommendation per case

"Scope" says whether the case belongs to the approved Admin scope. "Executable" says whether it can run safely on the shared demo. **They are separate decisions.**

| Case | In scope? | What's new | Recommendation | Your decision |
|---|---|---|---|---|
| **TC-AUTH-003** UI without a session | Yes (REQ-AUTH-006) | N-1 answers the expected result | **Yes.** Expected: redirected to `/auth/login` (Confirmed). Automate: Yes. | Accept |
| **TC-ADM-084** Root unit can't be deleted | Yes (REQ-ADM-033) | N-5 | **Yes,** as a read-only UI check: root shows only "+ Add". The API guard stays source-only. Never send DELETE /admin/subunits/1. | Accept |
| **TC-API-013** Error status type | Yes (REQ-API-012) | N-12: the behaviour matches the official docs, so it isn't a deviation from documentation | **Yes,** with the documented shapes as the expected result. Report the mix only as a low-severity API consistency observation. Add the HTML-only 404 for an unknown route as a further observation. | Accept, or treat as a defect |
| **TC-ADM-020** Password without a special character | Yes (REQ-ADM-004, REQ-AUTH-009) | N-8: the policy is configuration, and the demo is configured without a special-character rule | **Yes,** with the expected result taken from the demo's configured policy (accepted; strength "Weak"). Record that it differs from the installer default as an environment note, not a defect. Answers Q-013. | Decide Q-013 |
| **TC-AUTH-005** Terminated employee's user | Yes (REQ-ADM-064) | N-6 vs N-7: the official doc and the source still disagree on the status. Login refusal is agreed. | **Keep Needs Review** (D-034). If you prefer, run it as an observation: assert only "login refused", record status and message, and decide afterwards. A7 is already approved. | Decide Q-022, or allow an observation run |
| **TC-ADM-053, 054, 055** Pay grade name length | Yes (REQ-ADM-024) | N-9: no documented limit; UI 50, API 100, database 60 unique | Keep Needs Review for the limit. **Allow 054/055 as observations** (A2 approved). 055 (61–100 characters, above the column) is a **defect candidate whatever limit is chosen**, if it errors or truncates. | Decide Q-019 for pay grade |
| **TC-ADM-103, 105** Membership name length | Yes (REQ-ADM-044) | N-9: **the official API docs say 100** | Treat **100 as the documented expected limit.** The UI's 50 then becomes a UI defect candidate. Change to Yes with the expected result "accepts up to 100" (Documented). | Decide Q-019 for membership |
| **TC-ADM-078, 079** Location uniqueness | Yes (REQ-ADM-032) | N-10: uniqueness isn't documented for locations, though it is for subunits | Keep Needs Review. If you accept the API docs as the contract, duplicates are allowed and the UI check is the outlier. **Run 079 as an observation** (A3 approved) either way. | Decide Q-020 |
| **TC-ADM-045, 149–153** Deleting records in use | Yes (REQ-ADM-063) | N-11: no in-use check, only the generic warning, nothing documented | **Keep excluded until Q-021.** Once answered: if silent removal isn't accepted as intended, report it as a data-integrity risk with the generic dialog as evidence. The tests stay safe on dedicated records (A11). | Decide Q-021 |
| **TC-ADM-026** User can't delete their own account | Yes (REQ-ADM-005) | N-4: the guard is client-side (toast) and server-side (422). The logged-in Admin's own row is protected now. | Two options: **(a)** approve the A9 extension (R-21 as Admin tries its own row; only our data); **(b)** click the trash icon on the logged-in `Admin` row and expect the toast, with "No, Cancel" as the fallback. (b) touches the default Admin row, which is excluded (D8). **Recommend (a).** | Approve (a), (b), or neither |
| **TC-ADM-027** Default admin protected (demo mode) | Yes (REQ-ADM-005) | N-2 and N-3: demo mode is on, and the expected behaviour is now known from source | **Keep excluded** (D8). Update the expected result from "unknown" to the source behaviour, since Q-018 is answered. Editing the default admin is never proposed. | Accept |
| **TC-ADM-028** Bulk delete | Yes (REQ-ADM-005) | N-15: label and dialog known | Needs a second user of ours at the same time (e.g. R-24, ESS, on R-20). Low priority. **Approve that small plan extension**, or set Valid in Scope to No (low value). | Approve, or set to No |
| **TC-API-015** API over-length and invalid ranges | Yes (REQ-API-010) | DOC lists API maxLengths: skill 120, language 120, license 100, education 100, employment status 50, job category 50, subunit 100. The expected results are now **Documented** for those entities. | **Approve as an extra D1 step.** Rejected requests create nothing; anything accepted is ours and is deleted by id. | Approve or keep excluded |
| **TC-ADM-071** Organization email length (typing only) | Yes (REQ-ADM-030) | N-14: fields are locked until Edit is on, and nothing saves automatically | Low risk with typing only. Approve typing-only, or keep excluded. **Recommend approve.** | Decide |
| **TC-ADM-122** SMTP fields (selection change) | Yes (REQ-ADM-051) | N-14: the form is always live, with Save and "Send Test Mail" | **Keep excluded:** low value, and a slip could send mail or change the shared setting | Accept |
| **D7 global settings** TC-ADM-072, 121, 123, 126, 128, 130, 131, 133, 135, 136 | Yes (Admin requirements) | No change | **Keep excluded** on the shared demo. They're only executable on a private OrangeHRM 5.9 instance, which isn't in the current plan. | Accept, or plan a private instance |

**Not changed:** the two `Valid in Scope = No` cases, TC-ADM-046 (Recruitment data) and TC-ADM-147 (PIM form). Both stay out of scope.

## 3. If you accept every recommendation

| Change | Count |
|---|---|
| Needs Review → Yes, with the expected result now evidenced | 6: TC-AUTH-003, TC-ADM-084, TC-API-013, TC-ADM-020, TC-ADM-103, TC-ADM-105 |
| Needs Review → Yes by plan approval | Up to 4: TC-ADM-026 (option a), TC-ADM-028, TC-API-015, TC-ADM-071 |
| Run as observations without a pass/fail verdict | 3 if you allow it: TC-ADM-054, 055, 079 |
| Stay excluded | Q-021 (6), Q-022 (1), D7 (10), D8 (1), TC-ADM-122 |

Requirement coverage doesn't change: all 62 stay covered.
