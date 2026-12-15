# Finventory design specification

This is the authoritative design specification for Finventory, a privacy-first product for India. Phase 0 defines the **Expense Tracker** and remains documentation-only. The long-term vision is a **Personal Finance Manager**. Decisions 02.1–02.6 govern the design system, and Decisions 03.1 and 03.3 govern category presentation. [Decision 09](docs/DECISIONS.md#decision-09--screen-inventory-and-navigation-planning) approves the screen inventory and navigation plan. [Decision 10](docs/DECISIONS.md#decision-10--screen-designs) records project owner approval of all eight screen design batches. See the [UI and UX requirements](docs/requirements/ui-ux.md#approved-ui-and-ux-requirements) and [pending verification](#pending-verification).

## Approved specifications

### Visual direction and appearance

- Use a minimal, premium, Apple-inspired visual direction with neutral monochrome surfaces, subtle green accents, restrained colour and generous whitespace. Avoid excessive gradients, glassmorphism and decorative effects.
- Support light, dark and system appearance. Default to system appearance and persist the user's manual choice through Settings. Custom themes are deferred.
- Use a custom, framework-independent design system with reusable components, minimal elevation and one consistent outlined icon family. Technology selection follows the [architecture decision process](docs/ARCHITECTURE.md).

### Semantic colour tokens

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `canvas` | `#F7F8F7` | `#141614` | Page background |
| `surface` | `#FFFFFF` | `#1D201E` | Cards, inputs and raised surfaces |
| `surface-subtle` | `#EEF1EE` | `#262A27` | Subdued surfaces, table headers and neutral hover backgrounds |
| `on-surface` | `#1D241F` | `#EDF1EE` | Main text |
| `on-surface-muted` | `#4B584F` | `#B4C0B7` | Supporting text and neutral transfer labels |
| `divider` | `#E0E5E1` | `#353D37` | Decorative separation |
| `outline` | `#747E76` | `#79877D` | Essential control boundaries |
| `primary` | `#355E49` | `#A6C7B0` | Primary action fill and tertiary action text |
| `on-primary` | `#FFFFFF` | `#17241C` | Content on `primary` |
| `primary-container` | `#E4EFE8` | `#25382C` | Selected controls and tertiary hover background |
| `on-primary-container` | `#1D3B2B` | `#C8E2D0` | Content on `primary-container` |
| `income` | `#2F6046` | `#A6C7B0` | Income amounts and labels |
| `income-container` | `#E5F0E9` | `#22362A` | Income badge background |
| `on-income-container` | `#214733` | `#B8D6C1` | Content on `income-container` |
| `expense` | `#89504C` | `#E2A7A0` | Expense amounts and labels |
| `expense-container` | `#F7EAE9` | `#3B2624` | Expense badge and error banner background |
| `on-expense-container` | `#6B3B38` | `#F0C2BD` | Content on `expense-container` |
| `destructive` | `#9E3B36` | `#E2928B` | Destructive action fill and validation errors |
| `on-destructive` | `#FFFFFF` | `#2D1210` | Content on `destructive` |
| `warning` | `#7A571D` | `#DEC088` | Warning emphasis |
| `warning-container` | `#F7F0E2` | `#362D1D` | Warning and offline banner background |
| `on-warning-container` | `#5C4012` | `#EDD6AA` | Content on `warning-container` |
| `focus` | `#2C654D` | `#9BCBAB` | Keyboard focus indicator |

Use green for income, muted red for expenses and neutral styling for transfers. Pair financial colours with visible text labels and use directional or status icons where illustrated. Keep assets and liabilities visually separate.

Keep category colours independent of transaction semantic colours. Present category colours accessibly in light and dark appearances and keep category labels readable without relying on colour alone. Apply [Decision 03.3](docs/requirements/categories.md#033-categories-and-subcategories) for colour selection, inheritance, resets and optional outlined icons.

### Typography and financial formatting

Use self-hosted Inter with a system font fallback. The typography scale uses Regular (400), Medium (500) and Semibold (600). Enable tabular numerals (`tnum`) for financial figures, dates and numeric table columns. The display tokens also specify Inter's `cv05` feature.

| Token | Size | Line height | Weight | Letter spacing |
| --- | ---: | ---: | ---: | ---: |
| `display-lg` | 36 px | 44 px | 600 | `-0.02em` |
| `display-lg-mobile` | 28 px | 34 px | 600 | `-0.02em` |
| `headline-lg` | 24 px | 30 px | 600 | `-0.015em` |
| `headline-md` | 20 px | 26 px | 600 | `-0.01em` |
| `title-md` | 16 px | 22 px | 600 | `-0.005em` |
| `body-lg` | 16 px | 24 px | 400 | `0em` |
| `body-md` | 14 px | 20 px | 400 | `0em` |
| `label-lg` | 14 px | 20 px | 500 | `0em` |
| `label-md` | 12 px | 16 px | 500 | `0.01em` |
| `label-sm` | 12 px | 16 px | 500 | `0.02em` |

Use Indian number grouping and currency formatting, with INR as the default account currency. A synthetic crore-scale example is `₹1,24,58,900.00`. Keep the full amount and its currency legible at narrow widths and at 200% text scaling.

### Spacing and corner radii

Use a 4 px spacing base.

| Spacing token | `xs` | `sm` | `md` | `lg` | `xl` | `2xl` | `section` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Value | 4 px | 8 px | 12 px | 16 px | 24 px | 32 px | 48 px |

| Radius token | `sm` | Default | `md` | `lg` | `xl` | `full` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Value | 6 px | 10 px | 12 px | 14 px | 16 px | 9999 px |

Default card radius is 14 px and default button radius is 10 px. The approved ranges in Decision 02.5 continue to describe card and button styling.

### Responsive behaviour and navigation

Design for a mobile-first, online-first PWA with installation where supported. Give mobile and desktop equal design and testing priority and keep feature parity. Make quick transaction entry prominent. Adapt the layout for mobile, tablet and desktop.

Apply the [Decision 03.4 transaction entry requirements](docs/requirements/transactions.md#034-transaction-entry-experience) to the responsive patterns below.

Apply the [Decision 03.5 responsive history requirements](docs/requirements/transactions.md#035-transaction-history-search-and-filtering) to the history list and table, date groups, search, filters, details and summaries.

Apply the existing responsive patterns to the [Decision 04 Dashboard and Reports](docs/requirements/dashboard-reporting.md#approved-dashboard-and-financial-reporting-requirements). Preserve access to filters, subcategory expansion and drill-down across viewport sizes. Pair charts with accessible numerical equivalents, make signs and incomplete periods discernible without colour, and make interactive chart items and their equivalent controls keyboard accessible.

| Layout | Mobile, below 640 px | Tablet, 640–1023 px | Desktop, 1024 px and above |
| --- | --- | --- | --- |
| Page | Fluid single column, 16 px outer margins and 12 px gaps between cards | 24 px outer margins and adaptive two-column summary and account grids | Responsive 12-column grid, 24–32 px outer margins and 1200 px maximum content width |
| Forms | Full-screen or bottom sheet | Centred dialog | Centred dialog or side panel |
| Account cards | Stacked | Adaptive two-column grid | Responsive grid |
| Transactions | Compact list | List or table depending on column density | Structured data table |
| Filters | Bottom sheet | Use the screen-specific tablet guidance in the [approved batches](#google-stitch-design-sequence) | Inline controls |
| Navigation | Bottom navigation with prominent quick transaction entry | Compact navigation rail or collapsible sidebar | Sidebar at 240 px expanded and 72 px collapsed with quick transaction entry in either state |

See the [approved navigation hierarchy](#navigation-hierarchy) for the destinations and quick actions at each viewport.

### Component specifications

| Component | Specification |
| --- | --- |
| Buttons | Use the 10 px default radius. Primary uses `primary` and `on-primary`, including the text-and-icon variant. Secondary and icon buttons use `surface` with `outline` and a `surface-subtle` hover. Tertiary uses a transparent background with `primary` text and a `primary-container` hover. Destructive uses `destructive` and `on-destructive`. Text buttons in the variant sheet use 8 px vertical and 16 px horizontal padding, with 12 px horizontal padding on the tertiary variant. Standard icon buttons use a 44 × 44 px target and an accessible name. |
| Inputs and pickers | Use labelled, minimally outlined text, icon, select, date and amount fields with a 10 px radius, 44 px minimum height, and a visible focus indicator. The standard field inset is 12 px horizontal and 8 px vertical. Amount fields leave room for the INR prefix and use tabular numerals. Pair validation styling with explicit error text associated with the field. Show the disabled state distinctly. |
| Summary and account cards | Use 14 px corners and 16 px padding. Use `outline` and offset focus for interactive cards. Use `divider` for decorative separators on static cards. Combine summary cards with grouped accounts, separate assets from liabilities and distinguish calculated from confirmed billing amounts. Allow long currency values to wrap without clipping. See the [account requirements](docs/requirements/accounts.md#approved-financial-account-requirements). |
| Transaction tables and lists | Use labelled column headers, right-aligned tabular INR amounts and decorative row dividers. The table reference uses 16 px horizontal and 12 px vertical cell padding. Use compact rows on mobile and keep the description, financial type and amount legible. The sample compact rows have a 60 px minimum height. Apply the 44 × 44 px minimum target to primary row actions. |
| Navigation | Use the responsive patterns above. Keep the sidebar toggle keyboard accessible and give icon-only controls accessible names. Use a visible current-item state and preserve prominent quick transaction entry. |
| Dialogs and bottom sheets | Use a labelled dialog for forms and confirmations, and make destructive confirmation actions explicit. The centred dialog uses 16 px corners and 24 px padding. The mobile sheet has 16 px top corners, 16 px padding, a subtle handle and a clear action footer. Close controls use a 44 × 44 px target. Keep contents and actions reachable when text scales. |
| Filters and badges | Use outlined filter chips, a distinct pressed or selected state and visible offset focus. Selected chips use `primary-container` and `on-primary-container`. Pair semantic financial badges with an icon and text. Badge examples use 4 px vertical and 8 px horizontal padding. |
| System feedback | Show a clear offline banner, actionable error feedback, empty-state guidance and a reduced-motion-safe loading placeholder. Offline financial operations and synchronisation are deferred. |

### Motion tokens

| Token | Duration | Delay | Easing |
| --- | ---: | ---: | --- |
| `state-change` | 120 ms | 0 ms | `ease-out` |
| `surface-enter` | 220 ms | 0 ms | `cubic-bezier(0.2, 0, 0, 1)` |
| `surface-exit` | 150 ms | 0 ms | `cubic-bezier(0.3, 0, 1, 1)` |

Use subtle, functional transitions for state changes and the entry and exit of surfaces. Under `prefers-reduced-motion: reduce`, set these durations to 0 ms and remove non-essential transforms and loading animation. Keep the loading or other state distinguishable when motion is reduced.

### Accessibility and interaction states

- Target WCAG 2.2 AA in both appearances. Give primary interactive controls a minimum touch target of 44 × 44 px.
- Use a 2 px keyboard focus ring in the theme's `focus` colour with a 2 px offset in the surrounding surface colour. Apply it to all interactive controls, including buttons, inputs, chips, navigation items and interactive cards. Keep it visible against filled and outlined controls.
- Use `outline` for essential input, select, secondary button, filter chip, icon button and interactive card boundaries. Require at least 3:1 contrast for essential boundaries against adjacent surfaces. Reserve `divider` for decorative rules and separators.
- Support 200% browser text scaling without clipping, overlap or loss of access to controls. Use flexible heights, wrapping layouts and text wrapping for large INR amounts on narrow viewports.
- Provide default, hover, pressed or selected, keyboard focus, disabled, loading, empty, error and offline states where applicable. Keep state and financial meaning discernible without relying on colour or motion alone.

### Privacy constraints

- Use only synthetic financial data in Google Stitch prompts, screen designs, screenshots, fixtures and demos. Keep customer financial data out of AI tools, analytics and application logs.
- Exclude account notes and sensitive banking identifiers from account designs. Never collect or store PAN, Aadhaar, KYC documents, bank account numbers, card numbers, financial credentials or OTPs.
- Process financial statements entirely on the user’s device. Never transmit original statements, passwords or unsanitised statement contents to servers. Submit only explicitly approved, sanitised transaction records for persistence and revalidate them at the server boundary. Validate and sanitise manually entered and imported transaction descriptions, and keep prohibited identifiers and credentials out of retained descriptions. Follow the [statement import privacy policy](docs/PRIVACY.md#statement-import-privacy).
- Cache only non-sensitive application assets. Never cache financial records or authenticated API responses through service workers.
- Preserve financial data export and permanent deletion rights, subject to documented backup retention policies. The [privacy policy](docs/PRIVACY.md) governs any future data handling.

## Approved screen inventory and navigation plan

The feature modules remain authoritative for functional requirements and acceptance criteria. Preserve their approved entry points across mobile, desktop and tablet. See the [requirements index](docs/REQUIREMENTS.md#feature-requirements).

### Navigation hierarchy

- **Mobile bottom navigation** — Home opens Dashboard, Accounts opens the account overview, Add (+) opens quick transaction entry, Activity opens Transaction History, and More provides Budgets, Reports, Recurring, Statement Imports and Settings.
- **Desktop collapsible sidebar** — Dashboard, Accounts, Transactions, Budgets, Reports, Recurring and Statement Imports, with Settings in the lower sidebar. Keep quick transaction entry prominent with the sidebar expanded or collapsed.
- **Tablet** — Apply the existing [responsive navigation patterns](#responsive-behaviour-and-navigation) with access to the same destinations and workflows.

### Essential screen inventory

| Area | Screens and views |
| --- | --- |
| [Authentication](docs/requirements/user-management.md#061-authentication-and-session-management) | Registration, login, email verification, password recovery and password reset |
| [Onboarding](docs/requirements/user-management.md#062-user-onboarding) | Dismissible welcome guidance and optional setup shortcuts |
| [Dashboard](docs/requirements/dashboard-reporting.md#041-dashboard-content-and-financial-overview) | Financial overview, quick actions and Needs Attention |
| [Accounts](docs/requirements/accounts.md#approved-financial-account-requirements) | Account overview, account details and credit card billing |
| [Transactions](docs/requirements/transactions.md) | History, transaction details and entry |
| [Budgets](docs/requirements/budgets.md#053-budget-monitoring-alerts-and-lifecycle) | Monthly overview and budget management |
| [Reports](docs/requirements/dashboard-reporting.md#043-reporting-periods-filters-and-transaction-drill-down) | Financial reports and transaction drill-down |
| [Recurring](docs/requirements/recurring-transactions.md#037-recurring-transactions) | Rules, rule details and occurrence management |
| [Statement Imports](docs/requirements/statement-imports.md#038-statement-imports-and-duplicate-detection) | Import setup, review, confirmation and history |
| [Settings](docs/requirements/user-management.md#063-user-settings) | Account, Security, Appearance, Financial Preferences and Data & Privacy. Provide access to [category and subcategory management](docs/requirements/categories.md#033-categories-and-subcategories) and [import categorisation rule management](docs/requirements/statement-imports.md#rule-management). |

### Contextual workflows

- Keep account management and balance adjustments in Accounts. Offer transfers from global Add or account details, credit card repayments from card details or the Transfer flow, and refunds from the original expense details. Keep transaction entry, editing and inline category creation in their existing flows. See the [transaction entry points](docs/requirements/transactions.md#entry-points-and-interaction) and [reconciliation requirements](docs/requirements/reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases).
- Keep budget and recurring rule management within Budgets and Recurring respectively. The desktop sidebar and mobile More menu link directly to the existing recurring section within transaction management. Retain the approved contextual links, including Dashboard Needs Attention.
- Offer filtered transaction CSV export from Transaction History, including report drill-down results. Use Settings → Data & Privacy for complete export and permanent user account deletion. Keep individual record deletion in its parent workflow. See the [data management requirements](docs/requirements/data-management.md).
- Reuse the [approved responsive form patterns](#responsive-behaviour-and-navigation) for contextual forms and confirmations. Avoid unnecessary standalone pages.

### Essential user journeys

| Journey | Navigation flow |
| --- | --- |
| Registration and onboarding | Register → verify email → provision workspace → Dashboard with dismissible welcome guidance. Optional shortcuts open account creation, transaction entry, statement import or budget creation. Users can continue to Dashboard directly. |
| Daily transaction entry | Use mobile Add (+), the desktop quick action or Dashboard Add Transaction → enter income or expense → save → return to the originating screen. Use Activity or Transactions to view saved records. |
| Financial account management | Accounts → overview → add an account or open account details for management, account-specific history, reconciliation or credit card billing. Dashboard assets and liabilities also open Accounts, and eligible card reminders link to the billing workflow. |
| Reporting and drill-down | Dashboard or Reports navigation → Reports → select a supported metric, category or trend period → view contributing transactions with the applicable filters → return to the report with its state restored during the same session. |
| Budget monitoring | Budgets navigation or the Dashboard overall budget summary when configured → monthly overview → select a budget and period → view contributing expenses and refunds. Manage budgets from Budgets. |
| Statement import | Statement Imports, Dashboard Import Statement or the onboarding shortcut → select account and statement → process on-device → review and resolve candidates → explicitly confirm approved records → view completion and import history. Apply the [statement import privacy policy](docs/PRIVACY.md#statement-import-privacy). |
| Recurring management | Recurring navigation or a Dashboard Needs Attention item → relevant rule or occurrence → manage the rule or review and resolve the occurrence under the approved lifecycle. Preserve the option to [create a rule from an existing transaction](docs/requirements/recurring-transactions.md#0372-supported-transaction-types-and-fields). |
| Financial data export and deletion | Transaction History or a report drill-down → filtered CSV. Settings → Data & Privacy → complete export or Delete Account. Apply recent authentication to each path, offer optional export before account deletion, and show unauthenticated completion after successful deletion. Use the relevant record workflow for individual deletion. |

### Shared application states

Reuse loading, empty, success, error, offline, session expiry, validation, unsaved-change, destructive confirmation and dependency conflict patterns where applicable. Apply the [approved component patterns](#component-specifications) and [accessibility requirements](#accessibility-and-interaction-states) in light and dark appearances and preserve the System appearance option. Use feature-specific requirements for feedback, retry, confirmation and dependency resolution.

Apply the [offline and caching requirements](docs/requirements/ui-ux.md#023-platform-and-navigation) and [session privacy policy](docs/PRIVACY.md#authentication-and-session-privacy). Show when a connection or renewed authentication is required. Keep financial records inaccessible offline and clear temporary financial state and unsaved drafts on logout or session expiry.

### Google Stitch design sequence

Use the existing Finventory Stitch project. Cover mobile, desktop, tablet adaptation and relevant application states in each batch. Apply the [approved design specifications](#approved-specifications) and use exclusively synthetic financial data.

1. [Application shell, navigation and Dashboard](#batch-1--application-shell-navigation-and-dashboard).
2. [Authentication and onboarding](#batch-2--authentication-and-onboarding).
3. [Accounts and credit card management](#batch-3--accounts-and-credit-card-management).
4. [Transactions and categories](#batch-4--transactions-and-categories).
5. [Budgets and Reports](#batch-5--budgets-and-reports).
6. [Recurring transactions](#batch-6--recurring-transactions).
7. [Statement imports and duplicate detection](#batch-7--statement-imports-and-duplicate-detection).
8. [Settings and data management](#batch-8--settings-and-data-management).

The project owner approved each batch separately, including its layouts and component placement. Use `docs/decision-10-screen-designs` for all eight batches. Open a pull request only after all eight batches are approved and the project owner explicitly authorises it. See the [Decision 10 Git workflow](docs/DECISIONS.md#decision-10-git-workflow).

Archive each batch under `docs/design/screens/batch-NN-<topic>/` and link to its files from this specification using relative paths. Include the relevant generated HTML, supplied screenshots and Markdown guidance. Exclude the original ZIP, duplicate assets and unrelated generated files. Preserve the approved design system references.

## Batch 1 — Application Shell, Navigation and Dashboard

**Approved by the project owner on 11 December 2026.** The regenerated Stitch export is the design reference for [Decision 10.1](docs/DECISIONS.md#decision-101--application-shell-navigation-and-dashboard). The [adaptation guide](docs/design/screens/batch-01-application-shell-navigation-dashboard/batch_1_screen_adaptation_guide.md) links to the archived files and describes the layouts and states. The ZIP contained HTML and Markdown only.

| Approved coverage | Archived references |
| --- | --- |
| Mobile Dashboard | [Light](docs/design/screens/batch-01-application-shell-navigation-dashboard/mobile_dashboard_light/code.html), [dark](docs/design/screens/batch-01-application-shell-navigation-dashboard/mobile_dashboard_dark/code.html) |
| Desktop Dashboard with expanded sidebar | [Light](docs/design/screens/batch-01-application-shell-navigation-dashboard/desktop_dashboard_light/code.html), [dark](docs/design/screens/batch-01-application-shell-navigation-dashboard/desktop_dashboard_dark/code.html) |
| Tablet adaptation | [Tablet Dashboard](docs/design/screens/batch-01-application-shell-navigation-dashboard/tablet_adaptation_dashboard/code.html) |
| Navigation variants | [Mobile More menu](docs/design/screens/batch-01-application-shell-navigation-dashboard/mobile_more_menu/code.html), [collapsed desktop sidebar](docs/design/screens/batch-01-application-shell-navigation-dashboard/desktop_collapsed_sidebar/code.html) |
| Empty Dashboard and representative application states | [Empty Dashboard](docs/design/screens/batch-01-application-shell-navigation-dashboard/dashboard_empty_state/code.html), [loading, recoverable error, offline and session expiry](docs/design/screens/batch-01-application-shell-navigation-dashboard/application_states_loading_error_offline_session_expiry/code.html) |

### Batch 1 implementation considerations

Phase 0 remains documentation-only. The archived HTML serves as design reference material. The [approved functional requirements](docs/REQUIREMENTS.md), [privacy policy](docs/PRIVACY.md) and [design specifications](#approved-specifications) take precedence over the export.

| Export discrepancy | Required treatment |
| --- | --- |
| Both mobile Dashboard exports specify 36 px minimum heights for controls such as Change and Details. | Enforce a 44 × 44 px minimum hit area for primary interactive controls. |
| Several links, including trend links, use a focus ring without the prescribed offset. | Apply a consistent 2 px focus indicator with a 2 px offset in both appearances. Follow the [approved focus rules](#accessibility-and-interaction-states). |
| Trend examples group both metrics under one link per month. Desktop links carry only the period. Mobile and tablet links use placeholder fragments. | Provide separate, keyboard-operable drill-down for income and net expenses, carrying the selected metric, period and applicable filters. Preserve the approved contributing transactions and numerical equivalents. Follow the [Decision 04.3 drill-down rules](docs/requirements/dashboard-reporting.md#043-reporting-periods-filters-and-transaction-drill-down). |
| Static mockups illustrate different layouts and navigation without demonstrating equivalent interactions. | Maintain access to the same features, filters, drill-downs and quick actions on mobile, tablet and desktop in both appearances. |
| The supplied guide refers to workspace screen paths and a `components/` directory absent from the export. | The archived guide links to the extracted mockups and the approved component specifications. |
| The HTML loads Tailwind CSS and Google-hosted fonts and icons. | Keep those dependencies and framework choices out of production architecture. Follow the [approved design system](docs/requirements/ui-ux.md#025-design-system-and-component-styling) and the separate technology approval process. |

## Batch 2 — Authentication and Onboarding

**Approved by the project owner on 11 December 2026.** [Decision 10.2](docs/DECISIONS.md#decision-102--authentication-and-onboarding) approves the Batch 2 screen references and the [adaptation guide](docs/design/screens/batch-02-authentication-onboarding/batch_2_auth_onboarding_guide.md), including tablet layouts and light, dark and System appearance guidance.

| Approved coverage | Archived references |
| --- | --- |
| Login | [Mobile light](docs/design/screens/batch-02-authentication-onboarding/login_mobile_light/code.html), [desktop light](docs/design/screens/batch-02-authentication-onboarding/login_desktop_light/code.html), [desktop dark](docs/design/screens/batch-02-authentication-onboarding/login_desktop_dark/code.html) |
| Registration | [Mobile light](docs/design/screens/batch-02-authentication-onboarding/registration_mobile_light/code.html), [mobile dark](docs/design/screens/batch-02-authentication-onboarding/registration_mobile_dark/code.html), [desktop light](docs/design/screens/batch-02-authentication-onboarding/registration_desktop_light/code.html) |
| Verification, recovery and reset | [Email verification states](docs/design/screens/batch-02-authentication-onboarding/email_verification_states/code.html), [password recovery](docs/design/screens/batch-02-authentication-onboarding/password_recovery/code.html), [password reset states](docs/design/screens/batch-02-authentication-onboarding/password_reset_states/code.html) |
| Workspace provisioning and failure recovery | [Provisioning and retry states](docs/design/screens/batch-02-authentication-onboarding/workspace_provisioning_retry/code.html) |
| Optional, dismissible welcome guidance | [Mobile](docs/design/screens/batch-02-authentication-onboarding/welcome_guidance_mobile/code.html), [desktop](docs/design/screens/batch-02-authentication-onboarding/welcome_guidance_desktop/code.html) |
| Authentication, validation and security states | [Application states](docs/design/screens/batch-02-authentication-onboarding/authentication_validation_security_states/code.html) |

### Batch 2 implementation considerations

The HTML serves as Phase 0 design reference material. Apply the approved [authentication and session requirements](docs/requirements/user-management.md#061-authentication-and-session-management), [onboarding requirements](docs/requirements/user-management.md#062-user-onboarding), [privacy policies](docs/PRIVACY.md#authentication-and-session-privacy) and [design specifications](#approved-specifications) wherever the export differs.

| Export discrepancy | Required treatment |
| --- | --- |
| Verification success includes an “Initialise workspace” action. | Start provisioning automatically after successful account activation and email verification. Display progress and offer a safe retry after a failure. After success, provide direct access to Dashboard and optional, dismissible welcome guidance. |
| Provisioning failure says “No partial data was saved.” | Keep incomplete workspaces inaccessible, including through direct requests, and support safe retries without duplicate defaults. Use failure copy that reflects what the system can verify. |
| The export illustrates verification-specific and rate-limited states alongside generic feedback. | Keep unauthenticated failed login, verification resend and password reset request responses generic to prevent account enumeration. Use account-specific verification guidance only in an appropriate verified context, such as after successful credential validation. |
| Resend and sign-in examples show a 60-second cooldown and a 15-minute restriction. | Treat those values as illustrative. Apply the [approved configurable limits](docs/requirements/user-management.md#initial-rate-limits). The approved session expiry of 30 minutes of inactivity or 7 days from sign-in still applies. |
| Registration and reset fields use `maxlength="128"`. | Apply the [approved password policy](docs/requirements/user-management.md#password-policy) of 15–128 characters without truncation. |
| Several controls, including password visibility toggles and the welcome dismiss action, omit the focus offset. Some inline links and checkbox glyphs rely on their surrounding layout for target size. | Enforce 44 × 44 px minimum primary interactive targets and consistent 2 px focus indicators with 2 px offsets. Verify effective hit areas, labels, error associations and other [accessibility requirements](#accessibility-and-interaction-states) across viewports and appearances. |
| The guide lists workspace paths absent from the export. The HTML loads Tailwind CSS and Google-hosted fonts and icons. | The archived guide links to the extracted references. Keep generated dependencies and framework choices out of production technology decisions. |

## Batch 3 — Accounts and Credit Card Management

**Approved by the project owner on 11 December 2026.** [Decision 10.3](docs/DECISIONS.md#decision-103--accounts-and-credit-card-management) approves the Batch 3 screen references and [adaptation guide](docs/design/screens/batch-03-accounts-credit-card-management/batch_3_accounts_credit_card_guide.md), including tablet navigation and appearance guidance.

| Approved coverage | Archived references |
| --- | --- |
| Account overview | [Mobile light](docs/design/screens/batch-03-accounts-credit-card-management/account_overview_mobile_light/code.html), [desktop light](docs/design/screens/batch-03-accounts-credit-card-management/account_overview_desktop_light/code.html), [desktop dark](docs/design/screens/batch-03-accounts-credit-card-management/account_overview_desktop_dark/code.html) |
| Account details, creation and editing | [Mobile details](docs/design/screens/batch-03-accounts-credit-card-management/account_details_mobile/code.html), [desktop details](docs/design/screens/batch-03-accounts-credit-card-management/account_details_desktop/code.html), [add and edit forms](docs/design/screens/batch-03-accounts-credit-card-management/add_edit_account_forms/code.html) |
| Archived accounts and lifecycle | [Archive management and restoration](docs/design/screens/batch-03-accounts-credit-card-management/archived_account_management/code.html), [confirmations and restrictions](docs/design/screens/batch-03-accounts-credit-card-management/account_lifecycle_confirmations_restrictions/code.html) |
| Credit card details, metrics and edge cases | [Mobile details](docs/design/screens/batch-03-accounts-credit-card-management/credit_card_details_mobile/code.html), [desktop details](docs/design/screens/batch-03-accounts-credit-card-management/credit_card_details_desktop/code.html), [edge cases](docs/design/screens/batch-03-accounts-credit-card-management/credit_card_edge_cases/code.html) |
| Billing, statements and repayment | [Billing and statement history](docs/design/screens/batch-03-accounts-credit-card-management/credit_card_billing_statement_history/code.html), [statement confirmation and discrepancies](docs/design/screens/batch-03-accounts-credit-card-management/statement_confirmation_discrepancy_states/code.html), [repayment transfer](docs/design/screens/batch-03-accounts-credit-card-management/credit_card_repayment_transfer/code.html) |
| Balance reconciliation | [Cash, bank, wallet and card forms](docs/design/screens/batch-03-accounts-credit-card-management/balance_reconciliation_cash_bank_wallet_card/code.html) |

### Batch 3 implementation considerations

The HTML serves as Phase 0 design reference material. The approved [account requirements](docs/requirements/accounts.md), [reconciliation and billing rules](docs/requirements/reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases), [privacy policy](docs/PRIVACY.md) and [design specifications](#approved-specifications) govern implementation.

The primary Rewards Credit Card example has ₹12,000 remaining statement due and ₹6,500 unbilled, totalling ₹18,500 in outstanding liability. Its ₹1,00,000 limit yields ₹81,500 calculated available credit and 18.5% utilisation. The archived history moves the ₹4,200 overdue statement to a separate illustrative card and retains the paid older statement in the primary example. Allocate repayments to the oldest outstanding statement dues first, then to unbilled amounts, and count carried-forward dues once. Follow the [approved allocation rules](docs/requirements/reconciliation.md#0366-credit-card-payment-allocation-and-billing-edge-cases).

| Export discrepancy | Reference correction or implementation requirement |
| --- | --- |
| The credit card form omits the opening balance date and optional icon and colour. Billing and due day selectors offer a few preset values. | The archived mockup adds the opening balance date, optional icon and colour, and unconfigured options. Support all valid billing and due date configurations and apply the shorter-month billing rule. Keep opening credit card liabilities outside automatic billing-cycle allocation. |
| The repayment label invites a reference, and some screens use “Available” or “Available Credit” for a calculated figure. | The archived mockups use “Description (optional)” and “Calculated Available Credit”. Apply [financial text validation](docs/PRIVACY.md#financial-text-validation) to the description and preserve the [approved credit card metrics](docs/requirements/reconciliation.md#credit-card-metrics-and-presentation). |
| The overview says one archived account while the archive lists two. A lifecycle heading implies restoration is required before account editing. | The archived overviews show two archived accounts. The lifecycle example now refers to restoration before resuming financial activity. Apply the approved lifecycle and dependency rules, including restoration for new transactions, reversals and reconciliation. Preserve permitted metadata edits. |
| The desktop card detail lacks an edit entry point shown on mobile. The detail mockups show different action sets. | Preserve editing, account-specific transaction history and lifecycle management on desktop and mobile. Keep tablet navigation and the same features across viewport sizes. Follow the [approved navigation and responsive patterns](#responsive-behaviour-and-navigation). |
| The export includes a 36 px reconciliation action, missing focus offsets and divider borders on interactive account cards. The card details report 19% to assistive technology while showing 18.5%. | The archived example increases that action to 44 px, uses outlines on clickable account cards and reports 18.5% consistently. Enforce 44 × 44 px minimum primary targets, 2 px focus indicators with 2 px offsets and approved interactive control boundaries across screens and appearances. |
| The guide lists workspace paths absent from the export. The HTML loads Tailwind CSS and Google-hosted fonts and icons. | The archived guide links to the extracted mockups. Keep generated dependencies and framework choices out of production technology decisions. |

## Batch 4 — Transactions and Categories

**Approved by the project owner on 14 December 2026.** [Decision 10.4](docs/DECISIONS.md#decision-104--transactions-and-categories) covers these synthetic screen references and the [responsive and appearance guide](docs/design/screens/batch-04-transactions-categories/batch_4_transactions_categories_guide.md). The export contained HTML and Markdown only.

| Flow | Archived screens |
| --- | --- |
| Unified entry | [mobile](docs/design/screens/batch-04-transactions-categories/transaction_entry_mobile/code.html) · [desktop](docs/design/screens/batch-04-transactions-categories/transaction_entry_desktop/code.html) |
| Category selection and inline creation | [reference](docs/design/screens/batch-04-transactions-categories/category_selector_inline_creation/code.html) |
| History | [mobile, light](docs/design/screens/batch-04-transactions-categories/transaction_history_mobile_light/code.html) · [desktop, light](docs/design/screens/batch-04-transactions-categories/transaction_history_desktop_light/code.html) · [desktop, dark](docs/design/screens/batch-04-transactions-categories/transaction_history_desktop_dark/code.html) |
| Search, filters and sorting | [reference](docs/design/screens/batch-04-transactions-categories/search_filters_sorting_mobile_sheet_desktop/code.html) |
| Details, editing and duplication | [reference](docs/design/screens/batch-04-transactions-categories/transaction_details_edit_duplicate/code.html) |
| Transfers, charges and reversals | [reference](docs/design/screens/batch-04-transactions-categories/transfer_linked_charge_reversal_flows/code.html) |
| Refunds and linked expenses | [reference](docs/design/screens/batch-04-transactions-categories/refund_entry_linked_expense_details/code.html) |
| Category management | [mobile](docs/design/screens/batch-04-transactions-categories/category_management_mobile/code.html) · [desktop](docs/design/screens/batch-04-transactions-categories/category_management_desktop/code.html) |
| Colour and icon selection | [reference](docs/design/screens/batch-04-transactions-categories/category_editor_colour_icon_selection/code.html) |
| Validation, confirmation and dependencies | [reference](docs/design/screens/batch-04-transactions-categories/transaction_category_validation_dependency_states/code.html) |

### Batch 4 implementation considerations

The [transaction](docs/requirements/transactions.md), [category](docs/requirements/categories.md), [reconciliation](docs/requirements/reconciliation.md) and [privacy](docs/PRIVACY.md) requirements take precedence over Stitch examples.

| Reference discrepancy | Required behaviour |
| --- | --- |
| Mobile daily amounts mixed balance changes with expenses. Desktop tables repeat dates without daily summaries. | Group only chronological sorts by transaction date in the financial timezone. Show Daily Net Expenses for matching expenses including charges, less refunds on their own dates. Exclude income, transfer principal and balance adjustments. The corrected 14, 12, 10 and 1 December amounts are −₹500, ₹20, ₹3,000 and ₹0. Across six records, ₹85,000 income less ₹2,520 net expenses leaves ₹82,480 net savings. |
| Dark history omits controls and payment methods. Filter and pagination examples show only part of the workflow. | Preserve all [Decision 03.5 capabilities](docs/requirements/transactions.md#035-transaction-history-search-and-filtering) in both appearances. Support date presets, month navigation, custom ranges, multi-keyword Unicode search, exact amounts and all filters for type, accounts, categories, subcategories, payment methods, amount range, entry source and archived records. Offer both date orders, both absolute amount orders, Category A–Z and Account A–Z. Use mobile Load More in groups of 25 and desktop pages of 25, 50 or 100. Apply sorting and summaries across all matches. Preserve return position and reset pagination on query changes. Require recent authentication for [CSV export of all matching records](docs/requirements/data-management.md#filtered-transaction-csv). |
| History rows lack contextual menus. The deletion example gives a generic warning. | Provide labelled, keyboard-accessible mobile context menus and desktop row menus for eligible [transaction actions](docs/requirements/transactions.md#transaction-actions). Before destructive operations show affected records, amounts, accounts, category or operation and financial impact. Explain blocking dependencies and require explicit confirmation for permitted actions. Preserve linked refund navigation, inherited categories and cumulative refund limits. |
| Transfer entry omits the charge category. Record Reversal stops at a button. | Require an Expense category for the separate linked charge on the transfer date. Provide full reversal entry and confirmation showing the original transfer, reversed account direction, date, amount, remaining reversible amount and balance effects. Validate partial and multiple reversals against the original total, block archived accounts until explicit restoration and save a new linked transfer. Respect reversal locks and charge retention, deletion and refund dependencies under [Decision 03.6](docs/requirements/reconciliation.md#0363-transfer-edge-cases-and-charges). |
| The export allowed moving Groceries, deleting Transport and editing inherited types. The colour example shows only one reset. | The archive locks Groceries to Food & Dining because of its history, blocks Transport deletion while Fuel exists and shows inherited subcategory types. Apply all lifecycle checks. Reset parent colours to defaults and subcategory colours to inheritance. |
| Some sidebars omit destinations. The guide used incorrect tablet limits. | Follow the full [navigation hierarchy](#navigation-hierarchy), including Recurring and Statement Imports. Use mobile below 640 px, tablet at 640–1023 px and desktop from 1024 px. |
| The export conflated offline access with expired sessions. | Hide financial information offline and reconnect with a valid session. Preserve recoverable drafts only in temporary memory. Clear temporary financial data on logout or expiry and require reauthentication after expiry. |
| Some controls use 36 or 40 px targets, lack focus offsets or rely on drag handles. | Enforce 44 × 44 px minimum primary targets, 2 px focus rings with 2 px offsets and outline boundaries with at least 3:1 contrast. Provide keyboard-accessible category and subcategory reordering without dragging. |
| Generated HTML loads Tailwind CSS, Google Fonts and Material Symbols. | Treat these as reference dependencies only. Production technology decisions remain separate. |

## Batch 5 — Budgets and Reports

**Approved by the project owner on 14 December 2026.** [Decision 10.5](docs/DECISIONS.md#decision-105--budgets-and-reports) covers the corrected Batch 5 export and its [responsive and appearance guide](docs/design/screens/batch-05-budgets-reports/batch_5_budgets_reports_guide.md). The archive contains eleven static HTML references and the guide. All financial examples are synthetic.

| Screen | Archived HTML |
| --- | --- |
| Budget overview | [Mobile light](docs/design/screens/batch-05-budgets-reports/budgets_overview_mobile_light/code.html) · [Desktop light](docs/design/screens/batch-05-budgets-reports/budgets_overview_desktop_light/code.html) · [Desktop dark](docs/design/screens/batch-05-budgets-reports/budgets_overview_desktop_dark/code.html) |
| Budget creation and editing | [Reference](docs/design/screens/batch-05-budgets-reports/budget_creation_editing/code.html) |
| History, renewal, resumption, deletion and calculation edge cases | [Reference](docs/design/screens/batch-05-budgets-reports/historical_budgets_lifecycle_edge_cases/code.html) |
| Budget transaction drill-down | [Reference](docs/design/screens/batch-05-budgets-reports/budget_transaction_drill_down/code.html) |
| Reports, expandable category breakdowns and trends | [Mobile light](docs/design/screens/batch-05-budgets-reports/reports_overview_mobile_light/code.html) · [Desktop light](docs/design/screens/batch-05-budgets-reports/reports_overview_desktop_light/code.html) · [Desktop dark](docs/design/screens/batch-05-budgets-reports/reports_overview_desktop_dark/code.html) |
| Trend grouping, negative bars, filters and report drill-down | [Reference](docs/design/screens/batch-05-budgets-reports/trend_grouping_negative_bars_report_filters/code.html) |
| Budget and report application states | [Reference](docs/design/screens/batch-05-budgets-reports/budgets_reports_application_states/code.html) |

### Batch 5 implementation considerations

Apply the approved [budgets](docs/requirements/budgets.md), [reporting requirements](docs/requirements/dashboard-reporting.md), [final refinements](docs/DECISIONS.md#decision-1051--final-reporting-refinements) and [privacy policy](docs/PRIVACY.md) wherever the examples are incomplete.

| Reference discrepancy | Required behaviour |
| --- | --- |
| Some category cards omit eligible actions. | Preserve creation, limit editing, automatic renewal, stopping renewal, manual resumption, deletion and transaction drill-down for eligible overall and category budgets. Check uniqueness in the effective month. Keep historical limits read-only and recalculate utilisation after changes. Confirm permanent deletion of the budget and its history while retaining transactions. |
| Rounded indicators can obscure thresholds and overspending. | Evaluate status on unrounded utilisation. Bound only visual progress to 0–100%. Preserve signed utilisation, remaining and overspent amounts. Include completed refunds on their dates and exclude unresolved projections. The December Food & Dining drill-down totals ₹8,400 from ₹8,900 expenses less ₹500 refunded. |
| The dark table combined months. Mobile signs conflicted with the Net Expenses metric. The daily chart skipped 11 December and drew the refund above zero. | Supply accessible numerical values for both series in every period, including incomplete periods. Use a shared monetary scale and visible zero baseline per chart. The archive uses the ₹2,900 Dining Out expense on 11 December and −₹500 net expenses on 14 December. Keep the initial six-month trend independent of the current-month summary. For explicit periods group daily through 31 days, monthly beyond 31 days through 12 months, then yearly. Include only selected dates. |
| Category bars reused financial colours. | Use each category’s configured colour and icon independently of financial tokens. The archived swatches are illustrative. Preserve expandable breakdowns, signed descending order and negative bars. Suppress all expense contributions expressed as percentages when any category has negative net expenses. |
| The exported filters show only a subset of [Decision 04.3](docs/requirements/dashboard-reporting.md#043-reporting-periods-filters-and-transaction-drill-down). | Provide every [date preset and custom range](docs/requirements/transactions.md#date-navigation-and-grouping), account, category and subcategory multi-selection, archived account and category inclusion by default, active indicators and reset. Apply OR within groups and AND across groups, deduplicate parent and child matches and keep current financial position independent. |
| Chart links are static placeholders. | Make expansion, bars and equivalent numerical controls keyboard accessible. Open matching transactions from Total Income, Net Expenses, categories and each trend series. Carry the metric, period, category and filters into history and its filtered CSV export. Restore report state on return. Preserve scope and month for budget drill-down. |
| Narrow bars, abbreviated states and fixed layouts cannot demonstrate accessibility or parity. | Preserve every action across mobile, tablet and desktop in both appearances. Apply [accessibility and interaction states](#accessibility-and-interaction-states), including WCAG 2.2 AA, 44 × 44 px minimum primary targets, visible 2 px focus rings with 2 px offsets, 3:1 essential boundaries, non-colour cues, 200% text scaling and reduced motion. Distinguish loading, failure, empty results and zero. Hide financial data offline and require sign-in after expiry. |
| The guide named absent files. The HTML loads Tailwind CSS, Google Fonts and Material Symbols. | The archived guide links to the actual files. Generated dependencies carry no production technology approval. |

## Batch 6 — Recurring Transactions

**Approved by the project owner on 14 December 2026.** [Decision 10.6](docs/DECISIONS.md#decision-106--recurring-transactions) covers eight static HTML references and the [responsive and appearance guide](docs/design/screens/batch-06-recurring-transactions/batch_6_recurring_transactions_guide.md). The examples use synthetic data. The [recurring requirements](docs/requirements/recurring-transactions.md) and [privacy rules](docs/PRIVACY.md#recurring-transactions-and-notifications) govern implementation.

| Screen | Archived HTML |
| --- | --- |
| Overview, Needs Attention, Upcoming and rule management | [Mobile light](docs/design/screens/batch-06-recurring-transactions/recurring_overview_mobile_light/code.html) · [Desktop light](docs/design/screens/batch-06-recurring-transactions/recurring_overview_desktop_light/code.html) · [Desktop dark](docs/design/screens/batch-06-recurring-transactions/recurring_overview_desktop_dark/code.html) |
| Creation, editing and schedule preview | [Reference](docs/design/screens/batch-06-recurring-transactions/create_edit_recurring_rule/code.html) |
| Rule details, lifecycle and Occurrence History | [Reference](docs/design/screens/batch-06-recurring-transactions/rule_details_lifecycle_occurrence_history/code.html) |
| Confirmation, failure recovery, duplicate resolution and Record Again | [Reference](docs/design/screens/batch-06-recurring-transactions/occurrence_confirmation_failure_duplicate_recovery/code.html) |
| Expected and remaining expected amounts and in-app reminders | [Reference](docs/design/screens/batch-06-recurring-transactions/expected_projections_in_app_reminders/code.html) |
| Application and dependency states | [Reference](docs/design/screens/batch-06-recurring-transactions/recurring_application_dependency_states/code.html) |

### Batch 6 implementation considerations

| Reference discrepancy | Required behaviour |
| --- | --- |
| Recovery screens contained masked account suffixes, presumed deleted transaction details and an investment example. | The archive uses synthetic account names and ordinary recurring expenses. Record Deleted stays in history and outside Needs Attention by default. Record Again requires manual confirmation, validation and duplicate checks. Reuse the occurrence without incrementing its count. Never store a hidden transaction copy or regenerate it automatically. [Retained occurrence fields](docs/requirements/recurring-transactions.md#deferred-decision-03-product-refinements) remain deferred to privacy and data design. |
| The editor shows only a subset of conditional fields. | Derive Income or Expense from the category and support an optional subcategory. For Transfer replace the single account and category with distinct active source and destination accounts. Support applicable optional descriptions and payment methods. Default to Manual Confirmation and require it for variable amounts. Automatic recording creates Finventory records only and must never access banking services or initiate payments. |
| The end-condition selector omits its dependent fields. | Default to no end. Show an inclusive end date on or after the start date or a positive integer occurrence count as selected. Apply [calendar anchors and intervals](docs/requirements/recurring-transactions.md#0373-frequency-and-scheduling-rules) in the configured financial timezone. Preview the next three dates or fewer when the rule ends earlier. Lock the start date once the first occurrence is due. |
| The overview omits some search, filter and management controls, particularly on mobile and in dark mode. | Default to Needs Attention for unresolved items and otherwise Upcoming (next 30 days). Preserve All Rules and Occurrence History. Search names and descriptions. Filter by status, transaction type, account, category, frequency and recording mode. Sort by next date ascending with undated rules last, name, amount or creation date. History defaults to newest scheduled date first. |
| Lifecycle and recovery examples show selected actions. | Preserve [rule management](docs/requirements/recurring-transactions.md#0375-editing-pausing-and-deletion), including creation from eligible transactions, editing, pausing, manual resumption, duplication, cancellation and confirmed deletion of unused rules only. Offer retention or explicit skipping of unresolved occurrences on cancellation. Correct pending or failed occurrences individually. Rule edits affect future occurrences only. Require explicit confirmation before skipping. |
| Duplicate review omitted association. | Move an automatic match to Pending Confirmation. Offer association with an eligible existing transaction while preserving its source, confirmation of a separate legitimate transaction, or confirmed skipping. A transaction can fulfil only one occurrence. Apply the [approved matching rules](docs/requirements/statement-imports.md#0386-transfer-refund-and-recurring-transaction-matching). |
| Missing estimates appeared as zero or complete totals. | Mark missing variable estimates unavailable and affected projections incomplete. Under [Decision 10.5.1](docs/requirements/recurring-transactions.md#cross-period-recurring-projections), actuals follow saved dates and expected amounts follow scheduled periods. Count only eligible unresolved occurrences in that period as remaining. Keep earlier unresolved items accessible through Needs Attention. Never double-count or include unresolved projections in actual balances, income, expenses, budgets or net savings. |
| Reminder controls show only optional preferences. | Notify in-app for required confirmation, automatic execution failure, automatic pause, rule completion, insufficient balance and exceeded credit limit. Upcoming reminders (1, 3 or 7 days ahead) and automatic recording success notices default off. Preserve authenticated access and prevent duplicate notices. Scheduler mechanisms, execution architecture and notification deduplication remain deferred to [technical architecture](docs/requirements/recurring-transactions.md#deferred-decision-03-technical-design). |
| The guide mislabelled Activity, used incorrect breakpoints and named absent files. The states sheet combined connectivity and session failures. | Preserve [navigation](#navigation-hierarchy) and full feature parity in both appearances on mobile below 640 px, tablet at 640–1023 px and desktop from 1024 px. Distinguish loading from retryable failure. Hide financial data offline and reconnect with a valid session. Clear temporary data and require sign-in after expiry. |
| Some actions lack explicit target sizes or focus offsets. The HTML imports Tailwind CSS and Google-hosted fonts and icons. | Apply [accessibility requirements](#accessibility-and-interaction-states), including keyboard operation of tabs, forms, menus and dialogs, minimum 44 × 44 px primary targets, visible 2 px focus rings with 2 px offsets, 3:1 control boundaries and non-colour status cues. Generated dependencies carry no production technology approval. |

## Batch 7 — Statement Imports and Duplicate Detection

**Approved by the project owner on 14 December 2026.** [Decision 10.7](docs/DECISIONS.md#decision-107--statement-imports-and-duplicate-detection) covers the corrected Batch 7 export. The archive contains nine static HTML references and the [responsive and appearance guide](docs/design/screens/batch-07-statement-imports-duplicate-detection/batch_7_statement_imports_duplicate_detection_guide.md). Use exclusively synthetic data. The 18-candidate workspace and four-candidate confirmation illustrate separate batches.

| Flow | Archived HTML |
| --- | --- |
| Setup, passwords and local processing | [Mobile](docs/design/screens/batch-07-statement-imports-duplicate-detection/statement_import_setup_local_processing_mobile/code.html) · [Desktop](docs/design/screens/batch-07-statement-imports-duplicate-detection/statement_import_setup_password_local_processing_desktop/code.html) |
| Column mapping, extraction and validation | [Reference](docs/design/screens/batch-07-statement-imports-duplicate-detection/column_mapping_extraction_validation/code.html) |
| Review, sanitisation, categorisation and bulk edits | [Mobile](docs/design/screens/batch-07-statement-imports-duplicate-detection/import_review_workspace_mobile/code.html) · [Desktop light](docs/design/screens/batch-07-statement-imports-duplicate-detection/import_review_workspace_desktop_light/code.html) · [Desktop dark](docs/design/screens/batch-07-statement-imports-duplicate-detection/import_review_workspace_desktop_dark/code.html) |
| Duplicates, transfers, refunds and recurring matches | [Reference](docs/design/screens/batch-07-statement-imports-duplicate-detection/duplicate_transfer_refund_recurring_matching/code.html) |
| Impact, confirmation, completion, history, rollback and metadata deletion | [Reference](docs/design/screens/batch-07-statement-imports-duplicate-detection/import_confirmation_history_rollback_deletion/code.html) |
| Categorisation rules, failures and recovery | [Reference](docs/design/screens/batch-07-statement-imports-duplicate-detection/categorisation_rules_import_application_states/code.html) |

### Batch 7 implementation considerations

Apply [Decision 03.8](docs/requirements/statement-imports.md#038-statement-imports-and-duplicate-detection), the [approved workflow refinements](docs/requirements/statement-imports.md#final-import-workflow-refinements) and the [statement import privacy policy](docs/PRIVACY.md#statement-import-privacy) throughout.

| Reference discrepancy | Required behaviour |
| --- | --- |
| Setup shows several processing stages together. Generated HTML loads Tailwind CSS, Google Fonts and Material Symbols. | Keep file validation, unlocking, extraction, sanitisation, categorisation and matching entirely on the device. Never transmit or persist original files, filenames, passwords, raw text or prohibited identifiers. Clear passwords after unlocking or cancellation. Never use external AI, OCR or server-side statement processing. Submit only explicitly approved sanitised records and revalidate on the server. Generated dependencies carry no production approval. |
| Mapping illustrated only one set of selectors. | Present the applicable controls for separate debit and credit columns, a signed amount with confirmed sign convention, or amount plus direction indicator. Confirm mapping and ambiguous dates. Distinguish asset balances from card liabilities. Count non-transaction rows separately during local extraction only. |
| A light-mode prompt allowed acknowledgement of an uncertain description. | Block approval until uncertain or prohibited text is corrected or safely removed and revalidated. Acknowledgement cannot bypass privacy validation. Enforce the 250-character limit and let users clear optional descriptions. |
| Dark controls were abbreviated and the mobile filter sheet was absent. | Preserve all six statuses, sanitised description search, status, date, direction, category and type filters, and date, amount and review-status sorting. Default to Needs Review when unresolved. Support individual, visible and matching selection, all [compatible bulk actions](docs/requirements/statement-imports.md#bulk-editing), exclusion and restoration. Resolve or explicitly exclude every unresolved candidate before approval. |
| Some category names were nonstandard and rule actions incomplete. | Use eligible categories and optional subcategories with inline creation and category-derived Income or Expense. The corrected examples use Healthcare → Medicines, Utilities & Bills → Electricity and Transport. Keep Remember This Categorisation off by default. In Settings support keyword or category search, creation, editing, enabling, disabling and deletion. Apply rules to future suggestions only. Preserve automatic disabling on archival and manual reactivation after restoration. |
| Relationship examples show individual cases. | Preserve duplicate comparison and explicit one-to-one selection, credit review and individual transfer, refund and recurring review in every appearance. Require one confirmed transfer date and explicit classification or exclusion for untracked accounts. Preserve refund limits, occurrence eligibility and original sources. |
| Preview and history show a simple batch. | Distinguish candidates, matches and exclusions from financial records. Preview all affected balances. In the four-candidate example three new records change the bank by +₹16,750 and wallet by +₹2,000. The matched ₹1,450 expense has no second impact. Keep save and rollback atomic. Verify uncertain outcomes before retry. Show dependency blockers without cascading. Distinguish rollback from independent history deletion, which removes metadata and matching associations while preserving financial records and relationships. |
| Guide paths were inaccurate. Static controls cannot demonstrate keyboard operation or layout parity. | Use the archived links above. Preserve the full workflow on mobile, tablet and desktop in light and dark appearances. Follow [accessibility requirements](#accessibility-and-interaction-states), including 44 × 44 px minimum primary targets, visible 2 px focus rings with 2 px offsets, accessible names, 3:1 essential boundaries, keyboard navigation, focus return and non-colour status cues. |

## Batch 8 — Settings and Data Management

**Approved by the project owner on 14 December 2026.** [Decision 10.8](docs/DECISIONS.md#decision-108--settings-and-data-management) covers the following static references and [responsive and appearance guide](docs/design/screens/batch-08-settings-data-management/batch_8_settings_data_management_guide.md). The archive separates the three deletion states from the combined export so that authenticated actions appear only before processing.

| Flow | Archived HTML |
| --- | --- |
| Settings overview | [Mobile](docs/design/screens/batch-08-settings-data-management/settings_overview_mobile/code.html) · [Desktop light](docs/design/screens/batch-08-settings-data-management/settings_overview_desktop_light/code.html) · [Desktop dark](docs/design/screens/batch-08-settings-data-management/settings_overview_desktop_dark/code.html) |
| Email verification, password changes and sessions | [Account and security](docs/design/screens/batch-08-settings-data-management/account_settings_email_change_security/code.html) |
| Appearance, default accounts and timezone | [Preferences](docs/design/screens/batch-08-settings-data-management/appearance_financial_preferences/code.html) |
| Data & Privacy and export | [Complete ZIP and filtered CSV](docs/design/screens/batch-08-settings-data-management/complete_zip_filtered_csv_data_export/code.html) |
| Permanent user account deletion and backup disclosure | [Confirmation](docs/design/screens/batch-08-settings-data-management/permanent_account_deletion_processing_completion/confirmation.html) · [Processing and recovery](docs/design/screens/batch-08-settings-data-management/permanent_account_deletion_processing_completion/code.html) · [Signed-out completion](docs/design/screens/batch-08-settings-data-management/permanent_account_deletion_processing_completion/completion.html) |
| Preference, security, export and session states | [Application states](docs/design/screens/batch-08-settings-data-management/settings_data_management_application_states/code.html) |

### Batch 8 implementation considerations

The [Settings requirements](docs/requirements/user-management.md#063-user-settings), [data management requirements](docs/requirements/data-management.md) and [privacy policy](docs/PRIVACY.md#settings-privacy) govern implementation.

| Reference discrepancy | Required behaviour |
| --- | --- |
| Processing and completion appeared alongside authenticated navigation and financial actions. | Before processing, offer an optional complete export, disclose permanent deletion and require recent authentication, exact `DELETE` entry and explicit confirmation. Distinguish user deletion from closing a tracked financial account. Once processing starts, block reads and writes across sessions and in-flight operations, stop recurring processing and keep the workspace inaccessible during recovery. Invalidate all sessions and clear temporary data. Show signed-out completion only after the entire workspace and authentication account are removed from active systems. |
| Active-system deletion and backup expiry are separate events. | Disclose that existing encrypted disaster recovery backups expire within a maximum of 30 days. They cannot restore intentionally deleted data. Preserve [restoration safeguards](docs/requirements/data-management.md#restoration-safeguards) and explain that downloaded exports remain outside Finventory’s control. |
| The export prefilled password fields and abbreviated security actions. | Keep password inputs empty. Apply the [password policy](docs/requirements/user-management.md#password-policy), including common and compromised password rejection. Confirm the current password and invalidate other sessions after a successful change. Show distinct confirmation for all-device logout. Require recent authentication for email changes. Preserve the current address until verification succeeds, offer rate-limited resend after failure or expiry and notify the previous address on success. |
| The ZIP example emphasised recent authentication while CSV and retry states omitted it. | Check recent authentication and authorisation for both downloads and applicable retries. Show a private-data notice and distinguish preparation, successful download and failure. Deliver the complete ZIP directly and export every matching row from Transaction History for filtered CSV. Preserve [export exclusions and spreadsheet safety](docs/requirements/data-management.md#security-privacy-and-delivery). |
| The dark overview omits some preferences and the timezone input shows a sample value. | Preserve all five Settings sections, category and rule management, privacy links and recovery actions across light and dark appearances. Save preferences independently and preserve the previous value on failure. Support independent setting and clearing of eligible Income and Expense defaults. Search and validate standard IANA identifiers, confirm changes explicitly and preserve [financial timezone rules](docs/requirements/recurring-transactions.md#financial-timezone). |
| The guide named missing files. Generated controls and dependencies are illustrative. | Use the archived links, [approved breakpoints](#responsive-behaviour-and-navigation) and [accessibility requirements](#accessibility-and-interaction-states). Verify WCAG 2.2 AA, 44 × 44 px minimum primary targets, visible 2 px focus rings with 2 px offsets, 3:1 essential boundaries, keyboard navigation, accessible names, error announcements and 200% text scaling. Tailwind CSS and Google-hosted fonts and icons carry no production technology approval. |

## Stitch reference discrepancies

The refined `finventory_design_system.md` token tables and eight `component_sheet_*/code.html` references are from `stitch_finventory_design_system_reference.zip`. The generated HTML is a non-production design reference. Its dependencies and example workflows carry no approval. Use the [requirements](docs/REQUIREMENTS.md) for feature scope and the [privacy policy](docs/PRIVACY.md) for data handling.

| Export discrepancy | Status or follow-up |
| --- | --- |
| The spacing prose and foundations sheet stop at 32 px, while the refined token table and foundations configuration include `section` at 48 px. The Markdown files still use older review labels. | Decision 02.6 records the explicitly approved 48 px step and the approval of this specification. |
| Filter chips and the card billing confirmation button in the component sheets have a 36 px minimum height. | The approved minimum for primary controls is 44 × 44 px. Review affected targets in the screen designs. |
| Some input, transaction, dialog and sheet examples lack the specified offset focus treatment. Some selected chips and sheet icon controls omit the specified outline. | Verify focus and boundaries against the approved rules during screen review. |
| Pressed transforms and a loading spinner appear in the generated HTML without the exported reduced-motion rule. The typography sheet also omits the display tokens' `cv05` setting. | Verify reduced-motion behaviour and display typography against the specified tokens. |
| The export lists `components/` implementation paths that the archive does not contain. The transaction sheet describes sortable headers but shows static headers. Example flows also mention particular export formats. | Use the archived sheets as visual references. [Decision 03.5](docs/requirements/transactions.md#sorting-and-pagination) defines the approved history sort options. [Decision 07.1](docs/requirements/data-management.md#071-data-export) defines the approved export formats. |

## Pending verification

- Browser-rendered accessibility, responsiveness and interaction testing for Batch 1 remain pending. Check contrast, keyboard focus, non-colour cues, touch targets, 200% text scaling, large INR amounts and reduced motion. Verify navigation, feature parity and metric-specific drill-down across viewports. Production accessibility compliance remains pending verification against the implemented application in Phase 2.
- Browser-rendered accessibility, responsiveness, interaction and authentication security testing for Batch 2 remain pending. Follow the [Decision 06.1 and 06.2 acceptance criteria](docs/requirements/user-management.md#102-authentication-and-onboarding-screen-design).
- Browser-rendered accessibility, responsiveness, interaction and financial integrity testing for Batch 3 remain pending. Follow the [account requirements](docs/requirements/accounts.md) and [reconciliation acceptance criteria](docs/requirements/reconciliation.md#acceptance-criteria).
- Browser-rendered accessibility, responsiveness, interaction and financial integrity testing for Batch 4 remain pending. Verify the [Batch 4 implementation considerations](#batch-4-implementation-considerations) against the existing feature acceptance criteria.
- Browser-rendered accessibility, responsiveness, interaction and financial integrity testing for Batch 5 remain pending. Verify [budget and reporting behaviour](#batch-5-implementation-considerations) across appearances and viewports.
- Browser-rendered accessibility, responsiveness, interaction, scheduling and financial integrity testing for Batch 6 remain pending. Verify the [recurring acceptance criteria](docs/requirements/recurring-transactions.md#acceptance-criteria) across viewports and appearances.
- Browser-rendered accessibility, responsiveness, functional behaviour, financial integrity and parser security testing for Batch 7 remain pending. Verify the [import acceptance criteria](docs/requirements/statement-imports.md#acceptance-criteria) with synthetic statements only.
- Browser-rendered accessibility, responsiveness, functional behaviour, financial integrity, privacy and security testing for Batch 8 remain pending. Verify the [Settings and data management safeguards](#batch-8-implementation-considerations).
- Feature requirements and technical decisions continue through the [decision log](docs/DECISIONS.md).
