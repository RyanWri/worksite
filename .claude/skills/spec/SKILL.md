---
name: spec
description: Record ONE future task for this project as a single-purpose, measurable GitHub issue. Use when asked to write a spec, or when you notice follow-up work outside the current task.
---

# Spec

A GitHub issue is the spec. Create at most one issue per run.

1. Search open issues first (`gh issue list --search "<keywords>"`). If one already covers the task, update it instead of creating a duplicate.
2. The repo is public: no client names, internal details, or unapproved claims.
3. Write it with `gh issue create` using this body:

```markdown
## Why
What this does for a visitor or for sales.

## Done when
- [ ] Up to 3 checks, each pass or fail

## Minimal solution
The smallest change that passes the checks. Reuse what the repo has before adding anything.

## Packages and code rot
New or upgraded packages (ask first; check the latest version with `pnpm view <name> version`), or "none". Code, data or docs this change makes dead, to delete in the same PR.

## Out of scope
What not to touch.

## Evidence
A link for every claim or number. Write "none needed" if there are none.
```

The title names one outcome. If it needs "and", pick one half and mention the other in your reply, not in a second issue.
