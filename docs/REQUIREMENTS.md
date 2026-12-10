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
- Calculate outstanding liability, excess credit, available credit and utilisation under the [approved credit card metric rules](#credit-card-metrics-and-presentation). Reject a configured credit limit of zero or less. Apply the [financial text validation policy](PRIVACY.md#financial-text-validation) to account names.
- Exclude account notes and sensitive banking identifiers. The [privacy policy](PRIVACY.md) governs how account information is handled.

### 01.3 Balance calculation and transfers

- Derive balances from transactions and recalculate affected balances when transactions change.
- Link both sides of each inter-account transfer. Exclude transfers, opening balances and credit card repayments from income and expense calculations. Exclude transfers from budget calculations.
- Create a default Cash account during onboarding and support additional cash accounts.
- Treat ATM withdrawals, cash deposits and wallet top-ups as transfers. Treat ATM charges as expenses.
- Support explicit balance adjustments, cash reconciliation, negative bank balances and credit card overpayments.
- Treat a refund as a reversal of its associated expense.
- Apply [Decision 03.1](#031-transaction-management-and-transaction-types) to transaction types, linked transaction changes and income and expense calculations.
- Apply [Decision 03.6](#036-refund-transfer-and-reconciliation-edge-cases) to refund and transfer dependencies, linked charges and reversals, and reconciliation across account types.

### 01.4 Account lifecycle

- Support account creation, editing, archiving and restoration. Allow changes to names, icons and colours. Restrict account type changes once transactions exist.
- Require a zero balance to archive an account. Preserve its transaction history and exclude archived accounts from new transaction selection.
- Require explicit restoration before recording a [reversal involving an archived account](#0364-transfer-editing-and-deletion).
- Allow individual account deletion only when there are no associated transactions. Users retain their permanent data deletion rights under the [privacy policy](PRIVACY.md).
- Apply [Decision 03.7](#0375-editing-pausing-and-deletion) when recurring rules reference an account being archived, restored or deleted.

### 01.5 Credit card billing

- Show billed and unbilled amounts, statement dues and partial payments.
- Let users confirm or correct statement amounts. Distinguish calculated amounts from confirmed amounts.
- Provide in-app payment reminders based on the [financial timezone](#financial-timezone) and remaining dues.
- Defer equated monthly instalments (EMI), interest calculations and minimum amount due tracking.
- Apply the [approved statement-cycle billing and payment allocation rules](#0366-credit-card-payment-allocation-and-billing-edge-cases), including the treatment of refunds, reversals and historical changes.

### 01.6 Account overview

- Combine summary cards with grouped account lists and display assets and liabilities separately.
- Make the overview responsive on mobile and desktop. Include credit card excess credit once as a positive financial position and omit available credit from assets.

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
- See [Decision 03.6](#036-refund-transfer-and-reconciliation-edge-cases) for completed refunds, linked transfer charges and reversals, and detailed edit and deletion restrictions. See [Decision 03.8](#038-statement-imports-and-duplicate-detection) for importing and matching these transactions.

#### Financial calculation rules

- Exclude transfers, opening balances and balance adjustments from income and expense calculations.
- Classify credit card repayments, ATM withdrawals, cash deposits and wallet top-ups as transfers. Classify ATM charges and credit card fees as expenses.
- Apply refunds as reversals of their original expenses and exclude refunds from income.

#### Categories

See [Decision 03.3](#033-categories-and-subcategories) for category management, defaults and historical presentation.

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
- Each transaction type follows the category applicability table.

### 03.2 Transaction Fields and Validation

#### Category-derived transaction types

- Associate each income category with the system-controlled Income type and each expense category with the system-controlled Expense type. During transaction entry, automatically determine Income or Expense from the selected category. Keep the transaction type and category logically separate.
- Apply the [category attributes, lifecycle rules and defaults in Decision 03.3](#033-categories-and-subcategories).
- Require explicit confirmation to change an existing transaction between Income and Expense. Apply the linked transaction rules in [Decision 03.1](#031-transaction-management-and-transaction-types) to edits.
- Keep transfers, refunds and balance adjustments as explicit operations. A refund retains the Refund type and inherits its classification as specified below.

#### Transaction fields and defaults

| Field | Requirement | Default |
| --- | --- | --- |
| Amount | Mandatory for all transaction types | Empty |
| Transaction date | Mandatory for all transaction types | Today in the financial timezone |
| Transaction type | Automatically determined from category selection for Income and Expense or from the explicit operation | Expense entry |
| Category | Mandatory for Income and Expense, inherited for Refund and inapplicable to Transfer and Balance Adjustment | Type-specific Uncategorized for Income and Expense |
| Account | Mandatory for Income, Expense, Refund and Balance Adjustment. Transfer requires source and destination accounts. | See the [account selection rules in Decision 03.4](#default-account-selection) |
| Subcategory | Optional, as specified in [Decision 03.3](#033-categories-and-subcategories) | None |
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

Automatically maintain a unique transaction identifier, transaction type, creation timestamp, last modification timestamp, [entry source](#entry-source-classification), and transaction relationships for transfers and refunds. See [Decision 03.7](#0372-supported-transaction-types-and-fields) for recurring links and recording modes and [Decision 03.8](#0386-transfer-refund-and-recurring-transaction-matching) for imported transactions that fulfil an occurrence. These requirements describe application behaviour. Database schema design remains an architecture decision.

#### Validation rules

- Require an amount greater than zero. Support up to two decimal places for INR amounts.
- Require the transaction date to be today or earlier in the [financial timezone](#financial-timezone) and on or after the opening balance date of every affected account. Require a refund date to be on or after the original expense date.
- Require accounts and categories to belong to the authenticated user. Exclude archived accounts from selection for new transactions. Require category selection to match the transaction's financial behaviour and any selected payment method to be compatible with the account and operation.
- Require distinct source and destination accounts for transfers. Limit each refund to the remaining refundable amount. Require an explicit increase or decrease direction for balance adjustments.
- Limit descriptions to 250 characters and apply the [privacy validation and sanitisation requirements](PRIVACY.md#financial-text-validation) to transaction descriptions across entry sources and edits.
- Show warnings for insufficient account balances and exceeded credit limits while allowing otherwise valid transactions to be recorded.

#### Deferred features

- Custom transaction fields.
- Transaction tags.
- Future-dated transactions.
- A separate merchant field.

#### Acceptance criteria

- Selecting an income category during transaction entry yields an Income transaction. Selecting an expense category yields an Expense transaction. The selected category and resulting type are distinct properties of the transaction.
- Selecting either type-specific Uncategorized category during entry yields its associated type.
- An edit that would change an existing transaction from Income to Expense or from Expense to Income requires explicit confirmation before the new type takes effect.
- Entry applies the approved defaults in the field table. Each operation requires its listed fields and can be recorded with applicable optional fields empty. Balance Adjustment has no payment method.
- A refund can be recorded into an eligible account different from the original payment account and keeps its Refund type while inheriting the original category and any subcategory. Transfers and balance adjustments can be recorded without a category.
- Payment method choices follow the account type and operation. Incompatible choices are rejected, and selecting a valid method preserves the account and transaction type as distinct properties.
- Recorded transactions receive a unique identifier, their system-determined type, creation and modification timestamps, and the correct entry source. Edits update the modification timestamp. Transfers and refunds retain the relationships required by Decision 03.1.
- Validation rejects zero or negative amounts, INR amounts with more than two decimal places, future dates in the financial timezone, and dates before any affected account's opening balance date. A refund before the original expense date or above the remaining refundable amount is rejected.
- Accounts and categories outside the authenticated user's ownership are rejected. Archived accounts are unavailable for new transactions, and categories incompatible with the financial behaviour are rejected. Transfers between the same account and balance adjustments missing a direction fail validation.
- Manual and imported descriptions, including edits, pass the [financial text validation policy](PRIVACY.md#financial-text-validation) and the 250-character limit. A locally rejected description is never sent, and a permitted optional description can be cleared.
- Otherwise valid transactions can be recorded when a balance is insufficient or a credit limit is exceeded, with the applicable warning shown.
- Apply [Decision 03.6](#036-refund-transfer-and-reconciliation-edge-cases) to dependency checks, concurrent refunds, linked transfer updates and reconciliation.

### 03.3 Categories and Subcategories

#### Hierarchy and attributes

Support up to two levels, Category and Subcategory, with no product-imposed limit on user-defined categories or subcategories. Subcategories are optional. Users can assign transactions directly to parent categories. Apply the [category-derived transaction behaviour](#032-transaction-fields-and-validation) to both levels.

| Attribute | Category | Subcategory |
| --- | --- | --- |
| Name | Mandatory | Mandatory |
| Transaction type | Income or Expense | Inherited from the parent |
| Parent category | Not applicable | Mandatory |
| Colour | Customisable | Inherited by default and customisable |
| Icon | Optional | Optional |
| Display order | Supported | Supported |
| Status | Active or Archived | Active or Archived |

#### Lifecycle management

- Support creating, renaming, recolouring, changing icons, reordering, archiving and restoring categories and subcategories. Reflect name, colour and icon changes in historical transaction presentation.
- Preserve historical transactions when categories or subcategories are archived. Exclude archived entries from new transaction selection. Archiving a parent makes all its subcategories unavailable for new transactions. Restoring the parent preserves each subcategory's individual archive status.
- Allow deletion only when there are no associated transactions or dependent subcategories. Resolve dependent subcategories before deleting their parent.
- Allow a parent category's transaction type to change only if neither the category nor any of its subcategories has associated transactions.
- Allow an unused subcategory to move only between parents of the same transaction type. Prevent moving a subcategory with historical transactions, including an archived subcategory.
- Apply [Decision 03.7](#0375-editing-pausing-and-deletion) to recurring rules referencing categories being renamed, archived, restored, deleted or changed to another transaction type. Apply [Decision 03.8](#0384-categorisation-and-bulk-editing) to categorisation rules referencing archived categories.

#### Colours and icons

- Provide a predefined colour palette, a custom colour picker and HEX input for both levels. Subcategories inherit the parent colour unless explicitly overridden. Allow parent categories to reset to their default colours and subcategories to reset to inherited colours.
- Use the consistent outlined icon family approved in [Decision 02.5](#025-design-system-and-component-styling). Make icon selection searchable and group icons by purpose. Allow users to remove icons at either level.
- Present category colours accessibly in light and dark appearances and keep them independent of financial semantic colours. Keep category names readable and identifiable without relying on colour alone. See the [design specification](../DESIGN.md#semantic-colour-tokens).

#### Validation rules

- Require names of 1–50 characters after trimming leading and trailing whitespace. Support Unicode, regional languages and common punctuation.
- Check names for duplicates case-insensitively within the same transaction type for categories and within the same parent for subcategories. Allow identical category names across Income and Expense and identical subcategory names under different parents. Archived names remain reserved until renamed or deleted.
- Validate colours as six-digit HEX values and icons against the supported collection.
- Ensure parent categories belong to the authenticated user and enforce the two-level hierarchy.
- Apply the [privacy policy](PRIVACY.md#category-name-privacy) to category and subcategory names.

#### Default provisioning

- Automatically provision the defaults below during onboarding, using colours and icons consistent with the approved design system. Apply the same lifecycle rules to predefined and user-created categories and subcategories. Do not recreate categories intentionally deleted by users.
- Maintain separate system-required Uncategorized categories for Income and Expense. Protect both from deletion, archiving and transaction type changes.
- Keep investment purchases and loan principal repayments outside the ordinary default expense categories.

##### Default income categories

| Category | Subcategories |
| --- | --- |
| Employment | Salary, Bonus, Incentives |
| Business & Freelance | Business Income, Freelance |
| Interest & Dividends | Bank Interest, Deposit Interest, Dividends |
| Rental Income | Residential, Commercial |
| Gifts & Rewards | Gifts, Cashback, Rewards |
| Other Income | None |
| Uncategorized | None |

##### Default expense categories

| Category | Subcategories |
| --- | --- |
| Food & Dining | Groceries, Restaurants, Food Delivery, Snacks |
| Housing | Rent, Maintenance, Home Repairs |
| Transport | Fuel, Public Transport, Taxi, Vehicle Maintenance, Parking & Tolls |
| Shopping | Clothing, Electronics, Household Items, Accessories |
| Utilities & Bills | Electricity, Water, LPG, Mobile Recharge, Internet |
| Healthcare | Consultation, Medicines, Diagnostics, Hospitalisation |
| Education | Tuition Fees, Courses, Books, Stationery |
| Entertainment | Movies, Streaming, Games, Hobbies |
| Travel | Flights, Trains, Hotels, Holiday Expenses |
| Insurance | Health, Life, Vehicle, Property |
| Personal Care | Salon, Cosmetics, Fitness |
| Family & Dependents | Childcare, Elder Care, Family Support |
| Gifts & Donations | Gifts, Charity, Religious Donations |
| Taxes & Charges | Income Tax, Bank Charges, Card Fees, Government Fees |
| Other Expenses | None |
| Uncategorized | None |

#### Financial reporting

- Include directly assigned transactions and transactions assigned to subcategories in each parent category total, counting each transaction once.
- Apply the [refund category and subcategory inheritance rule](#transaction-specific-fields) when calculating expense totals.
- Preserve historical categorisation through the lifecycle rules. Name, colour and icon changes affect historical presentation independently of account balances and financial calculations.

#### Deferred features

- Category merging.
- Hierarchies beyond two levels.
- Custom icon and image uploads.
- Specialised investment and loan categorisation.

#### Acceptance criteria

- Users can create and reorder categories and optional subcategories without a product-imposed count limit. A transaction can use its parent category directly or include one subcategory. Income or Expense follows the parent type in either case. A parent owned by another user and a third hierarchy level fail validation.
- Users can rename, recolour and change or remove icons at both levels. Historical transactions display those changes and preserve their categorisation, balances and financial calculations.
- Archiving a parent removes it and all its subcategories from new transaction selection while preserving history. Restoring it makes individually active subcategories selectable again and preserves the archive status of individually archived subcategories.
- Deletion is blocked by associated transactions or dependent subcategories. A parent type change is blocked by transactions on the parent or any subcategory. A subcategory with historical transactions cannot move even if archived, and an unused subcategory can move only between parents of the same type.
- Both levels support the palette, colour picker and HEX input. A subcategory inherits its parent's colour until overridden and can reset to inheritance. A parent can reset to its default colour. Category colours are accessible in both appearances and independent of financial colours. Users can browse outlined icons by purpose, search them and remove a selection.
- Validation enforces the trimmed name length, case-insensitive uniqueness and archived-name reservations in each scope. Names with supported Unicode and punctuation are accepted when valid. Invalid HEX colours, unsupported icons and prohibited financial identifiers in names fail the applicable validation or privacy checks.
- Onboarding provisions every category and subcategory in the default tables with design-system colours and icons. Ordinary defaults follow lifecycle rules, and intentionally deleted categories are not recreated. Each type has its own Uncategorized category, with deletion, archiving and type changes blocked.
- Parent totals count transactions assigned directly and through subcategories once each. Refunds reverse expenses in the inherited category and subcategory according to Decisions 03.1 and 03.2.

### 03.4 Transaction Entry Experience

#### Entry points and interaction

Provide a prominent global transaction entry action and a unified form for Income and Expense. Derive the type from the selected category as specified in [Decision 03.2](#032-transaction-fields-and-validation). Give transfers, refunds and balance adjustments dedicated flows. Reveal optional fields progressively. Maintain mobile and desktop feature parity and use the responsive interaction patterns from [Decisions 02.3–02.6](#023-platform-and-navigation).

| Operation | Entry point |
| --- | --- |
| Income and Expense | Global Add Transaction action |
| Transfer | Global Add action or account details |
| Refund | Original expense transaction details |
| Balance Adjustment | Account details and reconciliation |
| Credit Card Repayment | Transfer flow or credit card details |

#### Default account selection

Apply this priority, skipping any candidate that is ineligible.

1. Eligible account from which entry was initiated.
2. User-configured default account for the transaction type.
3. Last-used eligible account for the transaction type.
4. The sole eligible account, if there is exactly one.
5. Manual selection.

- Provide separate optional default account preferences for Income and Expense in Settings. Keep automatically selected accounts visible and editable. Continue through the priority list when a preferred account is archived or deleted.
- When the transaction type changes, re-evaluate automatic selection and preserve an eligible manual selection. When the account changes, clear any incompatible payment method and notify the user.
- For a transfer started from account details, preselect only the source account. For a refund, preselect the original expense account if eligible and allow the user to change it. For a balance adjustment, use the account being reconciled.

#### Category selection

- Provide a searchable hierarchical selector that searches categories and subcategories. Offer All, Income and Expense filters, with All selected by default. Show up to five recently used eligible categories or subcategories.
- Allow direct parent category selection and entry under Uncategorized. Display category colours and optional icons, follow the user-configured display order, and exclude archived categories and unavailable subcategories.
- Allow inline creation of categories and subcategories while preserving entered transaction details. Enforce the [Decision 03.3 category validation rules](#033-categories-and-subcategories).

#### Field order and defaults

| Operation | Field order |
| --- | --- |
| Income and Expense | Amount → Category → Account → Date → Additional Details |
| Transfer | Amount → Source Account → Destination Account → Date |
| Refund | Original Expense → Refund Amount → Receiving Account → Date |
| Balance Adjustment | Account → Adjustment Direction → Amount → Date |

Use these defaults for a new ordinary transaction.

| Field | Default |
| --- | --- |
| Amount | Empty |
| Category | Expense → Uncategorized |
| Subcategory | None |
| Transaction type | Derived from category |
| Account | Apply the approved account selection priority |
| Date | Today in the financial timezone |
| Description | Empty |
| Payment method | None |
| Transaction time | None |
| Additional Details | Collapsed |

- Focus Amount automatically for new ordinary transactions. Present a decimal numeric keyboard on mobile and use Indian currency and number formatting. Clearly indicate the derived transaction type and update eligible accounts and payment methods when the category changes.
- Start new entries with the approved defaults instead of reusing previous amounts, categories, descriptions or payment methods. When editing, preserve existing values and keep populated optional fields visible.

#### Save and cancellation

| Action | Behaviour |
| --- | --- |
| Save | Save the transaction, close the form and return to the originating screen. After a successful edit, show updated information on that screen. |
| Save & Add Another | Available only for new Income and Expense transactions. Save the current transaction and reset the form for another entry. |
| Cancel | Close the form, applying the unsaved changes rules. |

- After Save & Add Another, retain the selected date. Reset amount, subcategory, description, payment method and transaction time. Reset the category to Expense → Uncategorized, apply the approved account selection priority and collapse Additional Details.
- Show a brief success notification. Disable save actions and show loading feedback while saving. Prevent duplicate transaction creation from repeated submissions.
- Preserve entered values on a failed save or network interruption. Allow retry once the failure is resolved.

#### Validation and error handling

- Validate fields after user interaction and again on submission. Keep untouched forms free of validation errors. Apply the rules from Decisions 03.1–03.3, block saving when mandatory validation fails, and keep insufficient balance and exceeded credit limits as non-blocking warnings.
- Warn about a possible duplicate and allow saving after explicit confirmation. Apply the [Decision 03.8 duplicate matching rules](#0385-duplicate-detection-across-entry-sources).
- Show descriptive errors below the affected fields. Expand collapsed sections containing errors, focus the first invalid field after unsuccessful submission and clear errors when resolved. Provide a cue beyond colour and keep sensitive data and internal system details out of messages.
- Apply the same validation on mobile and desktop. Enforce mandatory validation at the server boundary and revalidate account eligibility, category eligibility and refund limits before completing a save.

| Form state | Save action |
| --- | --- |
| Empty or incomplete | Enabled. Validate on submission. |
| Valid | Enabled |
| Financial warnings | Enabled |
| Saving | Disabled with loading feedback |
| Offline | Disabled with connection status |
| Failed save | Enabled for retry when appropriate |

#### Unsaved changes

- Apply the same behaviour to creation and editing. Track changes relative to the form's initial values and exclude untouched automatic defaults. Close untouched forms without confirmation. Ask for discard confirmation when the user closes or navigates away from a modified form, defaulting to **Keep Editing**. Use browser-native warnings for refresh or tab closure where supported.
- Preserve entered values during inline category creation, network interruptions and save failures. Clear unsaved state after successful saving or confirmed discard. After a successful save, close the form when the action calls for it without prompting to discard.
- Apply the [unsaved transaction privacy policy](PRIVACY.md#unsaved-transaction-information). Draft recovery after refresh, browser closure or application termination is not guaranteed.

#### Acceptance criteria

- On mobile and desktop, each listed entry point opens the approved form or flow. New ordinary entry uses the specified field sequence, amount focus, defaults and derived type indicator. Edits retain values and expose populated optional fields.
- When an account candidate is unavailable, automatic selection advances through the approved priority. Category changes refresh eligible choices. A type change preserves an eligible manual account selection. Account changes clear incompatible payment methods and notify the user. Special operations apply their own preselection rules.
- The category selector searches both levels, defaults to All and respects eligibility, display order and the five-item limit for recent choices. Inline creation validates the new category or subcategory without losing entered transaction values.
- Save returns to the originating screen and reflects successful edits. Save & Add Another is available only on new Income and Expense entries and retains only the specified date while applying the reset and account rules. Repeated submissions create one transaction. Failed saves preserve entered values for retry.
- Before interaction, the form shows no validation errors. On invalid submission, the form expands affected sections, shows field errors and focuses the first invalid field. Mandatory rules apply at both the form and server boundary. Financial warnings allow saving, possible duplicates require confirmation, and offline or in-flight saves are disabled as specified.
- An untouched form closes directly. Leaving a modified creation or edit prompts with Keep Editing selected. Successful saving, confirmed discard, logout and session expiry clear unsaved data as specified. Inline creation and recoverable network failures preserve entered values in temporary memory only.

### 03.5 Transaction History, Search and Filtering

#### History and responsive presentation

Provide unified history for all five system-controlled transaction types and account-specific history through account details. Show a transfer once in unified history and show its incoming or outgoing direction in account-specific history. Preserve historical references to archived accounts and categories. Distinguish transaction types with semantic colours and visible indicators. Maintain mobile and desktop feature parity and apply the [approved design system](../DESIGN.md#approved-specifications).

| Component | Mobile | Desktop |
| --- | --- | --- |
| Transaction history | Compact list | Data table |
| Date grouping | Grouped list sections | Grouped table rows |
| Search | Expandable search field | Visible search field |
| Filters | Bottom sheet | Inline controls |
| Transaction details | Full-screen or bottom sheet | Side panel |
| Summary | Compact summary cards | Horizontal summary cards |

#### History rows and transaction details

- Show the current category name, colour and icon, using a fallback icon when unavailable. Use the subcategory as the primary label and its parent as secondary information when a subcategory is available.
- Display the amount, transaction type, account information and transaction date. Show payment method and description when available, truncating the description where needed. Hide unavailable optional fields and use Indian currency formatting and visible financial direction indicators.
- Give refunds a presentation distinct from income. Keep internal transaction identifiers out of ordinary transaction views.
- In details, show applicable transaction information, including the full description, transaction date and optional time, creation and last modification timestamps, and entry source. Mark archived accounts or categories.
- Show the original expense for a refund and the associated refunds and remaining refundable amount for an expense. Provide navigation between linked expenses and refunds. Show source and destination accounts for transfers and adjustment direction for balance adjustments.

#### Date navigation and grouping

- Default to the current calendar month. Offer Today, Yesterday, This week, This month, Last month, Last 3 months, This financial year, Last financial year, All time and Custom date range. Use 1 April through 31 March for the Indian financial year.
- Support previous and next month navigation through the current month. Use inclusive start and end dates and reject invalid or future selections. Filter by transaction date.
- Group chronological results by transaction date and default to newest first. Use Today and Yesterday labels where applicable, show the year when needed and omit empty date groups. Show daily net expenses for matching transactions and apply refunds on their own transaction date.
- Preserve the date range, search and filters while navigating and when returning from transaction details or editing.
- Resolve relative filters and Today and Yesterday group labels in the [financial timezone](#financial-timezone).

#### Search

- Search category and subcategory names, account names, both transfer accounts, descriptions, payment methods and transaction types. Use partial, case-insensitive text matching and support Unicode and regional languages. Match amounts as exact numeric values. Apply AND matching across keywords, even when the keywords match different fields.
- Update results after a short typing delay. Combine search with the active date range and filters, include eligible historical records linked to archived accounts or categories, show the matching count and offer a clear-search action.
- Omit internal transaction identifiers from the searchable fields. Apply the [history search privacy policy](PRIVACY.md#transaction-history-search-and-summaries).

#### Filtering

| Filter | Selection |
| --- | --- |
| Transaction type | Multiple |
| Accounts | Multiple |
| Categories | Multiple |
| Subcategories | Multiple |
| Payment methods | Multiple, including unspecified |
| Amount range | Minimum and maximum |
| Entry source | Multiple, with Manual, Imported and Recurring all included by default |
| Archived accounts and categories | Include or Exclude, with Include as the default |

##### Entry source classification

| Source | Transactions |
| --- | --- |
| Manual | Ordinary manual entries and transactions created with Duplicate, including existing manual records associated with recurring occurrences |
| Imported | Statement imports, including imports that fulfil recurring occurrences |
| Recurring | Records generated by automatic or user-confirmed recurring workflows |

Preserve the original source through edits and relationship changes. Apply OR across selected sources and AND across filter groups. Use the same source criteria for matching records, counts and summaries. Show recurring rule relationships, scheduled dates and applicable recording modes separately in transaction details.

Provide [Import History with navigation to associated transactions](#0388-import-history-failure-recovery-and-rollback). Defer individual recurring rule filtering, recording-mode filtering and source analytics.

- Use OR within a filter group and AND across groups. Selecting a parent includes its subcategories. Count a match once when both parent and subcategory are selected. Match refunds by their inherited category and exclude transfers and balance adjustments when category filters apply.
- Match transfers involving a selected account and count each matching transfer once, including when both accounts are selected. Compare amount ranges to absolute amounts. Reject negative bounds and a minimum above the maximum.
- Show active filters with individual removal controls. Clear All Filters preserves search and date range. Provide Apply and Reset on mobile and apply desktop inline filters immediately. Keep filter selections within the current session.

#### Sorting and pagination

- Offer Newest first (default), Oldest first, Highest absolute amount first, Lowest absolute amount first, Category A–Z and Account A–Z. Show date groups only for chronological sorting. Within a date, order by transaction time when available and use the creation timestamp as a fallback. Resolve ties deterministically. Keep sorting preferences within the current session.

| Requirement | Mobile | Desktop |
| --- | --- | --- |
| Initial record count | 25 | 25 |
| Additional loading | Load More | Page navigation |
| Page size | 25 | 25, 50 or 100 |
| Matching record count | Visible | Visible |
| Loading indicator | Supported | Supported |

- Apply sorting, search and filters to the entire matching dataset. Reset pagination when search, filters, sort order or date range changes. Preserve scroll position and pagination state when returning from transaction details.
- Refresh affected results after transaction creation, editing or deletion. Prevent missing or duplicate records during incremental loading. Preserve loaded records and allow retry if additional loading fails.

#### Transaction actions

- Provide view details, edit, delete subject to dependency validation, duplicate for ordinary Income and Expense transactions, record a refund for eligible expenses, and navigate between linked expenses and refunds. Use mobile context menus and desktop row action menus. Avoid destructive gesture shortcuts.
- Duplicate opens a prefilled new form and requires an explicit save to create a record.

| Field | Duplication behaviour |
| --- | --- |
| Amount | Copy |
| Category and subcategory | Copy if eligible |
| Account | Copy if eligible |
| Description | Copy |
| Payment method | Copy if compatible |
| Transaction date | Today in the financial timezone |
| Transaction time | Reset |
| Entry source | Manual |
| Transaction relationships | Omit |

- Require explicit deletion confirmation showing the affected amount, account and category or operation. Apply [Decision 03.1](#031-transaction-management-and-transaction-types) to preserve linked transaction integrity and recalculate affected balances. Refresh summaries after changes and preserve active search, filters and date range. Preserve the approved [permanent financial data deletion rights](PRIVACY.md#approved-policies).
- Apply [Decision 03.6](#036-refund-transfer-and-reconciliation-edge-cases) for linked-record navigation, dependency messages and financial impact before destructive operations. If the record fulfilled a recurring occurrence, apply the [Record Deleted rules](#record-deleted-and-manual-recovery).

#### Summary calculations

Calculate summaries over the full matching dataset, including eligible transactions from archived accounts, independently of pagination. For account-specific history, use matching account transactions.

| Metric | Calculation |
| --- | --- |
| Total Income | Sum of income transactions |
| Net Expenses | Gross expenses minus refunds |
| Net Savings | Total Income minus Net Expenses |
| Transaction Count | Number of matching logical transactions, counting each transfer once |

- Apply the [Decision 03.1 financial calculation rules](#financial-calculation-rules). Exclude transfers, credit card repayments, opening balances and balance adjustments from Total Income, Net Expenses and Net Savings. Apply refunds as expense reversals on the refund transaction date. Allow negative Net Expenses and Net Savings.
- Indicate when summaries reflect filtered results. Distinguish Net Savings from changes in account balances. Refresh summaries after a transaction, date range, search or filter change.
- Show zero only when a successful calculation returns zero. Use loading or failure states until a result is available. Apply the [summary privacy policy](PRIVACY.md#transaction-history-search-and-summaries).

#### Empty and application states

| State | Required behaviour |
| --- | --- |
| No transactions recorded | Offer Add Transaction |
| No transactions in selected period | Offer a date range change |
| No search results | Offer clear search |
| No filter results | Offer clear filters |
| Initial loading | Show skeleton placeholders |
| Loading failure | Show an error and offer retry |
| Offline | Show a connection-required state |
| Additional loading failure | Preserve existing results and offer retry |

#### Deferred features

- Fuzzy matching, spelling correction, natural language search and saved searches.
- Saved filters and custom presets.
- Defer bulk modifications of saved transactions, general transaction recovery, undo deletion and revision history. Apply the specific flows for [import review](#0387-import-review-validation-and-confirmation), [import rollback](#cross-batch-rollback-and-dependency-resolution) and [manual recovery of recurring occurrences](#record-deleted-and-manual-recovery).

#### Acceptance criteria

- Unified history includes all five types and shows each transfer once. Each relevant account view shows its transfer direction. Archived references remain visible when included. History and details display the approved fields, linked transactions and responsive layouts.
- Date presets, month navigation and inclusive custom ranges use transaction dates. Chronological results group by date and daily net expenses apply refunds on their own dates. Other sort orders omit grouping, and ties produce stable results.
- Search matches eligible records across approved fields and works with the date range and filters. Parent and subcategory selections and transfers involving two selected accounts do not duplicate results. Clear All Filters preserves search and dates.
- **Entry source filtering.** History initially includes all three sources. Selecting Manual and Imported with an account filter includes matching records from either source for that account, with the same criteria for counts and summaries. Editing or newly associating a manual payment with a recurring rule keeps Manual. An imported fulfilment remains Imported. A user-confirmed recurring record is Recurring, and Duplicate creates a Manual record only when saved. Details present recurring links, scheduled dates and applicable recording modes separately.
- Result counts, sorting and summaries cover matching records beyond the first page. Changing search, filters, sort or date resets pagination. Returning from details preserves scroll and pagination, and an additional loading failure preserves loaded records for retry.
- Duplicate opens the approved prefilled form, and only an explicit save creates a transaction. Deletion requires confirmation and dependency validation. A successful transaction change updates affected balances, results and summaries while preserving the active history context.
- Summary values use the approved exclusions and count each transfer once. A negative result displays as negative. Loading and failure display their own states, and zero displays only for a successful zero result. Empty and offline states provide the approved actions or status on mobile and desktop.

### 03.6 Refund, Transfer and Reconciliation Edge Cases

#### 03.6.1 Refund Handling and Reporting

- Record completed refunds only, with an existing expense reference. Support full, partial and multiple refunds up to the original expense amount. Reject standalone refunds and any refund beyond the remaining refundable amount.
- Allow any eligible receiving account, including an active account different from an archived original payment account. Preserve the inherited category and subcategory even when archived.
- For refunds relating to purchases before the account opening date, allow an explicit balance adjustment in place of an invalid historical expense.
- Classify cashback and promotional rewards unrelated to expense reversals as Income. Treat final successful chargebacks as refunds. Omit failed or cancelled payments without an actual debit. When a debit and reversal both occurred, record the actual financial events.
- Derive **Not Refunded**, **Partially Refunded** and **Fully Refunded** from the cumulative refund amount. Apply refunds on their actual transaction dates and preserve earlier reporting periods. Allow negative net expenses.
- Defer pending refund tracking, reminders, dispute management and standalone refunds. Apply [Decision 03.8](#0386-transfer-refund-and-recurring-transaction-matching) to refund suggestions during statement review.

#### 03.6.2 Refund Editing and Deletion

- Allow edits to refund amount, receiving account, date, description and payment method subject to the existing validation rules. Keep the original expense reference fixed. To correct an incorrect association, delete and recreate the refund.
- Inherit category and subcategory changes from the original expense automatically. Allow changes to the expense amount only if cumulative refunds fit within the revised amount. Allow expense account changes subject to existing validation and reject an expense date change that places a linked refund before the expense.
- Block conversion of an expense to Income and deletion of the expense while associated refunds exist. Explain dependency restrictions and provide navigation to linked records. Allow refund deletion after confirmation.
- Show financial impact before destructive operations. Recalculate affected balances, expense totals, remaining refundable amounts and refund statuses after changes. Revalidate cumulative refund limits during concurrent changes and apply related updates in full or preserve the prior records. Preserve [permanent data deletion rights](PRIVACY.md#approved-policies).

#### 03.6.3 Transfer Edge Cases and Charges

- Support transfers between distinct eligible accounts owned by the user, including credit card repayments and cash withdrawals. Classify external payments by actual financial purpose. Reject new transfers involving archived accounts and warn about insufficient balances while allowing otherwise valid transfers.
- Allow an optional charge as a separate linked Expense. Default the charged account to the source and allow either source or destination. Require an expense category and use the transfer date as the charge date.
- Omit failed transfers without a debit. Record completed reversals as new linked reverse transfers. Apply the standard refund rules to refunded transfer charges.
- Count each transfer once in unified history. Include charges in expense and budget calculations and exclude the transfer amounts. Provide navigation between transfers, charges and reversals.
- Defer pending transfer tracking and foreign exchange handling.

#### 03.6.4 Transfer Editing and Deletion

- Keep both sides together as one logical transaction and keep the Transfer type fixed. Allow edits to amount, accounts, date, description and payment method subject to the dependency rules below. Recalculate balances for all affected accounts, including previously associated accounts.
- Preserve the charge amount when the transfer amount changes. Synchronise charge dates with transfer date changes and update the linked expense when its charged account changes. Apply refund dependency checks to charge edits and removals. Propagate charge category changes to linked refunds.
- When deleting a transfer, explicitly offer to retain its charge as an independent expense or delete the charge. Remove the association when retaining it. Block charge deletion while associated refunds exist.
- Allow partial and multiple reversals up to the original transfer amount, in the opposite direction between the original accounts. While linked reversals exist, block edits to the original amount, accounts and date and block deletion of the original. Allow description corrections. Allow reversal deletion after confirmation and applicable dependency validation.
- Block a new manual or imported reversal when either original account is archived. Keep historical transactions accessible, explain the restriction and link to the [manual restoration action](#014-account-lifecycle). Revalidate the reversal after explicit restoration. Never automatically restore, rearchive or substitute an account. Apply the existing zero-balance condition before rearchiving.
- Show financial impact before destructive operations. Prevent orphaned relationships and apply linked transaction changes in full or preserve the prior records.

#### 03.6.5 Balance Reconciliation and Adjustments

- Support reconciliation for cash, bank, digital wallet and credit card accounts. Require restoration before reconciling an archived account. Accept an actual balance from the user and calculate the difference against the read-only calculated balance as of the selected date. For credit cards, use the [signed balance reconciliation rules](#signed-credit-card-balance-reconciliation).
- Default the date to today and allow valid historical dates. Revalidate the calculated balance before saving. Encourage recording or correcting known transactions before using an adjustment. On confirmation, record an explicit Balance Adjustment for a non-zero difference. Preserve transaction-derived balances and skip adjustment creation for zero differences.
- Allow adjustment edits, confirmed deletion and repeat reconciliation through new adjustments. Recalculate subsequent balances following backdated changes. Preserve existing adjustment records when historical transactions change unless the user explicitly edits or deletes them.
- Include adjustments in account balances and net financial position. Exclude them from income, expenses, budgets, net savings and transfer totals.
- Defer detailed statement reconciliation, transaction-level reconciliation statuses, reconciliation locks and automated discrepancy resolution. [Decision 03.8 import consistency checks](#0383-transaction-extraction-and-normalisation) can warn about discrepancies during review.

##### Signed credit card balance reconciliation

- Accept a non-negative actual amount and require an explicit **Outstanding Liability** or **Excess Credit** selection. Convert Outstanding Liability to a positive signed balance and Excess Credit to a negative signed balance. Zero represents a fully settled card with either selection.
- At the selected reconciliation date, calculate the adjustment as actual signed balance minus the read-only calculated signed balance. Exclude available credit from the reconciliation input.
- For a non-zero difference, record the positive magnitude and the corresponding increase or decrease direction under the existing Balance Adjustment validation and confirmation rules. An increase raises the signed balance and a decrease lowers it. A zero difference creates no adjustment.
- Keep confirmed statement dues unchanged by the balance adjustment and display billing discrepancies separately. Apply the existing balance adjustment reporting exclusions.

#### 03.6.6 Credit Card Payment Allocation and Billing Edge Cases

- Use a statement-cycle-based model. Calculate expected statement amounts from configured billing cycles and use the last calendar day when a configured billing date is unavailable in a shorter month. Keep opening credit card liabilities outside automatic billing-cycle allocation.
- Track total outstanding liability, statement amount, remaining statement due, unbilled amount, calculated available credit and excess credit. Use the [approved credit card metrics](#credit-card-metrics-and-presentation).
- Allocate payments automatically to the oldest outstanding statement dues first, then to unbilled outstanding amounts. Count carried-forward dues only once. Support partial payments, full payments and overpayments. Apply pre-statement payments against current outstanding amounts. Apply excess credit toward subsequent purchases.
- Let users confirm or correct statement amounts and due dates. Distinguish calculated values, user-confirmed values and actual issuer values. Correcting a statement amount alone leaves account balances unchanged. Offer reconciliation when a confirmed statement exposes a discrepancy.
- Apply the [credit card refund allocation rules](#credit-card-refund-allocation) to refunds received into the original card account.
- Restore outstanding liability and recalculate allocations after payment reversal. Classify issuer-charged interest and late payment fees as expenses. Recalculate affected billing values following historical transaction changes and flag discrepancies with confirmed statements. Balance adjustments from [signed credit card reconciliation](#signed-credit-card-balance-reconciliation) leave confirmed statement dues unchanged.
- Derive **Unpaid**, **Partially Paid** and **Paid** statement statuses. Show **Overdue** independently when dues remain unpaid after the due date. Base existing in-app reminders on remaining statement dues and due dates.
- Defer EMI management, automatic interest and penalty calculations, minimum amount due tracking, issuer-specific allocation rules, reward points and automatic statement retrieval.

##### Credit card refund allocation

- Apply pre-statement refunds received into the original card account against unbilled amounts. Reflect post-statement refunds immediately in that card's liability. Reduce billed dues for those refunds only after user confirmation, and apply no second reduction to liability during allocation. A refund received into another account changes neither the original card's liability nor its billed dues.
- Allocate a confirmed post-statement refund first to the statement containing the original expense, up to its remaining dues. Apply any remainder to other outstanding statements oldest first, then to unbilled outstanding amounts and then to excess credit. If the original statement is paid in full or cannot be identified, start with the oldest outstanding dues. Keep ordinary repayments oldest first.
- Present outstanding liability and billed dues separately and show an allocation discrepancy indicator when billed dues exceed outstanding liability. Keep each original confirmed statement amount separate from remaining dues. Prevent negative statement dues and duplicate refund allocation.
- Recalculate allocations and flag affected confirmed statements after refund edits or deletion. Let users correct remaining statement dues through the existing confirmation workflow. Distinguish calculated allocations from issuer behaviour.

##### Credit card metrics and presentation

| Metric | Calculation |
| --- | --- |
| Outstanding liability | `max(0, signed outstanding balance)` |
| Excess credit | `max(0, −signed outstanding balance)` |
| Calculated available credit | Credit limit minus signed outstanding balance |
| Credit utilisation (%) | `max(0, signed outstanding balance ÷ credit limit × 100)` |

- Show available credit labelled as calculated and display excess credit separately. Available credit can exceed the limit. Show negative available credit with an exceeded-limit warning.
- Show 0% utilisation on fully repaid or overpaid cards. Allow numeric utilisation over 100% and cap the visual indicator at 100%. Hide available credit and utilisation when no limit is configured. A configured limit must be positive. Recalculate metrics when it changes.
- Include excess credit once as a positive financial position. Exclude available credit from assets and overpayments from income.

#### Acceptance criteria

- **Refund reporting.** A synthetic ₹1,000 expense in January with completed refunds of ₹300 in February and ₹700 in March progresses through Not Refunded, Partially Refunded and Fully Refunded. January expenses remain ₹1,000. If the ₹300 refund is February's only expense-related event, February net expenses are −₹300. A further refund fails validation. An eligible active receiving account remains available even if the original payment account is archived, and archived inherited category references are preserved.
- **Refund dependencies and concurrency.** With ₹700 already refunded on a synthetic ₹1,000 expense, simultaneous refund requests for ₹200 and ₹150 cannot both succeed. A rejected change leaves balances, links and totals intact. An expense edit below the refunded total, an expense date after a refund, an Income conversion, and expense deletion while a refund exists all fail. Correcting category information propagates to refunds. Confirmed refund deletion shows impact and restores the refundable amount and derived status after recalculation.
- **Transfer charges and history.** A synthetic ₹1,000 transfer with a ₹20 source charge changes the source by −₹1,020 and destination by ₹1,000. Unified history has one logical transfer and a separate linked expense. Only the ₹20 enters expense and budget totals. Changing the transfer amount preserves the charge amount, changing the date updates the charge date, and reassigning the charged account updates the expense and relevant balances. Invalid linked changes leave the prior records intact.
- **Transfer reversals and deletion.** A synthetic ₹1,000 transfer can have linked reverse transfers of ₹300 and ₹700. Attempts to exceed ₹1,000 or use a different routing fail. While the reversals exist, changing the original amount, date or accounts and deleting the original are blocked. Destructive actions show financial impact. After the reversals are removed, retaining a charge when deleting the transfer detaches it as an expense and preserves any refund links. The delete-charge option is blocked while the charge has refunds.
- **Archived accounts.** Manual and imported attempts to reverse a transfer with either account archived are blocked and link to restoration. History remains accessible. The user explicitly restores the account before the reversal can be revalidated, and a subsequent archive attempt requires a zero balance.
- **Reconciliation and historical changes.** A synthetic account calculated at ₹500 on the selected date with an actual balance of ₹450 yields a confirmed decrease adjustment of ₹50. Equal balances produce no adjustment. Revalidation uses the balance as of the selected date. Backdated changes recalculate later balances without rewriting earlier adjustments. Adjustments affect balances and net financial position and contribute zero to income, expenses, budgets, net savings and transfer totals.
- **Signed credit card reconciliation.** On a valid selected date, a calculated liability of ₹500 and actual liability of ₹450 yield a ₹50 decrease. A calculated ₹200 excess credit and actual ₹300 excess credit yield a ₹100 decrease. Moving from a ₹40 liability to ₹60 excess credit yields a ₹100 decrease, and moving from ₹60 excess credit to a ₹40 liability yields a ₹100 increase. An actual zero yields a ₹40 decrease from a ₹40 liability or a ₹60 increase from ₹60 excess credit. Zero against zero creates no adjustment. Reject negative input amounts and require an explicit selection. Available credit is absent from the input. Confirmed statement dues stay unchanged, billing discrepancies appear separately, and the adjustment follows existing validation and reporting rules.
- **Credit card allocation and billing.** With synthetic outstanding dues of ₹600 and ₹400 in successive statements and ₹300 unbilled, a payment of ₹1,100 clears both statements and leaves ₹200 unbilled without duplicating any carried-forward due. Reversing the payment restores liability and recalculates allocation. A partial payment leaves remaining dues and a Partially Paid status, while overdue is shown independently after the due date. Overpayment yields excess credit that offsets subsequent purchases. For a synthetic cycle configured on day 31, February uses its last calendar day.
- **Credit card corrections and refunds.** A pre-statement refund reduces unbilled amounts. A post-statement refund reduces outstanding liability, and billed dues change for that refund only upon user confirmation. A statement-only correction leaves the account balance unchanged. Historical changes recalculate billing values and flag discrepancies with confirmed statements. Reminders use remaining dues and due dates.
- **Refund allocation across statements.** Synthetic dues of ₹400, ₹300 and ₹100 from oldest to newest and ₹50 unbilled give ₹850 in liability. A ₹350 refund to the card for an expense on the newest statement reduces liability to ₹500 immediately. Billed dues stay ₹800 and are flagged until confirmation. Confirmation allocates ₹100 to the newest statement and ₹250 to the oldest, leaving ₹450 in billed dues and ₹500 in liability. Confirming again does not reapply the refund. A refund linked to a fully paid or unidentified statement starts with the oldest due. Edits or deletion recalculate allocations and flag affected statements. Receiving the refund in another account leaves the original card's dues and liability unchanged.
- **Credit card metrics.** A synthetic ₹1,000 limit and signed balance of −₹200 show ₹0 liability, ₹200 excess credit, ₹1,200 calculated available credit and 0% utilisation. A signed balance of ₹1,100 shows −₹100 available credit with a warning and 110% numerical utilisation with the visual indicator capped at 100%. A zero balance shows 0% utilisation. Removing the limit hides available credit and utilisation, and a nonpositive limit is rejected. Excess credit contributes to net financial position once.
- **Classification and opening balances.** A final chargeback follows refund rules, a reward unrelated to an expense reversal counts as income and an issuer-charged late fee counts as an expense. Failed payments or transfers with no debit create no transaction. Actual debits and completed reversals appear as separate linked events where applicable. Opening card liabilities count toward outstanding liability without automatic statement allocation.

### 03.7 Recurring Transactions

#### 03.7.1 Recurring Transaction Behaviour

- Configure automatic recording or manual confirmation per rule, with manual confirmation as the default. Fixed amounts support either mode. Variable amounts require manual confirmation and may have an estimate.
- Keep rules and scheduled occurrences separate from recorded financial transactions. Include only recorded transactions in actual financial calculations. Treat successfully generated records as ordinary transactions. Prevent future-dated records and duplicate generation. Distinguish automatic from user-confirmed recording.
- Automatic recording creates records in Finventory only. It must never initiate actual payments or access banking services.
- Defer automatic subscription discovery, bank-linked verification, predictive detection, automatic payments and AI-based recurring suggestions.

#### 03.7.2 Supported Transaction Types and Fields

Support recurring Income, Expense and Transfer, including fixed credit card repayments under the approved transfer and [billing rules](#0366-credit-card-payment-allocation-and-billing-edge-cases). Refund and Balance Adjustment are ineligible.

| Field | Requirement | Default |
| --- | --- | --- |
| Rule name | Mandatory, user-defined, up to 50 characters | Empty |
| Transaction type | Mandatory | Expense |
| Amount type | Mandatory | Fixed |
| Amount | Required for fixed and an optional estimate for variable | Empty |
| Account | Mandatory | Existing account selection rules |
| Category | Mandatory for Income and Expense | Type-specific Uncategorized |
| Subcategory | Optional | None |
| Description | Optional | Empty |
| Payment method | Optional | None |
| Frequency | Mandatory | Monthly |
| Start date | Mandatory | Today for a directly created rule. For a rule from an existing transaction, use the next aligned date after today. |
| End condition | Mandatory | No end date |
| Recording mode | Mandatory | Manual confirmation |

- Transfers require source and destination accounts in place of a single account and category. Require active accounts and applicable active categories. Apply existing category-derived behaviour and transaction validation. Allow duplicate rule names and apply [recurring privacy rules](PRIVACY.md#recurring-transactions-and-notifications) to names and descriptions.
- Allow direct creation and a prefilled form from an existing eligible transaction. Creating a rule from a transaction does not itself duplicate that transaction. Future start dates are available for rules only.
- Maintain internal links between the recorded transaction, occurrence and rule. Use the [Decision 03.5 entry source rules](#entry-source-classification) and distinguish automatic from user-confirmed recording.
- Defer automatically calculated variable amounts, recurring refunds, recurring balance adjustments, dynamic credit card repayments, recurring transfer charge templates and custom fields.

#### 03.7.3 Frequency and Scheduling Rules

- Support Daily, Weekly, Monthly and Yearly, each at a configurable positive integer interval. When the original scheduling day is unavailable, use the last valid day of that month. A February 29 anchor uses February 28 in non-leap years. Preserve the original anchor to avoid drift. Also offer an explicit Last Day of Month option.
- Use today as the default for a directly created rule. Make the first occurrence due today if the start date is today. Allow future start dates and reject past start dates for new rules.
- When creating a rule from an existing transaction, preserve the original calendar anchor and interval alignment, including last-valid-day and leap-year behaviour. Suggest the next aligned date strictly after today. Recalculate the suggestion when frequency or interval changes. Allow explicit overrides, including today. An explicitly selected start date becomes the new anchor.
- Use historical source dates to calculate the schedule without generating historical occurrences or counting the source transaction against the new rule's occurrence limit. Changes to or deletion of the source transaction leave the rule intact. Apply duplicate detection when occurrences become due.
- Offer no end date by default, an inclusive end date on or after the start date, or a positive integer occurrence limit. Skipped, failed and Record Deleted occurrences count toward the limit. Paused dates contribute zero to the count.
- Use the [financial timezone](#financial-timezone) to schedule by calendar date without exact-time guarantees. Preview the next three scheduled dates, or fewer if the rule ends earlier. Keep scheduled dates on weekends and holidays.
- Defer multiple weekdays per rule, business-day scheduling, custom calendar expressions, hourly recurrence and event-based scheduling.

##### Financial timezone

- Use one user-configured financial timezone, defaulting to `Asia/Kolkata`. Provide a searchable Financial Timezone setting with standard IANA identifiers. Require explicit confirmation to change it and ignore device timezone changes.
- Use the preference for transaction date defaults, future-date validation, recurring scheduling, relative date filters and credit card reminders. Timezone changes affect future execution and reminder eligibility. Preserve historical transaction dates, scheduling anchors and all existing occurrence dates, including pending, failed and skipped occurrences.
- If the financial date advances, apply the existing recovery rules to newly due occurrences. If it moves backwards, never regenerate processed occurrences. Preserve calendar dates through daylight saving changes and prevent duplicate occurrences and reminders during timezone changes.
- Store only the selected timezone preference. Never request location permissions or retain location or timezone history. See the [timezone privacy policy](PRIVACY.md#financial-timezone-preference).

Defer per-account and per-rule timezones, travel-based switching and exact-time execution.

#### 03.7.4 Execution and Missed Occurrences

- Support background scheduled processing and catch-up recovery. Automatic processing continues while the user is logged out. Process missed eligible occurrences in chronological order according to recording mode. Preserve the original scheduled date for automatically generated transactions. Scheduler technology and execution architecture remain pending.
- Use **Upcoming**, **Pending Confirmation**, **Recorded**, **Skipped**, **Failed** and **Record Deleted** for occurrences independently of the five system-controlled financial transaction types.
- Let the user confirm an occurrence with predefined values or edit its amount, date, account, category and applicable optional fields first. Apply changes only to that occurrence. Allow individual confirmation of overdue occurrences and require confirmation before skipping an individual occurrence.
- Revalidate transaction requirements during execution. Preserve non-blocking insufficient balance and exceeded credit limit warnings. Block generation with archived accounts or categories. Retry temporary failures automatically and require user correction for invalid configurations. Never silently substitute an account or category.
- Stop scheduling at the end condition and retain unresolved occurrences. Give each occurrence a unique internal identity. Prevent duplicate generation and concurrent duplicate confirmations. Failed execution must leave no partial financial records. A failed occurrence counts toward the occurrence limit and can still recover. Never automatically regenerate a deleted transaction.
- Recalculate affected balances and summaries after successful recording. Exclude occurrences without recorded transactions from actual financial calculations. Apply [Decision 03.8 matching and duplicate prevention](#0386-transfer-refund-and-recurring-transaction-matching). Move an automatic occurrence with a possible duplicate to Pending Confirmation.
- Defer bulk confirmation, bulk skipping, exact-time guarantees, configurable retry policies and automatic correction of invalid rules.

#### 03.7.5 Editing, Pausing and Deletion

- Allow editing rule name, amount, amount type, accounts, categories, subcategories, description, payment method, frequency, interval, recording mode and end condition. Lock the original start date once the first occurrence becomes due. Preview revised upcoming dates before confirming schedule changes.
- Apply edits only to future occurrences. Preserve recorded transactions, existing occurrence counts and pending or failed occurrence values. Allow individual correction of pending or failed occurrences and prevent schedule edits from regenerating processed occurrences.
- Support **Active**, **Paused**, **Completed** and **Cancelled** rules. Preserve completed and cancelled rules as history and allow duplication of either. Resume paused rules from the next scheduled date and omit occurrences missed during the pause. Paused dates do not count toward limits and calendar end dates still apply. Allow resolution of existing pending and failed occurrences while paused.
- Allow permanent cancellation of future scheduling. On cancellation, offer to retain unresolved occurrences for review or explicitly skip them. Delete unused rules only after confirmation. Block individual deletion of rules with occurrence history and offer cancellation for used rules. Duplicate a cancelled rule to schedule it again.
- Apply ordinary transaction editing and deletion rules to associated transactions. Keep the rule and Recorded status when a linked transaction is edited. Apply the [Record Deleted requirements](#record-deleted-and-manual-recovery) when it is deleted.
- Automatically pause affected rules when associated accounts or categories are archived and display the reason. Require manual resumption after restoration. Block account or category deletion while referenced by an active or paused rule until the dependency is resolved. Reflect category name changes and require rule review and revalidation if a category's transaction type changes. Keep the associated account or category unless the user changes it.
- Defer bulk rule management, retroactive changes, temporary overrides and automatic resumption.

##### Record Deleted and manual recovery

- After an associated financial transaction is deleted, remove the association and mark the occurrence **Record Deleted**, regardless of entry source. It still counts toward the occurrence limit and contributes nothing to actual or expected totals. Never regenerate its transaction automatically.
- Show the occurrence in Occurrence History and omit it from Needs Attention by default. Provide an explicit **Record Again** action that opens manual confirmation for historical occurrences on active, paused, completed or cancelled rules.
- Prefill only permitted occurrence information. Keep no hidden copy of the deleted transaction. Revalidate the transaction and check for duplicates before recreating it. Reuse the occurrence without increasing the occurrence count, mark it Recorded on success and recalculate affected balances and summaries. Preserve [permanent financial data deletion rights](PRIVACY.md#recurring-transactions-and-notifications).
- Apply the [import rollback exception](#cross-batch-rollback-and-dependency-resolution) when it safely restores an occurrence to its prior unresolved status. Require manual review in that case.

#### 03.7.6 Notifications and Recurring Transaction Overview

Use in-app notifications only and keep financial details inside the authenticated application. Group repetitive notifications where practical and prevent duplicate notifications during retries. Offer optional reminders 1, 3 or 7 days before a scheduled date. Apply [recurring privacy rules](PRIVACY.md#recurring-transactions-and-notifications).

| Event | Behaviour |
| --- | --- |
| Confirmation required | Notify |
| Automatic transaction recorded | Optional, disabled by default |
| Automatic execution failed | Notify |
| Rule automatically paused | Notify |
| Rule completed | Notify |
| Upcoming occurrence | Optional, disabled by default |
| Insufficient balance or exceeded credit limit | Notify |

Provide a dedicated section within transaction management and keep the existing primary navigation. Display active rule count, pending confirmation count, expected current-month income and expected current-month expenses. Default to Needs Attention when unresolved occurrences exist and to Upcoming otherwise.

| Section | Content |
| --- | --- |
| Needs Attention | Pending confirmations, failed occurrences and automatically paused rules |
| Upcoming | Scheduled occurrences within the next 30 days |
| All Rules | Active, paused, completed and cancelled rules |
| Occurrence History | Recorded, skipped, pending, failed and Record Deleted occurrences |

- Search rule names and descriptions. Filter by status, transaction type, account, category, frequency and recording mode. Default to ascending next scheduled date, with rules that have no next date last. Offer name, amount and creation date sorting. Sort occurrence history by newest scheduled date by default. Reuse relevant [Decision 03.5 interaction patterns](#035-transaction-history-search-and-filtering).
- Distinguish actual, expected and remaining expected amounts. Attribute actual transactions to their recorded transaction dates and projections to scheduled occurrence periods. Prevent double-counting recorded amounts.
- Include fixed amounts and available variable estimates. Identify projections containing failed or unconfirmed occurrences, identify missing variable estimates without inventing amounts, and update projections when a failed occurrence is corrected. Remove skipped occurrences and retain unresolved occurrences when a rule is paused or cancelled with unresolved occurrences retained.
- Exclude paused dates, cancelled future occurrences and transfers from expected income and expenses. Keep unresolved amounts out of actual balances, income, expenses, budgets and net savings. Provide navigation to recoverable failed occurrences through Needs Attention.
- Defer external notification channels, calendar integrations, subscription analytics, annual projections and advanced cash flow forecasting.

##### Actual and expected totals

| Occurrence status | Actual totals | Expected totals |
| --- | --- | --- |
| Upcoming | No | Yes |
| Pending Confirmation | No | Yes |
| Failed (recoverable) | No | Yes |
| Recorded | Yes | Yes, using recorded amount |
| Skipped | No | No |
| Record Deleted | No | No |

#### Acceptance criteria

- **Rule setup and recording.** Fixed rules can use either mode and default to manual confirmation. Variable rules accept an optional estimate and require manual confirmation. A prefilled rule does not immediately duplicate its source. A future schedule is accepted, while a future-dated financial record is blocked. Recurring records identify their source and distinguish the recording modes. Automatic recording never sends a payment or accesses a banking service.
- **Calendar and limits.** A synthetic monthly rule anchored on 31 January 2027 previews 31 January, 28 February and 31 March. A yearly rule anchored on 29 February 2028 falls on 28 February in 2029 and returns to 29 February in 2032. Last Day of Month continues to select each month's final calendar date. A start date of today is due today in the configured timezone, past starts are rejected, and the inclusive end date and next-three-date preview respect the end condition. For a limit of three, one recorded, one skipped and one failed occurrence exhaust the limit, while paused dates contribute zero. Recovering the failed occurrence does not increment the occurrence count again.
- **Rule from a past transaction.** With 31 March 2027 as today, a monthly rule based on 31 January 2027 proposes 30 April and then 31 May. Changing to a two-month interval proposes 31 May. An explicit 30 March start is rejected, and selecting today explicitly makes 31 March the new anchor. The historical transaction neither schedules past occurrences nor counts toward the limit, and editing or deleting it leaves the rule intact.
- **Financial timezone.** A new preference defaults to `Asia/Kolkata`. Choosing a standard IANA timezone through search changes future execution and reminder eligibility, entry defaults, future-date checks and relative filters only after confirmation. At a date boundary, switching to a later financial date triggers recovery of newly due work. Switching back or crossing daylight saving does not generate duplicate records or reminders, rewrite occurrence dates or change historical transaction dates. Device timezone changes have no effect.
- **Recovery and duplicate protection.** Eligible missed occurrences are processed chronologically after an interruption, including while the user is logged out. Automatic records retain their original scheduled dates, and overdue manual occurrences can be confirmed individually with changes limited to that occurrence. If a possible duplicate already exists, automatic recording follows [Decision 03.8](#0386-transfer-refund-and-recurring-transaction-matching) and moves the occurrence to Pending Confirmation. Repeated execution or concurrent confirmations create at most one record. A failed execution leaves no partial financial records, a retry can recover the same occurrence, and a deleted financial record is never automatically recreated.
- **Editing and dependencies.** A schedule edit previews the revised dates and leaves prior transactions, counts and pending or failed values intact. Archiving a referenced account or category pauses the rule with a reason. Restoration requires manual resumption, and missed dates during the pause are excluded. Active and paused dependencies block deletion of their account or category. Used rules can be cancelled with a choice for unresolved occurrences and keep historical links.
- **Actuals and projections.** A synthetic ₹1,000 fixed expense and a recoverable failed variable expense estimated at ₹500 contribute ₹1,500 to expected expenses in their scheduled period. The failed occurrence contributes nothing to actuals, shows a review indicator and can be opened from Needs Attention. When it records for ₹450 in a later period, the projection for its scheduled period uses ₹450 once and actuals show ₹450 on the transaction date. Show remaining expected amounts separately and mark missing estimates without estimating them. If skipped, the occurrence contributes nothing. Paused dates, cancelled future dates, deleted records and transfers contribute nothing to expected income and expenses. Retained unresolved occurrences remain projected.
- **Deleted records.** Editing an associated manual, Imported or Recurring transaction leaves the occurrence Recorded. Deleting it clears the association and sets Record Deleted, preserving its occurrence count and history entry without adding it to Needs Attention by default or either total. On a cancelled or other historical rule, Record Again requires manual confirmation, uses only permitted occurrence data, revalidates and checks duplicates. On success it reuses the occurrence and updates affected balances and summaries. Import rollback follows the separate restoration rules.
- **Overview and privacy.** The overview shows the approved sections, counts and default view. In-app notifications follow the event defaults, use the selected reminder lead time and avoid duplicates across retries. Financial details are visible only within the authenticated application, and rule search follows the existing query privacy restrictions.

### 03.8 Statement Imports and Duplicate Detection

The project owner approved all eight subdecisions on 10 December 2026. These are functional requirements for the Expense Tracker. Implementation and technical design remain pending.

#### 03.8.1 Import Scope and Supported Formats

- Support CSV, XLSX, text-based PDF and password-protected text-based PDF.
- Use generic spreadsheet imports with configurable column mapping and institution-specific PDF extraction.
- Reject unsupported PDF layouts rather than producing unreliable transaction records.
- Introduce additional institution-specific compatibility incrementally.
- Support bank accounts, credit cards, compatible digital wallet statements and cash transaction imports through CSV/XLSX.
- Require an existing active financial account. Apply the [account lifecycle and eligibility requirements](#014-account-lifecycle).
- Support one file and one selected account per import session.
- Allow sequential imports and overlapping statement periods with duplicate detection.
- Process statements entirely on the user's device.
- Require explicit approval before saving extracted transactions.
- Maintain mobile and desktop feature parity.
- Display imported, skipped and failed transaction counts in the completion experience.

##### Deferred scope

Defer XLS, scanned PDFs, screenshots, XML, OFX, QIF, investment account imports, multi-file and multi-account imports, direct banking integrations, RBI Account Aggregator integration, email and SMS extraction, scheduled imports, OCR and AI-based statement interpretation.

Specific supported institutions, parser libraries, resource limits and performance requirements remain undecided.

#### 03.8.2 Statement Processing and Privacy

Process statement imports on the user’s device as required by the [statement import privacy policy](PRIVACY.md#statement-import-privacy).

##### Data boundaries

- Never transmit original statements, passwords or unsanitised statement contents to servers.
- Extract, sanitise, categorise and review candidates locally.
- Transmit only explicitly approved, sanitised transaction records for persistence.
- Revalidate approved records at the server boundary.
- Never fall back to server-side statement processing.
- Never use external AI, OCR or document-processing services.

##### Permitted information

Retain only approved transaction fields, including transaction date, optional time, amount, financial direction, sanitised description, payment method, category, subcategory and internal account relationships.

Use running balances and statement periods only during temporary local processing.

##### Prohibited information

Never persist or transmit original statements, raw extracted text, original filenames, statement passwords, account holder names extracted from statements, account and card numbers, UPI IDs, UTR numbers, customer identifiers or other prohibited external references.

Do not retain hashes of external transaction identifiers or original statement fingerprints.

##### Description sanitisation

- Use deterministic, non-AI sanitisation under the [financial text validation policy](PRIVACY.md#financial-text-validation). Never transmit descriptions that fail local privacy validation.
- Remove prohibited identifiers while preserving meaningful transaction context.
- Flag uncertain sanitisation results.
- Allow users to correct or remove flagged descriptions.
- Allow transactions without descriptions.
- Reject descriptions that fail privacy validation.
- Apply the [Decision 03.2 description limit](#032-transaction-fields-and-validation) of 250 characters.
- Revalidate descriptions at the server boundary.
- Never include prohibited values in server-side error messages.

##### Password-protected statements

- Request passwords only when required.
- Unlock and validate passwords locally.
- Mask passwords by default and offer visibility toggling.
- Allow retries after incorrect passwords.
- Clear passwords immediately after unlocking or cancellation.
- Never transmit, log or persist passwords.

##### Temporary data lifecycle

- Keep temporary import data exclusively in application memory.
- Clear it after completion, cancellation, logout or session expiry.
- Do not restore unsaved import sessions after browser refresh.
- Preserve temporary review data during recoverable network failures while the authenticated session remains valid.
- Prohibit persistence in browser storage, service worker caches, server-side drafts, logs, analytics and crash reports.

##### Security

- Treat all imported files as untrusted.
- Validate file contents rather than relying solely on extensions.
- Never execute spreadsheet macros, formulas or embedded scripts.
- Prevent automatic retrieval of externally referenced resources.
- Reject malformed, unsupported or unsafe files.
- Use exclusively synthetic statements for development and testing.

Detailed sanitisation patterns, parser security mechanisms and resource limits remain pending.

#### 03.8.3 Transaction Extraction and Normalisation

##### Column mapping

- Automatically suggest spreadsheet column mappings and require user confirmation.
- Allow users to correct suggested mappings.
- Use predefined extraction rules for recognised PDF layouts.
- Allow reviewing and correcting extracted candidates regardless of file format.
- Support separate debit/credit columns, signed amounts and amounts with direction indicators.
- Require sufficient information to establish date, amount and financial direction.
- Support optional descriptions, transaction times, payment methods and temporary running balances.
- Allow selecting one worksheet per XLSX import.

##### Dates

- Support common numeric, ISO, month-name and Excel date formats.
- Default ambiguous numeric dates to DD/MM/YYYY with explicit confirmation.
- Allow alternative date format selection.
- Prefer transaction dates over value or settlement dates.
- Reject invalid dates and flag dates outside the [existing transaction validation limits](#032-transaction-fields-and-validation).
- Never substitute missing dates with today's date. Apply the [financial timezone](#financial-timezone) to future-date validation.

##### Amounts and direction

- Support Indian and international number grouping, signed amounts, parentheses and debit/credit indicators.
- Require confirmation of ambiguous sign conventions.
- Normalise amounts to positive values with up to two decimal places.
- Reject zero amounts and invalid precision without silent rounding.
- Interpret bank debits as balance reductions and credits as balance increases.
- Interpret credit card debits as liability increases and credits as liability reductions, accounting for institution-specific conventions.
- Keep financial direction separate from final transaction classification.

##### Extraction validation

- Exclude confidently identified headers, footers, empty rows, opening and closing balances, carried-forward balances and statement totals.
- Retain actual fee and interest transactions.
- Flag unrecognised or ambiguous rows for review.
- Display excluded row counts.
- Use available statement totals and running balances for temporary consistency checks.
- Warn about inconsistencies without automatically creating balance adjustments.
- Describe these checks as consistency checks only.
- Allow correction or exclusion of invalid candidates.
- Never invent missing financial information or silently merge similar rows.

Defer saved mapping templates, multi-worksheet aggregation, foreign currency conversion, OCR, AI extraction and automatic discrepancy correction.

#### 03.8.4 Categorisation and Bulk Editing

Use deterministic categorisation suggestions with user review.

##### Suggestion priority

1. User-defined categorisation rules.
2. Previously confirmed matching sanitised descriptions.
3. Built-in keyword rules.
4. Type-specific Uncategorized fallback.

Flag conflicting suggestions for review rather than arbitrarily selecting a category.

##### Categorisation rules

Each rule supports the following fields.

- Matching keyword or phrase.
- Exact Match or Contains condition.
- Income or Expense transaction type.
- Category and optional subcategory.
- All accounts or selected accounts.
- Active or Disabled status.

Apply case-insensitive matching against sanitised descriptions.

- Offer an optional Remember This Categorisation action, disabled by default.
- Persist only explicitly approved rules.
- Suggest active and financially compatible categories.
- Support [inline category creation under Decision 03.4](#034-transaction-entry-experience) and apply [Decision 03.3 category eligibility and lifecycle rules](#033-categories-and-subcategories).
- Never automatically create categories.
- Never overwrite explicit user selections.
- Do not classify Transfers or Refunds automatically using keyword rules.

##### Bulk editing

Support bulk category, subcategory and payment method changes, exclusion, restoration and clearing descriptions.

Restrict operations to financially compatible selected candidates.

Do not support bulk changes to amounts, dates, accounts or financial direction. Require individual review for Transfers and Refunds.

##### Rule management

- Provide categorisation rule management within Settings.
- Support creation, editing, enabling, disabling, deletion and search by keyword or category.
- Apply changes only to future suggestions.
- Automatically disable rules referencing archived accounts or categories.
- Require manual reactivation after restoration.
- Never modify saved transactions retroactively.
- Apply the [financial text validation policy](PRIVACY.md#financial-text-validation) to rule keywords and phrases.
- Perform categorisation processing locally.
- Do not retain raw descriptions, merchant profiles or behavioural datasets.

Defer AI categorisation, regular expressions, advanced conditions, automatic category creation, retroactive bulk categorisation and shared rule libraries.

#### 03.8.5 Duplicate Detection Across Entry Sources

Use deterministic exact and probable matching across Manual, Imported and Recurring transactions. Use the [entry source classifications under Decision 03.5](#entry-source-classification).

##### Matching fields

Require matching account, exact amount and financial direction.

Use transaction date and sanitised description as primary matching information. Use time, payment method and category as supporting information. Treat entry source as context only.

Category differences must not prevent duplicate detection.

##### Confidence levels

- High: same account, amount, direction, date and meaningful normalised description.
- Possible: same account, amount, direction and date, with differing or unavailable descriptions.
- Possible: same account, amount and direction, with matching descriptions within plus or minus one calendar day.
- No Match: applicable matching conditions are not satisfied.

Default high-confidence candidates to proposed exclusion pending review. Require review of possible duplicates.

Never treat matching confidence as proof of duplication.

##### Resolution

- Allow skipping candidates, importing anyway after confirmation, viewing existing records and editing candidates.
- Repeat validation and duplicate detection after relevant edits.
- Never automatically replace, merge or delete existing transactions.
- Warn about possible duplicates during [manual entry](#034-transaction-entry-experience) and require explicit confirmation before saving.
- Detect repeated and overlapping imports.
- Detect duplicates involving Recurring transactions.

##### Identical legitimate transactions

- Use one-to-one matching between existing records and candidates within an import session.
- Never collapse identical rows solely because their fields match.
- Flag potentially repeated rows for review.
- Allow users to confirm legitimate identical transactions.

##### Privacy and integrity

- Match statement candidates locally against relevant existing records retrieved through authenticated access.
- Never transmit unapproved candidates for matching.
- Do not retain external identifiers, their hashes or statement fingerprints.
- Revalidate duplicate risks before persistence.
- Prevent accidental duplicates caused by repeated submissions, concurrent requests and retries.
- Distinguish accidental duplicate submissions from intentional identical transactions.

Defer AI similarity detection, configurable thresholds, automatic merging, cross-currency matching and advanced merchant matching.

#### 03.8.6 Transfer, Refund and Recurring Transaction Matching

Use deterministic relationship suggestions with explicit user confirmation.

##### Transfers

Use the following information to suggest matches.

- Distinct tracked accounts.
- Identical amounts.
- Opposite financial effects, accounting for credit card liabilities.
- Same date or plus or minus one calendar day.
- Compatible descriptions or payment methods where available.

Support matching existing transfer sides and creating a complete logical transfer when the first statement is imported. Apply [Decision 03.1 financial classification](#031-transaction-management-and-transaction-types) and [Decision 03.6 transfer eligibility](#0363-transfer-edge-cases-and-charges).

- Never create an additional transfer side when the logical transfer already exists.
- Match each existing transfer side to at most one candidate per import session.
- Require selection when multiple destination accounts are possible.
- Treat credit card repayments, ATM withdrawals and wallet top-ups as internal transfer candidates.
- Require review of transfers involving untracked accounts.
- Require review of differing transfer dates and retain one logical transfer date.
- Apply the [approved separate linked expense rules for transfer charges](#0363-transfer-edge-cases-and-charges). Follow the approved [credit card payment allocation and billing rules](#0366-credit-card-payment-allocation-and-billing-edge-cases) for recorded card repayments.
- Offer navigation to correct existing misclassified transactions explicitly.
- Apply the [archived-account reversal restrictions](#0364-transfer-editing-and-deletion) to imported reversals.

##### Refunds

Suggest original expenses using sanitised descriptions, eligible original expense dates and remaining refundable amounts.

Use account and payment method compatibility as supporting information.

- Detect already recorded refunds as possible duplicates.
- Require confirmation of original expense associations.
- Allow partial refunds and different eligible receiving accounts.
- Apply [credit card refund allocation](#credit-card-refund-allocation) when the refund is received by the original card. A refund to another account leaves the original card’s liability and billed dues unchanged.
- Reject refunds exceeding remaining refundable amounts.
- Apply [Decision 03.6.1](#0361-refund-handling-and-reporting) when an original expense is unavailable. A refund requires an existing expense. For a purchase before the account opening date, offer the explicit balance adjustment allowed by that decision.
- Never create missing historical expenses automatically.
- Never automatically classify unidentified credits as Income.

##### Recurring occurrences

Apply these suggestions to the [occurrence statuses defined in Decision 03.7](#0374-execution-and-missed-occurrences).

- Upcoming: do not automatically fulfil.
- Pending Confirmation: suggest fulfilment.
- Recorded: check existing transactions for duplicates.
- Failed: allow resolution through matching imports.
- Skipped: do not automatically reopen.
- Record Deleted: use the [explicit manual recovery flow](#record-deleted-and-manual-recovery) for recreation and the [rollback exception](#cross-batch-rollback-and-dependency-resolution) where applicable.

When an import fulfils an unresolved occurrence by recording a transaction, apply the following requirements.

- Create only one financial transaction.
- Mark the occurrence Recorded.
- Preserve internal transaction, occurrence and rule relationships.
- Use Imported as the [entry source](#entry-source-classification).
- Do not modify the recurring rule.

##### Automatic recurring duplicate prevention

When a possible duplicate already exists, move an automatic occurrence to Pending Confirmation instead of generating another transaction.

Allow users to associate the existing record, confirm a separate legitimate transaction or skip the occurrence.

Do not permanently change the rule's recording mode.

##### Relationship safeguards

- Never automatically convert existing Income or Expense records into Transfers or Refunds.
- Never silently alter existing financial records.
- Prevent one transaction from fulfilling multiple recurring occurrences.
- Preserve existing entry sources when matching saved records.
- Revalidate linked relationships and apply the [Decision 03.6 dependency requirements](#036-refund-transfer-and-reconciliation-edge-cases).
- Perform statement candidate matching locally.

Defer automatic linking without confirmation, split transfers, refunds spanning multiple original expenses, cross-currency matching and AI relationship detection.

#### 03.8.7 Import Review, Validation and Confirmation

Provide bulk review with exception-based validation.

##### Temporary candidate statuses

- Ready
- Needs Review
- Possible Duplicate
- Invalid
- Excluded
- Matched Existing

These statuses apply only to the temporary import review. The [system-controlled transaction types](#031-transaction-management-and-transaction-types) govern saved financial records.

##### Review workspace

- Display extracted candidate counts and review status summaries.
- Search sanitised descriptions.
- Filter by status, date, direction, category and transaction type.
- Default to Needs Review when unresolved candidates exist.
- Sort by date, amount and review status.
- Allow individual editing of applicable permitted fields.
- Support approved bulk editing.
- Provide side-by-side duplicate comparisons.
- Allow viewing and restoring excluded candidates.
- Support individual selection, all visible and all matching candidates.
- Maintain mobile and desktop feature parity.

##### Confirmation

- Require resolution or explicit exclusion of unresolved candidates before confirmation.
- Allow bulk exclusion after reviewing affected counts.
- Never silently discard unresolved candidates.
- Require explicit final import approval.

##### Financial impact preview

Show the following counts, totals and balances before approval.

- New transaction count.
- Matched existing transaction count.
- Excluded candidate count.
- Income, gross expenses, refunds and transfer amounts.
- Current and expected balances for every affected account.

Existing matched transactions must not affect balances again.

##### Final validation

Revalidate mandatory fields, privacy restrictions, account and category eligibility, dates, amounts, duplicate risks, concurrent changes, refund limits, transfer relationships and recurring occurrence fulfilment.

Preserve the [existing non-blocking insufficient balance and exceeded credit limit warnings](#034-transaction-entry-experience).

Require renewed confirmation when relevant changes alter the approved result.

##### Session behaviour

- Confirm discard when cancelling.
- Clear temporary data after cancellation, completion or session expiry.
- Lose unsaved sessions after browser refresh.
- Preserve temporary review data during recoverable network failures while the session remains valid.
- Disable repeated submissions while processing.
- Return validation failures for correction.
- Show completion summaries after successful imports.

Defer persistent import drafts, cross-device continuation, automatic approval, custom layouts and unsanitised error exports.

#### 03.8.8 Import History, Failure Recovery and Rollback

##### Persistence

- Use all-or-nothing persistence for an approved import.
- Include financial records, linked transfers, refunds and recurring occurrence associations in the same logical operation.
- Leave existing records unchanged if the operation fails.

##### Minimal import history

Limit permanent import history to the following metadata.

- Internal import batch ID.
- Import timestamp.
- Associated Finventory account.
- File format.
- Extracted, imported, matched and excluded counts.
- Internal transaction associations.
- Import status.

Do not retain original filenames, statement periods, original contents, statement fingerprints, hashes or excluded candidate details.

Provide Import History within transaction management, defaulting to newest first. Link to the associated records in [Transaction History](#035-transaction-history-search-and-filtering).

Support filtering by account, import date, file format and status, and navigation to associated transactions.

##### Failure recovery

- Allow another file selection after processing failure.
- Return validation failures to review without persistence.
- Preserve temporary review data during recoverable network failures.
- Check submission outcomes before retrying uncertain submissions.
- Recover previously committed results when responses are lost.
- Prevent duplicate creation during retries.
- Use a unique internal import operation identifier.
- Clear local data after session expiry while preserving successfully committed imports.
- Do not persist failed drafts or raw extraction errors.

##### Dependency-aware rollback

- Allow rollback after explicit confirmation and financial impact preview.
- Remove eligible newly imported transactions.
- Preserve previously existing matched transactions.
- Remove both sides of imported transfers together.
- Recalculate original expenses when imported refunds are removed.
- Block rollback when imported expenses have unresolved refund dependencies.
- Block rollback when subsequently edited transactions require individual resolution.
- Do not delete already-deleted transactions again.
- Apply the [existing transfer reversal and deletion restrictions](#0364-transfer-editing-and-deletion) and [refund dependency rules](#0362-refund-editing-and-deletion).
- Apply the recurring association safeguards in [cross-batch rollback](#cross-batch-rollback-and-dependency-resolution).
- Apply rollback as an all-or-nothing operation.
- Never reverse actual banking transactions or initiate payments.

##### Cross-batch rollback and dependency resolution

- Block rollback when a subsequent batch depends on records created by the selected batch. Identify every blocker, including applicable refund, reversal, linked transaction and recurring dependencies. Provide navigation to the affected transactions and batches. Preserve unrelated records and never cascade rollback automatically.
- Let the user explicitly remove import matching associations while keeping the financial records, correct or delete dependent transactions under existing restrictions, or roll back dependent batches independently. On removal of an association, update import history and explain that the corresponding statement entry is no longer represented by the association.
- When rollback removes an imported transaction that fulfilled an occurrence, restore the prior unresolved occurrence status where safe. If rollback only removes an import-created occurrence association, preserve the pre-existing transaction. Block rollback when subsequent changes to an occurrence relationship require resolution. Require manual review of restored occurrences and never automatically regenerate records.
- Show financial impact for every affected account and revalidate all dependencies immediately before applying rollback. Prevent concurrent changes from invalidating rollback eligibility. Preserve original entry sources. Use internal associations for dependency tracking and keep original statements and prohibited identifiers out of that process.

##### Import batch statuses

- Completed.
- Partially Modified when associated imported records are subsequently edited or deleted.
- Rolled Back.

Failed and cancelled imports do not require permanent history entries.

##### Privacy and deletion

- Allow independent deletion of import history metadata. Remove only the selected metadata and its import matching associations. Preserve financial transactions and refund, transfer and recurring relationships. Revalidate remaining dependencies before any later rollback operation.
- Warn that metadata deletion removes batch rollback capability and import provenance.
- Continue field-based duplicate detection after history deletion.
- Preserve permanent financial data deletion rights.
- Never retain original statements for recovery or rollback.
- Keep financial import information out of logs and analytics.

Defer partial, automatic and cascading rollback, automated dependency resolution, advanced dependency visualisation, restoration of rolled-back batches, persistent failed import history, import analytics and cross-device recovery.

#### Acceptance criteria

- **Supported inputs.** On mobile and desktop, a user can import multiple files sequentially, choosing one file and one active account each time. A synthetic CSV or XLSX can populate a cash account. Recognised statements from bank accounts, credit cards and compatible wallets work in their supported formats. An unsupported PDF layout, a scanned PDF, a malformed file and a file with misleading extension and unsupported contents each fail safely. After failure, the user can select another file.
- **Spreadsheet and PDF extraction.** A synthetic XLSX with two worksheets processes only the selected sheet, after the user confirms or corrects suggested mappings. Separate debit and credit columns, signed amounts, and amount-plus-direction columns identify the same financial effects when correctly mapped. A recognised text PDF uses its layout rules and produces the expected dates, amounts and directions for the synthetic statement, with every genuine transaction represented and corrections available. Opening balances, totals, empty rows and other recognised metadata contribute to the excluded row count. Fees and interest remain transactions. Unrecognised rows require review. An inconsistent running balance prompts a warning without creating an adjustment.
- **Date and amount fidelity.** An ambiguous date such as `03/04/2026` defaults to 3 April after confirmation and changes to 4 March if the user selects month-first for the same year. Valid Excel, ISO and month-name dates resolve to the expected calendar date. Transaction dates take precedence over settlement dates. Missing dates never become today's date. Invalid dates are rejected and dates outside existing limits are flagged. Synthetic amounts using Indian and international grouping normalise to the expected positive amount with up to two decimal places. Zero, excess precision and unknown direction require correction or exclusion. Bank debits reduce balance and bank credits increase it. Credit card debits increase liability and card credits reduce it under the applicable confirmed convention.
- **Local security and passwords.** A synthetic protected statement prompts only when needed, masks the password with an optional visibility toggle, allows retry and clears the password after unlocking or cancellation. Files, passwords, raw text, filenames and unapproved candidates never appear in network requests, server storage, client persistent storage, logs, analytics or crash reports. Embedded macros, formulas and scripts never run and external references are never fetched. There is no server processing fallback.
- **Sanitisation and privacy validation.** A candidate with synthetic prohibited identifiers never persists those values or their hashes. An uncertain description can be corrected or cleared. An empty description is accepted. A description that fails privacy validation or exceeds 250 characters cannot be saved. Apply the [financial text validation acceptance criteria](PRIVACY.md#acceptance-criteria), including synthetic identifier variants and server rejection of an attempted local bypass. Only approved sanitised records are submitted for persistence, and the server rejects prohibited values without echoing them. Running balances and statement periods remain temporary and local.
- **Categorisation and editing.** A compatible user-defined rule takes precedence over confirmed descriptions and built-in keywords. Conflicting suggestions require review. An unmatched Income or Expense uses its type-specific Uncategorized option. A user selection survives repeated suggestions. Remember This Categorisation is off by default. A confirmed rule can be managed in Settings, respects account scope and case-insensitive matching, and is disabled on archive until manually reactivated after restoration. Changes leave previously saved transactions unchanged. Bulk category, subcategory and payment method edits, exclusion, restoration and description clearing apply to compatible selections. Changes to dates, amounts, accounts and direction and review of Transfers or Refunds are individual.
- **Duplicate confidence and resolution.** A saved synthetic ₹300 record with the same account, date, direction and meaningful normalised description yields High confidence despite a different category or source. A missing or different description on the same date, or a matching description one calendar day away, yields Possible. A different account, amount or direction yields No Match. High confidence proposes exclusion, and possible matches require review. The user can compare, view, skip, edit or explicitly import anyway. A relevant edit reruns matching. Manual entry warns, and repeat and overlapping imports check Manual, Imported and Recurring records without changing the existing records.
- **Legitimate identical transactions.** When two identical synthetic candidate rows overlap one saved record, the saved record is matched at most once. The second row can be reviewed and confirmed as a legitimate separate transaction. Repeating an approved operation creates no extra records, while intentionally approved identical transactions remain possible.
- **Transfer and refund integrity.** A synthetic ₹1,000 repayment from a bank account to an eligible credit card can create one complete logical transfer after confirmation. Importing the card side later matches the existing side once and has no second balance effect. Multiple possible accounts or differing dates require review. A transfer charge uses a separate linked Expense. A synthetic ₹200 partial refund of an eligible ₹500 expense can go to a different eligible account, with confirmation and inheritance of category. A further refund above the remaining cap or with an invalid relationship is rejected. An unidentified credit does not automatically become Income, and a missing historical expense is never fabricated.
- **Recurring integrity.** Upcoming and Skipped occurrences are not automatically fulfilled or reopened. Pending Confirmation and eligible Failed occurrences can be resolved by a confirmed import. Recorded occurrences trigger duplicate checks. Fulfilment that creates a transaction creates one record with Imported as its source, marks the occurrence Recorded and preserves internal links without modifying the rule. A possible duplicate during automatic execution moves the occurrence to Pending Confirmation. The user can associate the existing record with its original source, confirm a separate transaction or skip. One transaction cannot fulfil two occurrences.
- **Review and financial approval.** Both form factors provide search, filters, sorting, selection, comparison and restoration with the specified review statuses. The review defaults to Needs Review when candidates are unresolved. The user must resolve or explicitly exclude every unresolved candidate and confirm the final import. For a batch with one matched existing transaction, its value contributes nothing to the previewed balance changes. The preview shows the required counts, financial totals and balances of every affected account. Non-blocking warnings remain visible. A concurrent change that invalidates a category, account, duplicate decision, link or amount is revalidated before persistence. When a change alters the approved result, renewed confirmation is required.
- **Atomic commit and retry.** If a synthetic batch includes a transfer, refund and recurring association and one operation fails final validation, the batch leaves no partial records, associations or balance changes. Concurrent submissions revalidate affected records, refundable amounts and occurrence fulfilment. If the successful response is lost, checking the operation identifier recovers the committed outcome and a retry creates no records again. A recoverable network failure preserves temporary review while authenticated. Completion, confirmed cancellation, logout, expiry and refresh clear unsaved data as specified. Completion shows imported, skipped and failed transaction counts.
- **History and rollback.** A completed synthetic batch is discoverable by date, account, format and status and links to its transactions. Its metadata contains only the approved fields. Later edits or deletions mark it Partially Modified. Confirmed rollback previews the effects, preserves matched existing transactions, removes an eligible imported transfer as a unit, recalculates the refundable amount when a refund is removed, skips already-deleted records and restores eligible recurring occurrences to their prior unresolved status for manual review. An unresolved refund, reversal or subsequent edit that blocks rollback leaves the entire batch unchanged. A successful rollback marks the batch Rolled Back and creates no banking activity. Deleting its history separately warns that batch rollback and provenance will be lost, removes only the selected metadata and import matching associations, preserves financial records and their refund, transfer and recurring relationships, and leaves field-based duplicate detection available.
- **Cross-batch dependencies.** A synthetic batch creates an expense and a transfer. A later batch matches the transfer and creates a refund against the expense. Attempting rollback of the first batch identifies both blockers, links to the records and batches, and leaves all records unchanged. Explicitly removing the transfer match updates history without changing either transfer side. Resolving the refund through ordinary validation or independently rolling back its batch permits revalidation of the first rollback. A concurrent blocking change prevents any partial rollback.
- **Recurring links on rollback.** An imported transaction that fulfilled a previously unresolved occurrence is removed and the occurrence is restored for manual review when safe. If only an import-created association is removed, the existing transaction and original source remain. If the relationship was subsequently changed and requires resolution, the entire rollback is blocked. Neither case automatically generates another transaction.

## Approved dashboard and financial reporting requirements

### 04.1 Dashboard Content and Financial Overview

- Make Dashboard the default landing page after login. Include all tracked accounts by default. Show Total Income, Net Expenses and Net Savings for the current calendar month by default, alongside an expense breakdown by category and monthly financial trends. Provide navigation to Reports for detailed analysis.
- Show current assets, liabilities and net financial position using current tracked account balances. Net financial position is assets less liabilities and is independent of the reporting period and activity filters. Reuse the [account overview](#016-account-overview), [reconciliation](#0365-balance-reconciliation-and-adjustments) and [credit card metrics](#credit-card-metrics-and-presentation) rules. Count excess card credit once as a positive position and exclude available credit from assets.
- Show the latest five logical transactions, or all available when fewer exist, using the [transaction history rules](#history-and-responsive-presentation). Show each transfer once and link each entry to its transaction details. Link assets and liabilities to the account overview.
- Show Needs Attention items for [credit card reminders](#015-credit-card-billing) and [unresolved recurring transactions](#0376-notifications-and-recurring-transaction-overview) under their existing eligibility rules. Provide navigation to the corresponding feature pages and quick actions for [Add Transaction](#034-transaction-entry-experience) and [Import Statement](#038-statement-imports-and-duplicate-detection).
- Refresh affected Dashboard information after successful financial record changes. Use the approved [financial timezone](#financial-timezone), financial calculations and [privacy restrictions](PRIVACY.md#transaction-history-search-and-summaries). Maintain responsive feature parity and provide meaningful empty states with links or actions appropriate to the missing information.

#### Essential acceptance criteria

- In an authenticated session, login lands on Dashboard. The summary covers the current calendar month in the configured financial timezone and defaults to all tracked accounts. The category breakdown, monthly trend, quick actions and feature links work on mobile and desktop and adapt to tablet layouts.
- Changing an activity period or filter leaves current assets, liabilities and net financial position unchanged. A successful financial change refreshes affected figures and recent entries. A synthetic card overpayment contributes once to positive position, and available credit contributes zero to assets.
- With more than five logical transactions, the five newest are shown, with each transfer counted once. Entries open details. Eligible billing reminders and unresolved recurring items link to the relevant workflows. A dashboard without financial activity offers meaningful guidance and available quick actions.

### 04.2 Income and Expense Reporting

- Provide a dedicated Reports page with Total Income, Net Expenses and Net Savings summaries, separate income and expense category breakdowns, and financial trends. Calculate activity across the full matching dataset using the [approved summary calculations](#summary-calculations), [financial calculation rules](#financial-calculation-rules) and [refund timing rules](#0361-refund-handling-and-reporting). Keep actual amounts separate from [recurring projections](#actual-and-expected-totals).
- Show horizontal category bars in descending signed amount order, with amounts, approved [category colours and icons](#colours-and-icons), and expandable subcategories. Apply the [historical category and aggregation rules](#financial-reporting). Each parent includes directly assigned transactions and subcategory transactions once. Expansion shows the breakdown of the parent total.
- Display percentage contributions only for a mathematically meaningful total and contribution. Suppress all expense percentages for the breakdown when any category has negative net expenses. Support signed amounts and bars that extend in the negative direction.
- Default the trend to the current month and the preceding five months. Use grouped Total Income and Net Expenses bars for each period. Identify incomplete periods and provide accessible numerical equivalents for chart values.

#### Essential acceptance criteria

- An earlier expense refunded in the selected period reduces net expenses on the refund date and retains its inherited category. For example, ₹1,000 in current-period income, ₹300 in expenses and a ₹100 refund in the period yield ₹200 in net expenses and ₹800 in net savings. Transfers, repayments, opening balances and balance adjustments contribute zero to activity metrics. A separately recorded eligible fee counts as an expense. An unresolved recurring occurrence contributes zero to actuals.
- Historical categories remain recognisable, including archived categories when included. A parent with direct and subcategory activity counts every matching transaction once, and expanding it leaves report totals unchanged. Bars show signed amounts in descending order with legible names and values. A negative expense category renders a negative bar and suppresses all expense percentages, even when the overall expense total is positive. A zero denominator produces no percentage.
- The default trend contains six monthly groups ending with the current month. Incomplete periods are visibly identified, and period labels and signed values are available through accessible numerical equivalents with the same report data.

### 04.3 Reporting Periods, Filters and Transaction Drill-down

- Reuse the [Decision 03.5 date presets and validation](#date-navigation-and-grouping), including inclusive transaction dates, the Indian financial year from 1 April through 31 March, financial timezone handling and future-date validation. Default the financial summary to the current month and keep the six-month default trend until a reporting period is explicitly selected. On Reports, use the selected period as trend coverage, including when the user explicitly selects the current month.
- Group a selected Reports trend period daily through 31 days inclusive, monthly for longer durations through 12 months inclusive, and yearly beyond 12 months. Trend values include only dates within the selected period.
- Provide date range, accounts, categories, subcategories and archived-account/category inclusion filters. Include archived accounts and categories by default. Reuse [Decision 03.5 filtering](#filtering), including OR within each group, AND across groups, parent category matching and deduplication. Apply reporting filters to financial activity metrics and keep current financial position independent.
- Support drill-down from Total Income, Net Expenses, category bars and trend bars to the corresponding transactions. Carry the applicable report filters and the selected metric, category or period into the result. Restore the report state on return. Navigate from assets and liabilities to the account overview and from recent transactions to transaction details.
- Keep report filter state temporary within the authenticated session. Show active-filter indicators and provide reset controls using the existing [filter patterns](#filtering). Distinguish missing activity and no filter matches from loading, failure and a successfully calculated zero. Offer an applicable action for empty states and retry for failures.

#### Essential acceptance criteria

- On Reports, the initial current-month summary coexists with the six-month default trend. Selecting a reporting period changes trend coverage. A 31-day selection groups daily, a longer selection up to 12 months groups monthly, and a selection beyond 12 months groups yearly. Records on either selected date boundary are included, and invalid or future date selections follow Decision 03.5 validation.
- A report includes archived account and category activity by default and excludes it when the applicable filter is changed. Multiple selections follow OR within groups and AND across groups without duplicate records. Applying or resetting reporting filters updates activity metrics independently of current financial position.
- Each drill-down shows the authorised records contributing to the selected value with the applicable filters. Net expense drill-down includes matching expenses and refund reversals. Returning restores the report period and filters during the same session.
- Loading and failures have distinct states. No matching transactions show an actionable empty state, and a successful calculation that nets to zero shows zero. Session expiry and logout clear report filter state. Financial summaries and authenticated responses are unavailable from persistent device caches, and a user cannot access another user's reports or underlying transactions.

### Deferred Decision 04 product refinements and future scope

These refinements are **Deferred — Pending Approval**. Obtain human approval before implementing the affected functionality.

| Topic | Resolution stage |
| --- | --- |
| Dashboard customisation | Dashboard design planning |
| Advanced filters, previous-period comparisons, merchant analytics, saved reports, configurable chart grouping and scheduled reports | Reporting design or later release planning |
| Report downloads | Data export discussion |

Savings goals, advanced forecasting, personalised recommendations and custom report builders are future enhancements outside the current scope. Budget management remains a separate decision. The [deferred Decision 03 product refinements](#deferred-decision-03-product-refinements) retain their designated stages and approval requirements, including recurring projections across reporting periods.

## Pending requirements and designs

- Approval of the mobile and desktop Google Stitch screen designs with tablet adaptation guidelines, and production accessibility verification. See the [pending design and accessibility work](../DESIGN.md#pending-screen-designs-and-accessibility-verification).
- Other remaining Phase 0 feature requirements and acceptance criteria.
- Technical architecture and implementation specifications. The approved PWA direction defines the product experience while technical platform support details remain open.

### Deferred Decision 03 product refinements

Decision 03 primary requirements and closure review are complete. The project owner deferred the following refinements to their designated planning stages. They may remain deferred for the Decision 03 documentation pull request. Obtain human approval before implementing the affected functionality.

| Topic | Status | Resolution stage | Original questions |
| --- | --- | --- | --- |
| Refund allocation after subsequent changes | Deferred — Pending Approval | Credit card implementation planning | If several refunds are confirmed out of transaction-date order, what ordering should apply when recalculating allocations after an edit or deletion? How should a user correction of remaining dues interact with a later recalculation? |
| Recurring projections across reporting periods | Deferred — Pending Approval | Reporting design | Which amounts make up remaining expected totals at a period boundary when an occurrence belongs to one scheduled period and its actual transaction is recorded in another? How should unresolved occurrences from earlier periods be presented? |
| Initial statement compatibility | Deferred — Pending Approval | Statement import planning | Which institutions and PDF layouts are supported first? How should review present several candidates competing for the same saved transaction, classify credits of unknown purpose, and resolve possible transfers involving untracked accounts or differing dates? |
| Import counts and batch statuses | Deferred — Pending Approval | Import workflow design | How should preview, completion and history count excluded non-transaction rows, skipped or matched candidates, failures, and logical transfers with separate charges? Which batch status applies when a matching association is explicitly removed without modifying a financial record? |
| Categorisation rule dependencies | Deferred — Pending Approval | Category implementation planning | What happens to rules when a referenced subcategory is archived, when a referenced category or account is deleted, or when a category type change makes the reference ineligible? |
| Recurring associations and concurrent imports | Deferred — Pending Approval | Technical architecture | When may a statement row that matches a saved transaction also associate that transaction with a recurring occurrence? Which separately approved identical transactions may still be saved after another operation commits first? |
| Transfer charges during rollback | Deferred — Pending Approval | Import implementation planning | What options should rollback offer when a charge linked to an imported transfer was created outside the batch and does not itself block rollback under the existing dependency rules? |
| Retained occurrence fields after deletion | Deferred — Pending Approval | Privacy and data design | Which occurrence fields should remain available for Record Again after deletion, subject to existing minimisation and permanent-deletion rights? |

### Deferred Decision 03 technical design

- Stack, architecture, infrastructure, schemas, data flows and storage. See [Architecture](ARCHITECTURE.md).
- Search, filtering, pagination and database optimisation, including deterministic description normalisation, meaningfulness and match ranking within the approved rules.
- Recurring scheduler and timezone execution mechanisms, occurrence identity and notification deduplication.
- Statement parser libraries, parser security controls, file and processing resource limits, and performance targets.
- Exact sanitisation patterns, algorithms, shared validation mechanisms and measurable verification criteria. See the [financial text validation policy](PRIVACY.md#financial-text-validation).
- Atomic writes, operation identifiers, retry recovery and dependency integrity, including how to report concurrent changes and obtain renewed approval without transmitting unapproved candidates.

### Workflow and privacy details

- Which other Expense Tracker workflows are in scope?
- What data, formats and user flows should export cover?
- What should deletion cover and how should completion be communicated?

Record approvals in the [decision log](DECISIONS.md) and update this document with the agreed scope and acceptance criteria.
