# Architecture

## Product context

Finventory’s long-term vision is a **Personal Finance Manager**. The **Expense Tracker** is the approved product scope for Phase 0, which is documentation-only. Individual feature requirements and future architectural decisions require human approval. See the [Requirements](REQUIREMENTS.md) and [decision log](DECISIONS.md) for approval status.

## Approved design constraints

Prefer on-device financial statement processing. Never persist original financial statements on servers. Any future design must enforce the [privacy policy](PRIVACY.md), including keeping customer financial data out of AI agents, external AI services, analytics and application logs.

## Pending decisions

- Technology stack, supported platforms and application architecture.
- Processing boundaries, data flows and any storage or synchronisation model.
- Sanitisation mechanism and where it runs in the import flow.
- Export, deletion and any backup and restore design.
- Security controls and validation methods for the approved data flows.
