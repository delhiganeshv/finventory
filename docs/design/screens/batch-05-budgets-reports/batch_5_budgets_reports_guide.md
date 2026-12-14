# Finventory — Batch 5: Budgets & Reports Adaptation Guide

## 1. Responsive Breakpoints & Layouts
- **Mobile (`<640 px`)**: Single-column stacked budget cards with lifecycle actions (`Edit Limit`, `Stop Renewal`, `Resume`, `Delete`), expandable category breakdown with icons, 6-month grouped Income/Net Expenses bar chart (`Jul – Dec 2026`, `Dec` marked incomplete) with numerical equivalents, bottom-sheet filters, and persistent bottom navigation.
- **Tablet (`640–1023 px`)**: Two-column category budget grids, inline period selector with popover/sheet filters, and side-by-side Income/Expense breakdown panels.
- **Desktop (`≥1024 px`)**: Complete collapsible sidebar (`Dashboard`, `Accounts`, `Transactions`, `Budgets`, `Reports`, `Recurring`, `Statement Imports`, `Settings`), `1200 px` max-width workspace, 3–4 column KPI and category budget grids, inline multi-select reporting filters, and grouped trend charts.

## 2. Dark Appearance Parity
- Apply the same features in light and dark appearances on mobile, tablet and desktop. The static screens illustrate selected states. Follow the [Batch 5 implementation considerations](../../../../DESIGN.md#batch-5-implementation-considerations) for complete filters, lifecycle actions and keyboard access.
- Use the saved category colours independently of financial colours. The mockups use illustrative category swatches. Each trend group has one numerical row with Income and Net Expenses. Positive net expenses represent spending and negative values represent net refunds.

## 3. Financial Calculation Rules & Status Thresholds
- **Budgets**:
  - `Utilised = Eligible Expenses − Completed Refunds`
  - `Remaining = Limit − Utilised`
  - `Utilisation % = (Utilised / Limit) × 100` (status evaluated before rounding or bounding visual progress)
  - `Overspent = max(0, Utilised − Limit)`
  - Status thresholds: `<80%` (`Within budget`), `80% to <100%` (`Approaching limit`), `100%` (`Limit reached`), `>100%` (`Exceeded`).
  - Visual progress indicators are bounded `0%–100%`; negative utilisation, remaining above limit, and percentages above `100%` are preserved.
  - Budget uniqueness is validated against the selected effective month (`Effective this month` vs `Effective next month`).
- **Reports**:
  - Trend grouping: `≤31 days` (daily), `>31 days to 12 months` (monthly), `>12 months` (yearly).
  - Negative expense chart: `Housing: ₹10,000.00` (+100% of positive track) and `Shopping: −₹150.00` (1.5% magnitude of negative track) on one consistent monetary scale with a visible zero baseline; all expense percentage contributions are suppressed.

## 4. Archived files

| Screen | Archived HTML |
| --- | --- |
| Budget overview | [Mobile light](budgets_overview_mobile_light/code.html) · [Desktop light](budgets_overview_desktop_light/code.html) · [Desktop dark](budgets_overview_desktop_dark/code.html) |
| Budget creation and editing | [Reference](budget_creation_editing/code.html) |
| History, renewal, resumption, deletion and calculation edge cases | [Reference](historical_budgets_lifecycle_edge_cases/code.html) |
| Budget transaction drill-down | [Reference](budget_transaction_drill_down/code.html) |
| Reports, expandable category breakdowns and trends | [Mobile light](reports_overview_mobile_light/code.html) · [Desktop light](reports_overview_desktop_light/code.html) · [Desktop dark](reports_overview_desktop_dark/code.html) |
| Trend grouping, negative bars, filters and report drill-down | [Reference](trend_grouping_negative_bars_report_filters/code.html) |
| Budget and report application states | [Reference](budgets_reports_application_states/code.html) |
