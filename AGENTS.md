# Contributor and agent instructions

- Read [Decisions](docs/DECISIONS.md), [Privacy](docs/PRIVACY.md) and [Status](docs/STATUS.md) before making changes. Repository documentation is the single source of truth for approved decisions.
- Mark decisions as **Approved**, **Proposed** or **Pending**. Record human approvals in the decision log and update the affected documents in the same change. Do not independently finalise requirements or architecture.
- Keep Phase 0 documentation-only. Do not select a stack, initialise a framework, install application dependencies, implement features or provision external infrastructure.
- Do not collect or store PAN, Aadhaar, KYC documents, bank account numbers, card numbers, financial credentials or OTPs.
- Prefer on-device financial statement processing. Never persist original statements on servers. Sanitise imported transaction descriptions.
- Never expose customer financial data to AI agents, external AI services, analytics or application logs. Use exclusively synthetic financial data for development and testing.
- Support financial data export and permanent deletion, subject to documented backup retention policies.
- Never commit secrets or real financial records. Inspect staged changes before committing. Keep real records out of agent inputs and repository workflows.
