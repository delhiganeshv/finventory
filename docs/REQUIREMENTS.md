# Requirements

## Approved product direction

Finventory’s long-term vision is a **Personal Finance Manager**. The first release is an **Expense Tracker**, with its scope consolidated in [Decision 08](DECISIONS.md#decision-08--mvp-scope-consolidation). Phase 0 remains documentation-only. See [Product](PRODUCT.md) for the audience, use cases and success criteria.

## Shared MVP constraints

- Apply the [release boundaries](PRODUCT.md#release-boundaries) across feature modules, including the Indian market, English, INR, approved financial conventions and individual workspaces.
- Follow the [approved responsive and online-first PWA requirements](requirements/ui-ux.md#023-platform-and-navigation), the [design specification](../DESIGN.md#approved-specifications) and the [privacy policy](PRIVACY.md). Preserve on-device statement processing, financial text validation, and financial data export and permanent deletion subject to documented backup retention.
- Keep the initial release free and operating costs as close to ₹0 as practical while preserving approved safeguards.

## Requirement classifications

| Level | Meaning |
| --- | --- |
| Essential | Required for MVP functionality, financial integrity, security, privacy or core usability. |
| Deferred | Non-blocking refinement for its designated design or implementation planning stage. |
| Future | Enhancement outside the current release scope that requires separate approval and privacy evaluation. |

All previously approved Essential requirements from Decisions 01–07 remain in scope. The feature modules are authoritative for detailed requirements and acceptance criteria. Existing deferrals retain their resolution stages and approval requirements. See the [decision log](DECISIONS.md) for approvals and [Status](STATUS.md) for progress.

## Feature requirements

| Feature | Decisions |
| --- | --- |
| [Accounts](requirements/accounts.md) | 01.1–01.6, 06.2 (default Cash account), [10.3 screen design](requirements/accounts.md#103-accounts-and-credit-card-management-screen-design) |
| [UI and UX](requirements/ui-ux.md) | 02.1–02.6, [09.1–09.6](requirements/ui-ux.md#091096-screen-inventory-and-navigation-planning), [10.1](requirements/ui-ux.md#101-application-shell-navigation-and-dashboard), [11.1 frontend and PWA architecture](ARCHITECTURE.md#frontend-and-pwa-architecture) |
| [Transactions](requirements/transactions.md) | 03.1, 03.2, 03.4, 03.5, [10.4 transaction entry and history](../DESIGN.md#batch-4--transactions-and-categories) |
| [Categories](requirements/categories.md) | 03.3, [10.4 category designs](../DESIGN.md#batch-4--transactions-and-categories) |
| [Reconciliation](requirements/reconciliation.md) | 03.6, [10.3 reconciliation and credit card designs](../DESIGN.md#batch-3--accounts-and-credit-card-management), [10.4 transfers and refunds](../DESIGN.md#batch-4--transactions-and-categories) |
| [Recurring transactions](requirements/recurring-transactions.md) | 03.7, [10.5.1 cross-period projections](requirements/recurring-transactions.md#cross-period-recurring-projections), [10.6 recurring designs](../DESIGN.md#batch-6--recurring-transactions) |
| [Statement imports](requirements/statement-imports.md) | 03.8, [10.7 import designs](../DESIGN.md#batch-7--statement-imports-and-duplicate-detection), [10.7.1 workflow refinements](requirements/statement-imports.md#final-import-workflow-refinements) |
| [Dashboard and reporting](requirements/dashboard-reporting.md) | 04.1–04.3, [10.1 Dashboard design](../DESIGN.md#batch-1--application-shell-navigation-and-dashboard), [10.5 Reports](../DESIGN.md#batch-5--budgets-and-reports), [10.5.1 final refinements](DECISIONS.md#decision-1051--final-reporting-refinements) |
| [Budget management](requirements/budgets.md) | 05.1–05.3 Approved, [10.5 Budgets](../DESIGN.md#batch-5--budgets-and-reports) |
| [User management](requirements/user-management.md) | 06.1–06.3 Approved, [10.2 Authentication and Onboarding screen design](requirements/user-management.md#102-authentication-and-onboarding-screen-design), [10.8 Settings](../DESIGN.md#batch-8--settings-and-data-management), [11.4 Authentication and Authorisation](ARCHITECTURE.md#authentication-and-authorisation) |
| [Data management](requirements/data-management.md) | 07.1–07.3 Approved, [10.8 export, deletion and retention disclosure](../DESIGN.md#batch-8--settings-and-data-management) |

## Cross-feature dependencies

Follow the links in each feature module for the applicable rules. Use these entry points when a task spans features.

- **Balances, billing and financial activity** draw on [account balances and transfers](requirements/accounts.md#013-balance-calculation-and-transfers), [transaction calculations](requirements/transactions.md#financial-calculation-rules) and [refund, transfer and reconciliation rules](requirements/reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases), including credit card metrics and payment allocation.
- **Transaction entry, history and reporting** use the [category hierarchy and lifecycle](requirements/categories.md#033-categories-and-subcategories) and the [financial timezone](requirements/recurring-transactions.md#financial-timezone). Dashboard and Reports also use [account overview rules](requirements/accounts.md#016-account-overview), [history filters and summaries](requirements/transactions.md#035-transaction-history-search-and-filtering) and [recurring actual and expected totals](requirements/recurring-transactions.md#actual-and-expected-totals).
- **Budget scope and periods** use the [tracked account scope](requirements/accounts.md#011-financial-account-scope), [expense category hierarchy and status](requirements/categories.md#033-categories-and-subcategories) and [financial timezone](requirements/recurring-transactions.md#financial-timezone).
- **Budget utilisation** reuses [transaction classifications](requirements/transactions.md#financial-calculation-rules), [account transfer rules](requirements/accounts.md#013-balance-calculation-and-transfers), [net expense reporting](requirements/dashboard-reporting.md#042-income-and-expense-reporting), [refund-date attribution](requirements/reconciliation.md#0361-refund-handling-and-reporting) and [recorded recurring actuals](requirements/recurring-transactions.md#actual-and-expected-totals). Recalculation follows changes to saved financial records, including [statement imports and rollback](requirements/statement-imports.md#0388-import-history-failure-recovery-and-rollback). Apply the [budget privacy policy](PRIVACY.md#budget-privacy) to limits, utilisation and related financial information.
- **Budget monitoring and lifecycle** link the [Dashboard budget summary](requirements/dashboard-reporting.md#budget-summary-053) to Budgets and use the [approved utilisation rules](requirements/budgets.md#052-budget-utilisation-and-financial-calculation-rules) for status and transaction drill-down. Apply the [category lifecycle dependencies](requirements/categories.md#lifecycle-management), [financial timezone](requirements/recurring-transactions.md#financial-timezone) for renewal and [budget privacy restrictions](PRIVACY.md#budget-privacy) for summaries, warnings and management.
- **Manual entry, recurring records and statement imports** share [field validation](requirements/transactions.md#032-transaction-fields-and-validation), [entry source classification](requirements/transactions.md#entry-source-classification) and [duplicate detection](requirements/statement-imports.md#0385-duplicate-detection-across-entry-sources). For linked records and destructive actions, check [import relationship matching](requirements/statement-imports.md#0386-transfer-refund-and-recurring-transaction-matching), [import rollback](requirements/statement-imports.md#0388-import-history-failure-recovery-and-rollback), [reconciliation](requirements/reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases) and [recurring recovery](requirements/recurring-transactions.md#record-deleted-and-manual-recovery).
- **User-facing workflows** use the [UI and UX requirements](requirements/ui-ux.md) and the [design specification](../DESIGN.md) for responsive interaction and accessibility. Follow the [Decision 09 design plan](../DESIGN.md#approved-screen-inventory-and-navigation-plan) for the navigation hierarchy, screen inventory and journeys. [Decision 10](DECISIONS.md#decision-10--screen-designs) covers all [eight approved screen batches](../DESIGN.md#google-stitch-design-sequence). **Financial data workflows** use the [privacy policy](PRIVACY.md), including [financial text validation](PRIVACY.md#financial-text-validation) and the applicable feature-specific policies.
- **Financial feature access** depends on [authentication and session management](requirements/user-management.md#061-authentication-and-session-management) for verification, server-side authorisation and user-level data isolation across financial accounts, transactions, categories, recurring records, statement imports, Dashboard and Reports, and budgets. Apply the [PWA offline and caching requirements](requirements/ui-ux.md#023-platform-and-navigation) and the [session cleanup policies](PRIVACY.md#authentication-and-session-privacy) to financial screens, drafts and temporary state. Email changes, financial data export and account deletion require recent authentication.
- **User onboarding** follows email verification and applies the approved [Cash account](requirements/accounts.md#default-cash-account-initialisation-and-correction), [category and subcategory defaults](requirements/categories.md#default-provisioning), [financial timezone](requirements/recurring-transactions.md#financial-timezone) and [appearance](requirements/ui-ux.md#024-appearance-and-theme). Transaction entry retains the [account selection priority](requirements/transactions.md#default-account-selection) with Income and Expense account preferences unset. After successful [workspace provisioning](requirements/user-management.md#provisioning-integrity), users can reach [Dashboard](requirements/dashboard-reporting.md#041-dashboard-content-and-financial-overview) directly or use optional shortcuts to the approved account, transaction, statement import and budget workflows.
- **User Settings** applies the [authentication and session rules](requirements/user-management.md#061-authentication-and-session-management), [appearance options](requirements/ui-ux.md#024-appearance-and-theme), [financial timezone rules](requirements/recurring-transactions.md#financial-timezone) and [default account selection priorities](requirements/transactions.md#default-account-selection). Use the fixed [financial conventions](requirements/user-management.md#financial-preferences) across financial features. Settings provides access to [category and subcategory management](../DESIGN.md#essential-screen-inventory) and retains access to [import categorisation rules](requirements/statement-imports.md#rule-management). Keep [financial account deletion](requirements/accounts.md#014-account-lifecycle) separate from [user account deletion](requirements/user-management.md#data--privacy). Use [Decision 07.1](requirements/data-management.md#071-data-export) for complete export from Settings → Data & Privacy.
- **Data deletion** uses the [approved individual record deletion and dependency rules](requirements/data-management.md#individual-record-deletion) and recalculates affected balances, reports and budgets. [Permanent user account deletion](requirements/data-management.md#permanent-user-account-deletion) applies to the entire workspace and authentication account. Apply the [data deletion privacy policy](PRIVACY.md#data-deletion-privacy).
- **Filtered transaction export** uses [Transaction History search and filters](requirements/transactions.md#035-transaction-history-search-and-filtering) and [report drill-down scope](requirements/dashboard-reporting.md#043-reporting-periods-filters-and-transaction-drill-down). Apply the same [export privacy policy](PRIVACY.md#data-export-privacy) to complete and filtered downloads.
- **Disaster recovery** follows the [approved backup retention and restoration safeguards](requirements/data-management.md#073-backup-and-retention). Reapply permanent deletions before reopening access and verify financial integrity and user isolation. Apply the [backup and retention privacy policy](PRIVACY.md#backup-and-retention-privacy).

## Pending requirements and designs

- [Browser-rendered verification for Batches 1–8 and production accessibility verification](../DESIGN.md#pending-verification).
- Remaining technical architecture, platform support details and implementation specifications.

### Deferred Decision 03 product refinements

Decision 03 primary requirements and closure review are complete. The project owner deferred these refinements to their designated planning stages in the Decision 03 documentation merged in [PR #8](https://github.com/delhiganeshv/finventory/pull/8). Obtain human approval before implementing the affected functionality.

| Topic | Status | Resolution stage | Original questions |
| --- | --- | --- | --- |
| Recurring projections across reporting periods | Resolved — Approved under [Decision 10.5.1](DECISIONS.md#decision-1051--final-reporting-refinements) | [Reporting design](requirements/recurring-transactions.md#cross-period-recurring-projections) | Which amounts make up remaining expected totals at a period boundary when an occurrence belongs to one scheduled period and its actual transaction is recorded in another? How should unresolved occurrences from earlier periods be presented? |
| Competing matches, unknown credits and transfer review | Resolved — Approved under [Decision 10.7.1](DECISIONS.md#decision-1071--final-import-workflow-refinements) | [Import workflow design](requirements/statement-imports.md#final-import-workflow-refinements) | How should review handle competing candidates, unidentified credits, untracked accounts and differing dates? |
| Import counts and batch statuses | Resolved — Approved under [Decision 10.7.1](DECISIONS.md#decision-1071--final-import-workflow-refinements) | [Import workflow design](requirements/statement-imports.md#final-import-workflow-refinements) | How are candidate and record counts separated and removed matches reflected in history? |
| Categorisation rule dependencies | Deferred — Pending Approval | Category implementation planning | What happens to rules when a referenced subcategory is archived, when a referenced category or account is deleted, or when a category type change makes the reference ineligible? |
| Recurring associations and concurrent imports | Deferred — Pending Approval | Technical architecture | When may a statement row that matches a saved transaction also associate that transaction with a recurring occurrence? Which separately approved identical transactions may still be saved after another operation commits first? |

Feature-specific questions, statuses and resolution stages are recorded in [reconciliation](requirements/reconciliation.md#deferred-decision-03-product-refinements), [recurring transactions](requirements/recurring-transactions.md#deferred-decision-03-product-refinements) and [statement imports](requirements/statement-imports.md#deferred-decision-03-product-refinements).

### Deferred Decision 03 technical design

- Remaining stack and architecture choices, infrastructure, schemas, data flows and storage. See [Architecture](ARCHITECTURE.md).
- Exact sanitisation patterns, algorithms, shared validation mechanisms and measurable verification criteria. See the [financial text validation policy](PRIVACY.md#financial-text-validation).
- Atomic writes, operation identifiers, retry recovery and dependency integrity, including how to report concurrent changes and obtain renewed approval without transmitting unapproved candidates.

See the technical design topics for [transaction history](requirements/transactions.md#deferred-decision-03-technical-design), [recurring transactions](requirements/recurring-transactions.md#deferred-decision-03-technical-design) and [statement imports](requirements/statement-imports.md#deferred-decision-03-technical-design).

See also the [Decision 04 future enhancements](requirements/dashboard-reporting.md#future-reporting-enhancements), the [product's deferred and future scope](PRODUCT.md#deferred-and-future-scope), the [pending privacy decisions](PRIVACY.md#pending-decisions) and the [remaining Phase 0 milestones](ROADMAP.md#remaining-phase-0-milestones).
