# Finventory — Batch 1: Application Shell, Navigation & Dashboard Guide

The [Decision 10.1 approval](../../../DECISIONS.md#decision-101--application-shell-navigation-and-dashboard) covers these screen references. The [approved design specification](../../../../DESIGN.md#batch-1-implementation-considerations), [functional requirements](../../../REQUIREMENTS.md) and [privacy policy](../../../PRIVACY.md) govern implementation. The generated HTML serves as a Phase 0 design reference.

## Screen inventory

1. **[Mobile Dashboard — Light](mobile_dashboard_light/code.html)** (390 px)
   - Single-column layout with 16 px outer margins and 12 px card gaps.
   - Persistent bottom navigation: **Home** (active), **Accounts**, **Add (+)** (prominent transaction entry button, not a route), **Activity**, **More**.
   - Bottom-sheet filter trigger for reporting period and tracked accounts.

2. **[Mobile Dashboard — Dark](mobile_dashboard_dark/code.html)** (390 px)
   - Exact structural parity with Light Mobile Dashboard using approved `dark-*` semantic colour tokens.

3. **[Desktop Dashboard — Light](desktop_dashboard_light/code.html)** (1440 px)
   - 240 px expanded collapsible sidebar (**Dashboard**, **Accounts**, **Transactions**, **Budgets**, **Reports**, **Recurring**, **Statement Imports**, and **Settings** in the lower sidebar) with prominent **Add Transaction** button.
   - 1200 px maximum content width with a 12-column responsive grid, inline period/account filters, and keyboard-operable Recent Transactions data table.

4. **[Desktop Dashboard — Dark](desktop_dashboard_dark/code.html)** (1440 px)
   - Exact structural parity with Light Desktop Dashboard using approved `dark-*` semantic colour tokens.

5. **[Tablet Adaptation](tablet_adaptation_dashboard/code.html)** (768 px)
   - 72 px compact navigation rail preserving all destinations (**Dashboard**, **Accounts**, **Transactions**, **Budgets**, **Reports**, **Recurring**, **Statement Imports**, **Settings**).
   - 24 px outer margins, adaptive 2-column card grid, period and account filters, expense breakdown, 6-month trends with numerical equivalents, and all 5 recent logical transactions.

6. **[Mobile More Menu](mobile_more_menu/code.html)** (390 px)
   - Houses secondary destinations (**Budgets**, **Reports**, **Recurring**, **Statement Imports**, **Settings**) while keeping the persistent bottom navigation bar visible with **More** active.

7. **[Desktop Collapsed Sidebar](desktop_collapsed_sidebar/code.html)** (1440 px)
   - 72 px collapsed rail preserving prominent icon-only **Add Transaction** action, all primary navigation icons with `aria-label`, and lower **Settings** entry.

8. **[Dashboard — Empty State](dashboard_empty_state/code.html)** (1440 px)
   - Reflects a newly provisioned workspace containing **1 default Cash account with a ₹0.00 opening balance**.
   - Displays all six confirmed zero metrics (`Total Income: ₹0.00`, `Net Expenses: ₹0.00`, `Net Savings: ₹0.00`, `Current Assets: ₹0.00`, `Current Liabilities: ₹0.00`, `Net Financial Position: ₹0.00`), distinct from loading or calculation failures.

9. **[Application States](application_states_loading_error_offline_session_expiry/code.html)** (1440 px)
   - **Loading**: Reduced-motion-safe skeleton placeholders.
   - **Recoverable Error**: Explicit failure state with **Retry Calculation** action; never substitutes `₹0.00` for failed calculations.
   - **Offline**: Clear offline notice; **never displays financial records**.
   - **Session Expiry**: Privacy lock notice; **never displays financial records**.

## Design notes and implementation requirements

- **Budget Status Thresholds**:
  - Below 80%: **Within budget**
  - 80% to below 100%: **Approaching limit** (uses warning semantic tokens; e.g., 81.1% = `₹32,450.00 / ₹40,000.00`)
  - Exactly 100%: **Limit reached**
  - Above 100%: **Exceeded**
- **Charts & Drill-Down**:
  - The trend examples show six months (Jul–Dec 2026), with bars scaled to the `₹85,000.00` peak and numerical equivalents. The export groups income and net expenses under one link per month. Implement keyboard-operable drill-down for each metric and period, as well as expense categories, under the [approved reporting requirements](../../../requirements/dashboard-reporting.md#043-reporting-periods-filters-and-transaction-drill-down).
  - Expense breakdown supports signed values; category percentages are suppressed whenever any category has negative net expenses.
- **Accessibility.** Apply the [approved accessibility rules](../../../../DESIGN.md#accessibility-and-interaction-states), including 44 × 44 px minimum primary interactive targets, 2 px focus indicators with 2 px offsets, accessible names for icon-only actions, `outline` control boundaries, 200% text scaling and non-colour financial cues. Browser-rendered accessibility, responsiveness and interaction testing remain pending.
- **Shared components.** Use the [approved component specifications](../../../../DESIGN.md#component-specifications) for buttons, cards, navigation and tables.
