# Architecture

## Approved design constraints

Prefer on-device financial statement processing. Never persist original financial statements on servers. Any future design must enforce the [privacy policy](PRIVACY.md), including keeping customer financial data out of AI agents, external AI services, analytics and application logs.

## Pending decisions

- Technology stack, supported platforms and application architecture.
- Processing boundaries, data flows and any storage or synchronisation model.
- Sanitisation mechanism and where it runs in the import flow.
- Export, deletion and any backup and restore design.
- Security controls and validation methods for the approved data flows.
