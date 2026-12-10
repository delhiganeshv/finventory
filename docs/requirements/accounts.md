# Approved financial account requirements

[Requirements index](../REQUIREMENTS.md)

## 01.1 Financial account scope

- Support multiple accounts across cash, bank accounts, digital wallets and credit cards.
- Track individual account balances, transfers and credit card liabilities.

## 01.2 Account information

- Record the account name, type, opening balance and opening balance date. Use INR as the default currency.
- Allow an optional icon and colour. For credit cards, allow an optional credit limit, billing cycle and payment due dates.
- Calculate outstanding liability, excess credit, available credit and utilisation under the [approved credit card metric rules](reconciliation.md#credit-card-metrics-and-presentation). Reject a configured credit limit of zero or less. Apply the [financial text validation policy](../PRIVACY.md#financial-text-validation) to account names.
- Exclude account notes and sensitive banking identifiers. The [privacy policy](../PRIVACY.md) governs how account information is handled.

## 01.3 Balance calculation and transfers

- Derive balances from transactions and recalculate affected balances when transactions change.
- Link both sides of each inter-account transfer. Exclude transfers, opening balances and credit card repayments from income and expense calculations. Exclude transfers from budget calculations.
- Create a default Cash account during onboarding and support additional cash accounts.
- Treat ATM withdrawals, cash deposits and wallet top-ups as transfers. Treat ATM charges as expenses.
- Support explicit balance adjustments, cash reconciliation, negative bank balances and credit card overpayments.
- Treat a refund as a reversal of its associated expense.
- Apply [Decision 03.1](transactions.md#031-transaction-management-and-transaction-types) to transaction types, linked transaction changes and income and expense calculations.
- Apply [Decision 03.6](reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases) to refund and transfer dependencies, linked charges and reversals, and reconciliation across account types.

## 01.4 Account lifecycle

- Support account creation, editing, archiving and restoration. Allow changes to names, icons and colours. Restrict account type changes once transactions exist.
- Require a zero balance to archive an account. Preserve its transaction history and exclude archived accounts from new transaction selection.
- Require explicit restoration before recording a [reversal involving an archived account](reconciliation.md#0364-transfer-editing-and-deletion).
- Allow individual account deletion only when there are no associated transactions. Users retain their permanent data deletion rights under the [privacy policy](../PRIVACY.md).
- Apply [Decision 03.7](recurring-transactions.md#0375-editing-pausing-and-deletion) when recurring rules reference an account being archived, restored or deleted.

## 01.5 Credit card billing

- Show billed and unbilled amounts, statement dues and partial payments.
- Let users confirm or correct statement amounts. Distinguish calculated amounts from confirmed amounts.
- Provide in-app payment reminders based on the [financial timezone](recurring-transactions.md#financial-timezone) and remaining dues.
- Defer equated monthly instalments (EMI), interest calculations and minimum amount due tracking.
- Apply the [approved statement-cycle billing and payment allocation rules](reconciliation.md#0366-credit-card-payment-allocation-and-billing-edge-cases), including the treatment of refunds, reversals and historical changes.

## 01.6 Account overview

- Combine summary cards with grouped account lists and display assets and liabilities separately.
- Make the overview responsive on mobile and desktop. Include credit card excess credit once as a positive financial position and omit available credit from assets.
