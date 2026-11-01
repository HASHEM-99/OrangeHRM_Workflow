# Skill Template (copy to `.claude/skills/<skill-name>/SKILL.md`)

Rules:
- The frontmatter must be on line 1.
- Keep `SKILL.md` under 500 lines. Put long references in `references/`.
- Set `disable-model-invocation: true` for any skill that executes, modifies data, or produces milestone deliverables.

```markdown
---
name: qa-<stage>
description: <What it does + when to use it, key use case first. One or two sentences.>
argument-hint: "[optional args]"
disable-model-invocation: true
---

# <Skill title>

## Purpose
<One paragraph: which milestone or stage, and what problem it solves.>

## Required inputs
| Input | Location | Required state |
|---|---|---|
| ... | ... | e.g. "Approved in review-log" |

Stop and ask if any required input is missing or unapproved.

## Expected outputs
| Output | Location | Format |
|---|---|---|

## Instructions
1. Read `project/progress.md` and confirm this stage is approved to start.
2. ...
N. Update `project/progress.md` and the logs, and report using the six-item milestone report. Then STOP.

## Rules specific to this stage
- ...

## Quality checklist (self-review before reporting)
- [ ] Every claim is labelled Confirmed / Documented / Assumption / Needs confirmation
- [ ] IDs are unique and traceable
- [ ] No invented behavior, endpoints, or results
- [ ] Evidence saved and sanitized (no secrets)
- [ ] Gaps, duplicates, and risks listed
- [ ] ...
```
