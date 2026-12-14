# Approved dashboard and financial reporting requirements

[Requirements index](../REQUIREMENTS.md)

## 04.1 Dashboard Content and Financial Overview

Use the [approved Batch 1 Dashboard references](../../DESIGN.md#batch-1--application-shell-navigation-and-dashboard) alongside these requirements. Verify that the income and net expense trend controls each open the corresponding transactions with the selected period and applicable filters across mobile, tablet and desktop. Apply the [Decision 04.3 drill-down rules](#043-reporting-periods-filters-and-transaction-drill-down).

- Make Dashboard the default landing page after login. Include all tracked accounts by default. Show Total Income, Net Expenses and Net Savings for the current calendar month by default, alongside an expense breakdown by category and monthly financial trends. Provide navigation to Reports for detailed analysis.
- Show current assets, liabilities and net financial position using current tracked account balances. Net financial position is assets less liabilities and is independent of the reporting period and activity filters. Reuse the [account overview](accounts.md#016-account-overview), [reconciliation](reconciliation.md#0365-balance-reconciliation-and-adjustments) and [credit card metrics](reconciliation.md#credit-card-metrics-and-presentation) rules. Count excess card credit once as a positive position and exclude available credit from assets.
- Show the latest five logical transactions, or all available when fewer exist, using the [transaction history rules](transactions.md#history-and-responsive-presentation). Show each transfer once and link each entry to its transaction details. Link assets and liabilities to the account overview.
- Show Needs Attention items for [credit card reminders](accounts.md#015-credit-card-billing) and [unresolved recurring transactions](recurring-transactions.md#0376-notifications-and-recurring-transaction-overview) under their existing eligibility rules. Provide navigation to the corresponding feature pages and quick actions for [Add Transaction](transactions.md#034-transaction-entry-experience) and [Import Statement](statement-imports.md#038-statement-imports-and-duplicate-detection).
- Refresh affected Dashboard information after successful financial record changes. Use the approved [financial timezone](recurring-transactions.md#financial-timezone), financial calculations and [privacy restrictions](../PRIVACY.md#transaction-history-search-and-summaries). Maintain responsive feature parity and provide meaningful empty states with links or actions appropriate to the missing information.

### Essential acceptance criteria

- In an authenticated session, login lands on Dashboard. The summary covers the current calendar month in the configured financial timezone and defaults to all tracked accounts. The category breakdown, monthly trend, quick actions and feature links work on mobile and desktop and adapt to tablet layouts.
- Changing an activity period or filter leaves current assets, liabilities and net financial position unchanged. A successful financial change refreshes affected figures and recent entries. A synthetic card overpayment contributes once to positive position, and available credit contributes zero to assets.
- With more than five logical transactions, the five newest are shown, with each transfer counted once. Entries open details. Eligible billing reminders and unresolved recurring items link to the relevant workflows. A dashboard without financial activity offers meaningful guidance and available quick actions.

## 04.2 Income and Expense Reporting

[Decision 10.5](../DECISIONS.md#decision-105--budgets-and-reports) approves the [Batch 5 Reports designs](../../DESIGN.md#batch-5--budgets-and-reports) for summaries, breakdowns, trends, filters, drill-down and application states. Verify the [implementation considerations](../../DESIGN.md#batch-5-implementation-considerations) in both appearances across mobile, tablet and desktop.

- Provide a dedicated Reports page with Total Income, Net Expenses and Net Savings summaries, separate income and expense category breakdowns, and financial trends. Calculate activity across the full matching dataset using the [approved summary calculations](transactions.md#summary-calculations), [financial calculation rules](transactions.md#financial-calculation-rules) and [refund timing rules](reconciliation.md#0361-refund-handling-and-reporting). Keep actual amounts separate from [recurring projections](recurring-transactions.md#actual-and-expected-totals).
- Show horizontal category bars in descending signed amount order, with amounts, approved [category colours and icons](categories.md#colours-and-icons), and expandable subcategories. Apply the [historical category and aggregation rules](categories.md#financial-reporting). Each parent includes directly assigned transactions and subcategory transactions once. Expansion shows the breakdown of the parent total.
- Display percentage contributions only for a mathematically meaningful total and contribution. Suppress all expense percentages for the breakdown when any category has negative net expenses. Support signed amounts and bars that extend in the negative direction.
- Default the trend to the current month and the preceding five months. Use grouped Total Income and Net Expenses bars for each period. Identify incomplete periods and provide accessible numerical equivalents for chart values.

### Essential acceptance criteria

- An earlier expense refunded in the selected period reduces net expenses on the refund date and retains its inherited category. For example, ₹1,000 in current-period income, ₹300 in expenses and a ₹100 refund in the period yield ₹200 in net expenses and ₹800 in net savings. Transfers, repayments, opening balances and balance adjustments contribute zero to activity metrics. A separately recorded eligible fee counts as an expense. An unresolved recurring occurrence contributes zero to actuals.
- Historical categories remain recognisable, including archived categories when included. A parent with direct and subcategory activity counts every matching transaction once, and expanding it leaves report totals unchanged. Bars show signed amounts in descending order with legible names and values. A negative expense category renders a negative bar and suppresses all expense percentages, even when the overall expense total is positive. A zero denominator produces no percentage.
- The default trend contains six monthly groups ending with the current month. Incomplete periods are visibly identified, and period labels and signed values are available through accessible numerical equivalents with the same report data.

## 04.3 Reporting Periods, Filters and Transaction Drill-down

- Reuse the [Decision 03.5 date presets and validation](transactions.md#date-navigation-and-grouping), including inclusive transaction dates, the Indian financial year from 1 April through 31 March, financial timezone handling and future-date validation. Default the financial summary to the current month and keep the six-month default trend until a reporting period is explicitly selected. On Reports, use the selected period as trend coverage, including when the user explicitly selects the current month.
- Group a selected Reports trend period daily through 31 days inclusive, monthly for longer durations through 12 months inclusive, and yearly beyond 12 months. Trend values include only dates within the selected period.
- Provide date range, accounts, categories, subcategories and archived-account/category inclusion filters. Include archived accounts and categories by default. Reuse [Decision 03.5 filtering](transactions.md#filtering), including OR within each group, AND across groups, parent category matching and deduplication. Apply reporting filters to financial activity metrics and keep current financial position independent.
- Support drill-down from Total Income, Net Expenses, category bars and trend bars to the corresponding transactions. Carry the applicable report filters and the selected metric, category or period into the result. Restore the report state on return. Navigate from assets and liabilities to the account overview and from recent transactions to transaction details.
- Provide a [filtered transaction CSV download](data-management.md#filtered-transaction-csv) for report drill-down records, preserving the carried report filters and the selected metric, category or period.
- Keep report filter state temporary within the authenticated session. Show active-filter indicators and provide reset controls using the existing [filter patterns](transactions.md#filtering). Distinguish missing activity and no filter matches from loading, failure and a successfully calculated zero. Offer an applicable action for empty states and retry for failures.

### Essential acceptance criteria

- On Reports, the initial current-month summary coexists with the six-month default trend. Selecting a reporting period changes trend coverage. A 31-day selection groups daily, a longer selection up to 12 months groups monthly, and a selection beyond 12 months groups yearly. Records on either selected date boundary are included, and invalid or future date selections follow Decision 03.5 validation.
- A report includes archived account and category activity by default and excludes it when the applicable filter is changed. Multiple selections follow OR within groups and AND across groups without duplicate records. Applying or resetting reporting filters updates activity metrics independently of current financial position.
- Each drill-down shows the authorised records contributing to the selected value with the applicable filters. Net expense drill-down includes matching expenses and refund reversals. Returning restores the report period and filters during the same session.
- Loading and failures have distinct states. No matching transactions show an actionable empty state, and a successful calculation that nets to zero shows zero. Session expiry and logout clear report filter state. Financial summaries and authenticated responses are unavailable from persistent device caches, and a user cannot access another user's reports or underlying transactions.

## Budget summary (05.3)

Under [Decision 05.3](budgets.md#053-budget-monitoring-alerts-and-lifecycle), show a compact summary of the configured current-month overall budget on Dashboard. Link it to the Budgets page and use the same overall budget calculations, status labels and [privacy rules](../PRIVACY.md#budget-privacy).

### Essential acceptance criteria

- With a current-month overall budget, Dashboard shows the compact summary and its link opens Budgets. Figures and status agree with the overall budget for that month on Budgets after financial changes. A category-only setup has no overall budget summary.

## Future reporting enhancements

[Decision 10.5.1](../DECISIONS.md#decision-1051--final-reporting-refinements) classifies the following Decision 04 refinements as **Future** enhancements outside the MVP.

- Dashboard customisation
- Advanced reporting filters
- Previous-period comparisons
- Merchant analytics
- Saved reports
- Configurable chart grouping
- Scheduled reports

All approved Dashboard and Reports capabilities remain in scope, including standard filters, automatic trend grouping, transaction drill-down and filtered transaction CSV downloads. Apply the [approved cross-period projection rules](recurring-transactions.md#cross-period-recurring-projections) separately from actual activity.

[Dedicated formatted report downloads](data-management.md#deferred-and-future-work), savings goals, advanced forecasting, personalised recommendations and custom report builders remain future enhancements. See [Decision 05](budgets.md) for budget management.
