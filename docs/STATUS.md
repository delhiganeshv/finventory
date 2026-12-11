# Status

Phase 0 is in progress and remains documentation-only. Application development begins in Phase 1 after explicit Phase 0 closure and development approval.

| Area | Status |
| --- | --- |
| Finventory product name, Personal Finance Manager vision and Expense Tracker Phase 0 scope | Approved |
| Indian market and privacy-first direction | Approved in the Phase 0 brief |
| Mandatory privacy and development policies | Approved in the Phase 0 brief |
| Development phase structure (Phases 0–4) | Explicitly approved by the project owner. See the [development roadmap](ROADMAP.md#approved-development-phases). |
| Phase 0 closure and Phase 1 development approval | Pending |
| Financial account decisions 01.1–01.6 and UI/UX decisions 02.1–02.4 | Approved |
| Design system and component styling (02.5) | Approved |
| Refined design tokens and component specifications (02.6) | Approved in the [design specification](../DESIGN.md#approved-specifications) |
| Transaction Management and Transaction Types (03.1), including financial calculation rules and category applicability | Approved in the [requirements and acceptance criteria](requirements/transactions.md#031-transaction-management-and-transaction-types) |
| Transaction Fields and Validation (03.2), including category-derived types, field defaults, payment methods, system-managed information and transaction privacy restrictions | Approved in the [requirements and acceptance criteria](requirements/transactions.md#032-transaction-fields-and-validation) |
| Categories and Subcategories (03.3), including the hierarchy, lifecycle, colours and icons, defaults and reporting | Approved in the [requirements and acceptance criteria](requirements/categories.md#033-categories-and-subcategories) |
| Transaction Entry Experience (03.4), including default account selection, form behaviour, validation and unsaved changes | Approved in the [functional requirements and acceptance criteria](requirements/transactions.md#034-transaction-entry-experience) |
| Transaction History, Search and Filtering (03.5), including transaction actions, summaries and application states | Approved in the [functional requirements and acceptance criteria](requirements/transactions.md#035-transaction-history-search-and-filtering) |
| Refund, Transfer and Reconciliation Edge Cases (03.6), including linked transaction editing and deletion, balance adjustments, and credit card billing and payment allocation | Approved in the [requirements and acceptance criteria](requirements/reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases) |
| Recurring Transactions (03.7), including recording modes, calendar scheduling, execution recovery, lifecycle, in-app notifications and projections | Approved in the [requirements and acceptance criteria](requirements/recurring-transactions.md#037-recurring-transactions) |
| Statement Imports and Duplicate Detection (03.8.1–03.8.8), including local processing, extraction, categorisation, cross-source duplicate and relationship checks, review, recovery and rollback | Approved in the [requirements and acceptance criteria](requirements/statement-imports.md#038-statement-imports-and-duplicate-detection) |
| Decision 03 primary requirements and closure review | Complete. All eleven clarifications 03.R.01–03.R.11 are [Approved](DECISIONS.md#phase-0-transaction-decisions). The documentation was merged into `main` in [PR #8](https://github.com/delhiganeshv/finventory/pull/8). |
| Remaining Decision 03 product refinements | Deferred — Pending Approval at the [design or planning stages](REQUIREMENTS.md#deferred-decision-03-product-refinements). Human approval is required before implementing the affected functionality. |
| Search, filtering, pagination, recurring scheduling, import parsing and other Decision 03 implementation details | Pending [technical design](REQUIREMENTS.md#deferred-decision-03-technical-design) |
| Decision 04 dashboard and financial reporting product discussions and closure | Complete. The project owner approved 04.1–04.3. The documentation was merged into `main` in [PR #9](https://github.com/delhiganeshv/finventory/pull/9). See the [functional requirements and essential acceptance criteria](requirements/dashboard-reporting.md#approved-dashboard-and-financial-reporting-requirements). |
| Decision 04 product refinements and formatted report downloads | Product refinements are deferred pending approval at the designated design or planning stages. Dedicated formatted report downloads are [future scope](requirements/dashboard-reporting.md#deferred-decision-04-product-refinements-and-future-scope). |
| Budget Types, Limits and Periods (05.1) | Approved by the project owner. See the [budget requirements and essential acceptance criteria](requirements/budgets.md#051-budget-types-limits-and-periods). |
| Budget Utilisation and Financial Calculation Rules (05.2) | Approved by the project owner. See the [net expense, refund attribution, aggregation and recalculation requirements](requirements/budgets.md#052-budget-utilisation-and-financial-calculation-rules) and [budget privacy policy](PRIVACY.md#budget-privacy). |
| Budget Monitoring, Alerts and Lifecycle (05.3) | Approved by the project owner. See the [monitoring, thresholds, lifecycle and category dependencies](requirements/budgets.md#053-budget-monitoring-alerts-and-lifecycle). |
| Decision 05 Budget Management closure | Complete. The project owner approved all three decisions [05.1–05.3](DECISIONS.md#phase-0-budget-management-decisions). [Screen layouts, component styling and technical design](requirements/budgets.md#scope-and-deferred-work) remain deferred. |
| Authentication and Session Management (06.1) | Approved by the project owner. See the [requirements and essential acceptance criteria](requirements/user-management.md#061-authentication-and-session-management) and [privacy policy](PRIVACY.md#authentication-and-session-privacy). [Technical choices](requirements/user-management.md#scope-and-deferred-work) are deferred. |
| User Onboarding (06.2) | Approved by the project owner. See the [onboarding requirements and essential acceptance criteria](requirements/user-management.md#062-user-onboarding). [Google Stitch screen design, welcome component styling and provisioning implementation](requirements/user-management.md#onboarding-scope-and-deferred-work) are deferred. |
| User Settings (06.3) | Approved by the project owner. See the [Settings requirements and essential acceptance criteria](requirements/user-management.md#063-user-settings) and [Settings privacy policy](PRIVACY.md#settings-privacy). |
| Decision 06 Authentication, Onboarding and User Settings closure | Complete. The project owner approved all three decisions [06.1–06.3](DECISIONS.md#phase-0-user-management-decisions). Design and technical choices remain deferred. |
| Data Export (07.1) | Approved by the project owner. See the [complete and filtered export requirements and essential acceptance criteria](requirements/data-management.md#071-data-export) and [export privacy policy](PRIVACY.md#data-export-privacy). Screen design and technical details are [deferred](requirements/data-management.md#deferred-and-future-work). |
| Data Deletion (07.2) | Approved by the project owner. See the [individual record and permanent user account deletion requirements and synthetic acceptance criteria](requirements/data-management.md#072-data-deletion) and [deletion privacy policy](PRIVACY.md#data-deletion-privacy). Screen design, retained occurrence fields and technical mechanisms are [deferred](requirements/data-management.md#deferred-and-outside-mvp-scope-for-deletion). |
| Backup and Retention (07.3) | Approved by the project owner. See the [daily backup, 30-day retention and restoration requirements and synthetic acceptance criteria](requirements/data-management.md#073-backup-and-retention). Recovery target feasibility and implementation details are [deferred](requirements/data-management.md#deferred-and-future-work-for-backup-and-retention). |
| Decision 07 Data Management closure | Complete. The project owner approved all three decisions [07.1–07.3](DECISIONS.md#phase-0-data-management-decisions). Deferred design and technical planning remain open. |
| Decision 08 MVP Scope Consolidation | Complete. The project owner approved [Decisions 08.1–08.6](DECISIONS.md#decision-08--mvp-scope-consolidation). See the [consolidated MVP scope and success criteria](PRODUCT.md). |
| Decision 09 Screen Inventory and Navigation Planning | Complete. The project owner approved [Decisions 09.1–09.6](DECISIONS.md#decision-09--screen-inventory-and-navigation-planning). See the [approved design plan](../DESIGN.md#approved-screen-inventory-and-navigation-plan). |
| Mobile and desktop Google Stitch screen designs and tablet adaptation guidelines | Next Phase 0 milestone. Follow the [approved design sequence](../DESIGN.md#google-stitch-design-sequence) and seek separate screen approval. |
| Production accessibility compliance | Pending Phase 2 verification |
| Technology stack, architecture and data flows | Pending |
| Layered financial text validation, financial timezone preference, deleted-record handling and import provenance | Approved in the [privacy policy](PRIVACY.md#financial-text-validation) |
| Technical sanitisation mechanisms | Pending in the [privacy policy](PRIVACY.md#pending-decisions) |

See [Decisions](DECISIONS.md) for the decision record.
