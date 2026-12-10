# Budget management

[Requirements index](../REQUIREMENTS.md) · [Decision log](../DECISIONS.md#phase-0-budget-management-decisions)

## 05.1 Budget Types, Limits and Periods

### Budget types and scope

- Budgets are optional. Support an overall budget and expense category budgets independently or together.
- Allow at most one overall budget and one budget per active parent expense category for any given calendar month. Use the approved [category hierarchy and status](categories.md#033-categories-and-subcategories) to determine eligibility when setting up a category budget.
- Apply budgets across all [tracked accounts](accounts.md#011-financial-account-scope). Include eligible expenses assigned directly to the budgeted category and eligible expenses assigned to its subcategories in the parent category budget.
- Derive the overall budget display name from its type and each category budget display name from its category.

### Limits and periods

- Require a positive INR limit with at most two decimal places. Allow combined category limits to differ from the overall limit.
- Use calendar months in the approved [financial timezone](recurring-transactions.md#financial-timezone). Allow a budget to start in the current or next month.
- For a current-month start, include eligible transactions already recorded for that month and apply the full limit without proration.
- Renew budgets automatically each month. Start each month with its full limit, without rolling over unused limits or carrying forward overspending.
- Treat budgets as spending targets independent of account balances. Never block an otherwise valid transaction because it exceeds a budget limit.

### Essential acceptance criteria

- A user can have no budgets, an overall budget alone, expense category budgets alone, or both budget types together. For a given month, a second overall budget or a second budget for the same parent category fails validation. Different active parent expense categories can each have a budget. Income categories, archived categories and subcategories are ineligible when setting up a category budget.
- An overall budget covers eligible spending across tracked accounts. A parent category budget includes both directly assigned expenses and subcategory expenses across those accounts and excludes expenses from other parent categories. The overall display name comes from the budget type and category budget display names come from their categories.
- Positive INR values with up to two decimal places are accepted. A missing, zero or negative limit, a non-INR limit, or a limit with more than two decimal places is rejected. Combined category limits can be below, equal to or above the overall limit.
- The current and next start months follow the calendar in the configured financial timezone, including when the device is in a different month. A budget started mid-month includes eligible transactions dated earlier in that month and retains its full limit. A next-month budget begins on the first day of that month.
- Both budget types renew automatically at the next calendar month. An underspent or overspent month leaves the next month's limit at its full amount. Exceeding either type of limit does not prevent an otherwise valid transaction from being recorded. Setting a budget target does not allocate funds or alter account balances.

## 05.2 Budget Utilisation and Financial Calculation Rules

### Eligible financial activity

- Reuse the approved Decision 03 [transaction calculations](transactions.md#financial-calculation-rules) and Decision 04 [net expense reporting rules](dashboard-reporting.md#042-income-and-expense-reporting). Apply the same calculation to saved manual, imported and recurring transactions.
- Include actual recorded expenses, including credit card purchases, [applicable transaction charges](reconciliation.md#0363-transfer-edge-cases-and-charges) and [recorded recurring expenses](recurring-transactions.md#actual-and-expected-totals). Exclude income, transfers, credit card repayments, opening balances, balance adjustments and unresolved recurring occurrences.
- Deduct [completed refunds](reconciliation.md#0361-refund-handling-and-reporting) in the budget month containing each refund's own transaction date. Use the category and subcategory inherited from the original expense. A refund in a later month leaves the original expense in its original month.

### Budget metrics

| Metric | Calculation |
| --- | --- |
| Utilised amount | Total expenses − Total refunds |
| Remaining budget | Budget limit − Utilised amount |
| Utilisation percentage | (Utilised amount ÷ Budget limit) × 100 |
| Overspent amount | max(0, Utilised amount − Budget limit) |

Preserve negative utilised amounts and percentages, remaining amounts above the original limit and utilisation above 100%. Bound only visual progress indicators between 0% and 100%. Refunds and negative utilisation create no rollover credit.

### Aggregation and recalculation

- Calculate the overall budget from all eligible expenses and refunds across tracked accounts, including activity in categories without their own budget. For a category budget, include eligible direct category and associated subcategory activity once per transaction. Never add overall and category utilisation together.
- Include eligible historical transactions from archived accounts or categories. Apply the same rules to current and historical budget periods.
- Recalculate all affected periods and budgets automatically after successful transaction creation, editing, deletion, category reassignment, refund changes, import, import rollback or recurring transaction recording. When a saved change moves activity between periods or categories, update both the prior and new scopes, including any affected inherited refund categorisation.
- Use saved financial records as the source of truth. Defer calculation and caching implementation to [technical architecture](../ARCHITECTURE.md#pending-decisions), subject to the [budget privacy policy](../PRIVACY.md#budget-privacy).

### Essential acceptance criteria

- In a synthetic month, a ₹300 manual credit card purchase assigned directly to a budgeted category, a ₹100 recorded recurring expense in its subcategory and a ₹20 imported linked transfer charge in that subcategory yield ₹420 of category utilisation. A further ₹80 expense in an unbudgeted category yields ₹500 overall, with the category total contributing only through its underlying records. Include the ₹100 even if its account or subcategory has since been archived. Income, the transfer principal, credit card repayment, opening balance, balance adjustment and an unresolved recurring occurrence contribute zero. The same eligible amount contributes equally when recorded through any of the three entry sources.
- A completed ₹100 refund of an expense from an earlier month reduces utilisation by ₹100 in the refund month under the inherited category and subcategory. The earlier month retains the expense. With a ₹500 limit and no other activity in the refund month, show −₹100 utilised, ₹600 remaining, −20% utilisation and ₹0 overspent, with the visual indicator at 0%. The refund adds no credit to the next month.
- With a ₹500 limit, ₹750 of expenses and ₹100 of completed refunds in one period, show ₹650 utilised, −₹150 remaining, 130% utilisation and ₹150 overspent, with the visual indicator at 100%.
- With synthetic records, verify that creating an expense updates its month, editing its amount updates the totals, moving its date from a historical month to the current month updates both months and deleting it removes the contribution. Reassigning an expense with a linked refund to another parent category moves their contributions in their respective months to the new category without changing overall utilisation. Creating, editing or deleting a refund updates the affected refund periods.
- A successful synthetic statement import adds the eligible saved activity, even for a historical period. Its successful rollback removes the activity that was rolled back and preserves contributions from pre-existing matched transactions. An unresolved recurring expense contributes zero until recorded, then appears once in the month of its saved transaction date.
- With synthetic budget data, an authorised user can see their budget figures in an authenticated session. Unauthenticated requests and other users cannot retrieve them. Verify that budget limits, utilisation and related financial information are absent from persistent device caches, service worker caches, logs, analytics and external AI service payloads.

## Scope and pending decisions

| Classification | Scope |
| --- | --- |
| Essential | Overall budgets, category budgets, monthly periods, automatic renewal and limit validation. Actual net expense calculations, refund-date attribution, aggregation, automatic recalculation, historical accuracy and privacy. |
| Deferred | Screen designs and final visual component specifications during design. Technical data model, calculation and caching strategies during technical architecture. |
| Future | Subcategory budgets, account-specific budgets, income budgets, weekly and yearly budgets, custom periods, rollover, predictive budgeting, automatic allocations and savings goals. Projected utilisation, predictive overspending and spending recommendations. |

Decision 05.3 remains pending. Budget editing, historical limit handling, alerts and budget lifecycle behaviour beyond the approved start and renewal rules require project owner approval.
