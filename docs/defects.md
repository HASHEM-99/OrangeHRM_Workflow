# Defects: Admin Module (M4)

| | |
|---|---|
| Date | 2026-10-30 |
| AUT | OrangeHRM OS 5.9 public demo (API 2.8.0) |
| Rule | A failure is reported as a defect only after investigation has ruled out test data, environment and a wrong expected result (CLAUDE.md) |

## DEF-001: Renaming a sub unit that was created without Unit Id and Description never saves, and the dialog hangs

| Field | Value |
|---|---|
| Status | **Confirmed**: reproduced 5 times (runs 4, 7, 8, a dedicated investigation, and M5 automation TC-ADM-144, run 20261031T184619Z, EXP-017) |
| Fix status | **Open: not fixed.** Kept as a confirmed application defect (reviewer, R4.2). It is marked fixed only after TC-ADM-081 and TC-ADM-144 pass on a **new build** of the demo, verified by re-execution with evidence. Reproduction steps, request and response, and the source analysis stay below unchanged. |
| Severity | Medium. A core Admin edit fails silently, with no error and an indefinite spinner. Workaround: fill Unit Id and Description, or edit through the API with strings. |
| Priority | Medium |
| Area / requirement | Admin > Organization > Structure; REQ-ADM-033 |
| Test cases | TC-ADM-081 (failed check "Renamed"); TC-ADM-144 (sub unit "after rename" stage) |
| Environment | https://opensource-demo.orangehrmlive.com, Chrome via Playwright MCP 0.0.83, 2026-10-30 |

**Steps to reproduce** (with our own `QA_AI_` unit):
1. Admin > Organization > Structure, switch **Edit** on, click **+ Add** under the root.
2. Enter only a **Name** (leave Unit Id and Description empty) and **Save**. The unit is created.
3. Click the unit's edit (pencil) icon, change the Name, click **Save**.

**Expected:** the unit is saved with the new name, a success message appears, and the dialog closes (REQ-ADM-033; same behaviour as every other Admin edit).

**Actual:**
- The dialog stays open in its loading state with a visible spinner, indefinitely.
- No message is shown and the name is not changed.
- The browser console logs `Failed to load resource: the server responded with a status of 422`.

**Evidence** (`evidence/m4/investigation-TC-ADM-081/findings.md`, screenshot `TC-ADM-081_rename-dialog-after-save.png`):
- Request `PUT /api/v2/admin/subunits/19` body: `{"unitId":null,"name":"QA_AI_1030inv_Unit_Ed","description":null}`
- Response **422**: `{"error":{"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["unitId","description"]}}}`
- Stored name after Save: unchanged.

**Root cause** (Source, v5.9):
- On create, `SubunitAPI` stores an omitted Unit Id or Description as `null` (`getStringOrNull`, `SubunitAPI.php` ~L293–297).
- `EditOrgUnit.vue` loads those nulls into its form and sends them back unchanged on Save (`onSave()` spreads `orgUnit`).
- For update, `SubunitAPI::getCommonBodyValidationRules()` requires both to be **strings** (`Rules::STRING_TYPE`, L266–282), so `null` is rejected with 422.
- `onSave()` has no error branch, so the dialog's `isLoading` stays `true` and the form never recovers.

**Not affected:** units whose Unit Id and Description are stored as empty strings, such as the demo's seeded units.

**Cleanup:** every unit created while reproducing this was deleted by id (HTTP 200), and the sweep is clean.

---

## Investigated deviations that are not application defects

| Case | Observation | Classification | Proposed action |
|---|---|---|---|
| TC-ADM-001 | The logged-in Admin's own row shows no selection checkbox (opacity-0 wrapper) | **Expected result inaccurate.** By design, the own account is unselectable (`UserService::getUndeletableUserIds`). | **Done** (reviewer, R4.2; D-041): expected result corrected in the test design; the M4 result (Failed) is preserved. Keep F-22 (the trash icon still shows on that row) as a low-severity UX observation. |
| TC-ADM-083 | The duplicate sub unit name is rejected with "Organization unit name should be unique" | **Expected result inaccurate** (it borrowed "Already exists" from other forms). The rule works. | **Done** (D-041): expected message corrected (source: `SaveOrgUnit.vue`, `admin.yaml`); the M4 result (Failed) is preserved |
| TC-API-002 | `/admin/subunits` returns a tree with `meta: []`, not `meta.total` | **Expected result inaccurate.** It's a tree endpoint, not a paged list (M2 recorded the tree). | **Done** (D-041): envelope wording narrowed to paged list endpoints; the M4 result (Failed) is preserved |
| TC-ADM-008 | Blocked: no visitor user with an HTML-like name existed | **Test data**, not available on the demo, and creating one isn't in the approved plan | Kept **Blocked** (reviewer, R4.2). Proposed data step A12 in `docs/test-data-plan.md` §9, **not approved** |
| TC-ADM-148 (run 4) | `GET /pim/employees/{id}` of a deleted employee answers 422 rather than 404 | **Not a defect of the case.** The employee is gone, shown by the list and the sweep. Low-severity API consistency observation (PIM, outside the Admin scope). | Recorded as an observation. Check redefined to use the employee list. |
| Runs 2, 5 and 6 | Interrupted | **Environment**: scheduled demo resets at about 00:00 and 12:00 UTC, and the test PC sleeping | None (CLAUDE.md: resets are environmental) |
