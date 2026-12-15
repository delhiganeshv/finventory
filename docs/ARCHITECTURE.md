# Architecture

## Product context

Finventory’s long-term vision is a **Personal Finance Manager**. The **Expense Tracker** is the approved product scope for Phase 0, which is documentation-only. Individual feature requirements and future architectural decisions require human approval. Use the [requirements index](REQUIREMENTS.md) to find the relevant feature modules and the [decision log](DECISIONS.md) for approval status.

## Frontend and PWA architecture

[Decision 11.1](DECISIONS.md#decision-111--frontend-framework-and-pwa-architecture) is **Approved**. Keep the frontend independent of the backend technology and hosting provider.

### Application structure and quality

- Build a client-rendered single-page application organised by feature. Use Vue 3 with JavaScript ES modules, Vite, Vue Single-File Components and the Composition API with `<script setup>`.
- Use Vue Router for navigation and Vue reactivity and composables for state management. Bundle dependencies locally and avoid external CDNs.
- Use ESLint for code quality and JSDoc for critical function contracts. Validate financial inputs and relationships at runtime. Use meaningful automated tests with exclusively synthetic data to verify calculations, transaction integrity and rejection of invalid inputs.

### Design and interaction

Preserve the framework-independent [design system](../DESIGN.md#approved-specifications) and all [eight approved Google Stitch batches](../DESIGN.md#google-stitch-design-sequence). Maintain feature parity across mobile, tablet and desktop.

Use Bootstrap primarily for styling and Vue for interactive behaviour. Compile SCSS with Dart Sass and import only the necessary Bootstrap Sass modules. Customise Bootstrap to match `DESIGN.md` for responsive breakpoints, typography, colours, spacing and accessibility. Use CSS custom properties for semantic design tokens and runtime theme switching under the [appearance requirements](requirements/ui-ux.md#024-appearance-and-theme).

### Installation, caching and session privacy

- Use a Web App Manifest and a minimal service worker for the [online-first, installable PWA](requirements/ui-ux.md#023-platform-and-navigation). Show a clear offline state and block offline access to financial records.
- Allow caching only for explicitly permitted non-sensitive application assets. Never persistently cache financial records or authenticated responses, including in service worker caches. Send `Cache-Control: no-store` on authenticated responses.
- Keep temporary financial information and unsaved drafts exclusively in application memory. Clear them on logout or session expiry. Apply all existing [security and privacy policies](PRIVACY.md), including server-side authentication and resource-level authorisation.

### On-device statement processing

Use browser APIs and, where necessary, Web Workers for processing financial statements entirely on the user’s device. Never transmit original statements, passwords or unsanitised statement contents to servers. Submit only explicitly approved, sanitised transaction records for persistence and revalidate them at the server boundary. Keep customer financial data out of AI agents, external AI services, analytics and application logs. See the [statement import privacy policy](PRIVACY.md#statement-import-privacy) and [processing requirements](requirements/statement-imports.md#0382-statement-processing-and-privacy).

### Deferred selections

Select compatible stable dependency versions during Phase 1, after explicit Phase 0 closure and development approval. TypeScript, Pinia, Nuxt, Tailwind CSS, BootstrapVueNext, additional UI, charting and form libraries, and offline financial operations and synchronisation remain deferred and require separate approval.

## Pending decisions

See the [Decision 03 technical design topics](REQUIREMENTS.md#deferred-decision-03-technical-design) for shared design questions and links to feature-specific work.

- Remaining technology choices, including backend and hosting, supported platform details and remaining application architecture.
- Detailed data flows and any storage or synchronisation model within the approved processing boundaries.
- Local sanitisation and server revalidation mechanisms, supported parser libraries and resource limits.
- Export, deletion and any backup and restore design.
- Security controls and validation methods for the approved data flows.
