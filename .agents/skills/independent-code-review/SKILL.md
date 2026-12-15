---
name: independent-code-review
description: Assess a committed application diff independently against approved behaviour and architecture in a fresh read-only session. Skip implementation self-review, planning discussions and routine documentation edits.
---

# Independent code review

## Establish independence

- Apply docs/IMPLEMENTATION.md under Independent review. Verify the effective reviewer ID against every implementation model, isolation, base and head. Block on gaps.
- Derive expected behaviour from the linked acceptance criteria and docs/ARCHITECTURE.md before reading test claims.
- Compare the supplied SHAs with Git. Inspect the entire base-to-candidate diff, including new files, deletions and dependency changes. Trace affected callers and tests.

## Challenge the candidate

- Walk success, invalid input, denied access, retries and partial failure. Check runtime validation, ownership, authentication, privacy and error responses.
- Trace exact amounts, relationships and atomicity across writes. Examine query counts and query plans where material.
- Check rendering cost, responsive layout and keyboard access for UI changes.
- Compare layers and dependencies with approved scope. Flag duplication, unclear names, dead paths or abstractions only where consequential.
- Look for assertions that would pass with the behaviour broken. Identify regression gaps and separate inspected evidence from executed tests.

## Return a decision

Use the finding format and severity gates in the plan. Include evidence, limitations and verdict even with zero defects. Never patch the candidate. On a new SHA check the delta, prior resolutions and affected interactions before renewing coverage.
