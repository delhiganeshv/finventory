# Contributor and agent instructions

- Mark decisions as **Approved**, **Proposed** or **Pending**. Record human approvals in the decision log and update the affected documents in the same change. Do not independently finalise requirements or architecture.
- Keep Phase 0 documentation-only until the consolidated Decision 12 pull request merges into `main`. Do not begin implementation before that merge. The merge closes Phase 0 and immediately authorises Phase 1 development from M01 without another approval cycle. Follow the [development authorisation boundaries](docs/IMPLEMENTATION.md#development-authorisation). Document technology and architecture decisions with human approval. Do not independently select a stack.
- Do not collect or store PAN, Aadhaar, KYC documents, bank account numbers, card numbers, financial credentials or OTPs.
- Process financial statements entirely on the user’s device. Never transmit original statements, passwords or unsanitised statement contents to servers. Submit only explicitly approved, sanitised transaction records for persistence and revalidate them at the server boundary. Follow the [statement import privacy policy](docs/PRIVACY.md#statement-import-privacy).
- Never expose customer financial data to AI agents, external AI services, analytics or application logs. Use exclusively synthetic financial data for development and testing.
- Support financial data export and permanent deletion, subject to documented backup retention policies.
- Apply the owner-approved [no-inline-JavaScript coding standard](docs/ARCHITECTURE.md#no-inline-javascript) throughout application code and test fixtures. Prohibit inline executable JavaScript in HTML and Vue templates, inline HTML event handlers, `javascript:` URLs, template mutations, assignments, arrow functions, multi-statement handlers and business logic. Use named event handlers, computed properties and declarative bindings. Keep executable logic in typed Vue script sections or TypeScript modules, composables, services or utilities. Load standalone HTML scripts from local external files. Preserve the restrictive Content Security Policy and never enable JavaScript `unsafe-inline`. Treat archived Google Stitch references as non-executable design artifacts. Never copy prohibited patterns, add exceptions, suppression comments or introduce bypass mechanisms.

## AI-agent access

- Limit AI-agent access to approved source code, documentation, synthetic fixtures and appropriately restricted synthetic development environments. Never grant access to real-user databases, customer financial records, real statements or exports, live application logs, or production or deployment credentials.
- Follow the [infrastructure ownership and access rules](docs/OPERATIONS.md#provisioning-and-access). Authorised deployment automation may use restricted credentials without exposing their values to AI agents. Apply the [security and privacy controls](docs/ARCHITECTURE.md#security-and-privacy-enforcement) to all development and evaluation work.

## Load project context in stages

Repository documentation is the single source of truth for approved decisions. Before making changes, load context in this order.

1. **Mandatory context.** Read this file, any mandatory instructions that apply to the files in scope, the [privacy policy](docs/PRIVACY.md), [current status](docs/STATUS.md) and the [requirements index](docs/REQUIREMENTS.md).
2. **Task-specific context.** Consult the [implementation plan](docs/IMPLEMENTATION.md) for milestone scope, [shared foundations](docs/IMPLEMENTATION.md#shared-application-foundations), [Stitch integration](docs/IMPLEMENTATION.md#google-stitch-integration) and [approval checkpoints](docs/IMPLEMENTATION.md#open-requirements-and-approvals). Use the index to identify the affected features. Read the relevant records in the [decision log](docs/DECISIONS.md) and the applicable feature requirements, acceptance criteria and deferred items. Follow cross-feature links in the index and modules when the task touches shared behaviour or data.
3. **Technical context.** Retrieve the relevant [architecture](docs/ARCHITECTURE.md), [operations reference](docs/OPERATIONS.md) for costs, monitoring, maintenance or recovery, [design](DESIGN.md), source code and tests as the task requires. Leave unrelated detailed requirements unread. Always account for applicable financial integrity, security, privacy and accessibility constraints, including those in linked modules.

Use [native delegation and skills](docs/IMPLEMENTATION.md#delegation-and-skills) selectively after reviewing applicable requirements and architecture. Only the primary agent delegates, to at most three concurrent children with disjoint edits. Apply the same access and privacy rules to all agents, skills and evaluations. Never widen permissions or install third-party skills.

## Approved decision documentation

Document each human-approved product or architectural decision and its effects in the same change.

- Record the decision, its **Approved** status and the human approval in [Decisions](docs/DECISIONS.md).
- Update functional requirements and acceptance criteria in the relevant module linked from the [requirements index](docs/REQUIREMENTS.md). Keep shared product constraints, feature links, decision mappings and cross-feature planning in the index.
- Update [Status](docs/STATUS.md) when the decision changes current project progress.
- Update other documentation only where the decision affects it.

Apply this workflow to decision-specific Codex prompts automatically. Those prompts can focus on the decision and its approval details.

## MVP product decisions

Build the simplest viable version of Finventory, validate its usefulness and improve it incrementally. Prioritise practical usability and timely MVP delivery while keeping the product reliable, secure and maintainable.

- Apply KISS (Keep It Simple) and YAGNI (You Aren’t Gonna Need It). Choose the simplest solution that satisfies approved requirements and focus on essential behaviour. Leave hypothetical functionality out of the current scope.
- Constructively challenge unnecessary complexity, including suggestions from the project owner. Explain the practical trade-offs when they matter.

## Requirements discussions

- Consolidate closely related requirements into one discussion and approval where practical. Present alternatives only when they involve meaningful trade-offs. Keep straightforward decisions together.
- Use existing approvals for minor implementation details that follow directly from approved requirements. Reopen an approved decision only for a material contradiction or a security, privacy or financial integrity concern.
- Resolve significant financial integrity, security, privacy and user experience concerns. Limit consistency checks to relevant requirements and material risks. Avoid recursive ambiguity reviews unless a critical contradiction warrants one, and keep edge-case discussions proportional to the risk.

Classify requirements by release priority.

| Level | Meaning |
| --- | --- |
| Essential | Required for MVP functionality, financial integrity, security, privacy or core usability |
| Deferred | Non-blocking refinement for the relevant design or implementation planning stage |
| Future | Enhancement outside the current release scope |

Only unresolved essential requirements should block completion of a product decision. Record deferred questions with their context and intended resolution stage. Obtain human approval before implementing deferred product behaviour.

A product decision is sufficiently complete when its core behaviour is clear, significant financial integrity, security and privacy risks are addressed, essential acceptance criteria are documented, non-critical questions are explicitly deferred, and the decision is consistent with previously approved requirements on critical points.

## Architecture and development

- Apply the [approved hobby-project operating model](docs/PRODUCT.md#initial-operating-model) to remaining architecture decisions. Plan for a handful of users, one backend instance and one application database. Target ₹0 per month for infrastructure. Prefer free tiers, open-source technologies and conventional architecture. Accept reasonable cold starts and best-effort availability.
- Require evidence from actual usage before introducing paid infrastructure, scaling or performance optimisations. Obtain explicit human approval before adding paid services or scaling infrastructure. Verify [current provider limits](docs/OPERATIONS.md#free-tier-planning-reference) against official documentation before provisioning. Avoid designing for hypothetical scale. Preserve all financial integrity, security, privacy, export, permanent deletion and backup requirements.
- Make technology and architecture choices once the relevant requirements are understood and approved. Avoid premature abstractions and optimisations, unnecessary design patterns or layers, and microservices or infrastructure without a demonstrated need.
- Prefer established, maintainable solutions. Introduce dependencies or external services only when justified by approved requirements. Prefer open-source technologies and cost-effective services where practical, weighing development effort, operating costs, performance and long-term maintenance.
- Allow reasonable extensibility within the approved scope. Avoid speculative functionality, unrelated refactoring and scope expansion.

## Codex implementation workflow

Use local or cloud Codex environments for documentation, approved implementation and supported tests within the [AI-agent access boundaries](#ai-agent-access). After Phase 0 closure, routine implementation within approved scope needs no repeated approval. Obtain explicit human approval for unresolved or deferred product behaviour and changes to approved requirements, architecture, privacy or security policies. PR merges and production deployments require explicit project owner approval.

1. Read `AGENTS.md` and [load the relevant approved context](#load-project-context-in-stages).
2. For Phase 1 tasks, follow the [task and handoff guidance](docs/IMPLEMENTATION.md#codex-workflow). Create a dedicated branch under the [Git workflow](#git-workflow).
3. Implement only the approved scope. In Phase 1, follow the [layered repository structure](docs/IMPLEMENTATION.md#repository-structure) and [migration sequence](docs/IMPLEMENTATION.md#database-migration-sequencing). Create files and directories only as needed.
4. Verify [environment capabilities](docs/IMPLEMENTATION.md#responsibilities-and-environments) before testing. Add or update relevant automated tests and apply the [quality gates](docs/IMPLEMENTATION.md#quality-gates).
5. Self-review security, privacy, financial integrity and complexity. For application changes require [independent review](docs/IMPLEMENTATION.md#independent-review) of every candidate SHA in fresh read-only context on a model distinct from all implementers. Block on missing isolation or model evidence. Require security review for sensitive changes, agent permissions, executable skills and deployment configuration.
6. Update affected documentation.
7. Report results, test evidence and unresolved issues. Identify checks that could not run and explain why. Never report an unexecuted check as passed.
8. Submit a pull request targeting `main` without independently merging it.

## Testing and code review

- Prioritise coverage of core functionality, financial calculations, data integrity, security, privacy and critical user journeys. Add tests that provide meaningful coverage and keep test infrastructure proportional to application complexity. Choose tests for the behaviour and risks they cover, regardless of arbitrary coverage targets.
- In code review, challenge unnecessary abstractions, dependencies and implementation complexity. Apply the synthetic financial data policy above to all tests.
- Follow the [testing strategy](docs/ARCHITECTURE.md#risk-based-testing). Never use production-derived records, even anonymised ones. Add regression tests for confirmed defects where practical.
- Verify Docker and Testcontainers availability before cloud integration tests. Run unsupported integration checks locally or through GitHub Actions. Verify visual designs in a local browser.

## Competition evidence

Follow the [evidence collection and indexing guidance](docs/IMPLEMENTATION.md#competition-evidence) throughout development. Keep evidence outside the public repository. Capture local and cloud session references and representative CI artifacts before they expire. Record only known model and task details. Review all evidence for sensitive information, credentials and privacy violations before publication under the [public repository safeguards](#public-repository-safeguards).

## Safeguards

MVP trade-offs must preserve financial calculation accuracy, transaction and relationship integrity, authentication and authorisation, data privacy and security, financial data minimisation, accessibility requirements, permanent data deletion rights and existing human approval requirements. Obtain human approval before changing approved product requirements, architecture or privacy policies.

## Public repository safeguards

- The repository remains public for competition participation and evaluation. Use exclusively synthetic financial data in fixtures, examples, competition evidence packs, screenshots, demonstrations and debugging. Apply the same access and privacy restrictions to these materials.
- Never commit credentials, secrets, personal information or actual financial records. Keep these out of issues, pull requests, review comments and attachments.
- Review staged files and their contents before every commit. Keep sensitive local files out of Git and never force-add them through [ignore rules](.gitignore).
- Select an open-source licence only with explicit user approval.

## Git workflow

- Never commit or push changes directly to `main`.
- Create a dedicated branch for each task using one of these prefixes (`feature/`, `fix/`, `chore/`, `docs/`, `refactor/`).
- Submit all changes through pull requests targeting `main`.
- Never merge a pull request without explicit user approval.
- Never bypass or modify branch protection rules.
