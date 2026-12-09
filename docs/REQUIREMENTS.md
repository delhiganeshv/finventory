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
| Transaction date | Mandatory for all transaction types | Current local date |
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
- Selecting either type-specific Uncategorized category during entry yields its associated type.
- An edit that would change an existing transaction from Income to Expense or from Expense to Income requires explicit confirmation before the new type takes effect.
- Entry applies the approved defaults in the field table. Each operation requires its listed fields and can be recorded with applicable optional fields empty. Balance Adjustment has no payment method.
- A refund can be recorded into an eligible account different from the original payment account and keeps its Refund type while inheriting the original category and any subcategory. Transfers and balance adjustments can be recorded without a category.
- Payment method choices follow the account type and operation. Incompatible choices are rejected, and selecting a valid method preserves the account and transaction type as distinct properties.
- Recorded transactions receive a unique identifier, their system-determined type, creation and modification timestamps, and the correct entry source. Edits update the modification timestamp. Transfers and refunds retain the relationships required by Decision 03.1.
- Validation rejects zero or negative amounts, INR amounts with more than two decimal places, future dates, and dates before any affected account's opening balance date. A refund before the original expense date or above the remaining refundable amount is rejected.
- Accounts and categories outside the authenticated user's ownership are rejected. Archived accounts are unavailable for new transactions, and categories incompatible with the financial behaviour are rejected. Transfers between the same account and balance adjustments missing a direction fail validation.
- Both manual and imported descriptions are checked against the 250-character limit and undergo privacy validation and sanitisation. Transaction entry and import keep the prohibited information listed in the privacy policy out of retained transaction data.
- Otherwise valid transactions can be recorded when a balance is insufficient or a credit limit is exceeded, with the applicable warning shown.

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
| Date | Current local date |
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
- Warn about a possible duplicate and allow saving after explicit confirmation. Detailed duplicate detection rules remain pending under Decision 03.8.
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
| Entry source | Manual or Imported |
| Archived accounts and categories | Include or Exclude, with Include as the default |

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
| Transaction date | Current local date |
| Transaction time | Reset |
| Entry source | Manual |
| Transaction relationships | Omit |

- Require explicit deletion confirmation showing the affected amount, account and category or operation. Apply [Decision 03.1](#031-transaction-management-and-transaction-types) to preserve linked transaction integrity and recalculate affected balances. Refresh summaries after changes and preserve active search, filters and date range. Preserve the approved [permanent financial data deletion rights](PRIVACY.md#approved-policies).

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
- Bulk transaction modifications, transaction recovery, undo deletion and revision history. Import-specific bulk categorisation remains pending.

#### Acceptance criteria

- Unified history includes all five types and shows each transfer once. Each relevant account view shows its transfer direction. Archived references remain visible when included. History and details display the approved fields, linked transactions and responsive layouts.
- Date presets, month navigation and inclusive custom ranges use transaction dates. Chronological results group by date and daily net expenses apply refunds on their own dates. Other sort orders omit grouping, and ties produce stable results.
- Search matches eligible records across approved fields and works with the date range and filters. Parent and subcategory selections and transfers involving two selected accounts do not duplicate results. Clear All Filters preserves search and dates.
- Result counts, sorting and summaries cover matching records beyond the first page. Changing search, filters, sort or date resets pagination. Returning from details preserves scroll and pagination, and an additional loading failure preserves loaded records for retry.
- Duplicate opens the approved prefilled form, and only an explicit save creates a transaction. Deletion requires confirmation and dependency validation. A successful transaction change updates affected balances, results and summaries while preserving the active history context.
- Summary values use the approved exclusions and count each transfer once. A negative result displays as negative. Loading and failure display their own states, and zero displays only for a successful zero result. Empty and offline states provide the approved actions or status on mobile and desktop.

## Pending requirements and designs

- Approval of the mobile and desktop Google Stitch screen designs with tablet adaptation guidelines, and production accessibility verification. See the [pending design and accessibility work](../DESIGN.md#pending-screen-designs-and-accessibility-verification).
- Other remaining Phase 0 feature requirements and acceptance criteria.
- Technical architecture and implementation specifications. The approved PWA direction defines the product experience while technical platform support details remain open.

### Pending transaction and category decisions

- Recurring transactions.
- Statement imports, detailed duplicate detection (Decision 03.8 for duplicate detection) and import-specific bulk categorisation.
- Detailed description sanitisation rules. See the [privacy policy](PRIVACY.md#pending-decisions).
- Refund, transfer and reconciliation edge cases, including detailed linked transaction editing and deletion restrictions.
- Credit card payment allocation and billing edge cases.
- Technical search, filtering and pagination implementation and database optimisation.

### Workflow and privacy details

- Which remaining workflows and statement formats are in scope?
- What fields may be retained after import, and how should sanitisation be verified?
- What data, formats and user flows should export cover?
- What should deletion cover and how should completion be communicated?

Record approvals in the [decision log](DECISIONS.md) and update this document with the agreed scope and acceptance criteria.
