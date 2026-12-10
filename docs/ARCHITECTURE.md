# Architecture

## Product context

Finventory’s long-term vision is a **Personal Finance Manager**. The **Expense Tracker** is the approved product scope for Phase 0, which is documentation-only. Individual feature requirements and future architectural decisions require human approval. See the [Requirements](REQUIREMENTS.md) and [decision log](DECISIONS.md) for approval status.

## Approved design constraints

Process financial statements entirely on the user’s device. Never transmit original statements, passwords or unsanitised statement contents to servers. Submit only explicitly approved, sanitised transaction records for persistence and revalidate them at the server boundary. Keep customer financial data out of AI agents, external AI services, analytics and application logs. See the [privacy policy](PRIVACY.md) and [statement import requirements](PRIVACY.md#statement-import-privacy).

## Pending decisions

- Technology stack, supported platforms and application architecture.
- Detailed data flows and any storage or synchronisation model within the approved processing boundaries.
- Local sanitisation and server revalidation mechanisms, supported parser libraries and resource limits.
- Export, deletion and any backup and restore design.
- Security controls and validation methods for the approved data flows.
