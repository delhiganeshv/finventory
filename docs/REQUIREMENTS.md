# Requirements

## Approved product direction

Finventory’s long-term vision is a **Personal Finance Manager**, with an **Expense Tracker** as the Phase 0 scope. Phase 0 work is limited to documentation. Prioritise simplicity, privacy, maintainability and extensibility when defining requirements.

## Approved constraints

The [privacy policy](PRIVACY.md) governs any future financial data handling. Financial data export and permanent deletion are required capabilities, subject to documented backup retention policies. Any approved statement import workflow must sanitise imported transaction descriptions.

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

## Pending requirements and designs

- Approval of the mobile and desktop Google Stitch screen designs with tablet adaptation guidelines, and production accessibility verification. See the [pending design and accessibility work](../DESIGN.md#pending-screen-designs-and-accessibility-verification).
- Remaining Phase 0 feature requirements and acceptance criteria, including unresolved credit card payment allocation rules and billing edge cases.
- Technical architecture and implementation specifications. The approved PWA direction defines the product experience while technical platform support details remain open.

### Workflow and privacy details

- Which remaining workflows and statement formats are in scope?
- What fields may be retained after import, and how should sanitisation be verified?
- What data, formats and user flows should export cover?
- What should deletion cover and how should completion be communicated?

Record approvals in the [decision log](DECISIONS.md) and update this document with the agreed scope and acceptance criteria.
