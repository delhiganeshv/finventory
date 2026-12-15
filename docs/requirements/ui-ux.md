# Approved UI and UX requirements

[Requirements index](../REQUIREMENTS.md)

## 02.1 Visual direction

Use a minimal, premium, Apple-inspired design with neutral monochrome surfaces, subtle green accents, restrained use of colour and generous whitespace.

## 02.2 Typography

- Use self-hosted Inter with a system font fallback. Use regular, medium and semibold weights and tabular numerals.
- Use Indian currency and number formatting.

## 02.3 Platform and navigation

- Provide a mobile-first, online-first progressive web app (PWA). Give mobile and desktop equal priority, test both equally and maintain feature parity across mobile, tablet and desktop layouts.
- Use bottom navigation on mobile and a collapsible sidebar on desktop. Make quick transaction entry prominent. See the [Decision 09 navigation hierarchy](../../DESIGN.md#navigation-hierarchy).
- Offer PWA installation where supported and provide a clear offline state. Defer offline financial operations and synchronisation.
- Cache only explicitly permitted non-sensitive application assets. Keep financial records and authenticated responses out of all persistent caches, including service worker caches. Follow the [Decision 11.1 caching and session rules](../ARCHITECTURE.md#installation-caching-and-session-privacy).
- Obtain approval for mobile and desktop Google Stitch screen designs with tablet adaptation guidelines before implementation.

### PWA acceptance criteria

- Verify installation where supported. With synthetic records open, disconnect and confirm that the offline state hides financial data, including on previously visited screens.
- Restore a previously authenticated page using browser history after logout, session expiry or revocation. Verify that no synthetic financial information appears, even briefly. With a valid session, reveal it only after [server revalidation](../PRIVACY.md#browser-privacy) succeeds.
- Verify that authenticated responses carry `Cache-Control: no-store` and that persistent browser and service worker caches contain only permitted assets. Check [session cleanup](user-management.md#061-authentication-and-session-management) on logout and expiry.

## 02.4 Appearance and theme

- Provide light, dark and system appearance, with system appearance as the default. Persist the user's manual theme preference through Settings.
- Use semantic colour tokens and target WCAG 2.2 AA accessibility. Defer custom themes.

## 02.5 Design system and component styling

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

## 02.6 Refined design tokens and component specifications

- Apply the approved light and dark semantic colour palettes, self-hosted Inter hierarchy with weights 400, 500 and 600, tabular numerals and Indian currency formatting.
- Use spacing steps of 4, 8, 12, 16, 24, 32 and 48 px, a 14 px default card radius and a 10 px default button radius.
- Use mobile layouts below 640 px, tablet layouts at 640–1023 px and desktop layouts at 1024 px and above. Use a 240 px expanded and 72 px collapsed desktop sidebar with a maximum content width of 1200 px.
- Apply the approved responsive component patterns and interaction states. Use functional motion tokens with reduced-motion support, 44 × 44 px minimum primary targets, offset focus indicators and contrast for essential control boundaries.
- Support 200% browser text scaling and large financial amounts without clipping. Continue to target WCAG 2.2 AA in both appearances.

See [DESIGN.md](../../DESIGN.md) for exact token values, component specifications and the [Stitch reference discrepancies](../../DESIGN.md#stitch-reference-discrepancies). Phase 0 remains documentation-only.

## 09.1–09.6 Screen inventory and navigation planning

The project owner approved [Decision 09](../DECISIONS.md#decision-09--screen-inventory-and-navigation-planning). Follow the [authoritative design plan](../../DESIGN.md#approved-screen-inventory-and-navigation-plan).

- Provide the approved navigation and essential views with feature parity across form factors. Keep quick transaction entry prominent in both desktop sidebar states.
- Preserve approved entry points and keep contextual workflows within their parent destinations using existing responsive patterns.
- Cover the [essential journeys](../../DESIGN.md#essential-user-journeys) and [shared states](../../DESIGN.md#shared-application-states) under the approved functional, accessibility, offline and session privacy requirements.
- Use the [approved Stitch sequence](../../DESIGN.md#google-stitch-design-sequence). Each batch covers mobile, desktop, tablet adaptation and relevant states with synthetic financial data. Obtain separate approval for exact screen layouts and component placement.

## 10.1 Application Shell, Navigation and Dashboard

The project owner approved the [Batch 1 visual references](../../DESIGN.md#batch-1--application-shell-navigation-and-dashboard). Apply the [implementation considerations](../../DESIGN.md#batch-1-implementation-considerations) alongside the approved navigation and accessibility requirements. Browser acceptance checks include equivalent access to destinations and quick actions across form factors, 44 × 44 px minimum primary interactive targets, and visible 2 px focus indicators with 2 px offsets in both appearances.
