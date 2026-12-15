---
name: documentation-update
description: Record approved decisions, changed requirements, milestone progress or verification status in Finventory documentation. Skip routine source changes with no documentation impact and private competition evidence indexing.
---

# Documentation update

## Identify authority

Read the applicable record in docs/DECISIONS.md and the documentation workflow in AGENTS.md. Distinguish owner approval from a proposal, configuration from execution and a tracking closure from delivered work.

- Record the decision ID, approval source and known date together with effects and superseded guidance.
- For product changes, follow docs/REQUIREMENTS.md to the owning module. Update observable criteria and affected dependencies together.
- For delivery changes, synchronise docs/IMPLEMENTATION.md and docs/STATUS.md with commit, review and CI evidence. Keep pending or blocked items explicit.
- Link to the canonical rule. Avoid copying it into unrelated documents.

## Verify

Search for contradictory status or sequencing language. Check relative paths, heading fragments, lists and tables in the changed passages. Compare the final diff with the approval and report any unsupported claim or missing evidence.
