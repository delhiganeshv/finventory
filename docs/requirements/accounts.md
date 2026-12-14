# Approved financial account requirements

[Requirements index](../REQUIREMENTS.md)

## 01.1 Financial account scope

- Support multiple accounts across cash, bank accounts, digital wallets and credit cards.
- Track individual account balances, transfers and credit card liabilities.

## 01.2 Account information

- Record the account name, type, opening balance and opening balance date. Use INR as the fixed currency under the [approved financial conventions](user-management.md#financial-preferences).
- Allow an optional icon and colour. For credit cards, allow an optional credit limit, billing cycle and payment due dates.
- Calculate outstanding liability, excess credit, available credit and utilisation under the [approved credit card metric rules](reconciliation.md#credit-card-metrics-and-presentation). Reject a configured credit limit of zero or less. Apply the [financial text validation policy](../PRIVACY.md#financial-text-validation) to account names.
- Exclude account notes and sensitive banking identifiers. The [privacy policy](../PRIVACY.md) governs how account information is handled.

## 01.3 Balance calculation and transfers

- Derive balances from transactions and recalculate affected balances when transactions change.
- Link both sides of each inter-account transfer. Exclude transfers, opening balances and credit card repayments from income and expense calculations. Exclude transfers from budget calculations.
- Create the [default Cash account](#default-cash-account-initialisation-and-correction) during onboarding and support additional cash accounts.
- Treat ATM withdrawals, cash deposits and wallet top-ups as transfers. Treat ATM charges as expenses.
- Support explicit balance adjustments, cash reconciliation, negative bank balances and credit card overpayments.
- Treat a refund as a reversal of its associated expense.
- Apply [Decision 03.1](transactions.md#031-transaction-management-and-transaction-types) to transaction types, linked transaction changes and income and expense calculations.
- Apply [Decision 03.6](reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases) to refund and transfer dependencies, linked charges and reversals, and reconciliation across account types.

### Default Cash account initialisation and correction

- Under [Decision 06.2](user-management.md#062-user-onboarding), initialise one default Cash account with a ₹0 opening balance and the current financial date in the initial `Asia/Kolkata` timezone as its opening balance date. Create it once per verified user as part of workspace provisioning. Preserve intentional deletion under the [approved account lifecycle](#014-account-lifecycle).
- Allow the user to correct both the opening balance and opening balance date before associated transactions exist. Enforce this restriction when saving the correction. Use the updated amount as the account's starting balance and the updated date under the [existing transaction date validation rules](transactions.md#032-transaction-fields-and-validation).
- Keep the opening balance as an account initialisation record under [Decision 03.1](transactions.md#031-transaction-management-and-transaction-types). Creating the Cash account or correcting its opening fields creates no financial transaction and does not contribute to income, expenses or budget utilisation.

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

## 10.3 Accounts and Credit Card Management screen design

The project owner approved the [Batch 3 design references](../../DESIGN.md#batch-3--accounts-and-credit-card-management) in [Decision 10.3](../DECISIONS.md#decision-103--accounts-and-credit-card-management). Apply the [implementation considerations](../../DESIGN.md#batch-3-implementation-considerations) alongside Decisions 01.1–01.6, the approved [reconciliation rules](reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases) and [privacy policy](../PRIVACY.md).

Browser verification remains pending. Verify that account forms offer the approved fields and optional settings and that editing, transaction history, lifecycle actions and other approved workflows remain accessible across viewports and appearances.
