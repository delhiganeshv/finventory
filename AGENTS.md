# Contributor and agent instructions

- Read [Decisions](docs/DECISIONS.md), [Privacy](docs/PRIVACY.md) and [Status](docs/STATUS.md) before making changes. Repository documentation is the single source of truth for approved decisions.
- Mark decisions as **Approved**, **Proposed** or **Pending**. Record human approvals in the decision log and update the affected documents in the same change. Do not independently finalise requirements or architecture.
- Keep Phase 0 documentation-only. Do not select a stack, initialise a framework, install application dependencies, implement features or provision external infrastructure.
- Do not collect or store PAN, Aadhaar, KYC documents, bank account numbers, card numbers, financial credentials or OTPs.
- Process financial statements entirely on the user’s device. Never transmit original statements, passwords or unsanitised statement contents to servers. Submit only explicitly approved, sanitised transaction records for persistence and revalidate them at the server boundary. Follow the [statement import privacy policy](docs/PRIVACY.md#statement-import-privacy).
- Never expose customer financial data to AI agents, external AI services, analytics or application logs. Use exclusively synthetic financial data for development and testing.
- Support financial data export and permanent deletion, subject to documented backup retention policies.

## Approved decision documentation

Document each human-approved product or architectural decision and its effects in the same change.

- Record the decision, its **Approved** status and the human approval in [Decisions](docs/DECISIONS.md).
- Update the affected functional requirements and acceptance criteria in [Requirements](docs/REQUIREMENTS.md).
- Update [Status](docs/STATUS.md) when the decision changes current project progress.
- Update other documentation only where the decision affects it.

Apply this workflow to decision-specific Codex prompts automatically. Those prompts can focus on the decision and its approval details.

## Requirements discussions

- Prioritise essential functional requirements.
- Resolve significant financial integrity, privacy and user experience concerns.
- Defer non-critical refinements to the relevant design or implementation planning stage. Record each deferred question and its context and obtain human approval before implementing the affected functionality.
- Consolidate related decisions where practical.
- Avoid recursive ambiguity reviews unless a critical contradiction is identified.

## Public repository safeguards

- The repository remains public for competition participation and evaluation. Use exclusively synthetic financial data in fixtures, examples, screenshots, demos and debugging.
- Never commit credentials, secrets, personal information or actual financial records. Keep these out of issues, pull requests, review comments and attachments.
- Review staged files and their contents before every commit. Keep sensitive local files out of Git and never force-add them through [ignore rules](.gitignore).
- Select an open-source licence only with explicit user approval.

## Git workflow

- Never commit or push changes directly to `main`.
- Create a dedicated branch for each task using one of these prefixes (`feature/`, `fix/`, `chore/`, `docs/`, `refactor/`).
- Submit all changes through pull requests targeting `main`.
- Never merge a pull request without explicit user approval.
- Never bypass or modify branch protection rules.
