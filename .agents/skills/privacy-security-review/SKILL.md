---
name: privacy-security-review
description: Evaluate changes to authentication, authorisation, data handling, agent permissions, executable skills or deployment configuration for security and privacy impact. Skip ordinary visual changes without trust boundary effects.
---

# Privacy security review

## Map access

Read docs/PRIVACY.md and the relevant enforcement sections of docs/ARCHITECTURE.md and docs/OPERATIONS.md. Identify the actor, permitted data, entry point, persistence and output. Compare effective privileges before and after the change.

- Trace server identity to workspace and object checks, including nested IDs, exports, deletion and error paths. Check expired sessions and cross-workspace denial with synthetic evidence.
- Follow sensitive values through browser storage, caches, requests, logs and telemetry. Check on-device import boundaries and sanitisation at both ends.
- For tooling, inspect sandbox inheritance, approval settings, scripts, external connections and write-capable connectors. Check that generated instructions cannot grant broader access.
- For dependency findings, examine affected versions, reachability and evidence for the correction.

## Verify

Stay read-only. Request missing negative tests from QA. Report concrete exposure, affected lines, remediation and retest evidence under docs/IMPLEMENTATION.md. Identify any unverified permission boundary explicitly.
