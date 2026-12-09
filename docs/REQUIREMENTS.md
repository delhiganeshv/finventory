# Requirements

## Approved product direction

Finventory’s long-term vision is a **Personal Finance Manager**, with an **Expense Tracker** as the Phase 0 scope. Phase 0 work is limited to documentation. Prioritise simplicity, privacy, maintainability and extensibility when defining requirements.

## Approved constraints

The [privacy policy](PRIVACY.md) governs any future financial data handling. Financial data export and permanent deletion are required capabilities, subject to documented backup retention policies. Apply privacy validation and sanitisation to manually entered and imported transaction descriptions.

## Approved financial account requirements

### 01.1 Financial account scope

- Support multiple accounts across cash, bank accounts, digital wallets and credit cards.
- Track individual account balances, transfers and credit card liabilities.

### 01.2 Account information

- Record the account name, type, opening balance and opening balance date. Use INR as the default currency.
- Allow an optional icon and colour. For credit cards, allow an optional credit limit, billing cycle and payment due dates.
- Calculate outstanding balance, available credit and credit utilisation for credit cards.
- Exclude account notes and sensitive banking identifiers. The [privacy policy](PRIVACY.md) governs how account information is handled.

### 01.3 Balance calculation and transfers

- Derive balances from transactions and recalculate affected balances when transactions change.
- Link both sides of each inter-account transfer. Exclude transfers, opening balances and credit card repayments from income and expense calculations. Exclude transfers from budget calculations.
- Create a default Cash account during onboarding and support additional cash accounts.
- Treat ATM withdrawals, cash deposits and wallet top-ups as transfers. Treat ATM charges as expenses.
- Support explicit balance adjustments, cash reconciliation, negative bank balances and credit card overpayments.
- Treat a refund as a reversal of its associated expense.
- Apply [Decision 03.1](#031-transaction-management-and-transaction-types) to transaction types, linked transaction changes and income and expense calculations.

### 01.4 Account lifecycle

- Support account creation, editing, archiving and restoration. Allow changes to names, icons and colours. Restrict account type changes once transactions exist.
- Require a zero balance to archive an account. Preserve its transaction history and exclude archived accounts from new transaction selection.
- Allow individual account deletion only when there are no associated transactions. Users retain their permanent data deletion rights under the [privacy policy](PRIVACY.md).

### 01.5 Credit card billing

- Show billed and unbilled amounts, statement dues and partial payments.
- Let users confirm or correct statement amounts. Distinguish calculated amounts from confirmed amounts.
- Provide in-app payment reminders.
- Defer equated monthly instalments (EMI), interest calculations and minimum amount due tracking.
- Payment allocation rules and billing edge cases remain pending.

### 01.6 Account overview

- Combine summary cards with grouped account lists and display assets and liabilities separately.
- Make the overview responsive on mobile and desktop.

## Approved UI and UX requirements

### 02.1 Visual direction

Use a minimal, premium, Apple-inspired design with neutral monochrome surfaces, subtle green accents, restrained use of colour and generous whitespace.

### 02.2 Typography

- Use self-hosted Inter with a system font fallback. Use regular, medium and semibold weights and tabular numerals.
- Use Indian currency and number formatting.

### 02.3 Platform and navigation

- Provide a mobile-first, online-first progressive web app (PWA). Give mobile and desktop equal priority, test both equally and maintain feature parity. Adapt layouts for mobile, tablet and desktop.
- Use bottom navigation on mobile and a collapsible sidebar on desktop. Make quick transaction entry prominent.
- Offer PWA installation where supported and provide a clear offline state. Defer offline financial operations and synchronisation.
- Cache only non-sensitive application assets. Never cache financial records or authenticated API responses through service workers.
- Obtain approval for mobile and desktop Google Stitch screen designs with tablet adaptation guidelines before implementation.

### 02.4 Appearance and theme

- Provide light, dark and system appearance, with system appearance as the default. Persist the user's manual theme preference through Settings.
- Use semantic colour tokens and target WCAG 2.2 AA accessibility. Defer custom themes.

### 02.5 Design system and component styling

- Use a custom, minimal, framework-independent design system with reusable components and semantic design tokens. Apply decisions 01.1–01.6 and 02.1–02.4 alongside this decision.
- Use a 4 px spacing base, card corner radii of 12–16 px and button corner radii of 8–12 px. Use minimal outlined input fields, thin neutral borders, minimal elevation and one consistent outlined icon family.
- Use muted green for primary actions and a neutral outline for secondary actions. Use green for income, muted red for expenses and neutral styling for transfers. Always include a visible cue beyond colour for financial meaning.
- Use subtle animations with reduced-motion support. Give primary interactive controls a minimum touch target of 44 × 44 px and target WCAG 2.2 AA accessibility.
- Support loading, empty, error, offline, focus and disabled states. Avoid excessive gradients, glassmorphism and decorative effects.

| Component | Mobile | Desktop |
| --- | --- | --- |
| Forms | Full-screen or bottom sheet | Dialog or side panel |
| Account cards | Stacked | Responsive grid |
| Transactions | Compact lists | Data tables |
| Filters | Bottom sheets | Inline controls |
| Navigation | Bottom navigation | Collapsible sidebar |

Maintain feature parity and give mobile and desktop equal priority in design and testing.

### 02.6 Refined design tokens and component specifications

- Apply the approved light and dark semantic colour palettes, self-hosted Inter hierarchy with weights 400, 500 and 600, tabular numerals and Indian currency formatting.
- Use spacing steps of 4, 8, 12, 16, 24, 32 and 48 px, a 14 px default card radius and a 10 px default button radius.
- Use mobile layouts below 640 px, tablet layouts at 640–1023 px and desktop layouts at 1024 px and above. Use a 240 px expanded and 72 px collapsed desktop sidebar with a maximum content width of 1200 px.
- Apply the approved responsive component patterns and interaction states. Use functional motion tokens with reduced-motion support, 44 × 44 px minimum primary targets, offset focus indicators and contrast for essential control boundaries.
- Support 200% browser text scaling and large financial amounts without clipping. Continue to target WCAG 2.2 AA in both appearances.

See [DESIGN.md](../DESIGN.md) for exact token values, component specifications and the [Stitch reference discrepancies](../DESIGN.md#stitch-reference-discrepancies). Phase 0 remains documentation-only.

## Approved transaction requirements

### 03.1 Transaction Management and Transaction Types

#### Transaction types and management

- Support five system-controlled transaction types comprising Income, Expense, Transfer, Refund and Balance Adjustment. Users cannot create, rename, delete or modify transaction types or change their financial behaviour.
- Record opening balances as account initialisation records and omit them from user-selectable transaction types.
- Support creating, viewing, editing and deleting transactions. Automatically recalculate affected account balances when transactions change.
- Record transaction amounts as positive values and determine financial direction from the transaction type and operation context. Support both positive and negative balance adjustments.
- Manage both sides of each transfer as a single logical transaction. Prevent transfers between the same account.
- Support full, partial and multiple refunds linked to the original expense. Cap cumulative refunds at the original expense amount.
- Prevent edits and deletions from leaving orphaned linked transactions.

#### Financial calculation rules

- Exclude transfers, opening balances and balance adjustments from income and expense calculations.
- Classify credit card repayments, ATM withdrawals, cash deposits and wallet top-ups as transfers. Classify ATM charges and credit card fees as expenses.
- Apply refunds as reversals of their original expenses and exclude refunds from income.

#### Categories

- Provide default income and expense categories. Support user-defined categories with custom names and colours and no product-imposed limit on their number.
- Keep category colours independent of transaction semantic colours. Present category colours accessibly in light and dark appearances in line with the [approved design specification](../DESIGN.md#semantic-colour-tokens).
- Preserve historical transactions when categories are archived.

| Transaction type | Category |
| --- | --- |
| Income | Income category |
| Expense | Expense category |
| Transfer | Not applicable |
| Refund | Inherited from the original expense |
| Balance Adjustment | Not applicable |

See [Decision 03.2](#032-transaction-fields-and-validation) for how category selection determines Income or Expense during entry.

#### Acceptance criteria

- The system supports exactly Income, Expense, Transfer, Refund and Balance Adjustment. Users cannot add, rename, delete or modify those types or their financial behaviour. An opening balance sets the account's starting balance and is absent from transaction type selection.
- A user can create, view, edit and delete transactions. Each successful creation, edit or deletion automatically recalculates all affected account balances.
- Recorded transaction amounts are positive. Transaction type and operation context determine the balance effect. A balance adjustment can raise or lower the affected balance.
- Creating, editing or deleting a transfer manages both sides together and recalculates the affected balances. A transfer with the same source and destination account is rejected.
- An expense can have a single full refund, a single partial refund or multiple refunds. Every refund remains linked to its original expense, and cumulative refunds stay at or below the original expense amount. Transaction edits and deletions never leave one side of a transfer orphaned or a refund without its original expense.
- Income and expense totals exclude transfers, opening balances and balance adjustments. Credit card repayments, ATM withdrawals, cash deposits and wallet top-ups follow the transfer rule. ATM charges and credit card fees count as expenses. Refunds reduce expense totals and contribute zero to income totals.
- Default income and expense categories are available. Users can create custom categories with their own names and colours without a product-imposed category count limit. Each transaction type follows the category applicability table.
- Category colour changes apply independently of transaction semantic colours. Category names remain readable in light and dark appearances, and users can identify the category without relying on colour alone. Archiving a category preserves its historical transactions.

### 03.2 Transaction Fields and Validation

#### Category-derived transaction types

- Associate each income category with the system-controlled Income type and each expense category with the system-controlled Expense type. During transaction entry, automatically determine Income or Expense from the selected category. Keep the transaction type and category logically separate.
- When a user creates a custom category, let them specify its name, associated type (Income or Expense) and custom colour. Provide separate default Uncategorized categories for Income and Expense.
- Prevent changes to a category's associated transaction type once transactions reference it. Preserve historical financial calculations when categories are renamed, recoloured or archived.
- Require explicit confirmation to change an existing transaction between Income and Expense. Apply the linked transaction rules in [Decision 03.1](#031-transaction-management-and-transaction-types) to edits.
- Keep transfers, refunds and balance adjustments as explicit operations. A refund retains the Refund type and inherits its classification as specified below.

#### Transaction fields and defaults

| Field | Requirement | Default |
| --- | --- | --- |
| Amount | Mandatory for all transaction types | Empty |
| Transaction date | Mandatory for all transaction types | Today |
| Transaction type | Automatically determined from category selection for Income and Expense or from the explicit operation | Expense entry |
| Category | Mandatory for Income and Expense, inherited for Refund and inapplicable to Transfer and Balance Adjustment | Type-specific Uncategorized for Income and Expense |
| Account | Mandatory for Income, Expense, Refund and Balance Adjustment. Transfer requires source and destination accounts. | Pending Decision 03.4 |
| Subcategory | Optional, subject to Decision 03.3 | None |
| Description | Optional for all transaction types | Empty |
| Payment method | Optional for all types except Balance Adjustment, where it is inapplicable | None |
| Transaction time | Optional for all transaction types | None |

#### Transaction-specific fields

| Transaction type | Required information |
| --- | --- |
| Income | Account and income category |
| Expense | Account and expense category |
| Transfer | Source account and destination account |
| Refund | Original expense reference and refund receiving account. Inherit the category and any subcategory from the original expense. The receiving account may differ from the original payment account. |
| Balance Adjustment | Account and explicit increase or decrease direction |

#### Payment methods

- Provide an optional, system-controlled list of payment methods. Filter available methods by account type and transaction operation. Support relevant methods such as Cash, UPI, Debit Card, Credit Card, NEFT, IMPS, RTGS and Digital Wallet.
- Keep payment methods logically separate from financial accounts and transaction types. Apply the [transaction privacy restrictions](PRIVACY.md#transaction-privacy-restrictions) to payment information.

#### System-managed information

Automatically maintain a unique transaction identifier, transaction type, creation timestamp, last modification timestamp, entry source (manual or statement import), and transaction relationships for transfers and refunds. These requirements describe application behaviour. Database schema design remains an architecture decision.

#### Validation rules

- Require an amount greater than zero. Support up to two decimal places for INR amounts.
- Require the transaction date to be today or earlier and on or after the opening balance date of every affected account. Require a refund date to be on or after the original expense date.
- Require accounts and categories to belong to the authenticated user. Exclude archived accounts from selection for new transactions. Require category selection to match the transaction's financial behaviour and any selected payment method to be compatible with the account and operation.
- Require distinct source and destination accounts for transfers. Limit each refund to the remaining refundable amount. Require an explicit increase or decrease direction for balance adjustments.
- Limit descriptions to 250 characters and apply the [privacy validation and sanitisation requirements](PRIVACY.md#transaction-privacy-restrictions) to both entry sources.
- Show warnings for insufficient account balances and exceeded credit limits while allowing otherwise valid transactions to be recorded.

#### Deferred features

- Custom transaction fields.
- Transaction tags.
- Future-dated transactions.
- A separate merchant field.

#### Acceptance criteria

- Selecting an income category during transaction entry yields an Income transaction. Selecting an expense category yields an Expense transaction. The selected category and resulting type are distinct properties of the transaction.
- A user creating a custom category can set its name, choose Income or Expense as its associated type and select its colour. Two default categories are named Uncategorized, one associated with Income and one with Expense. Selecting either during entry yields its associated type.
- Any attempt to change the associated type of a category that transactions reference is rejected. Renaming, recolouring or archiving a referenced category preserves historical financial calculations.
- An edit that would change an existing transaction from Income to Expense or from Expense to Income requires explicit confirmation before the new type takes effect.
- Entry applies the approved defaults in the field table. Each operation requires its listed fields and can be recorded with applicable optional fields empty. Balance Adjustment has no payment method.
- A refund can be recorded into an eligible account different from the original payment account and keeps its Refund type while inheriting the original category and any subcategory. Transfers and balance adjustments can be recorded without a category.
- Payment method choices follow the account type and operation. Incompatible choices are rejected, and selecting a valid method preserves the account and transaction type as distinct properties.
- Recorded transactions receive a unique identifier, their system-determined type, creation and modification timestamps, and the correct entry source. Edits update the modification timestamp. Transfers and refunds retain the relationships required by Decision 03.1.
- Validation rejects zero or negative amounts, INR amounts with more than two decimal places, future dates, and dates before any affected account's opening balance date. A refund before the original expense date or above the remaining refundable amount is rejected.
- Accounts and categories outside the authenticated user's ownership are rejected. Archived accounts are unavailable for new transactions, and categories incompatible with the financial behaviour are rejected. Transfers between the same account and balance adjustments missing a direction fail validation.
- Both manual and imported descriptions are checked against the 250-character limit and undergo privacy validation and sanitisation. Transaction entry and import keep the prohibited information listed in the privacy policy out of retained transaction data.
- Otherwise valid transactions can be recorded when a balance is insufficient or a credit limit is exceeded, with the applicable warning shown.

## Pending requirements and designs

- Approval of the mobile and desktop Google Stitch screen designs with tablet adaptation guidelines, and production accessibility verification. See the [pending design and accessibility work](../DESIGN.md#pending-screen-designs-and-accessibility-verification).
- Other remaining Phase 0 feature requirements and acceptance criteria.
- Technical architecture and implementation specifications. The approved PWA direction defines the product experience while technical platform support details remain open.

### Pending transaction and category decisions

- Detailed category and subcategory management (Decision 03.3).
- Default account selection and transaction entry experience (Decision 03.4).
- Detailed description sanitisation rules. See the [privacy policy](PRIVACY.md#pending-decisions).
- Optional category icons.
- Refund, transfer and reconciliation edge cases.
- Credit card payment allocation and billing edge cases.

### Workflow and privacy details

- Which remaining workflows and statement formats are in scope?
- What fields may be retained after import, and how should sanitisation be verified?
- What data, formats and user flows should export cover?
- What should deletion cover and how should completion be communicated?

Record approvals in the [decision log](DECISIONS.md) and update this document with the agreed scope and acceptance criteria.
