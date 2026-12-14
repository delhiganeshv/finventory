# Finventory — Batch 6: Recurring Transactions Design & Tablet Adaptation Guide

Use these static examples alongside the [approved design system](../../../../DESIGN.md#batch-6--recurring-transactions) and [recurring requirements](../../../requirements/recurring-transactions.md). The screens illustrate separate synthetic scenarios. Preserve every workflow and state in light and dark appearances. Automatic recording creates Finventory entries only and never initiates payments or accesses banking services.

---

## 1. Navigation & Overview Architecture

- **Navigation placement**:
  - **Mobile (below 640 px)**: Accessed via **More → Recurring** (preserves the 5-item bottom bar: `Home`, `Accounts`, `Add (+)`, `Activity`, `More`).
  - **Tablet (640–1023 px) & Desktop (1024 px and above)**: Dedicated **Recurring** item in the primary sidebar (`Dashboard`, `Accounts`, `Transactions`, `Budgets`, `Reports`, `Recurring`, `Statement Imports`, plus `Settings`).
- **KPI Summary**:
  1. **Active Rules** (e.g., `5` active, noting any auto-paused rules)
  2. **Pending Confirmation** (pending confirmations only)
  3. **Expected Income (Current Month)** + `Remaining`
  4. **Expected Expenses (Current Month)** + `Remaining`
- **Four Sections**:
  1. **Needs Attention** (default active tab whenever unresolved items exist: `Pending Confirmation`, `Failed`, or auto-paused rules)
  2. **Upcoming** (next 30 days; default active tab when Needs Attention is empty)
  3. **All Rules** (searchable, filterable, sortable directory of all rules)
  4. **Occurrence History** (newest scheduled date first by default, with Upcoming shown separately)
- **Prominent Action**: `Add Rule` primary button in the page header.

---

## 2. Tablet Adaptation (640–1023 px)

- **Shell**: Use the compact navigation rail or collapsible sidebar according to available width.
- **Overview**:
  - KPI strip adapts from four desktop columns to a **2×2 tablet grid**.
  - Section tabs scroll horizontally if needed with `min-h-[44px]` touch targets.
  - Filter bar stacks into **2 rows × 3 columns**; on mobile (`390 px`) filters collapse into a bottom sheet trigger.
- **Create / Edit Rule Form**:
  - Single-column form with `max-width: 720 px` centered, pairing compact fields (`Rule Name` + `Type`, `Amount Type` + `Amount/Estimate`, `Frequency` + `Interval`) into 2-column rows where space permits, while keeping the **3-date Schedule Preview** (`31 Jan 2027`, `28 Feb 2027`, `31 Mar 2027`) visible below or beside the schedule section.
- **Rule Details**:
  - 2-column summary header on wider layouts with lifecycle action bar wrapping cleanly (`Edit`, `Pause`/`Resume`, `Duplicate`, `Cancel`, `Delete` for unused rules only).
- **Confirmation & Recovery**:
  - Modal/sheet dialogs at `max-width: 560 px` on tablet/desktop; full-height bottom sheet on mobile.

---

## 3. Rule Configuration, Frequency & End Conditions

- **Entry Points**:
  - Direct via `Add Rule`.
  - Prefilled from an eligible existing transaction (never duplicates the source transaction).
- **Supported Types**: `Income`, `Expense`, `Transfer` (including fixed credit card repayments). `Refund` and `Balance Adjustment` are explicitly excluded.
- **Defaults (Direct Creation)**:
  - Transaction Type: `Expense`
  - Amount Type: `Fixed`
  - Frequency: `Monthly` (Interval `1`)
  - Recording Mode: `Manual Confirmation` (internal-only `Automatic Recording` is optional and never initiates external bank payments)
  - Start Date: Today in the financial timezone (default `Asia/Kolkata`) (for prefilled creation from an existing transaction: next aligned date after today)
  - End Condition: `No end date`
- **Conditional fields**:
  - For Income and Expense, derive the type from the selected category. For transfers, replace the account and category controls with distinct source and destination accounts.
  - Offer applicable optional descriptions and payment methods. Show the inclusive end date or positive occurrence count only for the selected end condition.
- **Field Constraints**:
  - Rule name: ≤ 50 characters
  - Variable rules require Manual Confirmation. If the optional estimate is missing, show “Estimate unavailable” and flag incomplete projections.
  - `Last Day of Month` option clamps shorter months cleanly (e.g., `31 Jan 2027` → `28 Feb 2027` → `31 Mar 2027`).
- **End Condition Counting**:
  - **Counts toward `End after N occurrences`**: `Recorded`, `Skipped`, `Failed`, `Record Deleted`.
  - **Does NOT count**: dates elapsed while the rule is `Paused`.
- **Lifecycle**:
  - Statuses: `Active`, `Paused`, `Completed`, `Cancelled`.
  - Editing affects **future occurrences only**; `Start Date` is locked once the first occurrence is due.
  - Dependency-driven pause (e.g., archived account or category) requires **manual resumption** after resolving the dependency.
  - Unused rules may be `Deleted`; rules with recorded/processed occurrences use `Cancel` (with choice to **retain** or **skip** unresolved occurrences).

---

## 4. Occurrence Lifecycle & Recovery

- **Exact 6 Occurrence Statuses**:
  1. `Upcoming`
  2. `Pending Confirmation`
  3. `Recorded`
  4. `Skipped`
  5. `Failed`
  6. `Record Deleted`
- **Individual Occurrence Actions**:
  - Confirming allows editing the amount, date, accounts, category and applicable optional fields for **that occurrence only**.
  - Require explicit confirmation before skipping an occurrence. Overdue items remain surfaced in `Needs Attention` with overdue badge.
  - Non-blocking warnings (e.g., budget approaching/exceeded) inform without blocking confirmation.
- **Failure & Duplicate Recovery**:
  - Failure reasons: `Account unavailable`, `Category unavailable`, `Invalid transaction configuration`.
  - `Possible duplicate` moves automatic occurrences to `Pending Confirmation` for side-by-side duplicate review. Let the user associate an eligible existing record with its original source, confirm a separate legitimate transaction or explicitly confirm skipping.
  - `Record Deleted` (when the linked transaction is deleted from Transaction History) offers `Record Again` via manual confirmation. Never automatically recreate a transaction or store a hidden copy. Revalidate and check duplicates. The choice of retained fields remains deferred to privacy and data design.

---

## 5. Expected & Remaining Expected Rules (Decisions 03.7.6 & 10.5.1)

- **Synthetic Isolated Example**:
  - A **₹1,000.00 December** recurring expense is confirmed and recorded in **January** for **₹950.00**:
    - **Before recording**: December shows `Actual: ₹0.00`, `Expected: ₹1,000.00`, `Remaining Expected: ₹1,000.00`.
    - **After recording in Jan for ₹950.00**:
      - **December (Scheduled month)**: `Actual: ₹0.00`, `Expected: ₹950.00`, `Remaining Expected: ₹0.00`.
      - **January (Actual month)**: `Actual: ₹950.00`, `Expected from this occurrence: ₹0.00`, `Remaining Expected: ₹0.00`.
- For an unresolved variable occurrence without an estimate, show the amount as unavailable and flag affected expected and remaining expected projections as incomplete. Never substitute zero. Earlier unresolved items stay accessible through Needs Attention. Unresolved projections never affect actual balances, income, expenses, budgets or net savings.

---

## 6. Search, Filters, Sorting, Reminders & Application States

- **Search & Filters**: Search by rule name/description; filter by `Rule status`, `Transaction type`, `Account`, `Category`, `Frequency`, `Recording mode`.
- **Sorting**: `Next scheduled date (asc)` (default, rules without a next date last), `Rule name`, `Amount`, `Creation date`.
- **In-App Reminders**: Optional lead times (`1 day`, `3 days`, `7 days` before), in-app only (no email, SMS, or external push). Notify for confirmation required, automatic execution failure, automatic pause, rule completion, insufficient balance and exceeded credit limit. Both upcoming reminders and automatic-recording success notices are optional and **disabled by default**.
- **[Application states](recurring_application_dependency_states/code.html)**:
  1. No recurring rules
  2. No upcoming occurrences
  3. No items needing attention
  4. Missing variable estimate
  5. Overdue confirmation
  6. Recoverable failure
  7. Dependency-driven pause
  8. Possible duplicate
  9. Cancel & skip confirmation
  10. Record Deleted recovery
  11. Loading and a separate failure state with retry
  12. Hide financial data offline and reconnect with a valid session. After expiry, require sign-in again.

## 7. Archived screens

| Screen | Archived HTML |
| --- | --- |
| Overview, Needs Attention, Upcoming and rule management | [Mobile light](recurring_overview_mobile_light/code.html) · [Desktop light](recurring_overview_desktop_light/code.html) · [Desktop dark](recurring_overview_desktop_dark/code.html) |
| Creation, editing and schedule preview | [Reference](create_edit_recurring_rule/code.html) |
| Rule details, lifecycle and Occurrence History | [Reference](rule_details_lifecycle_occurrence_history/code.html) |
| Confirmation, failure recovery, duplicate resolution and Record Again | [Reference](occurrence_confirmation_failure_duplicate_recovery/code.html) |
| Expected and remaining expected amounts and in-app reminders | [Reference](expected_projections_in_app_reminders/code.html) |
| Application and dependency states | [Reference](recurring_application_dependency_states/code.html) |
