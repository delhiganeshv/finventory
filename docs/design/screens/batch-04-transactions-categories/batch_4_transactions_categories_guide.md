# Finventory — Batch 4: Transactions & Categories Adaptation Notes

## 1. Responsive and appearance guidance

Use mobile layouts below 640 px, tablet layouts at 640–1023 px and desktop layouts at 1024 px and above. Preserve the [approved navigation hierarchy](../../../../DESIGN.md#navigation-hierarchy) across layouts. Use the corresponding light or dark semantic tokens for System, Light and Dark. Both appearances must support every history control and state, including those omitted from the dark example.

### Tablet layouts

- **Quick Transaction Entry**: Renders as a centred modal dialog (`max-width: 560px`) preserving the exact field order (`Amount` → `Category` → `Account` → `Date` → `Additional Details`).
- **Transaction History**: Uses a compact 2-column summary grid above a responsive transaction table; the Transaction Details panel opens as a slide-over drawer (`420px`) on the right.
- **Filters**: Displays primary date preset and search inline, with secondary facets in a popover or slide-over sheet.
- **Category Management**: Uses a two-column split for `Expense` and `Income` category groups with inline reorder, archive, and edit controls.

## 2. Batch 4 Illustrative Dataset
Separate from the Batch 1 Dashboard dataset:
- `01 Dec 2026` — Salary (`Employment → Salary`, Income, Primary Savings): `+₹85,000.00`
- `10 Dec 2026` — Groceries (`Food & Dining → Groceries`, Expense, Primary Savings): `-₹3,000.00`
- `14 Dec 2026` — Groceries Refund (`Food & Dining → Groceries`, Refund, Primary Savings): `+₹500.00`
- `12 Dec 2026` — Bank-to-wallet Transfer (`Primary Savings → UPI Wallet`, Transfer): `₹5,000.00`
- `12 Dec 2026` — Linked Transfer Charge (`Bank Fees`, Expense, Primary Savings): `-₹20.00`
- `14 Dec 2026` — Cash Increase Adjustment (`Cash`, Balance Adjustment): `+₹100.00`

Resulting matching summary:
- **Total Income**: `₹85,000.00`
- **Net Expenses**: `₹2,520.00` (`₹3,000.00 + ₹20.00 − ₹500.00`)
- **Net Savings**: `+₹82,480.00`
- **Transaction Count**: `6`

### Daily Net Expenses

For chronological results, subtract refunds on their actual dates from matching expenses, including linked charges. Exclude income, transfer principal and balance adjustments.

| December 2026 | Daily Net Expenses |
| --- | ---: |
| 14 December | −₹500 |
| 12 December | ₹20 |
| 10 December | ₹3,000 |
| 1 December | ₹0 |

## 3. Privacy & Security Guardrails
- No account numbers, card numbers, UPI IDs, UTR references, or internal identifiers appear in any screen.
- Filtered CSV export notes recent authentication requirements.
- Hide financial data offline. Reconnect and validate the session before resuming. On expiry, clear temporary data and require sign-in again.

## 4. Archived screens

| Flow | Exported HTML |
| --- | --- |
| Unified entry | [mobile](transaction_entry_mobile/code.html) · [desktop](transaction_entry_desktop/code.html) |
| Category selection and inline creation | [reference](category_selector_inline_creation/code.html) |
| History | [mobile, light](transaction_history_mobile_light/code.html) · [desktop, light](transaction_history_desktop_light/code.html) · [desktop, dark](transaction_history_desktop_dark/code.html) |
| Search, filters and sorting | [reference](search_filters_sorting_mobile_sheet_desktop/code.html) |
| Details, editing and duplication | [reference](transaction_details_edit_duplicate/code.html) |
| Transfers, charges and reversals | [reference](transfer_linked_charge_reversal_flows/code.html) |
| Refunds and linked expenses | [reference](refund_entry_linked_expense_details/code.html) |
| Category management | [mobile](category_management_mobile/code.html) · [desktop](category_management_desktop/code.html) |
| Colour and icon selection | [reference](category_editor_colour_icon_selection/code.html) |
| Validation, confirmation and dependencies | [reference](transaction_category_validation_dependency_states/code.html) |
