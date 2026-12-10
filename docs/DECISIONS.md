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
| Proposed | Review product scope and privacy details before selecting an architecture or stack. | [Roadmap](ROADMAP.md) |
| Pending | Target users and detailed first-release scope. | [Product](PRODUCT.md) |
| Pending | Remaining Phase 0 feature requirements and acceptance criteria. | [Requirements](REQUIREMENTS.md#pending-requirements-and-designs) |
| Pending | Technology stack, architecture and data flows. | [Architecture](ARCHITECTURE.md) |
| Pending | Remaining permitted fields, sanitisation rules, export and deletion details, and backup retention. | [Privacy](PRIVACY.md) |
| Pending | Open-source licence selection requires explicit user approval. | Phase 0 follow-up |

## Phase 0 financial account and UI/UX decisions

Decisions 01.1–01.6 and 02.1–02.5 were recorded on 7 December 2026. Decision 02.6 records the user's approval on 8 December 2026, using the refined Google Stitch export for exact values. The linked requirements hold the approved details and identify any remaining questions.

| Decision | Status | Requirements |
| --- | --- | --- |
| 01.1 | Approved | [Financial account scope](REQUIREMENTS.md#011-financial-account-scope) |
| 01.2 | Approved | [Account information](REQUIREMENTS.md#012-account-information) |
| 01.3 | Approved | [Balance calculation and transfers](REQUIREMENTS.md#013-balance-calculation-and-transfers) |
| 01.4 | Approved | [Account lifecycle](REQUIREMENTS.md#014-account-lifecycle) |
| 01.5 | Approved | [Credit card billing](REQUIREMENTS.md#015-credit-card-billing). See also the [approved payment allocation and billing rules in 03.6.6](REQUIREMENTS.md#0366-credit-card-payment-allocation-and-billing-edge-cases). |
| 01.6 | Approved | [Account overview](REQUIREMENTS.md#016-account-overview) |
| 02.1 | Approved | [Visual direction](REQUIREMENTS.md#021-visual-direction) |
| 02.2 | Approved | [Typography](REQUIREMENTS.md#022-typography) |
| 02.3 | Approved | [Platform and navigation](REQUIREMENTS.md#023-platform-and-navigation) |
| 02.4 | Approved | [Appearance and theme](REQUIREMENTS.md#024-appearance-and-theme) |
| 02.5 | Approved | [Design system and component styling](REQUIREMENTS.md#025-design-system-and-component-styling) |
| 02.6 | Approved | [Refined design tokens and component specifications](REQUIREMENTS.md#026-refined-design-tokens-and-component-specifications). See the [authoritative specification](../DESIGN.md#approved-specifications) and [Stitch reference discrepancies](../DESIGN.md#stitch-reference-discrepancies). |
| Design deliverables | Pending | [Mobile and desktop Google Stitch screen approval, tablet adaptation guidelines and production accessibility verification](../DESIGN.md#pending-screen-designs-and-accessibility-verification) |

## Phase 0 transaction decisions

| Decision | Status | Source and requirements |
| --- | --- | --- |
| 03.1 Transaction Management and Transaction Types | Approved | The user explicitly approved the transaction types, management, financial calculation and category requirements on 9 December 2026. See [requirements and acceptance criteria](REQUIREMENTS.md#031-transaction-management-and-transaction-types). |
| 03.2 Transaction Fields and Validation | Approved | The user approved Decision 03.2 on 9 December 2026, including the previously approved category-derived transaction type requirements. See [requirements and acceptance criteria](REQUIREMENTS.md#032-transaction-fields-and-validation) and [transaction privacy restrictions](PRIVACY.md#transaction-privacy-restrictions). |
| 03.3 Categories and Subcategories | Approved | The user approved this decision on 9 December 2026. See [requirements, default categories and acceptance criteria](REQUIREMENTS.md#033-categories-and-subcategories). |
| 03.4 Transaction Entry Experience | Approved | The user approved the functional interaction requirements on 9 December 2026. See [requirements and acceptance criteria](REQUIREMENTS.md#034-transaction-entry-experience). Final Google Stitch screen designs and technical architecture remain pending. |
| 03.5 Transaction History, Search and Filtering | Approved | The user approved the functional requirements on 9 December 2026. See [requirements and acceptance criteria](REQUIREMENTS.md#035-transaction-history-search-and-filtering). Final Google Stitch screen designs and technical implementation remain pending. |
| 03.6 Refund, Transfer and Reconciliation Edge Cases | Approved | The project owner explicitly approved all six subdecisions on 9 December 2026. See [requirements and acceptance criteria](REQUIREMENTS.md#036-refund-transfer-and-reconciliation-edge-cases). |
| 03.6.1 Refund Handling and Reporting | Approved | Project owner approval on 9 December 2026. See [refund handling and reporting](REQUIREMENTS.md#0361-refund-handling-and-reporting). |
| 03.6.2 Refund Editing and Deletion | Approved | Project owner approval on 9 December 2026. See [refund editing and deletion](REQUIREMENTS.md#0362-refund-editing-and-deletion). |
| 03.6.3 Transfer Edge Cases and Charges | Approved | Project owner approval on 9 December 2026. See [transfer edge cases and charges](REQUIREMENTS.md#0363-transfer-edge-cases-and-charges). |
| 03.6.4 Transfer Editing and Deletion | Approved | Project owner approval on 9 December 2026. See [transfer editing and deletion](REQUIREMENTS.md#0364-transfer-editing-and-deletion). |
| 03.6.5 Balance Reconciliation and Adjustments | Approved | Project owner approval on 9 December 2026. See [balance reconciliation and adjustments](REQUIREMENTS.md#0365-balance-reconciliation-and-adjustments). |
| 03.6.6 Credit Card Payment Allocation and Billing Edge Cases | Approved | Project owner approval on 9 December 2026. See [credit card payment allocation and billing edge cases](REQUIREMENTS.md#0366-credit-card-payment-allocation-and-billing-edge-cases). |
| 03.7 Recurring Transactions | Approved | The project owner explicitly approved all six subdecisions on 9 December 2026. See [requirements and acceptance criteria](REQUIREMENTS.md#037-recurring-transactions). |
| 03.7.1 Recurring Transaction Behaviour | Approved | Project owner approval on 9 December 2026. See [recurring transaction behaviour](REQUIREMENTS.md#0371-recurring-transaction-behaviour). |
| 03.7.2 Supported Transaction Types and Fields | Approved | Project owner approval on 9 December 2026. See [supported transaction types and fields](REQUIREMENTS.md#0372-supported-transaction-types-and-fields). |
| 03.7.3 Frequency and Scheduling Rules | Approved | Project owner approval on 9 December 2026. See [frequency and scheduling rules](REQUIREMENTS.md#0373-frequency-and-scheduling-rules). |
| 03.7.4 Execution and Missed Occurrences | Approved | Project owner approval on 9 December 2026. See [execution and missed occurrences](REQUIREMENTS.md#0374-execution-and-missed-occurrences). |
| 03.7.5 Editing, Pausing and Deletion | Approved | Project owner approval on 9 December 2026. See [editing, pausing and deletion](REQUIREMENTS.md#0375-editing-pausing-and-deletion). |
| 03.7.6 Notifications and Recurring Transaction Overview | Approved | Project owner approval on 9 December 2026. See [notifications and recurring transaction overview](REQUIREMENTS.md#0376-notifications-and-recurring-transaction-overview). |
| 03.8 Statement Imports and Duplicate Detection | Approved | The project owner explicitly approved all eight subdecisions on 10 December 2026. See [Statement Imports and Duplicate Detection](REQUIREMENTS.md#038-statement-imports-and-duplicate-detection). |
| 03.8.1 Import Scope and Supported Formats | Approved | Project owner approval on 10 December 2026. See [Import Scope and Supported Formats](REQUIREMENTS.md#0381-import-scope-and-supported-formats). |
| 03.8.2 Statement Processing and Privacy | Approved | Project owner approval on 10 December 2026. See [Statement Processing and Privacy](REQUIREMENTS.md#0382-statement-processing-and-privacy). |
| 03.8.3 Transaction Extraction and Normalisation | Approved | Project owner approval on 10 December 2026. See [Transaction Extraction and Normalisation](REQUIREMENTS.md#0383-transaction-extraction-and-normalisation). |
| 03.8.4 Categorisation and Bulk Editing | Approved | Project owner approval on 10 December 2026. See [Categorisation and Bulk Editing](REQUIREMENTS.md#0384-categorisation-and-bulk-editing). |
| 03.8.5 Duplicate Detection Across Entry Sources | Approved | Project owner approval on 10 December 2026. See [Duplicate Detection Across Entry Sources](REQUIREMENTS.md#0385-duplicate-detection-across-entry-sources). |
| 03.8.6 Transfer, Refund and Recurring Transaction Matching | Approved | Project owner approval on 10 December 2026. See [Transfer, Refund and Recurring Transaction Matching](REQUIREMENTS.md#0386-transfer-refund-and-recurring-transaction-matching). |
| 03.8.7 Import Review, Validation and Confirmation | Approved | Project owner approval on 10 December 2026. See [Import Review, Validation and Confirmation](REQUIREMENTS.md#0387-import-review-validation-and-confirmation). |
| 03.8.8 Import History, Failure Recovery and Rollback | Approved | Project owner approval on 10 December 2026. See [Import History, Failure Recovery and Rollback](REQUIREMENTS.md#0388-import-history-failure-recovery-and-rollback). |
| 03.R.01 Transfer Reversals Involving Archived Accounts | Approved | The project owner explicitly approved this clarification. See [transfer editing and deletion](REQUIREMENTS.md#0364-transfer-editing-and-deletion). |
| 03.R.02 Credit Card Refund Allocation Across Statements | Approved | The project owner explicitly approved this clarification. See [credit card refund allocation](REQUIREMENTS.md#credit-card-refund-allocation). |
| 03.R.03 Available Credit Presentation After Overpayment | Approved | The project owner explicitly approved this clarification. See [credit card metrics and presentation](REQUIREMENTS.md#credit-card-metrics-and-presentation). |
| 03.R.04 Recurring Transaction Source Filter | Approved | The project owner explicitly approved this clarification. See [entry source classification](REQUIREMENTS.md#entry-source-classification). |
| 03.R.05 Default Next Recurring Occurrence | Approved | The project owner explicitly approved this clarification. See [frequency and scheduling rules](REQUIREMENTS.md#0373-frequency-and-scheduling-rules). |
| 03.R.06 Failed Occurrences in Projected Totals | Approved | The project owner explicitly approved this clarification. See [actual and expected totals](REQUIREMENTS.md#actual-and-expected-totals). |
| 03.R.07 Financial Timezone and Timezone Changes | Approved | The project owner explicitly approved this clarification. See [financial timezone](REQUIREMENTS.md#financial-timezone). |
| 03.R.08 Occurrence Status After Transaction Deletion | Approved | The project owner explicitly approved this clarification. See [Record Deleted and manual recovery](REQUIREMENTS.md#record-deleted-and-manual-recovery). |
| 03.R.09 Description Sanitisation Verification | Approved | The project owner explicitly approved this clarification. See [financial text validation](PRIVACY.md#financial-text-validation). |
| 03.R.10 Cross-Batch Rollback Dependencies | Approved | The project owner explicitly approved this clarification. See [cross-batch rollback and dependency resolution](REQUIREMENTS.md#cross-batch-rollback-and-dependency-resolution). |
| 03.R.11 Signed Credit Card Balance Reconciliation | Approved | The project owner explicitly approved signed reconciliation, completing the Decision 03 functional clarifications. See [signed credit card balance reconciliation](REQUIREMENTS.md#signed-credit-card-balance-reconciliation). |
| Decision 03 final closure and deferral of remaining refinements | Approved | The project owner closed the primary requirements and closure review. The documentation was merged into `main` in [PR #8](https://github.com/delhiganeshv/finventory/pull/8). The [deferred refinements](REQUIREMENTS.md#deferred-decision-03-product-refinements) still require human approval before implementation. |
| Decision 03 product refinements | Deferred — Pending Approval | See [original questions and resolution stages](REQUIREMENTS.md#deferred-decision-03-product-refinements). |
| Decision 03 technical design | Pending | See [deferred technical design](REQUIREMENTS.md#deferred-decision-03-technical-design). |
| Revised requirements discussion workflow | Approved | The project owner approved the [requirements discussion principles](../AGENTS.md#requirements-discussions). |

## Phase 0 dashboard and reporting decisions

The project owner approved the discussion scope and explicitly approved all three Decision 04 functional decisions. The functional approvals were recorded on 10 December 2026. Decision 04 product discussions are complete. Budget management remains a separate decision.

| Decision | Status | Requirements and acceptance criteria |
| --- | --- | --- |
| 04.1 — Dashboard Content and Financial Overview | Approved | [Dashboard Content and Financial Overview](REQUIREMENTS.md#041-dashboard-content-and-financial-overview) |
| 04.2 — Income and Expense Reporting, Category Breakdowns and Trends | Approved | [Income and Expense Reporting](REQUIREMENTS.md#042-income-and-expense-reporting) |
| 04.3 — Reporting Periods, Filters and Transaction Drill-down | Approved | [Reporting Periods, Filters and Transaction Drill-down](REQUIREMENTS.md#043-reporting-periods-filters-and-transaction-drill-down) |
| Decision 04 product refinements | Deferred — Pending Approval | [Deferred refinements, report downloads and future scope](REQUIREMENTS.md#deferred-decision-04-product-refinements-and-future-scope) |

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
