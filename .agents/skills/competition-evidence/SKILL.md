---
name: competition-evidence
description: Collect and index representative AI development, testing, correction and review evidence for competition submission outside the public repository. Skip routine status edits and ordinary pull request preparation.
---

# Competition evidence

## Select a representative example

Use Competition evidence in docs/IMPLEMENTATION.md and public repository safeguards in docs/PRIVACY.md. Choose a change with a clear requirement, observable outcome and review trail.

1. Create the relevant entry in the external EVIDENCE_INDEX.md. Link a concise summary using the plan’s task, model, agent, skill, session, SHA and PR fields.
2. Pair the original finding with the correction, regression result and final verdict. Attach selected synthetic screenshots or test outputs before CI retention expires.
3. Include context or token counts only when directly measured. Label unavailable metadata and distinguish estimated observations from measurements.

## Verify before sharing

Resolve references, match results to the reviewed commit and inspect captures for sensitive values and identifiers. Exclude raw conversations, complete logs and sensitive evaluation data. Confirm no evidence files are staged. Keep the pack private pending publication review.
