---
name: task-implementation
description: Coordinate an approved milestone task from scope and acceptance criteria through integration and self-review. Skip standalone reviews, documentation changes and isolated domain questions without implementation work.
---

# Task implementation

## Bound the task

1. Follow AGENTS.md context order. Locate the task, prerequisites and approval checkpoints in docs/IMPLEMENTATION.md. Map each acceptance criterion to an observable check.
2. Identify out-of-scope behaviour and unresolved decisions. Inspect existing callers, tests and shared foundations before proposing new code.
3. For delegated work, assign distinct paths, interfaces and verification responsibilities. Keep shared edits with one owner.

## Integrate

- Apply KISS and YAGNI. Use DRY for genuinely shared rules and SOLID for focused responsibilities. Prefer clear names and direct control flow. Justify dependencies and remove newly redundant paths.
- For a defect, reproduce minimally, trace the first incorrect state, test one explanation at a time and verify a regression case against the fix.
- Compare the integrated diff with approved layers and the initial scope. Check interactions across agents and run the applicable gates.

## Handoff

Summarise each criterion with evidence or a gap, record all contributing models and pass the self-reviewed changes to the candidate workflow in docs/IMPLEMENTATION.md.
