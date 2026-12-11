# Finventory — Batch 3: Accounts and Credit Card Management Guide

The project owner approved these Phase 0 design references in [Decision 10.3](../../../DECISIONS.md#decision-103--accounts-and-credit-card-management). Follow the [implementation considerations](../../../../DESIGN.md#batch-3-implementation-considerations), [account requirements](../../../requirements/accounts.md), [reconciliation requirements](../../../requirements/reconciliation.md) and [privacy policy](../../../PRIVACY.md).

---

## 1. Screen inventory

| Archived reference | Viewport | Appearance |
| :--- | :--- | :--- |
| [Account Overview (Mobile)](account_overview_mobile_light/code.html) | 390 px | Light |
| [Account Overview (Desktop)](account_overview_desktop_light/code.html) | 1280 px | Light |
| [Account Overview (Desktop Dark)](account_overview_desktop_dark/code.html) | 1280 px | Dark |
| [Account Details (Mobile)](account_details_mobile/code.html) | 390 px | Light |
| [Account Details (Desktop)](account_details_desktop/code.html) | 1280 px | Light |
| [Add & Edit Account Forms](add_edit_account_forms/code.html) | Responsive | Light |
| [Archived Account Management](archived_account_management/code.html) | Responsive | Light |
| [Account Lifecycle Confirmations & Restrictions](account_lifecycle_confirmations_restrictions/code.html) | Responsive | Light |
| [Credit Card Details (Mobile)](credit_card_details_mobile/code.html) | 390 px | Light |
| [Credit Card Details (Desktop)](credit_card_details_desktop/code.html) | 1280 px | Light |
| [Credit Card Edge Cases](credit_card_edge_cases/code.html) | Responsive | Light |
| [Credit Card Billing & Statement History](credit_card_billing_statement_history/code.html) | Responsive | Light |
| [Statement Confirmation & Discrepancy States](statement_confirmation_discrepancy_states/code.html) | Responsive | Light |
| [Credit Card Repayment (Transfer)](credit_card_repayment_transfer/code.html) | Responsive | Light |
| [Balance Reconciliation](balance_reconciliation_cash_bank_wallet_card/code.html) | Responsive | Light |

---

## 2. Responsive & Theme Adaptation

- **Mobile (`< 640 px`)**: Stacked account cards, 2-column summary metrics, compact transaction list rows, persistent 5-tab bottom navigation (`Accounts` active), and full-width contextual action buttons (44 × 44 px minimum).
- **Tablet (`640–1023 px`)**: Adaptive 2-column account groups (`md:grid-cols-2`), 3-column summary metrics (`md:grid-cols-3`), and the [approved tablet navigation rail or collapsible sidebar](../../../../DESIGN.md#responsive-behaviour-and-navigation) with full feature parity.
- **Desktop (`≥ 1024 px`)**: 240 px collapsible sidebar (`Accounts` active), responsive multi-column metric and account grids, structured transaction and statement tables, and centered/2-column form layouts.
- **Light & Dark**: [Desktop dark overview](account_overview_desktop_dark/code.html) demonstrates the dark surface hierarchy (`bg-dark-canvas`, `bg-dark-surface`, `text-dark-income`, `text-dark-expense`, `border-dark-outline`).

---

## 3. Financial Calculation & Lifecycle Rules

1. **Financial Position**:
   - `Current Assets = ₹2,45,800.00` (`Cash ₹5,800.00 + Bank ₹2,20,000.00 + Digital Wallet ₹20,000.00`). Available credit is never counted as an asset.
   - `Current Liabilities = ₹18,500.00`.
   - `Net Financial Position = ₹2,27,300.00` (excess credit included once as positive position).
2. **Credit Card Formulas**:
   - `Outstanding Liability = max(0, signed outstanding balance)`
   - `Excess Credit = max(0, -signed outstanding balance)`
   - `Calculated Available Credit = credit limit - signed outstanding balance` (can exceed the limit on overpayment or be negative when the limit is exceeded, and is hidden when no limit is configured)
   - `Credit Utilisation = max(0, signed outstanding balance / credit limit × 100)` (numeric percentage uncapped; visual bar capped at 100%; hidden when no limit is configured)
3. **Billing, Statements & Repayments**:
   - Statement-cycle billing with `Unpaid`, `Partially Paid`, `Paid`, and independent `Overdue` status.
   - Calculated vs user-confirmed amounts shown separately; confirming/correcting a statement does not mutate account balance.
   - Post-statement refunds require explicit user confirmation before allocation to billed dues.
   - Repayments are transfers (not expenses), allocated to the oldest outstanding statement dues first, then to unbilled amounts, counting carried-forward dues once, and never initiate actual banking payments.
4. **Reconciliation & Lifecycle**:
   - Balance adjustments affect account balances and net financial position. Exclude them from income, expenses, net savings, budgets and transfer totals. Confirmed statement dues stay unchanged.
   - Credit card reconciliation requires a non-negative amount and explicit `Outstanding Liability` or `Excess Credit` selection.
   - Archiving requires `₹0.00` balance; deletion requires no associated transactions and must follow the approved [recurring dependency rules](../../../requirements/recurring-transactions.md#0375-editing-pausing-and-deletion). Apply only the approved [lifecycle restrictions](../../../requirements/accounts.md#014-account-lifecycle).

## 4. Synthetic statement history

The [primary billing example](credit_card_billing_statement_history/code.html) shows ₹12,000 in remaining statement dues (₹15,000 confirmed less ₹3,000 allocated) and ₹6,500 unbilled, for ₹18,500 in outstanding liability. The older primary statement is paid in full. Against a ₹1,00,000 limit, calculated available credit is ₹81,500 and utilisation is 18.5%.

The ₹4,200 overdue statement belongs to a separate illustrative card. The refund discrepancy also uses a separate example. Neither contributes to the primary card’s dues or allocation. Follow the [approved oldest-outstanding-first repayment rules](../../../requirements/reconciliation.md#0366-credit-card-payment-allocation-and-billing-edge-cases).

Browser-rendered accessibility, responsiveness, interaction and financial integrity testing remain pending.
