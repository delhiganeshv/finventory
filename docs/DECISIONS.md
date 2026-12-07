# Decisions

Repository documentation is the single source of truth for approved decisions. **Approved** means authorised by the project owner or an authorised human reviewer. **Proposed** means an option is documented for review. **Pending** means the decision remains open. Record the outcome and its approval here when a decision is made.

| Status | Decision or question | Source or detail |
| --- | --- | --- |
| Approved | Use **Finventory** as the product name for a privacy-first personal finance application for the Indian market. | Product direction recorded 7 December 2026. See [Product](PRODUCT.md). |
| Approved | Set **Personal Finance Manager** as the long-term vision and **Expense Tracker** as the Phase 0 scope. Prioritise simplicity, privacy, maintainability and extensibility under the existing privacy and security policies. Keep Phase 0 work documentation-only. | Product direction recorded 7 December 2026. See [Requirements](REQUIREMENTS.md) and [Roadmap](ROADMAP.md). |
| Approved | Initialise a documentation-only repository and use repository documentation as the source of truth. Human approval is required to finalise requirements and architecture. | Phase 0 brief and [AGENTS.md](../AGENTS.md) |
| Approved | Adopt the mandatory privacy and development policies, including the on-device processing preference, server persistence ban for original statements, transaction description sanitisation, export and permanent deletion. | Phase 0 brief and [Privacy](PRIVACY.md) |
| Approved | Keep the repository public to support competition participation and evaluation. Use exclusively synthetic financial data and never commit credentials, secrets, personal information or actual financial records. | Phase 0 follow-up and [Privacy](PRIVACY.md) |
| Approved | Adopt the Git workflow below for all repository changes. | Phase 0 follow-up and [AGENTS.md](../AGENTS.md) |
| Proposed | Review product scope and privacy details before selecting an architecture or stack. | [Roadmap](ROADMAP.md) |
| Pending | Target users and detailed first-release scope. | [Product](PRODUCT.md) |
| Pending | Individual feature requirements and acceptance criteria. | [Requirements](REQUIREMENTS.md) |
| Pending | Technology stack, architecture and data flows. | [Architecture](ARCHITECTURE.md) |
| Pending | Permitted fields, sanitisation rules, export and deletion details, and backup retention. | [Privacy](PRIVACY.md) |
| Pending | Open-source licence selection requires explicit user approval. | Phase 0 follow-up |

## Approved Git workflow

- Never commit or push changes directly to `main`.
- Create a dedicated branch for each task using one of these prefixes (`feature/`, `fix/`, `chore/`, `docs/`, `refactor/`).
- Submit all changes through pull requests targeting `main`.
- Never merge a pull request without explicit user approval.
- Never bypass or modify branch protection rules.
