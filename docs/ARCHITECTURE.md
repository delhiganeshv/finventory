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

## Backend architecture

[Decision 11.2](DECISIONS.md#decision-112--backend-architecture) is **Approved**. Build a single deployable Spring Boot application with Java 25 LTS. Organise this modular monolith into packages by feature. Use Maven with the Maven Wrapper for builds and Docker for deployment packaging. Avoid unnecessary abstraction layers and premature optimisation.

### API and database boundaries

Route all financial operations from the Vue frontend through the Spring Boot REST API over HTTPS. The frontend must never access PostgreSQL directly. Keep database credentials exclusively on the server. Maintain independence from database and hosting providers where practical.

- **Controllers** handle HTTP requests and responses with Spring MVC. Document the REST API with OpenAPI.
- **Services** enforce business rules and coordinate database transactions. Use Java `BigDecimal` for monetary calculations and preserve the [approved INR input rules](requirements/transactions.md#032-transaction-fields-and-validation).
- **Repositories** handle persistence in PostgreSQL. Use database constraints alongside transactions to protect financial records and their relationships.

### Security and financial integrity

- Use Spring Security to enforce server-side authentication and resource-level authorisation. Validate inputs on the server with Jakarta Bean Validation and enforce financial and privacy rules even when client checks are bypassed.
- Keep [statement processing entirely on-device](#on-device-statement-processing). Submit only explicitly approved, sanitised transaction records for import. The API revalidates every submitted record before saving the batch atomically. A failed validation leaves no partial records or associations.
- Keep financial data and authentication secrets out of application logs, analytics, AI agents and AI services. Apply the [session privacy rules](PRIVACY.md#authentication-and-session-privacy) and [authenticated response caching restrictions](#installation-caching-and-session-privacy).

### Deferred backend technologies

Microservices, Spring WebFlux, Spring Modulith, Kafka and other message brokers, Redis, Kubernetes and Supabase Edge Functions as the application backend require a demonstrated need and explicit approval before adoption.

## Pending decisions

See the [Decision 03 technical design topics](REQUIREMENTS.md#deferred-decision-03-technical-design) for shared design questions and links to feature-specific work.

- PostgreSQL provider (Supabase or Neon), persistence technology (JPA, JDBC or a suitable alternative), connection pooling and database migrations.
- Authentication provider and session architecture.
- Backend hosting provider, production operating costs, supported platform details and exact compatible stable dependency versions.
- Recurring transaction scheduling and detailed financial calculation architecture, including calculation precision and rounding rules.
- Detailed data flows and any storage or synchronisation model within the approved processing boundaries.
- Local sanitisation and server revalidation mechanisms, supported parser libraries and resource limits.
- Export and deletion implementation, and mechanisms for backup, retention and disaster recovery under the [approved policy](requirements/data-management.md#073-backup-and-retention).
- Remaining security controls and validation methods for the approved data flows.
