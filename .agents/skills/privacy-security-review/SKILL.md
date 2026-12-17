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

## Review Compose credential references

- Inspect tracked credential fields and their sources before any expanded configuration. Follow the [verified local Compose pattern](../../../docs/ARCHITECTURE.md#local-compose-credential-references). Flag literal or default credential values and message-bearing required-value interpolation on password fields.
- Use synthetic values to check that Compose resolves only the named role credentials, the bootstrap file reaches PostgreSQL only, and missing, empty or reused credentials still fail at the appropriate boundary. Use `docker compose config --quiet` and compare any needed expanded values in memory without printing them.
- For a scanner alert, verify the exact tracked syntax and flagged commit. Record the detector, SHA, path and remediation without copying sensitive payloads. Treat confirmed exposure as a credential incident and require rotation or revocation when applicable. Preserve scanner checks and independent review.

## Verify

Stay read-only. Request missing negative tests from QA. Report concrete exposure, affected lines, remediation and retest evidence under docs/IMPLEMENTATION.md. Identify any unverified permission boundary explicitly.
