# Redacted evidence in this folder

| | |
|---|---|
| Original (unchanged, git-ignored) | `TC-AUTH-002_admin-logs-out_PASS.png`, sha256 `f613ae15c88e04da867221f5be78de332c458e6bab74d1e596450cfe7cf8e394` |
| Redacted copy (use this one) | `TC-AUTH-002_admin-logs-out_PASS.redacted.png`, sha256 `ad71d06b5c53e8a4a7604954a75c51354a8816a780428a8a53e141926070caab` |
| Why | The login page shows the demo credentials. CLAUDE.md requires evidence to redact them, even though the demo publishes them. |
| How | `node scripts/m4/redact-screenshot.mjs <in> <out>`: the credentials panel (484×93 px at 526,419) is painted with its own background colour and labelled "[demo credentials redacted]". |
| Verified | Pixel diff: 2,862 pixels changed, all inside x 530–1005, y 423–507 (within the panel). Visually inspected. |
| Approval | Reviewer, R5.1 (D-055) |
| Records | The run's own execution records (tool transcripts, run summary, run logs) still name the original file. They are kept unchanged as historical records. |
