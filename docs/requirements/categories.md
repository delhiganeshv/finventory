# Categories and subcategories

[Requirements index](../REQUIREMENTS.md)

[Decision 10.4](../DECISIONS.md#decision-104--transactions-and-categories) approves the [Batch 4 designs](../../DESIGN.md#batch-4--transactions-and-categories) for category and subcategory selection, inline creation, management, colour and icon selection and dependency states. Apply the [implementation considerations](../../DESIGN.md#batch-4-implementation-considerations) alongside the requirements and acceptance criteria below.

## 03.3 Categories and Subcategories

### Hierarchy and attributes

Support up to two levels, Category and Subcategory, with no product-imposed limit on user-defined categories or subcategories. Subcategories are optional. Users can assign transactions directly to parent categories. Apply the [category-derived transaction behaviour](transactions.md#032-transaction-fields-and-validation) to both levels.

| Attribute | Category | Subcategory |
| --- | --- | --- |
| Name | Mandatory | Mandatory |
| Transaction type | Income or Expense | Inherited from the parent |
| Parent category | Not applicable | Mandatory |
| Colour | Customisable | Inherited by default and customisable |
| Icon | Optional | Optional |
| Display order | Supported | Supported |
| Status | Active or Archived | Active or Archived |

### Lifecycle management

- Support creating, renaming, recolouring, changing icons, reordering, archiving and restoring categories and subcategories. Reflect name, colour and icon changes in historical transaction presentation.
- Preserve historical transactions when categories or subcategories are archived. Exclude archived entries from new transaction selection. Archiving a parent makes all its subcategories unavailable for new transactions. Restoring the parent preserves each subcategory's individual archive status.
- Allow deletion only when there are no associated transactions or dependent subcategories. Resolve dependent subcategories before deleting their parent.
- Allow a parent category's transaction type to change only if neither the category nor any of its subcategories has associated transactions.
- Allow an unused subcategory to move only between parents of the same transaction type. Prevent moving a subcategory with historical transactions, including an archived subcategory.
- Apply [Decision 03.7](recurring-transactions.md#0375-editing-pausing-and-deletion) to recurring rules referencing categories being renamed, archived, restored, deleted or changed to another transaction type. Apply [Decision 03.8](statement-imports.md#0384-categorisation-and-bulk-editing) to categorisation rules referencing archived categories.
- Apply the [Decision 05.3 category dependencies](budgets.md#category-dependencies) to budgeted parent expense categories. Reflect name, colour and icon changes in associated budgets. Archiving stops future budget renewal and preserves current and historical periods. Restoration permits manual resumption. Require removal of dependent budgets before deletion or conversion to Income, alongside the existing category dependency checks.

### Colours and icons

- Provide a predefined colour palette, a custom colour picker and HEX input for both levels. Subcategories inherit the parent colour unless explicitly overridden. Allow parent categories to reset to their default colours and subcategories to reset to inherited colours.
- Use the consistent outlined icon family approved in [Decision 02.5](ui-ux.md#025-design-system-and-component-styling). Make icon selection searchable and group icons by purpose. Allow users to remove icons at either level.
- Present category colours accessibly in light and dark appearances and keep them independent of financial semantic colours. Keep category names readable and identifiable without relying on colour alone. See the [design specification](../../DESIGN.md#semantic-colour-tokens).

### Validation rules

- Require names of 1–50 characters after trimming leading and trailing whitespace. Support Unicode, regional languages and common punctuation.
- Check names for duplicates case-insensitively within the same transaction type for categories and within the same parent for subcategories. Allow identical category names across Income and Expense and identical subcategory names under different parents. Archived names remain reserved until renamed or deleted.
- Validate colours as six-digit HEX values and icons against the supported collection.
- Ensure parent categories belong to the authenticated user and enforce the two-level hierarchy.
- Apply the [privacy policy](../PRIVACY.md#category-name-privacy) to category and subcategory names.

### Default provisioning

- Automatically provision the defaults below during onboarding, using colours and icons consistent with the approved design system. Apply the same lifecycle rules to predefined and user-created categories and subcategories. Do not recreate categories intentionally deleted by users.
- Maintain separate system-required Uncategorized categories for Income and Expense. Protect both from deletion, archiving and transaction type changes.
- Keep investment purchases and loan principal repayments outside the ordinary default expense categories.

#### Default income categories

| Category | Subcategories |
| --- | --- |
| Employment | Salary, Bonus, Incentives |
| Business & Freelance | Business Income, Freelance |
| Interest & Dividends | Bank Interest, Deposit Interest, Dividends |
| Rental Income | Residential, Commercial |
| Gifts & Rewards | Gifts, Cashback, Rewards |
| Other Income | None |
| Uncategorized | None |

#### Default expense categories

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

### Financial reporting

- Include directly assigned transactions and transactions assigned to subcategories in each parent category total, counting each transaction once.
- Apply the [refund category and subcategory inheritance rule](transactions.md#transaction-specific-fields) when calculating expense totals.
- Preserve historical categorisation through the lifecycle rules. Name, colour and icon changes affect historical presentation independently of account balances and financial calculations.

### Deferred features

- Category merging.
- Hierarchies beyond two levels.
- Custom icon and image uploads.
- Specialised investment and loan categorisation.

### Acceptance criteria

- Users can create and reorder categories and optional subcategories without a product-imposed count limit. A transaction can use its parent category directly or include one subcategory. Income or Expense follows the parent type in either case. A parent owned by another user and a third hierarchy level fail validation.
- Users can rename, recolour and change or remove icons at both levels. Historical transactions display those changes and preserve their categorisation, balances and financial calculations.
- Archiving a parent removes it and all its subcategories from new transaction selection while preserving history. Restoring it makes individually active subcategories selectable again and preserves the archive status of individually archived subcategories.
- Deletion is blocked by associated transactions or dependent subcategories. A parent type change is blocked by transactions on the parent or any subcategory. A subcategory with historical transactions cannot move even if archived, and an unused subcategory can move only between parents of the same type.
- A dependent budget blocks category deletion and conversion to Income even when there are no transactions. Removing the dependent budget satisfies only the budget dependency. Existing transaction and subcategory restrictions still apply.
- Both levels support the palette, colour picker and HEX input. A subcategory inherits its parent's colour until overridden and can reset to inheritance. A parent can reset to its default colour. Category colours are accessible in both appearances and independent of financial colours. Users can browse outlined icons by purpose, search them and remove a selection.
- Validation enforces the trimmed name length, case-insensitive uniqueness and archived-name reservations in each scope. Names with supported Unicode and punctuation are accepted when valid. Invalid HEX colours, unsupported icons and prohibited financial identifiers in names fail the applicable validation or privacy checks.
- Onboarding provisions every category and subcategory in the default tables with design-system colours and icons. Ordinary defaults follow lifecycle rules, and intentionally deleted categories are not recreated. Each type has its own Uncategorized category, with deletion, archiving and type changes blocked.
- Parent totals count transactions assigned directly and through subcategories once each. Refunds reverse expenses in the inherited category and subcategory according to Decisions 03.1 and 03.2.
