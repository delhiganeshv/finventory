# Roadmap

## Approved Phase 0 scope

Finventory’s long-term vision is a **Personal Finance Manager**. Phase 0 is scoped to an **Expense Tracker**, guided by simplicity, privacy, maintainability and extensibility and subject to the [privacy policy](PRIVACY.md).

The [financial account requirements](requirements/accounts.md#approved-financial-account-requirements) cover account information, balances and transfers, lifecycle, credit card billing and the account overview. The [UI and UX requirements](requirements/ui-ux.md#approved-ui-and-ux-requirements) cover visual direction, typography, the PWA and navigation, appearance, and the design system.

The [transaction requirements](requirements/transactions.md) cover transaction types and management and financial calculations. The [category requirements](requirements/categories.md) cover the hierarchy, lifecycle and reporting behaviour. The project owner approved all eleven [Decision 03 clarifications](DECISIONS.md#phase-0-transaction-decisions), completing the primary requirements and closure review. The clarifications cover archived-account reversals, card refund allocation, credit metrics and signed credit card reconciliation, recurring entry sources and projections, financial timezone, deleted occurrences, text validation and cross-batch rollback.

[Decision 03.6](requirements/reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases) approves completed refund handling, transfer charges and reversals, linked transaction edits and deletion, balance reconciliation and adjustments, and statement-cycle credit card billing and payment allocation. Pending refund and transfer tracking, foreign exchange, automated reconciliation and advanced credit card billing features remain deferred as specified in the decision.

[Decision 03.7](requirements/recurring-transactions.md#037-recurring-transactions) approves recurring Income, Expense and Transfer rules, calendar scheduling and recovery, in-app notifications and projections kept separate from actuals. Automatic payments, external notification channels and advanced forecasting remain deferred. Scheduler technology, execution mechanisms and database design remain pending.

[Decision 03.8](requirements/statement-imports.md#038-statement-imports-and-duplicate-detection) approves on-device statement imports, local categorisation and duplicate and relationship matching, explicit review and approval, minimal history, safe retry and dependency-aware rollback. CSV, XLSX and recognised text PDF layouts, including password-protected statements, are in scope. Additional institution layouts can follow incrementally. Scanned files and OCR, other file formats, multiple files or accounts per session, banking integrations, scheduled import, AI-assisted processing, and persistent or cross-device drafts and recovery remain deferred. Review the deferred scope listed under each subdecision.

[Decision 04](requirements/dashboard-reporting.md#approved-dashboard-and-financial-reporting-requirements) approves the post-login Dashboard, income and expense reporting, and reporting periods, filters and transaction drill-down. Product discussions and closure are complete, and the documentation was merged into `main` in [PR #9](https://github.com/delhiganeshv/finventory/pull/9).

[Decision 05](DECISIONS.md#phase-0-budget-management-decisions) is complete. The [approved budget requirements](requirements/budgets.md) cover monthly overall and expense category budgets, utilisation calculated from actual net expenses, Dashboard monitoring, contextual warnings and budget lifecycle. Screen design and technical design remain deferred to their respective stages.

[Decision 07](DECISIONS.md#phase-0-data-management-decisions) is complete. The [approved data management requirements](requirements/data-management.md) cover export, permanent deletion, daily disaster recovery backups, a 30-day retention maximum and deletion safeguards during restoration.

The initial design system specification is complete. Decisions 02.5 and 02.6 approve the design system, refined tokens, responsive component specifications and accessibility requirements recorded in [DESIGN.md](../DESIGN.md).

Limit current work to documentation. Implementation requires separate approval and approved mobile and desktop Google Stitch screen designs with tablet adaptation guidelines. Architectural changes require separate approval.

## Proposed follow-on work

1. Review target users and other Expense Tracker requirements. Review the [deferred Decision 03 product refinements](REQUIREMENTS.md#deferred-decision-03-product-refinements) and [deferred Decision 04 product refinements](requirements/dashboard-reporting.md#deferred-decision-04-product-refinements-and-future-scope) at their designated stages and obtain human approval before implementing the affected functionality.
2. Plan the deferred work for [data export](requirements/data-management.md#deferred-and-future-work), [data deletion](requirements/data-management.md#deferred-and-outside-mvp-scope-for-deletion), and [backup and retention](requirements/data-management.md#deferred-and-future-work-for-backup-and-retention), including feasibility verification for the 24-hour recovery targets.
3. Prepare mobile and desktop Google Stitch screen designs with tablet adaptation guidelines and seek separate screen approval. Review how the screens apply the approved component and accessibility requirements, including chart values, filter controls and report drill-down. Production accessibility verification remains pending.
4. Evaluate technical options against the approved scope and privacy policies. Technical architecture and implementation specifications remain pending. See the [deferred Decision 03 technical design](REQUIREMENTS.md#deferred-decision-03-technical-design).

Dates, later phase scope and implementation sequencing are pending. See [Decisions](DECISIONS.md) for approval status.
