# M3 Test Design Instructions (reviewer, 2026-10-29)

Saved so the M3 stage can be repeated. A summary of the reviewer's instructions at the start of M3; the decisions are recorded as D-031, D-032 and D-033.

- Keep the existing test design standard and all its required columns. Add three columns to the test case CSV:
  1. **Valid in Scope:** whether the test case is valid and inside the approved, Admin-focused scope, based on the PRD and approved requirements. Use `Yes`, `No` or `Needs Review`. Explain `No` and `Needs Review` in the notes or comments field. This column also helps the reviewer judge whether the requirements were understood correctly.
  2. **Needs Automation:** `Yes`, `No` or `Needs Review`, based on repeatability, regression value, stability and how feasible automation is. Don't mark every case Yes by default. Explain uncertain decisions in the comments.
  3. **Test Phase:**
     - `Smoke`: critical checks of the main Admin functionality and essential workflows after a build
     - `Edge Case`: boundaries, unusual inputs, negative scenarios, validation rules and less common situations

     One category per test case. Use `Needs Review` with a reason when neither fits. (The reviewer first confirmed only these two categories. **Later approved, Q-023 / D-036:** a third value, `Regression`, for routine positive checks.)
- Admin stays the system under test. Other modules only to verify Admin dependencies.
- Base the test cases on the approved PRD, findings, requirements and standard. Don't invent requirements or expected results. Use Needs Review when anything is unclear, and never silently assume missing business rules.
- Every in-scope requirement is considered and every test case traces to its requirement ID.
- Review for duplicates, missing coverage, wrong expected results and out-of-scope scenarios.
- Preserve every existing column and its formatting; don't replace columns.
- Update the CSV and the documentation of the column definitions and classification rules.
- Report the counts per Test Phase, Valid in Scope and Needs Automation, and list the unclear requirements, assumptions and Needs Review cases.
- **Design only:** no execution, no data changes, no write or destructive UI/API operations. No next milestone without explicit approval.
- Keep the wording clear, practical and human-written.
