# Redacted evidence in this folder

| | |
|---|---|
| Original (unchanged, git-ignored) | `nosession-users.png`, sha256 `537c5aa42c053a55f01c024a12083b785a04be745016addab525d5282a68d866` |
| Redacted copy (use this one) | `nosession-users.redacted.png`, sha256 `d329fd417fac07d4f13975f3c228f9015e51a8a5bebae3fa58ecf7991cd77d34` |
| Why | The login page shows the demo credentials. CLAUDE.md requires evidence to redact them, even though the demo publishes them. |
| How | `node scripts/m4/redact-screenshot.mjs <in> <out>`: the credentials panel (484×93 px at 526,419) is painted with its own background colour and labelled "[demo credentials redacted]". |
| Verified | Pixel diff: 2,862 pixels changed, all inside x 530–1005, y 423–507 (within the panel). Visually inspected. |
| Approval | Reviewer, R5.2 (D-056) |
| Records | The run's own execution records (tool transcripts, run summary, run logs) still name the original file. They are kept unchanged as historical records. |
