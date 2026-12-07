# Finventory design specification

**Initial specification for Google Stitch.** Finventory is a privacy-first product for India, with an **Expense Tracker** in Phase 0 and a **Personal Finance Manager** as the long-term vision. Phase 0 remains documentation-only. Final approval of this specification and the screen designs is pending. See the [requirements](docs/REQUIREMENTS.md) and [decision log](docs/DECISIONS.md).

## Approved specifications

### Visual direction and typography

- Use a minimal, premium, Apple-inspired visual direction with neutral monochrome surfaces, subtle green accents, restrained colour and generous whitespace. Avoid excessive gradients, glassmorphism and decorative effects.
- Use self-hosted Inter with a system font fallback. Use regular, medium and semibold weights and tabular numerals. Format currency and numbers for India, with INR as the default account currency.

### Appearance and component styling

- Support light, dark and system appearance. Default to system appearance and persist the user's manual choice through Settings. Custom themes are deferred.
- Use a custom, framework-independent design system with reusable components and semantic design tokens. Use a 4 px spacing base, card corner radii of 12–16 px and button corner radii of 8–12 px.
- Use minimal outlined inputs, thin neutral borders, minimal elevation and one consistent outlined icon family. Use muted green for primary actions and neutral outlines for secondary actions.
- Use green for income, muted red for expenses and neutral styling for transfers. Always include a visible cue beyond colour, such as a text label.
- Combine summary cards with grouped account lists and display assets and liabilities separately. Where credit card billing appears, distinguish calculated amounts from confirmed amounts. See the [account requirements](docs/REQUIREMENTS.md#approved-financial-account-requirements).

### Responsive behaviour and navigation

Design for a mobile-first, online-first PWA with installation where supported. Give mobile and desktop equal design and testing priority and keep feature parity. Make quick transaction entry prominent. Adapt the layout for mobile, tablet and desktop.

| Component | Mobile | Desktop |
| --- | --- | --- |
| Forms | Full-screen or bottom sheet | Dialog or side panel |
| Account cards | Stacked | Responsive grid |
| Transactions | Compact lists | Data tables |
| Filters | Bottom sheets | Inline controls |
| Navigation | Bottom navigation | Collapsible sidebar |

### Accessibility and interaction states

- Target WCAG 2.2 AA in light and dark appearance. Give primary interactive controls touch targets of at least 44 × 44 px and keep focus visible.
- Use subtle animations with reduced-motion support. Provide loading, empty, error, offline, focus and disabled states.
- Show a clear offline state. Offline financial operations and synchronisation are deferred.

### Privacy constraints

- Use only synthetic financial data in Google Stitch prompts, screen designs, screenshots, fixtures and demos. Keep customer financial data out of AI tools, analytics and application logs.
- Exclude account notes and sensitive banking identifiers from account designs. Never collect or store PAN, Aadhaar, KYC documents, bank account numbers, card numbers, financial credentials or OTPs.
- Prefer on-device financial statement processing. Never persist original statements on servers, including temporary files and backups. Sanitise imported transaction descriptions and keep prohibited identifiers and credentials out of retained descriptions.
- Cache only non-sensitive application assets. Never cache financial records or authenticated API responses through service workers.
- Preserve financial data export and permanent deletion rights, subject to documented backup retention policies. The [privacy policy](docs/PRIVACY.md) governs any future data handling.

## Proposed exact design tokens

These values are **proposed** starting points for Google Stitch and still require design review. Check contrast for each foreground and background pairing, including financial labels, focus indicators, outlined controls and component states.

| Semantic colour role | Light | Dark |
| --- | --- | --- |
| Canvas | `#F7F8F7` | `#141614` |
| Card and input surface | `#FFFFFF` | `#1D201E` |
| Main text | `#1D241F` | `#EDF1EE` |
| Muted text and neutral transfers | `#4B584F` | `#B4C0B7` |
| Subtle divider | `#E0E5E1` | `#353D37` |
| Input and secondary action outline | `#747E76` | `#79877D` |
| Primary action fill | `#355E49` | `#A6C7B0` |
| Text on primary action | `#FFFFFF` | `#17241C` |
| Income label | `#2F6046` | `#A6C7B0` |
| Expense label | `#89504C` | `#E2A7A0` |
| Focus indicator | `#2C654D` | `#9BCBAB` |

Proposed spacing steps are 4, 8, 12, 16, 24 and 32 px. Proposed default corner radii are 14 px for cards and 10 px for buttons.

## Pending screen designs and final specification

- Prepare mobile and desktop Google Stitch screen designs with tablet adaptation guidelines. Approval of the screen designs is required before implementation.
- Review exact tokens and check contrast, focus visibility, non-colour financial cues, motion preferences and touch targets in the proposed screens.
- Submit the final `DESIGN.md` for approval once the review is complete. Feature requirements and technical decisions continue through the [decision log](docs/DECISIONS.md).
