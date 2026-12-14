# Finventory — Batch 2: Authentication and Onboarding Guide

The project owner approved these Phase 0 design references in [Decision 10.2](../../../DECISIONS.md#decision-102--authentication-and-onboarding). Follow the [implementation considerations](../../../../DESIGN.md#batch-2-implementation-considerations), [user management requirements](../../../requirements/user-management.md#102-authentication-and-onboarding-screen-design) and [privacy policy](../../../PRIVACY.md#authentication-and-session-privacy).

---

## 1. Screen Inventory

| Archived reference | Viewport | Appearance |
| :--- | :--- | :--- |
| [Login (Mobile)](login_mobile_light/code.html) | 390 px | Light |
| [Login (Desktop)](login_desktop_light/code.html) | 1280 px | Light |
| [Login (Desktop Dark)](login_desktop_dark/code.html) | 1280 px | Dark |
| [Registration (Mobile)](registration_mobile_light/code.html) | 390 px | Light |
| [Registration (Desktop)](registration_desktop_light/code.html) | 1280 px | Light |
| [Registration (Mobile Dark)](registration_mobile_dark/code.html) | 390 px | Dark |
| [Email Verification & States](email_verification_states/code.html) | Responsive | Light |
| [Password Recovery](password_recovery/code.html) | Responsive | Light |
| [Password Reset & States](password_reset_states/code.html) | Responsive | Light |
| [Workspace Provisioning & Retry](workspace_provisioning_retry/code.html) | Responsive | Light |
| [Welcome Guidance (Mobile)](welcome_guidance_mobile/code.html) | 390 px | Light |
| [Welcome Guidance (Desktop)](welcome_guidance_desktop/code.html) | 1280 px | Light |
| [Auth, Security & Validation States](authentication_validation_security_states/code.html) | Responsive | Light |

---

## 2. Responsive & Theme Adaptation Guidelines

### Breakpoints
- **Mobile (`< 640 px`, 390 px reference)**: Single-column full-width card (`px-lg`), 44 × 44 px minimum touch targets, explicit `autocomplete` attributes for mobile password managers.
- **Tablet (`640–1023 px`)**:
  - **Auth & Provisioning**: Uses the centered desktop card container (`max-width: 440 px` for Login, `480 px` for Registration) with generous canvas margins (`px-xl`). Multi-state comparison grids collapse from 3 columns to 2 columns (`md:grid-cols-2`).
  - **Welcome Guidance**: Reuse the [Batch 1 Tablet Dashboard layout](../batch-01-application-shell-navigation-dashboard/tablet_adaptation_dashboard/code.html) (compact navigation rail and two-column metric grid) with the dismissible 5-action welcome banner above the zero-balance cards.
- **Desktop (`≥ 1024 px`, 1280 px reference)**: Centered single-card authentication forms with generous vertical whitespace (`py-section`). No promotional panels, illustrations, or authenticated financial navigation.

### Light, Dark & System Appearance
- **Light**: `bg-light-canvas` (`#F7F8F7`), `bg-light-surface` (`#FFFFFF`), `border-light-outline` (`#747E76`) for inputs, `bg-light-primary` (`#355E49`) for primary actions.
- **Dark**: `bg-dark-canvas` (`#141614`), `bg-dark-surface` (`#1D201E`), `border-dark-outline` (`#79877D`) for inputs, `bg-dark-primary` (`#A6C7B0`) for primary actions.
- **System**: Newly provisioned workspaces default to `System` appearance.

---

## 3. Approved Security, Privacy & Onboarding Rules

1. **No Pre-Auth Financial Access**: Authenticated navigation and financial records are never displayed in unauthenticated, unverified, offline, or expired-session states.
2. **Registration Restraint**: Collects only email address, password, confirm password, and required Terms of Service + Privacy Policy acceptance. Never requests names, phone numbers, dates of birth, or identity/KYC details.
3. **Passphrase Policy**:
   - Require at least 15 characters and support at least 64 characters without truncation. Treat the 128-character maximum in the mockups as illustrative. Follow the [approved password policy](../../../requirements/user-management.md#password-policy).
   - No mandatory uppercase, lowercase, number, or special-character combinations.
   - Common or compromised passwords are rejected with field-associated error feedback.
4. **Non-Disclosing Responses**: Login failures, verification resends, and password recovery requests use generic messages that never reveal whether an email address is registered.
   - Treat the 60-second resend cooldown and 15-minute sign-in restriction as illustrative. Exact rate limits are pending technical design.
5. **Session Limits**: Sessions expire after **30 minutes of inactivity** or **7 days from sign-in**, whichever comes first. Password reset signs out all existing sessions.
6. **Automatic workspace provisioning.** Start provisioning when account activation requirements and email verification are complete. The “Initialise workspace” control in the verification HTML is illustrative. Display progress automatically and offer Retry after a failure.
   - 1 default **Cash** account with `₹0.00` opening balance
   - Currency: `INR (₹)` • Financial timezone: `Asia/Kolkata` • Appearance: `System`
   - Approved default categories and subcategories
   - No default Income/Expense account preferences; 0 transactions, budgets, or recurring rules
   - Keep incomplete workspaces inaccessible and offer a safe retry. The mockup’s “No partial data was saved” message describes a persistence guarantee that has yet to be established.
7. **Dismissible Welcome Guidance**: Reuses the Batch 1 empty Dashboard baseline with 5 optional actions (*Add financial account*, *Record transaction*, *Import statement*, *Create budget*, *Continue to Dashboard*) and a permanent dismiss button. No mandatory wizard, checklist, or tour.

---

## 4. Accessibility requirements (WCAG 2.2 AA)

- **Targets.** Ensure **44 × 44 px** minimum primary interactive targets, including the effective hit area of policy consent controls and password visibility toggles.
- **Focus indicators.** Apply 2 px focus rings with 2 px offsets in both appearances, including controls where the export omits the offset.
- **Labels and errors.** Use explicit labels, associate password rules and validation errors with their fields, and announce state changes with appropriate alert or status semantics.
- **Reduced motion.** Respect `prefers-reduced-motion` in transitions and feedback.

Browser-rendered accessibility, responsiveness, interaction and authentication security testing remain pending.
