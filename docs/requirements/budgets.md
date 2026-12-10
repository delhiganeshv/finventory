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

## Scope and pending decisions

| Classification | Scope |
| --- | --- |
| Essential | Overall budgets, category budgets, monthly periods, automatic renewal and limit validation. |
| Deferred | Screen designs and component specifications during design. Technical data model during technical planning. |
| Future | Subcategory budgets, account-specific budgets, income budgets, weekly and yearly budgets, custom periods, rollover, predictive budgeting, automatic allocations and savings goals. |

Decisions 05.2 and 05.3 remain pending. Utilisation calculations, alerts, historical limits and budget lifecycle behaviour beyond the approved start and renewal rules require project owner approval.
