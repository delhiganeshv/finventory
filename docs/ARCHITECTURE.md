# Architecture

## Product context

Finventory’s long-term vision is a **Personal Finance Manager**. The **Expense Tracker** is the approved product scope for Phase 0, which is documentation-only. Individual feature requirements and future architectural decisions require human approval. Use the [requirements index](REQUIREMENTS.md) to find the relevant feature modules and the [decision log](DECISIONS.md) for approval status.

## Approved design constraints

Process financial statements entirely on the user’s device. Never transmit original statements, passwords or unsanitised statement contents to servers. Submit only explicitly approved, sanitised transaction records for persistence and revalidate them at the server boundary. Keep customer financial data out of AI agents, external AI services, analytics and application logs. See the [statement import privacy policy](PRIVACY.md#statement-import-privacy) and [processing requirements](requirements/statement-imports.md#0382-statement-processing-and-privacy).

## Pending decisions

See the [Decision 03 technical design topics](REQUIREMENTS.md#deferred-decision-03-technical-design) for shared design questions and links to feature-specific work.

- Technology stack, supported platforms and application architecture.
- Detailed data flows and any storage or synchronisation model within the approved processing boundaries.
- Local sanitisation and server revalidation mechanisms, supported parser libraries and resource limits.
- Export, deletion and any backup and restore design.
- Security controls and validation methods for the approved data flows.
