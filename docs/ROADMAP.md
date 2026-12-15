# Roadmap

## Approved development phases

The project owner approved the following phase structure. The approved product requirements and privacy policies apply throughout. See the [decision record](DECISIONS.md#development-phase-structure) and [privacy policy](PRIVACY.md).

| Phase | Scope |
| --- | --- |
| Phase 0 — Requirements, design and planning | Document product requirements, UI/UX design, technology selection, technical architecture and implementation planning. Phase 0 is documentation-only. |
| Phase 1 — Application development | Develop the application, set up infrastructure, implement the database, authentication and financial features, and run automated tests continuously throughout development. |
| Phase 2 — Release-readiness validation | Validate the integrated application through integration testing, security validation, performance testing and accessibility verification. |
| Phase 3 — Production deployment and MVP launch | Deploy to production and launch the MVP. |
| Phase 4 — Feedback, enhancements and monetisation | Gather early-user feedback to validate practical usefulness and improve the product. Plan monetisation and subscriptions, define quantitative growth, retention and revenue targets, and pursue monetisation. |

Application development begins in Phase 1 only after the project owner explicitly closes Phase 0 and approves development. The project owner approved [Decisions 11.1–11.13](DECISIONS.md#decision-1113--operational-costs-monitoring-and-maintenance), completing technical architecture selection. Routine implementation details within approved requirements, architecture and policies proceed under the development approval. Changes to approved requirements, architecture or privacy policies follow the existing [human approval rules](../AGENTS.md#safeguards).

## Phase 1 delivery groups

The project owner approved [Decision 12.1](DECISIONS.md#decision-121--implementation-sequence-and-milestone-structure). Follow the [implementation plan](IMPLEMENTATION.md) for milestone dependencies and completion rules. Delivery follows milestones without fixed calendar deadlines.

| Group | Focus | Milestones |
| --- | --- | --- |
| A | Application foundations | M01–M03 |
| B | Core expense tracker | M04–M06 |
| C | Financial management | M07–M08 |
| D | Imports and data ownership | M09–M10 |
| E | Operational readiness | M11–M12 |

## Development and release verification

- **Phase 1.** Establish the [approved development environment](ARCHITECTURE.md#development-environment) and [mandatory CI checks](ARCHITECTURE.md#mandatory-ci-checks). Test changes continuously, review coverage and collect [competition evidence](../AGENTS.md#competition-evidence) at meaningful milestones.
- **Phase 2.** Validate integrated critical journeys, performance and [browser and accessibility behaviour](ARCHITECTURE.md#browser-and-accessibility-verification). Complete the [security checks](ARCHITECTURE.md#essential-security-release-checks) and verify [deletion and disaster recovery](ARCHITECTURE.md#recovery-release-prerequisites) with synthetic data before real-user launch.
- **Phase 3.** Deploy from `main` only after mandatory checks pass and the project owner approves production deployment. Keep real-user launch blocked until all release prerequisites are met, including resolution of critical and high-severity security findings.

## Approved Phase 0 scope

The project owner approved [Decision 08 — MVP Scope Consolidation](DECISIONS.md#decision-08--mvp-scope-consolidation). The [consolidated Expense Tracker MVP scope](PRODUCT.md) builds on the approved requirements from Decisions 01–07 in the [feature modules](REQUIREMENTS.md#feature-requirements).

The initial design system specification is complete. Decisions 02.5 and 02.6 approve the design system, refined tokens, responsive component specifications and accessibility requirements recorded in [DESIGN.md](../DESIGN.md).

Screen inventory and navigation planning are complete under [Decision 09](DECISIONS.md#decision-09--screen-inventory-and-navigation-planning).

Screen design planning is complete under [Decision 10](DECISIONS.md#decision-10--screen-designs). All [eight design batches](../DESIGN.md#google-stitch-design-sequence) are approved. [Browser-rendered checks](../DESIGN.md#pending-verification) remain pending. Production accessibility verification remains in Phase 2.

## Remaining Phase 0 milestones

1. Continue [Decision 12 planning](DECISIONS.md#remaining-decision-12-discussions) with 12.5 on infrastructure provisioning and operational readiness. Plan the [remaining technical validation](ARCHITECTURE.md#pending-decisions), including [provider checks](OPERATIONS.md#free-tier-planning-reference) and [recovery target feasibility](requirements/data-management.md#deferred-and-future-work-for-backup-and-retention).
2. Agree on Phase 1 completion criteria under Decision 12.6 and obtain explicit Phase 0 closure and Phase 1 development approval from the project owner.

Review deferred refinements at their designated stages and obtain human approval before implementing deferred product behaviour. See the [Decision 03 refinements](REQUIREMENTS.md#deferred-decision-03-product-refinements) for pending questions. [Decision 04 enhancements](requirements/dashboard-reporting.md#future-reporting-enhancements) are outside the MVP.
