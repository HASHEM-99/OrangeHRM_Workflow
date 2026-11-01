# Vendored skill: generate-qa-report

| | |
|---|---|
| Source | https://github.com/MostafaEbrahimMostafa/Generate-QA-Report-QA-Reporting.git (folder `Generate_QA_Report`) |
| Commit | `ac77dab3166eead3891183d63467e770a991e014` (2026-10-26) |
| Added | 2026-10-30, on the reviewer's explicit request (decision D-039, an exception to D-004) |
| Changes | **None.** All files are byte-identical to the source commit. This note is the only added file. |

## Review before adding
- **Scripts** (`scripts/*.js`): they use only Node `fs` and `path`. There is no network access, no `child_process`, and no `eval`. They write and rename only inside the log folder (`QA_LOG_DIR`).
- **Templates** (`references/*.html`): self-contained, with no external scripts, stylesheets or fonts. The only URLs are sample text from the original project.
- **Instructions:** I found no prompt-injection style text.

## How this project uses it
- `qa-manual-execution` (M4) produces the JSONL. Set `QA_LOG_DIR=reports/m4` and `QA_TESTCASES_DIR=reports/m4`. The run's adapter CSV supplies the "View Test Case" columns.
- The skill's NDC-specific wording (SPEC.md, PNR cleanup, suppliers) doesn't apply here. Those sections stay empty in our reports.
