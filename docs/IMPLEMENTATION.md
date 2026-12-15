# Phase 1 implementation plan

This is the authoritative plan for the sequence, dependencies and milestone completion rules approved in [Decision 12.1](DECISIONS.md#decision-121--implementation-sequence-and-milestone-structure). Phase 0 remains documentation-only. Start M01 only after the project owner explicitly closes Phase 0 and approves development.

## Delivery approach

Follow dependencies and measure progress by completed milestones without fixed calendar deadlines. Split each milestone into small, focused tasks and pull requests. Deliver each increment end to end across the database, backend, frontend and automated tests as applicable. Introduce version-controlled [Flyway migrations](ARCHITECTURE.md#database-and-data-access) alongside the features that need them.

- From M01, run [automated tests and CI checks](ARCHITECTURE.md#testing-and-development-workflows) continuously and collect [competition evidence](../AGENTS.md#competition-evidence) outside the public repository. Use exclusively synthetic financial data throughout development, testing and evidence collection.
- Apply [security controls](ARCHITECTURE.md#security-and-privacy-enforcement) and [privacy policies](PRIVACY.md) from the first increment. Enforce ownership, workspace isolation and [deletion rules](requirements/data-management.md#individual-record-deletion) as each feature is introduced, including the [durable deletion workflow](ARCHITECTURE.md#durable-deletion-workflow) where applicable.
- Validate [infrastructure feasibility](OPERATIONS.md#free-tier-planning-reference) early in Phase 1. Check capacity, costs and recovery assumptions. Provision services when a dependency requires them, even before M11. Obtain explicit human approval for paid services or scaling.

## Milestones

The [roadmap](ROADMAP.md#phase-1-delivery-groups) groups the milestones by outcome. The [feature modules](REQUIREMENTS.md#feature-requirements) define detailed behaviour and acceptance criteria.

| ID | Milestone | Dependencies and integration |
| --- | --- | --- |
| M01 | Repository initialisation, development environment and CI | Establish the [development environment](ARCHITECTURE.md#development-environment) and CI so each subsequent increment can be built and tested. |
| M02 | Design system, application shell, navigation and PWA foundations | Implement the [approved navigation](../DESIGN.md#approved-screen-inventory-and-navigation-plan) and Dashboard shell. Apply [PWA caching restrictions](ARCHITECTURE.md#installation-caching-and-session-privacy) from the outset. |
| M03 | Authentication, onboarding, user preferences and workspace isolation | Introduce the minimum account, category and subcategory schemas needed to provision the default Cash account, categories and preferences atomically after verification. Test [safe retries and workspace isolation](requirements/user-management.md#provisioning-integrity). |
| M04 | Financial accounts, categories and subcategories | Extend the M03 defaults with [account](requirements/accounts.md) and [category](requirements/categories.md) management and lifecycle rules. |
| M05 | Core transactions, history, search and financial calculations | Use M04 accounts and categories for [manual entry and history](requirements/transactions.md). Start integrating [authoritative financial results](ARCHITECTURE.md#financial-calculation-architecture) into the Dashboard. |
| M06 | Transfers, refunds, reconciliation and credit card billing | Extend M05 calculations and Dashboard totals with [linked transaction and billing rules](requirements/reconciliation.md). Verify recalculation after edits and deletions. |
| M07 | Recurring transactions and scheduled processing | Reuse transaction validation and calculations for [scheduled execution and recovery](ARCHITECTURE.md#recurring-transaction-execution). Check duplicate prevention and distinguish actual from expected amounts. |
| M08 | Budgets, dashboard and financial reports | Complete the Dashboard and integrate [budget utilisation](requirements/budgets.md) and [reports](requirements/dashboard-reporting.md) with the preceding calculations and transaction drill-downs. |
| M09 | Statement imports, duplicate detection and rollback | Match against established manual, linked and recurring records on device. Submit only explicitly approved, sanitised records for server revalidation. Verify [rollback](requirements/statement-imports.md#0388-import-history-failure-recovery-and-rollback) and recalculation across features. |
| M10 | Settings, complete data export and permanent deletion | Complete [Settings](requirements/user-management.md#063-user-settings) and integrate [exports and permanent user account deletion](requirements/data-management.md) across the workspace, including import history. |
| M11 | Infrastructure, encrypted backups, recovery and monitoring | Complete the [operational setup](OPERATIONS.md). Exercise encrypted backup, restoration, deletion replay, isolation checks and monitoring with synthetic data. |
| M12 | Application integration and Phase 1 completion | Verify integrated journeys and financial integrity across features. Apply the Phase 1 completion criteria once approved under Decision 12.6. [Phase 2 release validation](ROADMAP.md#development-and-release-verification) remains separate. |

## Open requirements and approvals

Keep all [pending requirements and designs](REQUIREMENTS.md#pending-requirements-and-designs) and [technical validation](ARCHITECTURE.md#pending-decisions) at their documented resolution stages. Obtain human approval before implementing affected deferred behaviour. In particular, account for these dependencies during planning.

- M04 and M09 share open questions on [categorisation rule dependencies](REQUIREMENTS.md#deferred-decision-03-product-refinements).
- M06 depends on [refund allocation after changes](requirements/reconciliation.md#deferred-decision-03-product-refinements) and same-day credit card allocation ordering.
- M07 depends on [which occurrence fields may remain after deletion](requirements/recurring-transactions.md#deferred-decision-03-product-refinements).
- M09 also depends on [recurring associations and concurrent imports](REQUIREMENTS.md#deferred-decision-03-product-refinements), as well as [initial statement compatibility and transfer charges during rollback](requirements/statement-imports.md#deferred-decision-03-product-refinements).

[Decisions 12.2–12.6](DECISIONS.md#remaining-decision-12-discussions) are pending. Milestone placement grants no additional approval.

## Milestone completion

Mark a milestone complete only when all applicable conditions are met.

- The increment satisfies approved requirements and acceptance criteria, including financial integrity.
- Required migrations are applied and verified, and the UI is integrated with the backend and data model.
- Automated tests and [mandatory CI checks](ARCHITECTURE.md#mandatory-ci-checks) pass. Security, privacy and accessibility checks are complete.
- Affected documentation is current and representative competition evidence is collected.
- All pull requests for the milestone have been reviewed and merged into `main`.
