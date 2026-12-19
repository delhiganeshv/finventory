# Decisions

Repository documentation is the single source of truth for approved decisions. **Approved** means authorised by the project owner or an authorised human reviewer. **Proposed** means an option is documented for review. **Pending** means the decision remains open. Record the outcome and its approval here when a decision is made.

| Status | Decision or question | Source or detail |
| --- | --- | --- |
| Approved | Use **Finventory** as the product name for a privacy-first personal finance application for the Indian market. | Product direction recorded 7 December 2026. See [Product](PRODUCT.md). |
| Approved | Set **Personal Finance Manager** as the long-term vision and **Expense Tracker** as the Phase 0 scope. Prioritise simplicity, privacy, maintainability and extensibility under the existing privacy and security policies. Keep Phase 0 work documentation-only. | Product direction recorded 7 December 2026. See [Requirements](REQUIREMENTS.md) and [Roadmap](ROADMAP.md). |
| Approved | Initialise a documentation-only repository and use repository documentation as the source of truth. Human approval is required to finalise requirements and architecture. | Phase 0 brief and [AGENTS.md](../AGENTS.md) |
| Approved | Adopt the mandatory privacy and development policies, including the on-device processing preference, server persistence ban for original statements, transaction description sanitisation, export and permanent deletion. Decision 03.8 makes on-device statement processing mandatory. | Phase 0 brief and [Privacy](PRIVACY.md) |
| Approved | Keep the repository public to support competition participation and evaluation. Use exclusively synthetic financial data and never commit credentials, secrets, personal information or actual financial records. | Phase 0 follow-up and [Privacy](PRIVACY.md) |
| Approved | Adopt the Git workflow below for all repository changes. | Phase 0 follow-up and [AGENTS.md](../AGENTS.md) |
| Approved | Adopt mandatory MVP and anti-overengineering principles for product decisions, requirements prioritisation and completion, architecture, development, testing and code review. Preserve existing safeguards and human approval requirements. | Project owner approval. See [contributor and agent guidance](../AGENTS.md#mvp-product-decisions). |
| Approved | Adopt the documentation architecture and progressive AI context loading workflow. Keep global constraints, decision mappings, cross-feature dependencies and shared planning in the requirements index. Maintain feature details, acceptance criteria and feature-specific deferrals in the relevant modules. | Project owner approval in the documentation refactor brief. See the [requirements index](REQUIREMENTS.md) and [context loading instructions](../AGENTS.md#load-project-context-in-stages). |
| Approved | Consolidate the target audience, first-release scope and MVP success criteria. | Project owner approval. See [Decision 08](#decision-08--mvp-scope-consolidation). |
| Approved | [Decision 11.1 — Frontend Framework and PWA Architecture](#decision-111--frontend-framework-and-pwa-architecture) | [Architecture](ARCHITECTURE.md#frontend-and-pwa-architecture) |
| Approved | [Decision 11.2 — Backend Architecture](#decision-112--backend-architecture) | [Architecture](ARCHITECTURE.md#backend-architecture) |
| Approved | [Decision 11.3 — Database and Data Access](#decision-113--database-and-data-access) | [Architecture](ARCHITECTURE.md#database-and-data-access) |
| Approved | [Hobby-project planning principle](#hobby-project-planning-principle) | [Initial operating model](PRODUCT.md#initial-operating-model) |
| Approved | [Decision 11.4 — Authentication and Authorisation](#decision-114--authentication-and-authorisation) | [Architecture](ARCHITECTURE.md#authentication-and-authorisation) |
| Approved | [Decision 11.5 — Hosting and Deployment](#decision-115--hosting-and-deployment) | [Architecture](ARCHITECTURE.md#hosting-and-deployment) |
| Approved | [Decision 11.6 — Data Model and Financial Integrity](#decision-116--data-model-and-financial-integrity) | [Architecture](ARCHITECTURE.md#data-model-and-financial-integrity) |
| Approved | [Decision 11.7 — Financial Calculation Architecture](#decision-117--financial-calculation-architecture) | [Architecture](ARCHITECTURE.md#financial-calculation-architecture) |
| Approved | [Decision 11.8 — Local Statement Processing and Sanitisation](#decision-118--local-statement-processing-and-sanitisation) | [Architecture](ARCHITECTURE.md#on-device-statement-processing) |
| Approved | [Decision 11.9 — Recurring Transaction Execution](#decision-119--recurring-transaction-execution) | [Architecture](ARCHITECTURE.md#recurring-transaction-execution) |
| Approved | [Decision 11.10 — Security and Privacy Enforcement](#decision-1110--security-and-privacy-enforcement) | [Architecture](ARCHITECTURE.md#security-and-privacy-enforcement) |
| Approved | [Decision 11.11 — Export, Deletion, Backup and Recovery](#decision-1111--export-deletion-backup-and-recovery) | [Architecture](ARCHITECTURE.md#export-deletion-backup-and-recovery) |
| Approved | [Decision 11.12 — Testing and Development Workflows](#decision-1112--testing-and-development-workflows) | [Architecture](ARCHITECTURE.md#testing-and-development-workflows) |
| Approved | [Decision 11.13 — Operational Costs, Monitoring and Maintenance](#decision-1113--operational-costs-monitoring-and-maintenance) | [Operations](OPERATIONS.md) |
| Approved (superseded by A5) | [Decision 12.4.A4 — Cost-Optimised AI Model Allocation](#decision-124a4--cost-optimised-ai-model-allocation) | Historical allocation |
| Approved | [Decision 12.4.A5 — AI Model Defaults and Escalation](#decision-124a5--ai-model-defaults-and-escalation) | [Model preferences](IMPLEMENTATION.md#model-preferences) |
| Approved | [Decision 12.4.A6 — Dependency Maintenance and PR Management](#decision-124a6--dependency-maintenance-and-pr-management) | [Dependency maintenance](IMPLEMENTATION.md#dependency-maintenance) |
| Approved | [M01-T03 glibc residual risk](#m01-t03-glibc-residual-risk) | [Runtime advisory scope](ARCHITECTURE.md#m01-t03-runtime-advisory-scope) |
| Approved | [M01-T06 synthetic glibc residual risks](#m01-t06-synthetic-glibc-residual-risks) | [Milestone verification](STATUS.md#security-findings) |
| Pending | Implementation details, validation and remaining data flows. | [Architecture](ARCHITECTURE.md#pending-decisions) |
| Pending | Remaining permitted fields and sanitisation rules. | [Privacy](PRIVACY.md) |
| Pending | Open-source licence selection requires explicit user approval. | Phase 0 follow-up |

## Development phase structure

**Approved.** On 11 December 2026, the project owner explicitly approved the [Phase 0–4 development roadmap](ROADMAP.md#approved-development-phases). Phase 0 covers documentation-only requirements, design, technology selection, architecture and implementation planning. Phase 1 starts after explicit Phase 0 closure and development approval and includes continuous automated testing. Phase 2 covers comprehensive release-readiness validation. Phase 3 covers production deployment and MVP launch, and Phase 4 covers user feedback, product enhancements and monetisation.

Existing approvals for product requirements, design, architecture and privacy apply. Routine implementation details within those approvals proceed under the Phase 1 development approval.

## Phase 0 financial account and UI/UX decisions

Decisions 01.1–01.6 and 02.1–02.5 were recorded on 7 December 2026. Decision 02.6 records the user's approval on 8 December 2026, using the refined Google Stitch export for exact values. The linked requirements hold the approved details and identify any remaining questions.

| Decision | Status | Requirements |
| --- | --- | --- |
| 01.1 | Approved | [Financial account scope](requirements/accounts.md#011-financial-account-scope) |
| 01.2 | Approved | [Account information](requirements/accounts.md#012-account-information) |
| 01.3 | Approved | [Balance calculation and transfers](requirements/accounts.md#013-balance-calculation-and-transfers) |
| 01.4 | Approved | [Account lifecycle](requirements/accounts.md#014-account-lifecycle) |
| 01.5 | Approved | [Credit card billing](requirements/accounts.md#015-credit-card-billing). See also the [approved payment allocation and billing rules in 03.6.6](requirements/reconciliation.md#0366-credit-card-payment-allocation-and-billing-edge-cases). |
| 01.6 | Approved | [Account overview](requirements/accounts.md#016-account-overview) |
| 02.1 | Approved | [Visual direction](requirements/ui-ux.md#021-visual-direction) |
| 02.2 | Approved | [Typography](requirements/ui-ux.md#022-typography) |
| 02.3 | Approved | [Platform and navigation](requirements/ui-ux.md#023-platform-and-navigation) |
| 02.4 | Approved | [Appearance and theme](requirements/ui-ux.md#024-appearance-and-theme) |
| 02.5 | Approved | [Design system and component styling](requirements/ui-ux.md#025-design-system-and-component-styling) |
| 02.6 | Approved | [Refined design tokens and component specifications](requirements/ui-ux.md#026-refined-design-tokens-and-component-specifications). See the [authoritative specification](../DESIGN.md#approved-specifications) and [Stitch reference discrepancies](../DESIGN.md#stitch-reference-discrepancies). |
| Screen designs and tablet adaptation | Approved | [Decision 10](#decision-10--screen-designs). [Browser and production accessibility verification](../DESIGN.md#pending-verification) remain pending. |

## Phase 0 transaction decisions

| Decision | Status | Source and requirements |
| --- | --- | --- |
| 03.1 Transaction Management and Transaction Types | Approved | The user explicitly approved the transaction types, management, financial calculation and category requirements on 9 December 2026. See [requirements and acceptance criteria](requirements/transactions.md#031-transaction-management-and-transaction-types). |
| 03.2 Transaction Fields and Validation | Approved | The user approved Decision 03.2 on 9 December 2026, including the previously approved category-derived transaction type requirements. See [requirements and acceptance criteria](requirements/transactions.md#032-transaction-fields-and-validation) and [transaction privacy restrictions](PRIVACY.md#transaction-privacy-restrictions). |
| 03.3 Categories and Subcategories | Approved | The user approved this decision on 9 December 2026. See [requirements, default categories and acceptance criteria](requirements/categories.md#033-categories-and-subcategories). |
| 03.4 Transaction Entry Experience | Approved | The user approved the functional interaction requirements on 9 December 2026. See [requirements and acceptance criteria](requirements/transactions.md#034-transaction-entry-experience). Decision 10.4 approves the screen designs. Technical architecture remains pending. |
| 03.5 Transaction History, Search and Filtering | Approved | The user approved the functional requirements on 9 December 2026. See [requirements and acceptance criteria](requirements/transactions.md#035-transaction-history-search-and-filtering). Decision 10.4 approves the screen designs. Technical implementation remains pending. |
| 03.6 Refund, Transfer and Reconciliation Edge Cases | Approved | The project owner explicitly approved all six subdecisions on 9 December 2026. See [requirements and acceptance criteria](requirements/reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases). |
| 03.6.1 Refund Handling and Reporting | Approved | Project owner approval on 9 December 2026. See [refund handling and reporting](requirements/reconciliation.md#0361-refund-handling-and-reporting). |
| 03.6.2 Refund Editing and Deletion | Approved | Project owner approval on 9 December 2026. See [refund editing and deletion](requirements/reconciliation.md#0362-refund-editing-and-deletion). |
| 03.6.3 Transfer Edge Cases and Charges | Approved | Project owner approval on 9 December 2026. See [transfer edge cases and charges](requirements/reconciliation.md#0363-transfer-edge-cases-and-charges). |
| 03.6.4 Transfer Editing and Deletion | Approved | Project owner approval on 9 December 2026. See [transfer editing and deletion](requirements/reconciliation.md#0364-transfer-editing-and-deletion). |
| 03.6.5 Balance Reconciliation and Adjustments | Approved | Project owner approval on 9 December 2026. See [balance reconciliation and adjustments](requirements/reconciliation.md#0365-balance-reconciliation-and-adjustments). |
| 03.6.6 Credit Card Payment Allocation and Billing Edge Cases | Approved | Project owner approval on 9 December 2026. See [credit card payment allocation and billing edge cases](requirements/reconciliation.md#0366-credit-card-payment-allocation-and-billing-edge-cases). |
| 03.7 Recurring Transactions | Approved | The project owner explicitly approved all six subdecisions on 9 December 2026. See [requirements and acceptance criteria](requirements/recurring-transactions.md#037-recurring-transactions). |
| 03.7.1 Recurring Transaction Behaviour | Approved | Project owner approval on 9 December 2026. See [recurring transaction behaviour](requirements/recurring-transactions.md#0371-recurring-transaction-behaviour). |
| 03.7.2 Supported Transaction Types and Fields | Approved | Project owner approval on 9 December 2026. See [supported transaction types and fields](requirements/recurring-transactions.md#0372-supported-transaction-types-and-fields). |
| 03.7.3 Frequency and Scheduling Rules | Approved | Project owner approval on 9 December 2026. See [frequency and scheduling rules](requirements/recurring-transactions.md#0373-frequency-and-scheduling-rules). |
| 03.7.4 Execution and Missed Occurrences | Approved | Project owner approval on 9 December 2026. See [execution and missed occurrences](requirements/recurring-transactions.md#0374-execution-and-missed-occurrences). |
| 03.7.5 Editing, Pausing and Deletion | Approved | Project owner approval on 9 December 2026. See [editing, pausing and deletion](requirements/recurring-transactions.md#0375-editing-pausing-and-deletion). |
| 03.7.6 Notifications and Recurring Transaction Overview | Approved | Project owner approval on 9 December 2026. See [notifications and recurring transaction overview](requirements/recurring-transactions.md#0376-notifications-and-recurring-transaction-overview). |
| 03.8 Statement Imports and Duplicate Detection | Approved | The project owner explicitly approved all eight subdecisions on 10 December 2026. See [Statement Imports and Duplicate Detection](requirements/statement-imports.md#038-statement-imports-and-duplicate-detection). |
| 03.8.1 Import Scope and Supported Formats | Approved | Project owner approval on 10 December 2026. See [Import Scope and Supported Formats](requirements/statement-imports.md#0381-import-scope-and-supported-formats). |
| 03.8.2 Statement Processing and Privacy | Approved | Project owner approval on 10 December 2026. See [Statement Processing and Privacy](requirements/statement-imports.md#0382-statement-processing-and-privacy). |
| 03.8.3 Transaction Extraction and Normalisation | Approved | Project owner approval on 10 December 2026. See [Transaction Extraction and Normalisation](requirements/statement-imports.md#0383-transaction-extraction-and-normalisation). |
| 03.8.4 Categorisation and Bulk Editing | Approved | Project owner approval on 10 December 2026. See [Categorisation and Bulk Editing](requirements/statement-imports.md#0384-categorisation-and-bulk-editing). |
| 03.8.5 Duplicate Detection Across Entry Sources | Approved | Project owner approval on 10 December 2026. See [Duplicate Detection Across Entry Sources](requirements/statement-imports.md#0385-duplicate-detection-across-entry-sources). |
| 03.8.6 Transfer, Refund and Recurring Transaction Matching | Approved | Project owner approval on 10 December 2026. See [Transfer, Refund and Recurring Transaction Matching](requirements/statement-imports.md#0386-transfer-refund-and-recurring-transaction-matching). |
| 03.8.7 Import Review, Validation and Confirmation | Approved | Project owner approval on 10 December 2026. See [Import Review, Validation and Confirmation](requirements/statement-imports.md#0387-import-review-validation-and-confirmation). |
| 03.8.8 Import History, Failure Recovery and Rollback | Approved | Project owner approval on 10 December 2026. See [Import History, Failure Recovery and Rollback](requirements/statement-imports.md#0388-import-history-failure-recovery-and-rollback). |
| 03.R.01 Transfer Reversals Involving Archived Accounts | Approved | The project owner explicitly approved this clarification. See [transfer editing and deletion](requirements/reconciliation.md#0364-transfer-editing-and-deletion). |
| 03.R.02 Credit Card Refund Allocation Across Statements | Approved | The project owner explicitly approved this clarification. See [credit card refund allocation](requirements/reconciliation.md#credit-card-refund-allocation). |
| 03.R.03 Available Credit Presentation After Overpayment | Approved | The project owner explicitly approved this clarification. See [credit card metrics and presentation](requirements/reconciliation.md#credit-card-metrics-and-presentation). |
| 03.R.04 Recurring Transaction Source Filter | Approved | The project owner explicitly approved this clarification. See [entry source classification](requirements/transactions.md#entry-source-classification). |
| 03.R.05 Default Next Recurring Occurrence | Approved | The project owner explicitly approved this clarification. See [frequency and scheduling rules](requirements/recurring-transactions.md#0373-frequency-and-scheduling-rules). |
| 03.R.06 Failed Occurrences in Projected Totals | Approved | The project owner explicitly approved this clarification. See [actual and expected totals](requirements/recurring-transactions.md#actual-and-expected-totals). |
| 03.R.07 Financial Timezone and Timezone Changes | Approved | The project owner explicitly approved this clarification. See [financial timezone](requirements/recurring-transactions.md#financial-timezone). |
| 03.R.08 Occurrence Status After Transaction Deletion | Approved | The project owner explicitly approved this clarification. See [Record Deleted and manual recovery](requirements/recurring-transactions.md#record-deleted-and-manual-recovery). |
| 03.R.09 Description Sanitisation Verification | Approved | The project owner explicitly approved this clarification. See [financial text validation](PRIVACY.md#financial-text-validation). |
| 03.R.10 Cross-Batch Rollback Dependencies | Approved | The project owner explicitly approved this clarification. See [cross-batch rollback and dependency resolution](requirements/statement-imports.md#cross-batch-rollback-and-dependency-resolution). |
| 03.R.11 Signed Credit Card Balance Reconciliation | Approved | The project owner explicitly approved signed reconciliation, completing the Decision 03 functional clarifications. See [signed credit card balance reconciliation](requirements/reconciliation.md#signed-credit-card-balance-reconciliation). |
| Decision 03 final closure and deferral of remaining refinements | Approved | The project owner closed the primary requirements and closure review. The documentation was merged into `main` in [PR #8](https://github.com/delhiganeshv/finventory/pull/8). The [deferred refinements](REQUIREMENTS.md#deferred-decision-03-product-refinements) still require human approval before implementation. |
| Remaining Decision 03 product refinements | Deferred — Pending Approval | See [original questions and resolution stages](REQUIREMENTS.md#deferred-decision-03-product-refinements). |
| Decision 03 technical design | Pending | See [deferred technical design](REQUIREMENTS.md#deferred-decision-03-technical-design). |
| Revised requirements discussion workflow | Approved | The project owner approved the [requirements discussion principles](../AGENTS.md#requirements-discussions). |

## Phase 0 dashboard and reporting decisions

The project owner approved the discussion scope and explicitly approved all three Decision 04 functional decisions. The functional approvals were recorded on 10 December 2026. Decision 04 product discussions and closure are complete. The documentation was merged into `main` in [PR #9](https://github.com/delhiganeshv/finventory/pull/9). Budget management remains a separate decision.

| Decision | Status | Requirements and acceptance criteria |
| --- | --- | --- |
| 04.1 — Dashboard Content and Financial Overview | Approved | [Dashboard Content and Financial Overview](requirements/dashboard-reporting.md#041-dashboard-content-and-financial-overview) |
| 04.2 — Income and Expense Reporting, Category Breakdowns and Trends | Approved | [Income and Expense Reporting](requirements/dashboard-reporting.md#042-income-and-expense-reporting) |
| 04.3 — Reporting Periods, Filters and Transaction Drill-down | Approved | [Reporting Periods, Filters and Transaction Drill-down](requirements/dashboard-reporting.md#043-reporting-periods-filters-and-transaction-drill-down) |
| Decision 04 product refinements | Approved | [Future enhancements outside the MVP](requirements/dashboard-reporting.md#future-reporting-enhancements) under Decision 10.5.1 |

## Phase 0 budget management decisions

On 10 December 2026, the project owner explicitly approved Decision 05.1 — Budget Types, Limits and Periods in the Decision 05.1 documentation brief.

| Decision | Status | Requirements and acceptance criteria |
| --- | --- | --- |
| 05.1 — Budget Types, Limits and Periods | Approved | [Monthly overall and expense category budgets, limits and renewal](requirements/budgets.md#051-budget-types-limits-and-periods) |
| 05.2 — Budget Utilisation and Financial Calculation Rules | Approved | The project owner explicitly approved the actual net expense basis, refund-date attribution, utilisation metrics, aggregation, recalculation and privacy in the Decision 05.2 documentation brief on 10 December 2026. See the [requirements and synthetic acceptance criteria](requirements/budgets.md#052-budget-utilisation-and-financial-calculation-rules). |
| 05.3 — Budget Monitoring, Alerts and Lifecycle | Approved | The project owner explicitly approved budget monitoring, Dashboard integration, fixed status thresholds, contextual warnings, lifecycle management and category dependencies in the Decision 05.3 documentation brief on 10 December 2026. See the [requirements and essential acceptance criteria](requirements/budgets.md#053-budget-monitoring-alerts-and-lifecycle). |

Decision 05 — Budget Management is closed. All three functional decisions (05.1–05.3) have explicit project owner approval. The targeted closure review identified no material contradictions in financial integrity, security, privacy or core usability. The [deferred technical work](requirements/budgets.md#scope-and-deferred-work) remains open for its designated stages.

## Phase 0 user management decisions

On 10 December 2026, the project owner explicitly approved Decision 06.1 — Authentication and Session Management in the Decision 06.1 documentation brief. The approval covers email and password authentication, verification and policy acceptance, minimal data collection, password policy and recovery, session management, and financial data security and privacy.

| Decision | Status | Requirements and acceptance criteria |
| --- | --- | --- |
| 06.1 — Authentication and Session Management | Approved | [User management requirements and essential acceptance criteria](requirements/user-management.md#061-authentication-and-session-management) and [authentication and session privacy](PRIVACY.md#authentication-and-session-privacy) |
| 06.2 — User Onboarding | Approved | The project owner explicitly approved the onboarding flow, workspace defaults, dismissible welcome guidance, provisioning integrity and privacy in the Decision 06.2 documentation brief on 10 December 2026. See the [onboarding requirements and essential acceptance criteria](requirements/user-management.md#062-user-onboarding) and [Cash account rules](requirements/accounts.md#default-cash-account-initialisation-and-correction). |
| 06.3 — User Settings | Approved | The project owner explicitly approved Settings organisation, email and password management, appearance, financial preferences, data and privacy controls, and preference persistence and synchronisation in the Decision 06.3 documentation brief on 10 December 2026. See the [Settings requirements and essential acceptance criteria](requirements/user-management.md#063-user-settings) and [Settings privacy policy](PRIVACY.md#settings-privacy). |

Decision 06 — Authentication, Onboarding and User Settings is closed. All three decisions (06.1–06.3) have explicit project owner approval and documented essential acceptance criteria. The targeted review found no material contradictions requiring human approval in authentication and session handling, provisioning and privacy, financial conventions and date rules, or core usability. [Decision 10.2](#decision-102--authentication-and-onboarding) records the authentication and onboarding screen approval. Decision 10.8 approves the Settings designs. Technical choices remain open. See [Decision 07](#phase-0-data-management-decisions) for data management.

## Phase 0 data management decisions

On 11 December 2026, the project owner explicitly approved Decision 07.1 — Data Export in the Decision 07.1 documentation brief. The approval covers complete ZIP exports, filtered transaction CSVs, and the privacy, security, integrity and usability requirements for both.

| Decision | Status | Requirements and acceptance criteria |
| --- | --- | --- |
| 07.1 — Data Export | Approved | [Data export requirements and essential acceptance criteria](requirements/data-management.md#071-data-export) and [export privacy policy](PRIVACY.md#data-export-privacy) |
| 07.2 — Data Deletion | Approved | The project owner explicitly approved individual record deletion, permanent user account deletion, and the security and recovery requirements in the Decision 07.2 documentation brief on 11 December 2026. See the [requirements and synthetic acceptance criteria](requirements/data-management.md#072-data-deletion) and [deletion privacy policy](PRIVACY.md#data-deletion-privacy). |
| 07.3 — Backup and Retention | Approved | The project owner explicitly approved daily disaster recovery backups, the 30-day retention maximum and deletion-aware restoration safeguards in the Decision 07.3 documentation brief on 11 December 2026. See the [requirements and synthetic acceptance criteria](requirements/data-management.md#073-backup-and-retention) and [backup privacy policy](PRIVACY.md#backup-and-retention-privacy). |

Decision 07 — Data Management is complete. The project owner explicitly approved Decisions 07.1–07.3, and each decision has essential acceptance criteria. The targeted consistency review found no material contradictions in financial integrity, privacy, security or restoration. Active-system deletion and export exclusions apply independently of backup expiry. Restored systems reapply deletions, validate financial relationships and balances, invalidate restored sessions and verify user isolation before reopening access. Decision 10.8 approves the data management designs. Decision 11.11 approves the architecture. Recovery target feasibility still requires measurement.

## Decision 08 — MVP Scope Consolidation

On 11 December 2026, the project owner explicitly approved Decisions 08.1–08.6 in the Decision 08 documentation brief.

| Decision | Status | Approved outcome |
| --- | --- | --- |
| 08.1 — Target users | Approved | Serve personal expense trackers through individual workspaces with common workflows across the [approved user segments](PRODUCT.md#target-users). |
| 08.2 — Primary use cases | Approved | Cover personal tracking, account management, analysis, budgeting, recurring transactions, on-device imports and data control as defined in [MVP scope](PRODUCT.md#mvp-scope). |
| 08.3 — Essential MVP requirements | Approved | Retain all previously approved Essential requirements from Decisions 01–07. The [feature modules](REQUIREMENTS.md#feature-requirements) remain authoritative for requirements and acceptance criteria. This consolidation closes Decision 08 with existing feature approvals intact. |
| 08.4 — Market and release boundaries | Approved | Apply the [approved release boundaries](PRODUCT.md#release-boundaries) for market, financial conventions, devices, privacy, workspaces, price and operating costs. |
| 08.5 — Deferred and future functionality | Approved | Preserve existing deferrals and their resolution stages, expand statement layout support incrementally and apply the approval and privacy evaluation requirements in [deferred and future scope](PRODUCT.md#deferred-and-future-scope). |
| 08.6 — MVP success criteria | Approved | Apply the [MVP success criteria](PRODUCT.md#mvp-success-criteria) and defer quantitative growth, retention and revenue targets to Phase 4. |

## Decision 09 — Screen Inventory and Navigation Planning

On 11 December 2026, the project owner explicitly approved Decisions 09.1–09.6 in the Decision 09 documentation brief. The existing feature requirements apply and Decision 10 records the separate screen approvals.

| Decision | Status | Approved outcome |
| --- | --- | --- |
| 09.1 — Navigation structure | Approved | [Mobile, desktop and tablet navigation hierarchy](../DESIGN.md#navigation-hierarchy) |
| 09.2 — Essential screen inventory | Approved | [Essential screens and views for each product area](../DESIGN.md#essential-screen-inventory) |
| 09.3 — Contextual workflows | Approved | [Parent destinations, responsive forms and data management entry points](../DESIGN.md#contextual-workflows) |
| 09.4 — Essential user journeys | Approved | [Navigation flows preserving approved feature entry points](../DESIGN.md#essential-user-journeys) |
| 09.5 — Shared application states | Approved | [Consistent states, appearance and privacy constraints](../DESIGN.md#shared-application-states) |
| 09.6 — Google Stitch design sequence | Approved | [Eight design batches and their coverage](../DESIGN.md#google-stitch-design-sequence) |

## Decision 10 — Screen Designs

**Approved by the project owner on 14 December 2026.** Screen design planning is complete. The [eight approved batches](../DESIGN.md#google-stitch-design-sequence) include tablet and appearance adaptations. The [reporting refinements](#decision-1051--final-reporting-refinements) and [import refinements](#decision-1071--final-import-workflow-refinements) remain in force. [Verification](../DESIGN.md#pending-verification) and deferred decisions remain open. Technical architecture planning is next. Phase 0 remains documentation-only.

## Decision 10.1 — Application Shell, Navigation and Dashboard

**Approved by the project owner on 11 December 2026.** The Decision 10.1 documentation brief approves Batch 1 using the regenerated Google Stitch export. The approval covers light and dark mobile and desktop Dashboards, tablet adaptation, the mobile More menu, both desktop sidebar states, the empty Dashboard, and representative loading, recoverable error, offline and session expiry states. See the [archived references](../DESIGN.md#batch-1--application-shell-navigation-and-dashboard) and [mandatory implementation considerations](../DESIGN.md#batch-1-implementation-considerations).

Phase 0 remains documentation-only. Approved functional requirements, privacy policies and design specifications govern implementation. Browser-rendered accessibility, responsiveness and interaction testing remain pending.

## Decision 10.2 — Authentication and Onboarding

**Approved by the project owner on 11 December 2026.** The approval covers the Batch 2 Google Stitch screen references for login, registration, email verification, password recovery and reset, automatic workspace provisioning and failure recovery, optional dismissible welcome guidance, and authentication, validation and security states. It includes mobile and desktop layouts, tablet adaptation, and light and dark appearance guidance. See the [archived references](../DESIGN.md#batch-2--authentication-and-onboarding) and [mandatory implementation considerations](../DESIGN.md#batch-2-implementation-considerations).

[Decisions 06.1 and 06.2 and the applicable privacy policies](requirements/user-management.md#102-authentication-and-onboarding-screen-design) continue to govern implementation. Phase 0 remains documentation-only. Browser-rendered accessibility, responsiveness, interaction and authentication security testing remain pending.

## Decision 10.3 — Accounts and Credit Card Management

**Approved by the project owner on 11 December 2026.** The approval covers Batch 3 account overview, details, creation, editing, archival, restoration and lifecycle states, plus credit card metrics, billing, statement history, confirmation, discrepancies, repayment, reconciliation and edge cases. It includes responsive and appearance adaptation guidance. See the [archived references](../DESIGN.md#batch-3--accounts-and-credit-card-management) and [mandatory implementation considerations](../DESIGN.md#batch-3-implementation-considerations).

The [approved account requirements](requirements/accounts.md#approved-financial-account-requirements), [reconciliation and allocation rules](requirements/reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases) and [privacy policy](PRIVACY.md) govern implementation. Phase 0 remains documentation-only. Browser-rendered accessibility, responsiveness, interaction and financial integrity testing remain pending.

## Decision 10.4 — Transactions and Categories

**Approved by the project owner on 14 December 2026.** Batch 4 covers unified Income and Expense entry, category selection and inline creation, history with search, filters, sorting and pagination, transaction details, editing and duplication, transfers with linked charges and reversals, refunds and linked expenses, category and subcategory management, colour and icon selection, validation, confirmations and dependency states. Approval includes responsive and appearance guidance. See the [archived designs](../DESIGN.md#batch-4--transactions-and-categories) and [mandatory implementation considerations](../DESIGN.md#batch-4-implementation-considerations).

Existing [transaction](requirements/transactions.md), [category](requirements/categories.md), [reconciliation](requirements/reconciliation.md) and [privacy](PRIVACY.md) requirements govern implementation. All deferred product and technical decisions retain their designated resolution stages. Phase 0 remains documentation-only. Browser-rendered accessibility, responsiveness, interaction and financial integrity testing remain pending.

## Decision 10.5 — Budgets and Reports

**Approved by the project owner on 14 December 2026.** Batch 5 covers overall and category budgets, creation, editing, historical periods, renewal, resumption, deletion, utilisation and calculation edge cases, contributing transactions, income and expense reports, expandable category breakdowns, trends, filters, report drill-down, application states and responsive and appearance guidance. See the [corrected references](../DESIGN.md#batch-5--budgets-and-reports) and [implementation considerations](../DESIGN.md#batch-5-implementation-considerations).

Phase 0 remains documentation-only. Browser-rendered accessibility, responsiveness, interaction and financial integrity testing remain pending.

## Decision 10.5.1 — Final Reporting Refinements

**Approved by the project owner on 14 December 2026.** Dashboard customisation, advanced reporting filters, previous-period comparisons, merchant analytics, saved reports, configurable chart grouping and scheduled reports are [future enhancements outside the MVP](requirements/dashboard-reporting.md#future-reporting-enhancements). All approved MVP reporting features remain in scope.

The Decision 03 refinement for [recurring projections across reporting periods](requirements/recurring-transactions.md#cross-period-recurring-projections) is resolved and approved. Actuals follow saved transaction dates. Expected amounts follow scheduled periods and use the recorded amount once fulfilled. Only eligible unresolved occurrences scheduled in the selected period contribute to remaining expected amounts. Earlier unresolved occurrences stay accessible through Needs Attention. Other deferred decisions retain their resolution stages.

## Decision 10.6 — Recurring Transactions

**Approved by the project owner on 14 December 2026.** Batch 6 covers the recurring overview, Needs Attention, upcoming occurrences, rule management, creation, editing, schedule previews, details and lifecycle actions. Approval includes confirmation, failure recovery, duplicate resolution, Occurrence History, Record Again, expected and remaining expected projections, in-app reminder preferences, application states and responsive and appearance guidance. See the [archived designs](../DESIGN.md#batch-6--recurring-transactions) and [implementation considerations](../DESIGN.md#batch-6-implementation-considerations).

[Decision 03.7](requirements/recurring-transactions.md#037-recurring-transactions), [Decision 10.5.1](#decision-1051--final-reporting-refinements) and [recurring privacy requirements](PRIVACY.md#recurring-transactions-and-notifications) remain in force. Retained occurrence fields remain deferred to privacy and data design. See [Decision 11.9](#decision-119--recurring-transaction-execution) for scheduling, execution and notification deduplication. Phase 0 remains documentation-only. Browser-rendered accessibility, responsiveness, interaction, scheduling and financial integrity testing remain pending.

## Decision 10.7 — Statement Imports and Duplicate Detection

**Approved by the project owner on 14 December 2026.** Batch 7 covers setup and on-device processing, protected statements, column mapping and extraction, sanitisation, privacy validation, review, categorisation, bulk editing and duplicate resolution. Approval includes transfer, refund and recurring matching, financial impact and confirmation, completion and failure recovery, Import History, dependency-aware rollback, independent history deletion, categorisation rules and responsive and appearance guidance. See the [corrected archive](../DESIGN.md#batch-7--statement-imports-and-duplicate-detection) and [implementation considerations](../DESIGN.md#batch-7-implementation-considerations).

[Decision 03.8](requirements/statement-imports.md#038-statement-imports-and-duplicate-detection) and the [privacy policy](PRIVACY.md#statement-import-privacy) remain in force. Phase 0 remains documentation-only. Browser-rendered accessibility, responsiveness, functional behaviour, financial integrity and parser security testing remain pending.

## Decision 10.7.1 — Final Import Workflow Refinements

**Approved by the project owner on 14 December 2026.** The [workflow refinements](requirements/statement-imports.md#final-import-workflow-refinements) require explicit one-to-one selection for competing matches, review of unknown credits before classification, explicit classification or exclusion for untracked transfer accounts and confirmation of one logical transfer date when dates differ.

Count non-transaction rows separately during temporary extraction. Count skips as excluded candidates. Separate extracted candidates from new financial records, counting each logical transfer once and each linked charge separately. Failed batches commit zero new records and require no permanent history entry. Removing a matching association marks its batch Partially Modified. All [remaining Decision 03 refinements](REQUIREMENTS.md#deferred-decision-03-product-refinements) retain their resolution stages.

## Decision 10.8 — Settings and Data Management

**Approved by the project owner on 14 December 2026.** Batch 8 covers the Settings overview, account and email verification, passwords and sessions, appearance and financial preferences, timezone selection, Data & Privacy, complete ZIP and filtered CSV exports, permanent user account deletion, processing, recovery, completion, backup retention disclosure and responsive and appearance guidance. See the [archived designs](../DESIGN.md#batch-8--settings-and-data-management) and [implementation considerations](../DESIGN.md#batch-8-implementation-considerations).

[Decision 06.3](requirements/user-management.md#063-user-settings), [Decisions 07.1–07.3](requirements/data-management.md) and the [privacy policy](PRIVACY.md) remain in force. Browser-rendered accessibility, responsiveness, functional behaviour, financial integrity, privacy and security testing remain pending.

## Decision 11.1 — Frontend Framework and PWA Architecture

**Approved by the project owner on 15 December 2026.** Use Vue 3 with [strict TypeScript](#decision-111a1--typescript-adoption), Vite and customised Bootstrap SCSS for a client-rendered, online-first, installable PWA. The [approved architecture](ARCHITECTURE.md#frontend-and-pwa-architecture) defines the tooling, state management, caching boundaries and deferred selections. Preserve the framework-independent [design system and all eight Google Stitch batches](../DESIGN.md), approved requirements and [privacy policies](PRIVACY.md).

**Amended by [Decision 12.2](#decision-122--repository-structure-application-initialisation-and-database-migration-sequencing).** The project owner replaced the original feature-based frontend organisation with a layer-based Vue application.

## Decision 11.1.A1 — TypeScript Adoption

**Approved explicitly by the project owner on 15 December 2026.** Before frontend initialisation, replace JavaScript with TypeScript in strict mode as the primary frontend development language. This amendment affects four decisions.

- [11.1](#decision-111--frontend-framework-and-pwa-architecture) adopts the [TypeScript implementation standards](ARCHITECTURE.md#application-structure-and-quality) within the existing Vue 3 layers.
- [11.12](#decision-1112--testing-and-development-workflows) requires ESLint with typescript-eslint and TypeScript and Vue template checks in [CI](ARCHITECTURE.md#mandatory-ci-checks).
- [12.2](#decision-122--repository-structure-application-initialisation-and-database-migration-sequencing) updates the [client structure](IMPLEMENTATION.md#client-organisation) and [M01 initialisation](IMPLEMENTATION.md#m01-application-initialisation).
- [12.4](#decision-124--quality-gates-codex-workflow-context-management-and-competition-evidence) makes `vue-tsc --noEmit` a mandatory [frontend quality check](IMPLEMENTATION.md#quality-gates).

All other approved technologies and decisions remain in force, including runtime validation, automated testing, financial integrity and privacy safeguards.

## Decision 11.1.A2 — No Inline JavaScript

**Approved explicitly by the project owner on 19 December 2026** in the M02-T02 implementation instructions. Apply the strict [no-inline-JavaScript coding standard](ARCHITECTURE.md#no-inline-javascript) across the codebase, including application templates and test fixtures, without exceptions. Use typed script sections, named handlers, computed properties, declarative bindings and local external standalone HTML scripts. Preserve the existing Content Security Policy and prohibit JavaScript `unsafe-inline`. Archived Google Stitch references are non-executable design artifacts whose prohibited patterns must never be copied into application templates.

Audit existing templates, correct violations and enforce the standard using existing ESLint rules and practical automated static checks in the [quality gates](IMPLEMENTATION.md#quality-gates). Prohibit suppression comments and bypass mechanisms. This amendment governs implementation conventions and preserves the approved frontend stack and product requirements.

## Decision 11.2 — Backend Architecture

**Approved by the project owner on 15 December 2026.** Use a Spring Boot modular monolith with Java 25 LTS and PostgreSQL. Route all financial operations through the REST API while preserving [on-device statement processing](PRIVACY.md#statement-import-privacy). See the [approved backend stack and responsibilities](ARCHITECTURE.md#backend-architecture) and [pending technical decisions](ARCHITECTURE.md#pending-decisions).

**Amended by [Decision 12.2](#decision-122--repository-structure-application-initialisation-and-database-migration-sequencing).** The project owner replaced the original package-by-feature backend organisation with packages by layer in a single Maven module.

## Decision 11.3 — Database and Data Access

**Approved by the project owner on 15 December 2026.** Start with Neon Free for managed PostgreSQL and use the [approved data access stack and safeguards](ARCHITECTURE.md#database-and-data-access). [Decision 11.11](#decision-1111--export-deletion-backup-and-recovery) addresses the backup gap at the design level.

## Hobby-project planning principle

**Approved by the project owner on 15 December 2026.** Apply the [initial operating model](PRODUCT.md#initial-operating-model) to remaining architecture decisions. Require actual usage to justify paid infrastructure, scaling and performance optimisations. Follow the [architecture guidance](../AGENTS.md#architecture-and-development) without weakening approved safeguards.

## Decision 11.4 — Authentication and Authorisation

**Approved by the project owner on 15 December 2026.** Use application-managed email and password authentication with Spring Security, PostgreSQL-backed sessions and server-side ownership checks. Apply the [authentication architecture](ARCHITECTURE.md#authentication-and-authorisation), [user management requirements and acceptance criteria](requirements/user-management.md#061-authentication-and-session-management) and [privacy safeguards](PRIVACY.md#authentication-and-session-privacy).

## Decision 11.5 — Hosting and Deployment

**Approved by the project owner on 15 December 2026.** Prefer Oracle Cloud Infrastructure (OCI) Always Free for the combined Vue and Spring Boot deployment, with Render Free as a conditional fallback. Use Neon Free for PostgreSQL, Brevo Free for transactional email and GitHub Actions for CI/CD. See the [deployment boundaries and provider limitations](ARCHITECTURE.md#hosting-and-deployment).

## Decision 11.6 — Data Model and Financial Integrity

**Approved by the project owner on 15 December 2026.** Use a normalised PostgreSQL model with a unified transaction table. Enforce ownership and financial integrity through database constraints, service validation and atomic writes serialised within each workspace. See the [logical entities, relationships and deletion rules](ARCHITECTURE.md#data-model-and-financial-integrity). Detailed physical schema definitions remain for Phase 1.

## Decision 11.7 — Financial Calculation Architecture

**Approved by the project owner on 15 December 2026.** Use exact decimal arithmetic and shared financial rules. The Spring Boot API supplies authoritative results using Java business logic and PostgreSQL aggregations. See the [calculation architecture](ARCHITECTURE.md#financial-calculation-architecture) and [synthetic acceptance criteria](requirements/transactions.md#calculation-acceptance-criteria).

## Decision 11.8 — Local Statement Processing and Sanitisation

**Approved by the project owner on 15 December 2026.** Process statements entirely on-device through explicit user approval. Revalidate approved submissions on the server and persist them atomically. See the [parser and persistence architecture](ARCHITECTURE.md#on-device-statement-processing), [import limits and acceptance criteria](requirements/statement-imports.md#processing-limits) and [financial text safeguards](PRIVACY.md#financial-text-validation).

## Decision 11.9 — Recurring Transaction Execution

**Approved by the project owner on 15 December 2026.** Use native Spring scheduling and PostgreSQL execution state for recurring transactions and recovery. Share the cycle with budget renewal, approved in-app reminders and authentication cleanup. See the [execution architecture](ARCHITECTURE.md#recurring-transaction-execution) and [recurring acceptance criteria](requirements/recurring-transactions.md#acceptance-criteria).

## Decision 11.10 — Security and Privacy Enforcement

**Approved by the project owner on 15 December 2026.** Apply defence in depth using the existing stack. Enforce the [security controls and release checks](ARCHITECTURE.md#security-and-privacy-enforcement), [operational logging restrictions](PRIVACY.md#operational-logging) and [AI-agent access boundaries](../AGENTS.md#ai-agent-access). Unresolved critical or high-severity security findings block releases to real users.

## Decision 11.11 — Export, Deletion, Backup and Recovery

**Approved by the project owner on 15 December 2026.** Generate authenticated exports in bounded memory. Use encrypted daily PostgreSQL backups and a separate deletion registry in private OCI Object Storage buckets. The [approved architecture](ARCHITECTURE.md#export-deletion-backup-and-recovery) resolves Decision 11.3’s design gap. Implementation and [recovery verification](requirements/data-management.md#essential-acceptance-criteria-for-backup-and-restoration) remain prerequisites for real-user deployment.

## Decision 11.12 — Testing and Development Workflows

**Approved by the project owner on 15 December 2026.** Use the [development tools, risk-based tests and mandatory CI checks](ARCHITECTURE.md#testing-and-development-workflows) and follow the [Codex implementation workflow](../AGENTS.md#codex-implementation-workflow). The [verification milestones](ROADMAP.md#development-and-release-verification) apply after explicit Phase 0 closure and development approval.

## Decision 11.13 — Operational Costs, Monitoring and Maintenance

**Approved by the project owner on 15 December 2026.** Maintain the ₹0 monthly infrastructure target and require explicit human approval for paid services or scaling. Follow the [operational architecture](ARCHITECTURE.md#operational-costs-monitoring-and-maintenance) and [cost, monitoring, maintenance and recovery procedures](OPERATIONS.md).

All thirteen technical architecture decisions (11.1–11.13) are approved. Operational compliance requires implementation and verification.

## Decision 12.1 — Implementation Sequence and Milestone Structure

**Approved by the project owner on 15 December 2026.** The project owner explicitly approved the [Phase 1 implementation plan](IMPLEMENTATION.md), including milestones M01–M12, the [five delivery groups](ROADMAP.md#phase-1-delivery-groups), dependencies and milestone completion rules. Deliver small, focused end-to-end increments in dependency order without fixed calendar deadlines. Test continuously, enforce security and privacy throughout and collect competition evidence from M01.

Phase 0 remains documentation-only. Existing human approval requirements remain in force. [Decision 12.6](#decision-126--phase-1-completion-criteria-phase-0-closure-and-development-approval) defines when closure and development authorisation take effect.

## Decision 12.2 — Repository Structure, Application Initialisation and Database Migration Sequencing

**Approved by the project owner on 15 December 2026.** Follow the [Phase 1 repository structure](IMPLEMENTATION.md#repository-structure), [M01 initialisation, development, deployment and CI/CD plan](IMPLEMENTATION.md#m01-application-initialisation) and [Flyway migration sequence](IMPLEMENTATION.md#database-migration-sequencing).

The project owner explicitly approved the layer-based organisation amendments to [Decision 11.1](#decision-111--frontend-framework-and-pwa-architecture) and [Decision 11.2](#decision-112--backend-architecture). All other architecture, technology, privacy and financial integrity decisions remain in force. Phase 0 remains documentation-only.

## Decision 12.3 — Shared Application Foundations, Financial Feature Dependencies and Stitch Integration

**Approved by the project owner on 15 December 2026.** The project owner explicitly approved the [shared foundations and financial dependencies](IMPLEMENTATION.md#shared-application-foundations), [Stitch integration and source precedence](IMPLEMENTATION.md#google-stitch-integration) and [deferred requirement checkpoints](IMPLEMENTATION.md#open-requirements-and-approvals). The checkpoints preserve existing human approval obligations. Phase 0 remains documentation-only.

## Decision 12.4 — Quality Gates, Codex Workflow, Context Management and Competition Evidence

**Approved by the project owner on 15 December 2026.** The project owner explicitly approved the [task, PR and milestone gates](IMPLEMENTATION.md#quality-gates), [Codex responsibilities, environments and context management](IMPLEMENTATION.md#codex-workflow), [progress tracking](IMPLEMENTATION.md#progress-tracking) and [competition evidence guidance](IMPLEMENTATION.md#competition-evidence). The project owner retains approval of material decisions, PR merges and production deployments. Phase 0 remains documentation-only.

## Decision 12.4.A1 — Simplified Development Workflow

**Explicitly approved by the project owner on 15 December 2026.** This amendment to [Decision 12.4](#decision-124--quality-gates-codex-workflow-context-management-and-competition-evidence) removes mandatory GitHub Issue creation for routine implementation tasks. Track [progress](IMPLEMENTATION.md#progress-tracking) through `docs/IMPLEMENTATION.md`, `docs/STATUS.md`, commits and pull requests. GitHub Issues are optional for significant bugs, technical blockers, future enhancements and user feedback. Do not introduce another project management tool.

Retain pre-milestone task decomposition, milestone and task identifiers, dedicated branches, pull requests and explicit project owner approval before merging. Automated tests, quality gates, competition evidence collection and all approved architecture, privacy and security policies remain in force.

## Decision 12.4.A2 — AI Subagents, Custom Skills, Independent Code Review and Context Management

**Approved.** The project owner explicitly approved this amendment on 15 December 2026. Use [six native roles and twelve Finventory skills](IMPLEMENTATION.md#delegation-and-skills), staged context, scoped handoffs and private evidence. Third-party skills are deferred until a demonstrated need, security and licence review, compatibility verification and explicit owner approval. Existing application tooling remains approved.

Require [fresh read-only cross-model review](IMPLEMENTATION.md#independent-review) of application candidates alongside the existing quality gates. [Merge this setup before M01-T01](IMPLEMENTATION.md#m01-t01-merge-dependency), then update and independently verify that branch before requesting merge approval.

## Decision 12.4.A3 — Bootstrap Quality Gates

**Approved** — The project owner explicitly approved this temporary amendment to [Decision 12.4](#decision-124--quality-gates-codex-workflow-context-management-and-competition-evidence) on 16 December 2026. GitHub Actions and the complete repository gates are scheduled for M01-T04. Only M01-T01, M01-T02 and M01-T03 may merge before then with CI checks deferred, and only if those checks have yet to be established.

Apply the [bootstrap quality gates](IMPLEMENTATION.md#bootstrap-quality-gates). All applicable local automated tests, linting, type checks, builds and security checks remain mandatory. Require independent code and security reviews under [Decision 12.4.A2](#decision-124a2--ai-subagents-custom-skills-independent-code-review-and-context-management), passing results for every existing and available remote check, human review and explicit project owner approval for each merge.

Never bypass or modify branch protection, waive a failed check or leave a security finding unresolved. The separate [M01-T01 development dependency risk acceptance](#m01-t01-development-dependency-risk) retains its exact scope and conditions. Architecture, privacy, security, financial integrity and deployment policies remain unchanged.

The exception expires automatically when M01-T04 begins. M01-T04 must establish the approved CI infrastructure and validate the cumulative implementation of M01-T01 through M01-T03. M01 can close only after all [mandatory milestone gates](IMPLEMENTATION.md#milestone-completion) pass.

## Decision 12.4.A4 — Cost-Optimised AI Model Allocation

**Approved** — The project owner explicitly approved this amendment to [Decision 12.4](#decision-124--quality-gates-codex-workflow-context-management-and-competition-evidence) on 16 December 2026. Use GPT-6.2 Sol for orchestration, implementation, testing and documentation. Use High reasoning for backend and database work because it carries authentication, authorisation, permissions, financial integrity and privacy risks. Reserve GPT-6.2 Astra with High reasoning for independent code and security reviews. GPT-6.3 Astra with High reasoning requires owner confirmation for exceptional blockers.

Under A4, M01-T02 used a task-specific preference for GPT-6.2 Sol with High reasoning in the primary session. The default primary preference was Medium. A4 required verification of model provenance, effort and access at runtime. Reviewer isolation and the merge gates under Decisions 12.4.A2 and 12.4.A3 continued to apply. [Decision 12.4.A5](#decision-124a5--ai-model-defaults-and-escalation) supersedes A4.

## Decision 12.4.A5 — AI Model Defaults and Escalation

**Approved** — The project owner approved this final amendment on 16 December 2026. Use the [role defaults, reviewer pairings and escalation rules](IMPLEMENTATION.md#model-preferences). All defaults use Medium reasoning at Standard speed. The owner approved GPT-6.2 Sol Medium as the primary session for continuing M01-T02 and authorised retaining the earlier GPT-6.2 Sol High edits.

Preserve Decisions 12.4.A2 and 12.4.A3, including reviewer independence and isolation, the bootstrap gates and explicit merge approval. Evaluate actual cost, quality and review findings over the next three tasks.

## Decision 12.4.A6 — Dependency Maintenance and PR Management

**Approved** — On 19 December 2026, the project owner explicitly approved this amendment during M01-T06 to reduce routine CI, AI usage and PR management overhead. Disable scheduled routine Dependabot version-update PRs. Retain the dependency graph, vulnerability alerts and security-update PRs, and keep automatic merging disabled. Consolidate routine upgrades into on-demand maintenance tasks and preserve the approved runtime and toolchain versions. Major technology upgrades require explicit owner approval.

Close unnecessary or superseded PRs promptly after checking their security relevance. Prefer one active development PR at a time, while permitting urgent security remediation in parallel. All existing CI, security, privacy, branch protection and owner merge approval requirements continue to apply. The owner specifically authorised closing routine PRs #34–38 after verification. See the [implementation workflow](IMPLEMENTATION.md#dependency-maintenance) and [maintenance schedule](OPERATIONS.md#maintenance-schedule). The approval does not cover unresolved container advisories or new dependency risk acceptances.

## Decision 12.5 — Infrastructure Provisioning Sequence and Operational Readiness

**Approved by the project owner on 15 December 2026.** The project owner explicitly approved [local-first provisioning, environment use, manual deployment authorisation and readiness criteria](IMPLEMENTATION.md#infrastructure-provisioning-sequence). Follow the [ownership and access rules](OPERATIONS.md#provisioning-and-access) and [recovery procedures](OPERATIONS.md#recovery-runbooks). Phase 0 remains documentation-only. Provisioning, verification and launch authorisation remain outstanding.

The [M01-T05 owner-approved deferral](#m01-t05-deferred-infrastructure-verification-and-fallback) supersedes the timing of authenticated OCI and Neon feasibility checks and limits the conditional Render fallback to synthetic use until a separate production decision.

## M01-T05 deferred infrastructure verification and fallback

**Approved —** On 18 December 2026, the project owner confirmed neither OCI nor Neon account existed and explicitly approved deferring account creation and regional verification until required. The owner also authorised documenting the [fallback strategy](OPERATIONS.md#regional-and-fallback-strategy) and completing M01-T05 by pull request. This amends Decision 12.5's M01 account/region checkpoint and clarifies Decision 11.5's conditional Render fallback.

- Continue local development and CI. Retain the approved OCI Always Free and Neon Free architecture and ₹0 operating target. Check eligibility, actual tenancy limits and regional availability as each dependency arises, and confirm the final home/project regions with the owner before registration or project creation.
- **Proposed —** Regional preference is OCI Mumbai, Hyderabad, then Singapore with Neon Singapore, subject to capacity, privacy compatibility and reassessment before choosing the immutable home region. No region selection has been finalised.
- Render Free is a conditional synthetic demonstration and testing fallback. Any production alternative requires a separate owner decision resolving privacy, resource, scheduled-processing and backup/recovery limitations. Paid services and automatic paid upgrades remain outside scope.
- Keep [provider and operational readiness checks](IMPLEMENTATION.md#infrastructure-provisioning-sequence), security, recovery and owner launch authorisation mandatory at their designated stages. The deferral does not establish successful account eligibility, capacity or deployment verification.

## Decision 12.6 — Phase 1 Completion Criteria, Phase 0 Closure and Development Approval

**Approved by the project owner on 15 December 2026.** The project owner explicitly approved the [Phase 1 completion criteria](IMPLEMENTATION.md#phase-1-completion-criteria), Phase 0 closure and [Phase 1 development authorisation](IMPLEMENTATION.md#development-authorisation). This completes Decision 12 planning (12.1–12.6).

Phase 0 remains documentation-only until the consolidated Decision 12 pull request merges into `main`. That merge closes Phase 0 and immediately authorises Phase 1 development without another approval cycle. No implementation may begin before the merge. The first activity afterwards is M01 — Repository initialisation, development environment and CI.

The approval preserves [deferred requirements and their checkpoints](IMPLEMENTATION.md#open-requirements-and-approvals), separate approval for PR merges and production deployment, and all [release prerequisites](ROADMAP.md#development-and-release-verification).

## M01-T01 development dependency risk

**Approved** — On 15 December 2026 the project owner explicitly accepted the residual risk of the five moderate npm findings below for M01-T01, based on the independent security review’s **Low** exposure assessment. This acceptance covers only these findings in the [client lockfile](../client/package-lock.json). All other security requirements and the separate merge and deployment approvals remain in force.

The five package findings trace to four distinct advisories. npm also reports packages that depend on the affected libraries.

| Locked package | Advisory or dependency path |
| --- | --- |
| `@vue/test-utils` 2.6.0 | Test dependency that brings in `js-beautify` |
| `js-beautify` 2.0.3 | Depends on `editorconfig` and `glob` |
| `editorconfig` 3.0.2 | Depends on the affected `minimatch` |
| `glob` 13.0.7 | [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c) (CVE-2026-137196) covers excessive expansion of ignore patterns. [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g) (CVE-2026-144291) covers incorrect handling of absolute ignore patterns. Also depends on the affected `minimatch`. |
| `minimatch` 10.2.6 under both `editorconfig` and `glob` | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) (CVE-2026-118764) covers excessive resource use during pattern processing. [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) (CVE-2026-140006) covers incorrect matching after escaping. |

**Exposure and remediation.** The tests use fixed, controlled synthetic inputs. The review found no path from browser input to the affected operations. The packages were absent from the production dependency tree and compiled client JavaScript. In isolated lockfile copies, a compatible `npm audit fix` left all five findings and npm’s suggested Vue Test Utils 2.4.11 downgrade left four.

**Conditions**

- Retain the existing compatible versions. Do not force upgrades, downgrade packages, override dependencies or suppress findings.
- Restrict the affected packages to development and testing, exclude them from production deployment and continue using controlled synthetic test inputs.
- Reassess when compatible security fixes become available, during [M01-T04 dependency scanning setup](IMPLEMENTATION.md#github-actions) and [before production release](IMPLEMENTATION.md#operational-readiness). Verify any fix with a clean installation, the dependency tree, both audits, tests and the production build.
- Reopen the assessment if dependency usage, input exposure or deployment boundaries change.

## M01-T03 glibc residual risk

**Approved.** On 17 December 2026, the project owner explicitly accepted the residual risk of [CVE-2026-121757](https://ubuntu.com/security/CVE-2026-121757) (CP949 conversion) and [CVE-2026-145112](https://ubuntu.com/security/CVE-2026-145112) (POSIX regular expression error handling) in [PR #31](https://github.com/delhiganeshv/finventory/pull/31). This covers six Medium findings per architecture across `libc-bin`, `libc6` and `locales` at `2.39-0ubuntu8.13`.

The approval applies only to synthetic local use of the packaged Compose configuration with these exact tested application image manifest digests.

| Architecture | Image manifest digest |
| --- | --- |
| AMD64 | `sha256:e5584e0fa410520b7afaca0fa6c3407f474f0c0e0135d5732446363be387d447` |
| ARM64 | `sha256:8917076fa424375b0e2289eeaa06722fa67711c7252ceee6c20a558ac2ad7eea` |

The [runtime assessment](ARCHITECTURE.md#m01-t03-runtime-advisory-scope) found no affected operation during the verified workload. glibc is active, and native calls to its conversion and regular expression functions leave residual uncertainty. The configured stable Noble repositories offered no compatible fix at the time of assessment. The accepted workload retains loopback-only host access, non-root execution, deny-by-default API access, synthetic inputs and a fixed Bash health command.

- Reassess when Canonical publishes a compatible Noble fix or either image digest changes. Verify a fix by rebuilding and rescanning both architectures and rerunning affected checks.
- Reassess if the shell or health command, native libraries, accepted inputs, locale or character encodings, TLS, network exposure or workload changes. Reassess before any real-user release or deployment.
- Keep both advisories visible in unfiltered scan results. Human review and explicit project owner merge approval remain separate requirements.

## M01-T04 synthetic PostgreSQL image remediation

**Approved.** On 17 December 2026 the project owner authorised remediating the synthetic PostgreSQL image in M01-T04, including a small derivative if a compatible patched upstream image was unavailable. The [first CI run](https://github.com/delhiganeshv/finventory/actions/runs/50108244187) reported one Critical and 30 High findings in the bundled gosu binary. Compose and Testcontainers use the same [derived image](../local/postgres/Dockerfile), retaining the upstream PostgreSQL entrypoint and replacing gosu with the same upstream source rebuilt against a patched Go standard library. The Trivy gate and full scan retention apply to the resulting image. This approval covers synthetic environments and does not change deployment or existing risk dispositions.

## M01-T04 synthetic CI glibc disposition

**Approved.** On 18 December 2026 the project owner accepted a separate, narrowly scoped risk disposition for [CVE-2026-121757](https://ubuntu.com/security/CVE-2026-121757) and [CVE-2026-145112](https://ubuntu.com/security/CVE-2026-145112) in glibc `2.39-0ubuntu8.13` (`libc-bin`, `libc6`, `locales`, six Medium rows). The [remediated hosted run](https://github.com/delhiganeshv/finventory/actions/runs/50109925485) scanned the AMD64 application image ID `sha256:1915e94138bc69f6396f5ea5e28cc8ed83829415fb0d348e28284cb30b885207`. Canonical still reports deferred fixes for Noble.

- Scope is the current synthetic CI workload and reproducible rebuilds using the same pinned base image, package versions, application source and runtime configuration. The packaged application starts Java directly, uses a fixed private health command, serves only the technical placeholder and generated assets, denies API access and uses synthetic local PostgreSQL without TLS.
- Keep all six rows visible in unfiltered reports. Reassess on changes to the image source or package versions, code, native libraries, shell or health commands, character encodings, accepted inputs, TLS, network exposure or workload. Reassess before real-user use; apply a compatible upstream fix when available. Follow the [runtime advisory scope](ARCHITECTURE.md#m01-t03-runtime-advisory-scope).
- The existing local-image disposition remains separate. This approval does not waive any failed CI check.

## M01-T04 native ARM64 synthetic builds

**Approved.** On 18 December 2026 the project owner approved AMD64 as the verified synthetic CI and development baseline while native ARM64 PostgreSQL builds remain blocked until the Alpine stable repository provides the patched BusyBox packages. A supplementary ARM64 scan found three High rows for [CVE-2026-124747](https://nvd.nist.gov/vuln/detail/CVE-2026-124747), six Medium rows for CVE-2026-38753 and CVE-2026-38755, and three Low rows for CVE-2025-60876 across BusyBox, busybox-binsh and ssl_client at version `1.38.0-r9`. Alpine's signed ARM64 stable package index still offered r9. The [PostgreSQL Dockerfile](../local/postgres/Dockerfile) requires r13 or later and fails the build if those fixed versions are unavailable. Full findings remain in the private evidence. No ARM64 risk is accepted or failed check waived. Rebuild, rescan and repeat relevant synthetic integration checks once the patched stable packages become available. Production platform selection and deployment remain separate.

## M01-T06 synthetic glibc residual risks

**Approved** — On 19 December 2026, following separate independent security assessment, the project owner explicitly approved the scoped synthetic residual risk of each of the following two advisories. The approvals cover the six Medium Trivy rows in `libc-bin`, `libc6` and `locales` at `2.39-0ubuntu8.13` in the AMD64 application image verified by [release run 50439512401](https://github.com/delhiganeshv/finventory/actions/runs/50439512401) (image ID `sha256:93eff0b6ce4cb5c58fb1c2005bd98f21efd47847f6af31c5f14f67600a6aefdd`) and the same package inventory, pinned base, application source and runtime configuration used for this synthetic workload. Canonical prioritises both as Medium, reports High CVSS scores of 7.0 and 7.4 respectively, and lists Noble as vulnerable with no published fix at the approval date.

| Advisory | Separately approved residual risk and exposure |
| --- | --- |
| [CVE-2026-146837](https://ubuntu.com/security/CVE-2026-146837) | **Approved** — Native locale message-catalog handling can cause process failure or possible code execution with attacker control of `LANG` and a crafted message catalog. The current workload has no demonstrated application-facing locale control or catalog upload; native catalog lookup and call reachability remain uncertain. |
| [CVE-2026-146838](https://ubuntu.com/security/CVE-2026-146838) | **Approved** — Incorrect buffer sizing during native CP1255/CP1258 wide-character conversion can cause memory corruption and process failure. The current workload has no demonstrated affected conversion route; native conversion calls and their inputs remain uncertain. |

Retain only the tested synthetic M01 workload with loopback-only published ports, direct Java startup as UID 10001, fixed private health command, deny-by-default API and synthetic data. Keep these advisories visible in unfiltered scans. Reassess if a compatible fix is published, the base or package inventory, workload, locale or encoding handling, native libraries, network exposure or deployment scope changes, and before real-user use. Apply compatible upstream remediation when available and verify with a rebuild, scan and affected tests. The earlier glibc dispositions retain their separate scope. The approvals do not waive failed checks or authorise merge or production deployment.

## M02-T01 public font assets

**Approved** — On 19 December 2026, the project owner explicitly approved a narrow exception to M02-T01's backend-change exclusion for public WOFF2 assets and the corresponding security tests. Extend the existing filename-constrained static asset allowlist to `.woff2` for GET and HEAD so the approved locally bundled Inter font can load in the packaged application. Retain the existing same-origin Content Security Policy and deny other unauthenticated resource access. This is solely the font-serving prerequisite for Decisions 02.2 and 02.6.

## Approved Git workflow

- Never commit or push changes directly to `main`.
- Create a dedicated branch for each task using one of these prefixes (`feature/`, `fix/`, `chore/`, `docs/`, `refactor/`).
- Submit all changes through pull requests targeting `main`.
- Never merge a pull request without explicit user approval.
- Never bypass or modify branch protection rules.

### Decision 03 Git workflow

**Approved** by the user on 9 December 2026 as a task-specific exception to the standard pull request timing.

- Use `docs/decision-03-transaction-management` for all Decision 03.x documentation updates.
- Commit each approved Decision 03.x separately on that branch.
- Opening the pull request targeting `main` and merging into `main` each required explicit user instruction. The Decision 03 documentation was merged in [PR #8](https://github.com/delhiganeshv/finventory/pull/8).
- Follow all other [AGENTS.md](../AGENTS.md) instructions.

### Decision 10 Git workflow

- Use `docs/decision-10-screen-designs` for all eight Google Stitch design batches, based on `main` at `10ee162` (the merge commit for PR #16).
- Open a pull request targeting `main` only after all eight batches are approved and the project owner explicitly authorises it. Merging requires explicit project owner approval.
