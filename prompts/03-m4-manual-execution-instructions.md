# M4 Manual Execution Instruction (reviewer, 2026-10-29, verbatim)

Saved so the M4 stage can be repeated. This is the reviewer's instruction that started M4, quoted verbatim from the session transcript (2026-10-29 22:05Z). Saved on 2026-11-01 (R5.26).

> Execute only the valid test cases from "step 3" you need to use the "valid in scope" column
>
> and generate QA Report with this skill
> https://github.com/MostafaEbrahimMostafa/Generate-QA-Report-QA-Reporting.git
>
> Add this skill to the skills of the project

## How it was applied (note added when saving; not part of the instruction)

- **D-040:** taken as M3 approval and explicit M4 execution authorization, limited to `Valid in Scope = Yes` (113 cases).
- **D-039:** the `generate-qa-report` skill was vendored unchanged into `.claude/skills/generate-qa-report/`. It is used only through the wrapper `scripts/m4/render-report.mjs` (D-042).
- **Records:** review rounds R4.0 to R4.2. The reviewer's corrections to the M4 results are in R4.2 and D-041 to D-043.
