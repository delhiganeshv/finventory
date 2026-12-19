# Architecture

## Product context

Finventory’s long-term vision is a **Personal Finance Manager**. The **Expense Tracker** is the approved product scope for Phase 0, which is documentation-only. Individual feature requirements and future architectural decisions require human approval. Use the [requirements index](REQUIREMENTS.md) to find the relevant feature modules and the [decision log](DECISIONS.md) for approval status.

## Frontend and PWA architecture

[Decision 11.1](DECISIONS.md#decision-111--frontend-framework-and-pwa-architecture) is **Approved**. Keep the frontend independent of the backend technology and hosting provider.

### Application structure and quality

- Build a client-rendered single-page application organised by [technical layer](IMPLEMENTATION.md#client-organisation) under [Decision 12.2](DECISIONS.md#decision-122--repository-structure-application-initialisation-and-database-migration-sequencing). Use Vue 3, Vite and TypeScript ES modules with `strict: true` under [Decision 11.1.A1](DECISIONS.md#decision-111a1--typescript-adoption). Use the Composition API in Vue single-file components with `<script setup lang="ts">`.
- Use Vue Router for navigation and Vue reactivity and composables for state management. Centralise HTTP communication, session handling and reusable logic. Bundle dependencies locally and avoid external CDNs.
- Define types as features are implemented. Prefer inference where practical and explicitly type API contracts, financial models, component props, emitted events and Web Worker messages. Avoid unnecessary `any`, unsafe type assertions and complex type abstractions.
- TypeScript checks code at compile time. Runtime validation and automated testing remain mandatory. Validate inputs, API data and financial relationships at runtime and enforce authorisation on the server. Use meaningful automated tests with exclusively synthetic data to verify calculations, transaction integrity and rejection of invalid inputs.

#### No inline JavaScript

[Decision 11.1.A2](DECISIONS.md#decision-111a2--no-inline-javascript) is **Approved** and applies throughout application code and test fixtures without exceptions.

- HTML documents must load executable scripts through local external files. Prohibit inline executable scripts, inline event-handler attributes and `javascript:` URLs. Avoid base elements that can redirect relative script addresses by requiring document-relative or root-relative local paths without an explicit HTML base.
- Vue templates use named event handlers, declarative bindings and computed properties. Prohibit inline mutations, assignments, function calls, arrow functions, multi-statement handlers and business logic in template expressions. Declarative Vue bindings such as `v-model`, property references, simple presentation conditions and class bindings are permitted. Bind individual attributes by their explicit names instead of unbounded attribute objects or dynamic attribute names. Keep markup in linted single-file component templates, including fixtures, and executable logic in typed Vue script sections, TypeScript modules, composables, services or utilities.
- Preserve the restrictive [Content Security Policy](#api-and-browser-controls). Never enable JavaScript `unsafe-inline` or introduce an evaluation or rendering bypass to support prohibited code. Standalone HTML fixtures and application entry points load local external scripts.
- Archived Google Stitch references are non-executable design artifacts. Never copy prohibited patterns from them into application or fixture templates. No exceptions, lint suppression comments or bypass mechanisms are permitted.

Enforce these conventions through [quality gates](IMPLEMENTATION.md#quality-gates). Static checks reject identifiable prohibited syntax. Review dynamically constructed markup, URLs, handler objects and domain logic for the same policy because static analysis cannot establish every runtime value or business meaning.

### Design and interaction

Preserve the framework-independent [design system](../DESIGN.md#approved-specifications) and all [eight approved Google Stitch batches](../DESIGN.md#google-stitch-design-sequence). Maintain feature parity across mobile, tablet and desktop.

Use Bootstrap primarily for styling and Vue for interactive behaviour. Compile SCSS with Dart Sass and import only the necessary Bootstrap Sass modules. Customise Bootstrap to match `DESIGN.md` for responsive breakpoints, typography, colours, spacing and accessibility. Use CSS custom properties for semantic design tokens and runtime theme switching under the [appearance requirements](requirements/ui-ux.md#024-appearance-and-theme).

#### M02-T01 design foundations

The client defines the approved semantic palettes, typography, spacing, radii and responsive widths in `client/src/styles/_tokens.scss`. `main.scss` generates CSS custom properties and typography classes, configures the Bootstrap grid at 640 px and 1024 px, and adapts the Bootstrap global colours in both appearances. The `numeric` class enables tabular numerals and wrapping. The global keyboard focus ring and reduced-motion media query follow [DESIGN.md](../DESIGN.md#approved-specifications).

Inter is bundled as a local, pinned WOFF2 variable font from `@fontsource-variable/inter` with the SIL Open Font License distributed as the public `assets/inter-license.css` notice. System fonts provide the fallback. The [owner-approved asset exception](DECISIONS.md#m02-t01-public-font-assets) admits only GET and HEAD on the existing restricted `/assets/` path for WOFF2 files. The same-origin CSP applies to fonts. The Docker build context explicitly admits the public licence and appearance initialization script, alongside the existing source allowlist.

A blocking, same-origin `assets/appearance-init.js` script applies the validated local choice or System before the application stylesheet and Vue load. The `useAppearance` composable resolves Light, Dark and System against the current `prefers-color-scheme` media query and sets Bootstrap's `data-bs-theme` on the root element. The technical placeholder hosts the appearance selector until Settings is implemented. Only the allowlisted `finventory.appearance` value is saved on the current browser. Invalid or inaccessible storage falls back to System. Authenticated preference synchronisation is deferred to M03.

#### M02-T02 reusable components

Keep reusable controls and shared application state presentations in `client/src/components/`. Use typed props and events, native controls and dialog semantics, the approved semantic tokens and local appearance settings. Supply confirmation actions explicitly and keep domain validation, financial parsing, persistence and feature-specific lifecycle rules in their respective layers. Exercise the reusable components through a test-only fixture and retain the production placeholder until the application shell task.

### Installation, caching and session privacy

- Use a Web App Manifest and a minimal service worker for the [online-first, installable PWA](requirements/ui-ux.md#023-platform-and-navigation). Show a clear offline state and block offline access to financial records.
- Allow caching only for explicitly permitted non-sensitive application assets. Never persistently cache financial records or authenticated responses, including in service worker caches. Send `Cache-Control: no-store` on authenticated responses.
- Keep temporary financial information and unsaved drafts exclusively in application memory. Clear them on logout or session expiry. Apply all existing [security and privacy policies](PRIVACY.md), including server-side authentication and resource-level authorisation.

### On-device statement processing

[Decision 11.8](DECISIONS.md#decision-118--local-statement-processing-and-sanitisation) is **Approved**. Use browser APIs and dedicated Web Workers for resource-intensive tasks. Never provide a server-side statement upload or parsing endpoint. Apply the [statement import privacy policy](PRIVACY.md#statement-import-privacy) throughout.

1. Validate file contents locally and unlock protected PDFs on-device. Use Papa Parse for CSV, SheetJS Community Edition for XLSX and Mozilla PDF.js for text-based PDFs, including password-protected files. Bundle security-patched stable releases from official distribution sources locally, load them on demand and keep them updated.
2. Confirm spreadsheet column mappings and use institution-specific PDF adapters. Reject unsupported layouts without guessing. Extract transactions into a common in-memory candidate structure and normalise dates and amounts. Disable automatic numeric conversions that risk precision loss. Enforce [processing limits and parser safeguards](requirements/statement-imports.md#processing-limits) throughout.
3. Sanitise financial text before categorisation. Implement deterministic sanitisation and validation independently in TypeScript and Java. Verify both against shared synthetic fixtures under the [financial text validation policy](PRIVACY.md#financial-text-validation).
4. Match in memory against authorised existing records using exact integer paise with JavaScript `BigInt`. Apply the [duplicate rules](requirements/statement-imports.md#0385-duplicate-detection-across-entry-sources) for account, date, amount, direction and description. Preserve one-to-one matches and legitimate identical transactions. Resolve [transfer, refund and recurring relationships](requirements/statement-imports.md#0386-transfer-refund-and-recurring-transaction-matching) locally. Never transmit unapproved candidates for matching.
5. Preview financial effects, review candidates and obtain explicit approval on-device. Submit only approved, sanitised transactions and permitted metadata. Generate a unique internal operation UUID for each approved submission. Check uncertain outcomes before retrying and reuse the same UUID to prevent duplicate persistence.

On the server, revalidate submitted financial fields, duplicate risks and relationships under the [workspace write lock](#integrity-and-concurrent-writes). Commit records and associations atomically under the [import history, recovery and rollback rules](requirements/statement-imports.md#0388-import-history-failure-recovery-and-rollback).

### M01-T01 client toolchain

Verified locally on 15 December 2026 with [Node.js 24.24.0 LTS and npm 11.21.3](https://nodejs.org/en/download/archive/v24.24.0). Run the [client commands](../README.md#run-the-client) against the [npm lockfile](../client/package-lock.json).

| Area | Verified versions |
| --- | --- |
| Client | Vue 3.5.47, Vue Router 5.7.1, Vite 8.4.4 and @vitejs/plugin-vue 6.1.1 |
| Styles | Bootstrap 5.3.9 SCSS and Dart Sass 1.109.0 |
| Type checks | TypeScript 6.0.3 and vue-tsc 3.4.1 |
| Lint | ESLint 10.17.0, @vue/eslint-config-typescript 14.9.0, typescript-eslint 8.76.0 and eslint-plugin-vue 10.13.0 |
| Unit tests | Vitest 5.1.2, Vue Test Utils 2.6.0 and jsdom 31.3.0 |

The [create-vue](https://github.com/vuejs/create-vue) TypeScript template uses the 6.0 line. Vue accepts TypeScript 6.0.3 and vue-tsc requires 5.0 or newer. The [typescript-eslint support range](https://typescript-eslint.io/users/dependency-versions/) excludes TypeScript 7. The client checks application templates and tests with separate `vue-tsc --noEmit` projects and checks tooling with `tsc --noEmit`. The production build runs these checks before Vite bundles the client.

Bootstrap supplies only the SCSS needed for root variables, Reboot and responsive containers. npm resolves Popper as Bootstrap's required peer. The client imports neither Bootstrap JavaScript nor Popper. See [verification and warnings](STATUS.md#m01-t01-client-initialisation).

### Deferred selections

Obtain approval before adding validation libraries, API code generators or state management libraries. Pinia, Nuxt, Tailwind CSS, BootstrapVueNext, additional UI, charting and form libraries, and offline financial operations and synchronisation remain deferred and require separate approval.

## Backend architecture

[Decision 11.2](DECISIONS.md#decision-112--backend-architecture) is **Approved**. Build a single deployable Spring Boot application with Java 25 LTS. Organise the monolith as a [single Maven module with packages by layer](IMPLEMENTATION.md#server-organisation) under [Decision 12.2](DECISIONS.md#decision-122--repository-structure-application-initialisation-and-database-migration-sequencing). Use Maven with the Maven Wrapper for builds and Docker for deployment packaging. Avoid unnecessary abstraction layers and premature optimisation.

### API and database boundaries

Route all financial operations from the Vue frontend through the Spring Boot REST API over HTTPS. The frontend must never access PostgreSQL directly. Keep database credentials exclusively on the server. Maintain independence from database and hosting providers where practical.

- **Controllers** handle HTTP requests and responses with Spring MVC. Delegate business operations to services. Controllers must never access repositories directly. Document the REST API with OpenAPI.
- **Services** own business logic, authorisation, financial integrity and transaction boundaries. Reuse services across workflows to keep one authoritative implementation of each business rule. Use Java `BigDecimal` for monetary calculations and preserve the [approved INR input rules](requirements/transactions.md#032-transaction-fields-and-validation).
- **Repositories** handle persistence in PostgreSQL. Use database constraints alongside transactions to protect financial records and their relationships.

Keep request and response DTOs separate from persistence entities. Start with manual DTO mapping. Avoid circular dependencies, unnecessary interfaces, generic abstractions and speculative packages.

### Security and financial integrity

- Use Spring Security to enforce server-side authentication and resource-level authorisation. Validate inputs on the server with Jakarta Bean Validation and enforce financial and privacy rules even when client checks are bypassed.
- Enforce the [on-device processing and import submission boundary](#on-device-statement-processing). Failed validation leaves no partial records or associations.
- Keep financial data and authentication secrets out of application logs, analytics, AI agents and AI services. Apply the [session privacy rules](PRIVACY.md#authentication-and-session-privacy) and [authenticated response caching restrictions](#installation-caching-and-session-privacy).

### Deferred backend technologies

Microservices, Spring WebFlux, Spring Modulith, Kafka and other message brokers, Redis, Kubernetes and Supabase Edge Functions as the application backend require a demonstrated need and explicit approval before adoption.

### M01-T02 backend toolchain

The `server/` Maven module uses Eclipse Temurin [25.0.5.1+2](https://github.com/adoptium/temurin25-binaries/releases/tag/jdk-25.0.5.1%2B2), Java release 25, [Maven 3.10.3](https://maven.apache.org/docs/3.10.3/release-notes.html), [Maven Wrapper 3.3.4](https://maven.apache.org/wrapper/), and Spring Boot 4.1.3, the patch for [CVE-2026-59413](https://spring.io/security/cve-2026-59413/). Spring Boot manages Spring MVC, Security, Validation, JPA, Hibernate, Flyway Community and PostgreSQL support, HikariCP, the PostgreSQL driver, and the test dependencies. [JaCoCo 0.8.16](https://www.jacoco.org/jacoco/trunk/doc/changes.html) generates reports without a coverage threshold.

Compose and Testcontainers use the official [PostgreSQL `18.7-alpine3.25` image](https://hub.docker.com/_/postgres). The Alpine variant has fewer operating-system findings in the local image scan. Compose publishes PostgreSQL on IPv4 loopback using `FINVENTORY_DB_PORT` (default 5432) and persists the PostgreSQL 18 cluster under the `/var/lib/postgresql` volume. The local bootstrap creates restricted login roles. The migration role can create objects in `public`. The runtime role can use the schema and needs explicit object grants. The bootstrap password stays in a separate local secret file.

The default JDBC configuration requires certificate and hostname verification (`sslmode=verify-full`). The `dev` profile, local packaged Compose service and disposable PostgreSQL tests use unencrypted connections to their synthetic databases. Hibernate validates schemas, SQL initialisation is disabled, and Flyway validates migrations with clean disabled. M01-T02 contains only a test-classpath migration. See [local setup and verification](../README.md#run-the-backend-locally).

### M01-T03 full-stack integration

Vite and Spring Boot run independently for development. The Vite server proxies `/api` and its subpaths to Spring Boot on loopback and keeps the browser on the Vite origin. No CORS allowances are required.

The [multi-stage build](../server/Dockerfile) installs the committed npm lockfile in a Node 24 image and copies the compiled Vue output to Spring Boot's classpath static directory before the Maven Wrapper packages the executable JAR. The Node build, Temurin JDK build and Temurin JRE runtime images use pinned multi-platform digests. The runtime stage copies only the executable JAR from the build stages and runs as UID and GID 10001.

The Noble runtime stage upgrades the installed `login` and `passwd` packages and fails the image build if either is older than the published security fix. [Ubuntu USN-9867-1](https://ubuntu.com/security/notices/USN-9867-1)

Spring Boot serves the Vue entry point at `/` and `/index.html` and allows GET and HEAD for generated JavaScript and CSS under `/assets/`. The root is the only current Vue route. Additional client routes need an explicit allowlist as their features are implemented. Error dispatches retain their HTTP status and API requests remain deny-by-default. The packaged response applies the browser security headers and Spring Security retains CSRF protection.

The [packaged Compose profile](../README.md#run-the-packaged-application-locally) shares the existing PostgreSQL volume and roles and binds app and database host ports to IPv4 loopback. The app receives the runtime and migration credentials at startup and never receives the bootstrap credential. The image checks Actuator health on its separate container loopback listener, which returns only aggregate status. The management port is disabled in the standalone backend by default.

#### M01-T03 runtime advisory scope

The [M01-T03 security assessment](https://github.com/delhiganeshv/finventory/pull/31) applies to the exact scanned Noble application images and their packaged Compose configuration for synthetic local use. The application starts Java directly, publishes its HTTP port on host loopback and uses PostgreSQL without TLS on the local Compose network. Its health check runs a fixed Bash command against the private management port. The current application exposes no feature that invokes a shell, parses caller-supplied XML or configures native TLS.

Keep unfiltered scan reports and distinguish package matches from application exposure. Confirm linkage and runtime use on both architectures before assessing a component as non-applicable. Reassess on changes to the image, native dependencies, shell commands, routes, accepted inputs, character encodings, TLS configuration or deployment exposure.

The [owner's glibc risk acceptance](DECISIONS.md#m01-t03-glibc-residual-risk) records the two covered advisories, exact application image digests and conditions for reassessment.

## Database and data access

[Decision 11.3](DECISIONS.md#decision-113--database-and-data-access) is **Approved**. Start with Neon Free for one logical PostgreSQL application database under the [initial operating model](PRODUCT.md#initial-operating-model). Use standard PostgreSQL and the PostgreSQL JDBC driver to preserve provider independence.

### Persistence and isolation

- Route all financial operations through [Spring Boot](#api-and-database-boundaries). Isolate each user's data by explicitly checking ownership of every affected resource against the authenticated user. Scope reads, writes and aggregates to that user.
- Use Spring Data JPA with Hibernate and use `JdbcClient` where custom SQL is justified. Parameterise queries and perform financial aggregations in PostgreSQL where appropriate.
- Use Spring `@Transactional` for atomic operations and database constraints to enforce financial integrity.

### Schema and connection management

- Manage schema changes exclusively through version-controlled Flyway Community migrations. Use Hibernate for schema validation and disable automatic schema creation and modification.
- Use separate restricted runtime and migration roles. Connect over TLS with certificate and hostname verification. Keep financial data and credentials out of application and SQL logs.
- Start HikariCP with a maximum of five connections, zero minimum idle connections and no periodic keep-alive queries. These are tunable initial defaults.

### Development and deferred infrastructure

Run PostgreSQL in Docker for local development. Use exclusively synthetic financial data for development, testing and competition demonstrations. Never use database branches derived from production for development or testing.

Defer database sharding, read replicas, distributed caching, high-availability infrastructure and horizontal scaling. Defer provider-side connection pooling unless necessary.

## Authentication and authorisation

[Decision 11.4](DECISIONS.md#decision-114--authentication-and-authorisation) is **Approved**. Manage email and password authentication in the Spring Boot application with Spring Security. Serve the frontend and API under the [same HTTPS origin](#hosting-and-deployment).

### Sessions and access control

- Use stateful authentication with Spring Session JDBC and PostgreSQL. Issue securely generated opaque session identifiers in cookies with `Secure`, `HttpOnly` and `SameSite=Lax`. Enable Spring Security CSRF and session fixation protection.
- Enforce the [session limits and logout rules](requirements/user-management.md#sessions-and-financial-access) on the server. Preserve valid sessions across backend restarts without resetting their expiry. Invalidate restored sessions under the [restoration safeguards](requirements/data-management.md#restoration-safeguards).
- Derive identity from the server-side security context. Require verified email and acceptance of the applicable Terms of Service and Privacy Policy for financial access. Enforce the [recent authentication window](requirements/user-management.md#security-and-privacy) for sensitive operations.
- Apply [user isolation](#persistence-and-isolation) to every financial query and referenced resource. Never accept a client-supplied user identifier as proof of ownership. Provide no administrative access to customer financial records.

### Passwords, tokens and throttling

- Use Argon2id through Spring Security’s `PasswordEncoder`. Start with OWASP’s recommended minimum Argon2id parameters and benchmark on the selected host. Enforce the [password policy](requirements/user-management.md#password-policy) locally.
- Generate cryptographically secure random single-use tokens for registration verification, password resets and email changes. Persist only token hashes. Enforce [token lifetimes and invalidation](requirements/user-management.md#verification-and-recovery) and deliver messages through a transactional email API over HTTPS.
- Apply the [configurable account and IP throttling rules](requirements/user-management.md#initial-rate-limits) and [authentication privacy safeguards](PRIVACY.md#authentication-and-session-privacy).

### Deferred authentication technologies

Defer JWT-based authentication, external identity providers, Keycloak, OAuth social login, MFA, passkeys, Redis and complex role and permission hierarchies.

## Hosting and deployment

[Decision 11.5](DECISIONS.md#decision-115--hosting-and-deployment) is **Approved**. Target ₹0 per month for infrastructure under the [hobby-project operating model](PRODUCT.md#initial-operating-model). Run one application instance with [Neon Free managed PostgreSQL](#database-and-data-access). Require demonstrated need and explicit human approval for separate frontend hosting, Kubernetes, paid container registries, Terraform or Ansible.

### Application deployment

- Keep Vue and Spring Boot sources independently organised. Use a multi-stage Docker build with ARM64-compatible images. Package the compiled Vue SPA with Spring Boot so it serves both the SPA and REST API under one HTTPS origin. Keep the deployment portable between OCI and Render.
- Prefer Oracle Cloud Infrastructure (OCI) Always Free. Target an ARM64-compatible Ubuntu LTS VM with 1 OCPU and 4 GB RAM, subject to regional free-tier capacity. Use Docker Compose to manage containers and Caddy as the reverse proxy and HTTPS endpoint on the VM.
- Reuse the intended production infrastructure for [synthetic pre-release validation](IMPLEMENTATION.md#environment-strategy) without permanent staging initially. Require [cleanup](OPERATIONS.md#pre-launch-cleanup) and Phase 3 launch authorisation before accepting real-user data.
- Use GitHub Actions for CI/CD. Deploy from `main` only after all mandatory CI checks pass. Production deployments require [manual project owner authorisation](IMPLEMENTATION.md#production-deployment-workflow). Store secrets securely outside the repository and use [separate restricted database credentials](#schema-and-connection-management) for migrations and runtime access.

### Availability and recovery

OCI may reclaim idle instances and regional capacity may limit replacements. Plan for interruptions. After restarts or outages, [recover eligible missed occurrences](requirements/recurring-transactions.md#0374-execution-and-missed-occurrences) chronologically, including while users are logged out. Preserve original scheduled dates for automatic records and prevent duplicate or partial writes.

Render Free remains a conditional synthetic-deployment fallback under the [M01-T05 strategy](OPERATIONS.md#regional-and-fallback-strategy). Production fallback requires a separate owner decision addressing recurring execution, backups, resource limits and contractual privacy compatibility.

### M01-T05 cloud compatibility

Neon documents PostgreSQL 18 support and direct JDBC connectivity, consistent with the current application. Use a direct endpoint, `sslmode=verify-full` and trusted root certificates. The [application configuration](../server/src/main/resources/application.yml) already specifies full TLS verification, separate runtime and migration logins, five maximum pooled connections, zero minimum idle and no periodic keep-alive. Follow [Neon's TLS guidance](https://neon.com/docs/connect/connect-securely). Managed PostgreSQL grants and TLS behaviour must still be tested with the real provider using synthetic data.

[SQL-created Neon roles](https://neon.com/docs/manage/roles) can be granted restricted permissions without automatic `neon_superuser` membership, unlike Console/API-created roles by default. Establish migration ownership/DDL permissions and runtime object access without administrative grants. Verify negative privilege tests, default grants, certificate/hostname validation and backup/restore permissions. Use the provider's safe restricted-role password procedure and keep credentials out of SQL history and logs. Use a PostgreSQL 18-compatible `pg_dump`/`pg_restore` client on the host with verified TLS. Keep provider AI, direct browser database access and unnecessary services disabled.

**Pending — cloud health verification.** The [application Dockerfile](../server/Dockerfile) probes aggregate Actuator health every ten seconds. Spring Boot's [database health indicator](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html) can open a database connection, preventing Neon suspension and exhausting its monthly compute allowance. Before managed deployment, use a database-independent liveness check for frequent container and public probes, and controlled private database verification. Verify actual idle suspension, cold restarts, catch-up and health semantics in synthetic cloud tests. Keep management endpoints private and preserve operational monitoring. No application or configuration changes are made in M01-T05.

The [M01-T04 evidence](STATUS.md#m01-t04-repository-quality-gates) supports the ARM64 application build on the current Node/Temurin multi-stage image. Both architectures were rebuilt and scanned with zero Critical or High findings on 18 December 2026 (43 Medium and five Low rows each). The [native ARM64 synthetic PostgreSQL build restriction](DECISIONS.md#m01-t04-native-arm64-synthetic-builds) remains until the patched stable BusyBox packages are available. Managed Neon PostgreSQL does not require this local image on the application VM. Revalidate the application scan and applicable dispositions, native host and deployment tools, startup, TLS, memory/CPU, schema and recovery on the actual target before real-user use. The synthetic image evidence does not establish production security or availability.

### Operations and transactional email

- Maintain VM firewall rules, OS security updates, secure TLS configuration and restricted administrative access. Keep financial information and authentication secrets out of infrastructure and application logs, including proxy and URL logs.
- Send transactional email through the Brevo Free HTTPS API. Disable tracking and stored email previews wherever supported. Before deploying to real users, verify how Brevo handles authentication tokens and email content against the [authentication privacy safeguards](PRIVACY.md#authentication-and-session-privacy).

## Data model and financial integrity

[Decision 11.6](DECISIONS.md#decision-116--data-model-and-financial-integrity) is **Approved**. Use a normalised relational PostgreSQL model within the [approved data access architecture](#database-and-data-access). The following entities describe logical responsibilities and relationships. Define physical tables, columns, constraints and indexes in Phase 1.

### Logical entities and authoritative records

| Logical entities | Information and relationships |
| --- | --- |
| `users`, `user_preferences` | Each user owns an individual workspace and its approved preferences. |
| Spring Session tables, `auth_tokens`, `rate_limits` | Persist [server-side sessions](#authentication-and-authorisation), verification and recovery token hashes and minimal expiring throttle state. |
| `accounts` | Store opening balances as account initialisation data, outside transaction history. |
| `categories`, `subcategories` | Preserve the [two-level hierarchy](requirements/categories.md#hierarchy-and-attributes). A subcategory requires a parent and inherits its type. Transactions may use the parent alone. |
| `transactions` | Use one table for Income, Expense, Transfer, Refund and Balance Adjustment. Apply the [transaction rules](requirements/transactions.md#031-transaction-management-and-transaction-types) and links below. |
| `credit_card_statements`, `credit_card_allocations` | Persist user-confirmed statement amounts and due dates and retain allocation decisions under the [billing and allocation rules](requirements/reconciliation.md#0366-credit-card-payment-allocation-and-billing-edge-cases). |
| `budgets`, `budget_periods` | Persist budget scope, limits and historical periods. Enforce [monthly uniqueness](requirements/budgets.md#051-budget-types-limits-and-periods) per workspace for the overall budget and each eligible parent expense category. |
| `recurring_rules`, `recurring_occurrences` | Persist rules and uniquely identified occurrences. Associate each fulfilled occurrence with its recorded transaction. |
| `import_batches`, `import_transaction_links` | Keep only [approved batch metadata](requirements/statement-imports.md#minimal-import-history) and internal links distinguishing newly imported records from matched existing transactions. |
| `categorisation_rules` | Store only explicitly approved rules with validated keywords or phrases and permitted account and category references. |
| `notifications` | Keep approved in-app notifications scoped to the user and prevent duplicates on retry. |
| `deletion_registry` | Retain only internal identifiers, record types and deletion timestamps for [restoration safeguards](requirements/data-management.md#restoration-safeguards). |

Store each transfer as one logical record referencing its source and destination accounts. Link a charge as a separate Expense and a reversal as a reverse Transfer. Link each Refund to its original Expense and derive its category and subcategory from that expense, including after edits. Apply the [reconciliation and dependency rules](requirements/reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases).

Derive account balances, financial position, income and expense totals, budget utilisation, refund statuses, calculated credit card metrics and future recurring projections from authoritative records. Avoid redundant balance and reporting summary tables.

### Data types

- Use UUIDs for application-generated record identifiers. Persist Java enums as strings with database constraints for system-controlled values.
- Use PostgreSQL `NUMERIC(19,2)` and Java `BigDecimal` for persisted money under the [monetary rules](#monetary-representation).
- Map financial dates to `DATE` and `LocalDate`, optional transaction times to `TIME` and `LocalTime`, and system timestamps to `TIMESTAMPTZ` and `Instant`.

### Integrity and concurrent writes

- Use primary keys, foreign keys, unique constraints and check constraints. Include ownership in composite foreign keys to prevent cross-user links and orphaned records. Enforce business rules in Spring services, including category eligibility, budget uniqueness and duplicate recurring execution prevention.
- Within a Spring `@Transactional` operation, acquire a PostgreSQL row-level lock for the workspace before revalidating current state and applying conflicting financial writes atomically. Use the same protocol for manual entry, imports and rollback, refunds, transfers, reconciliation, recurring execution and destructive operations.
- Keep transactions short. Never hold locks while waiting for external services or user input. If concurrent changes require renewed approval, end the transaction and release the lock before asking. Revalidate under the lock on resubmission.

### Deletion and privacy

- Archiving preserves records and their relationships. Use explicit [dependency-aware permanent deletion](requirements/data-management.md#individual-record-deletion). Avoid generic soft deletion, unrestricted cascades and financial audit-history copies.
- On transaction deletion, remove the occurrence link and retain only [permitted occurrence information](requirements/recurring-transactions.md#record-deleted-and-manual-recovery). Preserve the approved rollback exception. Apply [import history and rollback rules](requirements/statement-imports.md#0388-import-history-failure-recovery-and-rollback), including independent history deletion without deleting financial records.
- Never persist original statement files, prohibited identifiers or unsanitised financial information. Apply the [statement import privacy policy](PRIVACY.md#statement-import-privacy) and [deletion registry retention rules](PRIVACY.md#backup-and-retention-privacy).

### Indexing and deferred architecture

Start with PostgreSQL B-tree indexes for user-scoped transaction dates, account and category lookups, transfer destinations, linked transactions, recurring occurrence uniqueness and scheduling, budget scope and monthly uniqueness, import history and foreign-key relationships. Add indexes only for demonstrated query needs.

Defer a double-entry accounting engine, event sourcing, redundant financial summary tables, financial audit-history tables, distributed locking, table partitioning, materialised views and dedicated search infrastructure.

## Financial calculation architecture

[Decision 11.7](DECISIONS.md#decision-117--financial-calculation-architecture) is **Approved**. The Spring Boot API provides authoritative financial results. Java handles validation, business rules, complex calculations, credit card allocations and recurring projections. PostgreSQL aggregates account balances, financial summaries, category totals and period totals on demand. Vue presents results and may calculate temporary on-device previews.

### Monetary representation

- Apply the [approved data types](#data-types). Keep monetary arithmetic exact to two decimal places. Reject inputs exceeding two decimal places or the field range before persistence. Never silently round invalid inputs or use floating-point arithmetic for authoritative monetary calculations.
- Exchange monetary values as decimal strings across API boundaries. When exact client-side arithmetic is needed, use integer paise with JavaScript `BigInt`. Format INR with `Intl.NumberFormat` using Indian grouping without losing precision.
- Evaluate thresholds using exact values. For display only, round percentages to at most two decimal places using `RoundingMode.HALF_UP`. Preserve the existing rules for suppressing percentages and bounding visual indicators.

### Shared calculations and periods

- Derive each [account balance](requirements/accounts.md#013-balance-calculation-and-transfers) from its opening balance and recorded effects through the requested date. Validate account and transaction eligibility before applying direction. For ordinary asset accounts, Income, Refund and incoming Transfer increase the balance. Expense and outgoing Transfer decrease it. Reverse those effects for signed card liabilities. Apply Balance Adjustment in its explicit increase or decrease direction.
- Reuse calculations and filters across Dashboard, Reports, Transaction History, Budgets and exports. Apply [summary rules](requirements/transactions.md#summary-calculations) to the full matching dataset. Count each logical transfer once. Respect financial exclusions, archived history and signed totals. Count direct category and subcategory activity once and deduct refunds on their own dates. Derive refundable and reversible amounts by subtracting linked refunds or reversals from the original amount.
- Use the same eligible expenses less refunds for net expenses and [budget utilisation](requirements/budgets.md#budget-metrics) within each scope. Subtract net expenses from income for net savings and utilisation from the limit for remaining budget. Calculate current net financial position as assets less liabilities independently of activity filters. Count excess card credit once and exclude available credit from assets.
- Use `LocalDate` for financial dates, `Instant` for system timestamps and an injectable Java `Clock` for deterministic tests. Apply the user's [IANA financial timezone](requirements/recurring-transactions.md#financial-timezone) without shifting historical transaction dates. The Indian financial year runs from 1 April through 31 March. Attribute [recurring actuals and projections](requirements/recurring-transactions.md#cross-period-recurring-projections) to saved transaction dates and scheduled occurrence dates respectively.

### Credit card billing

Keep signed account balances separate from statement billing. A dedicated Java component handles [billing cycles, payments and confirmed refund allocations](requirements/reconciliation.md#0366-credit-card-payment-allocation-and-billing-edge-cases). Exclude opening liabilities from automatic statement allocation. Balance adjustments affect the signed balance and leave confirmed dues unchanged. Recompute derived allocations after applicable historical changes, preserve user-confirmed statement values and allocation decisions, and flag discrepancies for review.

### Calculation consistency

- Apply [atomic mutations and the per-user workspace write lock](#integrity-and-concurrent-writes). Recalculate affected historical and current balances after changes. Refetch affected Vue data after successful mutations. Avoid redundant balance tables and balance synchronisation jobs.
- Run each multi-query report or export in a single read-only PostgreSQL `REPEATABLE READ` transaction so every query sees the same snapshot. Verify the [calculation acceptance criteria](requirements/transactions.md#calculation-acceptance-criteria) with synthetic records.
- Defer persistent calculation caches, redundant financial summary tables, materialised views, background recalculation queues, Redis and separate financial calculation services.

## Recurring transaction execution

[Decision 11.9](DECISIONS.md#decision-119--recurring-transaction-execution) is **Approved**. Use Spring’s native `@Scheduled` mechanism in the single Spring Boot instance on OCI Always Free. Run a configurable hourly cycle independently of user sessions. PostgreSQL is the authoritative source of execution state.

### Scheduling and recovery

- At application startup and during each scheduled cycle, recover missed work from persisted state after restarts, VM reclamation or database interruptions. Process eligible occurrences chronologically using each user's financial timezone and the [calendar anchors, intervals and limits](requirements/recurring-transactions.md#0373-frequency-and-scheduling-rules). Preserve original scheduled dates for automatic records.
- Prevent overlapping runs, including startup recovery. Process bounded batches, isolate failures by occurrence and continue with unrelated rules and users. Retry temporary failures automatically. Apply the [confirmation, failure and pause rules](requirements/recurring-transactions.md#0374-execution-and-missed-occurrences) before recording.
- Consolidate compatible tasks and avoid unnecessary queries to minimise Neon wake-ups. Monitor actual compute consumption and avoid artificial keep-alive traffic to bypass provider inactivity policies. Render Free remains a [conditional fallback](#availability-and-recovery) pending independent scheduled execution and resolution of resource and privacy limitations.

### Atomic execution and duplicate prevention

1. For each occurrence, start a separate atomic operation. Acquire the [per-user workspace write lock](#integrity-and-concurrent-writes) before revalidating eligibility, existing fulfilment and duplicate risks. Reuse the financial validation and transaction creation services.
2. Enforce a unique constraint on the recurring rule ID and scheduled occurrence date. Allow at most one financial transaction to fulfil an occurrence across automatic execution, manual confirmation and [import matching](requirements/statement-imports.md#0386-transfer-refund-and-recurring-transaction-matching).
3. Commit any transaction creation, occurrence changes, schedule advancement and applicable notifications together. On retry, check persisted state to avoid repeating financial effects, advancing twice or duplicating notifications. Preserve [deletion and import rollback safeguards](requirements/recurring-transactions.md#record-deleted-and-manual-recovery).

### Shared scheduled work

- [Renew eligible monthly budgets](requirements/budgets.md#budget-lifecycle) and recover missing periods. Calculate utilisation on demand.
- Generate [recurring reminders and notifications](requirements/recurring-transactions.md#0376-notifications-and-recurring-transaction-overview) and [credit card payment reminders](requirements/accounts.md#015-credit-card-billing) in-app only. Respect preferences and reminder periods, deduplicate across retries and recovery, and keep financial details inside the authenticated application. Budget warnings remain contextual with no background notifications.
- Clean up expired authentication records according to retention requirements. Override Spring Session JDBC’s default frequent cleanup schedule to reduce database wake-ups while preserving [server-side expiry and revocation](requirements/user-management.md#sessions-and-financial-access).

Defer Quartz Scheduler, ShedLock, Redis, distributed job execution, message queues, external cloud schedulers and exact-time recurring execution.

## Security and privacy enforcement

[Decision 11.10](DECISIONS.md#decision-1110--security-and-privacy-enforcement) is **Approved**. Apply defence in depth across the existing stack, targeting ₹0 in additional security infrastructure costs under the [initial operating model](PRODUCT.md#initial-operating-model). Preserve financial integrity, data minimisation and all [privacy policies](PRIVACY.md).

### API and browser controls

- Deny access by default. Explicitly allow only necessary public endpoints and static resources. Retain same-origin requests, [session authentication and CSRF protection](#sessions-and-access-control). Restrict OpenAPI documentation and management endpoints in real-user environments.
- Use explicit request and response DTOs. Never expose persistence entities. Allow only authorised field changes, limit request sizes and validate inputs and ownership on the server. Return safe errors without financial values, credentials, SQL statements or stack traces.
- Enforce HTTP Strict Transport Security, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` and a restrictive Permissions-Policy disabling camera, microphone and geolocation. Send `Cache-Control: no-store` on authenticated responses and retain `Secure`, `HttpOnly`, `SameSite=Lax` session cookies.
- Use a restrictive Content Security Policy (CSP) with `frame-ancestors 'none'`. Prohibit unsafe JavaScript evaluation and arbitrary HTML rendering. Permit only required Web Worker and document-processing capabilities. Validate the final policy against Vue, Bootstrap, PDF.js and other approved dependencies. Apply [history restoration and offline safeguards](PRIVACY.md#browser-privacy).

### Database and secrets

- Keep database access server-side. Use parameterised SQL, application ownership checks and [composite ownership foreign keys](#integrity-and-concurrent-writes) to prevent cross-user relationships. Require TLS with certificate and hostname verification. Keep migration and runtime roles separate and restricted. Never grant the runtime role superuser privileges.
- Use Neon-managed encryption at rest. Authorisation remains mandatory because provider-managed encryption cannot protect against every privileged compromise.
- Store runtime secrets in restricted server configuration, authorised deployment credentials in GitHub Actions secrets and local development credentials in Git-ignored configuration. Protect SSH keys and restrict their use. Keep backup encryption keys in separate protected storage under Decision 11.11.
- Never embed secrets in source code, frontend builds, container images, documentation or logs. Rotate compromised credentials and revoke unused ones. Follow the [AI-agent access restrictions](../AGENTS.md#ai-agent-access).

#### Local Compose credential references

Use an explicit, value-free `environment` mapping for the two PostgreSQL role passwords, as verified in [M01-T03 PR #31](https://github.com/delhiganeshv/finventory/pull/31). Compose resolves these keys from the local project environment, including the Git-ignored project `.env`. Keep the bootstrap password in its separate file mount on PostgreSQL. [Compose container specification](https://docs.docker.com/reference/compose-file/container-spec/#environment)

```yaml
environment:
  FINVENTORY_DB_RUNTIME_PASSWORD:
  FINVENTORY_DB_MIGRATION_PASSWORD:
```

The explicit keys deliver the two role values to PostgreSQL bootstrap and the application without forwarding unrelated `.env` entries. On fresh volumes, [the bootstrap SQL](../local/postgres/init-roles.sql) rejects missing, empty or reused credentials before creating roles. Runtime and Flyway use their separate [Spring datasource properties](../server/src/main/resources/application.yml). Verify with synthetic values and use `docker compose config --quiet` to avoid showing the resolved credentials.

GitGuardian reported **Generic Password** on the password fields when their YAML values used Compose's required-value expression `${VAR:?message}`. In both cases `VAR` was the same name as the YAML key. The checked-in message texts and recovery evidence were:

| Task | Exact message texts | Correction and check evidence |
| --- | --- | --- |
| M01-T02 | `Set a synthetic runtime password in .env` and `Set a synthetic migration password in .env` | The message-bearing commit `73199d0` and the bare required-value follow-up `71a333be` both failed. The follow-up still included the earlier commit, so a standalone detection of `${VAR:?}` was not established. The historical correction used `env_file` with PostgreSQL-side validation and passed on `38449af`. Local recovery ref `refs/finventory-evidence/pr30-before-credential-correction`. [PR #30](https://github.com/delhiganeshv/finventory/pull/30) |
| M01-T03 | `Set a local runtime password in .env` and `Set a local migration password in .env` | The two keys appeared in both `postgres` and `app` at `5cc5df2`. The value-free correction at `dc016c7` still failed while the earlier commit remained in the PR. The corrected candidate `ef226a6` passed. Local recovery ref `refs/finventory-evidence/pr31-before-credential-correction`. [PR #31 GitGuardian evidence](https://github.com/delhiganeshv/finventory/pull/31#issuecomment-7774407991) |

These are observations from the two PRs. A scanner alert still requires inspection of the exact source and affected commit before classification.

### Infrastructure and repository safeguards

- Apply OCI network restrictions and host firewall rules. Expose only necessary HTTP and HTTPS application ports. Keep Spring Boot ports internal. Never publicly expose Docker management interfaces, database administration services or management endpoints.
- Restrict SSH to authorised sources with key-based authentication. Disable root SSH login and password-based SSH authentication. Require MFA for cloud administrators. Apply automatic Ubuntu security updates and run the application container as a non-root user with minimum privileges.
- Apply the [operational logging allowlist and retention rules](PRIVACY.md#operational-logging) across all layers.
- Use GitHub Dependabot, GitHub CodeQL for Java and JavaScript/TypeScript, GitHub Secret Scanning, GitHub Push Protection, GitHub Dependency Review and Trivy for container vulnerability scanning. Validate security-related dependency updates with automated tests before deployment.
- Pin third-party GitHub Actions to reviewed commit SHAs. Restrict workflow permissions and prevent untrusted pull requests from accessing deployment secrets.

#### Proposed local pre-push scanning

**Proposed** — Pilot ggshield in a single owner-controlled checkout against approved repository changes. The pre-push hook scans commits about to be pushed through the GitGuardian API and normally skips pushes above its documented 50-commit default. The hook supplements the existing remote checks. A human can authenticate to a GitGuardian workspace with `ggshield auth login` or provision a personal access token with the `scan` scope. Keep the token outside the repository and away from AI agents. Scan only approved source code and synthetic fixtures. The SaaS scan API receives submitted content and logs detections and request metadata. [Pre-push hook](https://docs.gitguardian.com/internal-repositories-monitoring/integrations/git_hooks/pre_push) · [Authentication](https://docs.gitguardian.com/api-docs/authentication) · [API data handling](https://docs.gitguardian.com/api-docs/usage-and-quotas#what-the-scan-api-stores)

GitGuardian's Free plan advertises 10,000 API scan requests per workspace per rolling month, shared across tokens, with a personal token rate limit of 50 requests per minute. The proposed pilot fits the ₹0 target within those limits. If approved, compare the historical interpolation and the value-free mapping in separate synthetic commits and confirm the hook reports a vendor-provided test secret. Installation, authentication and a live scan are pending owner approval for the pilot. Establish CI integration only in M01-T04 under the [bootstrap quality gates](IMPLEMENTATION.md#bootstrap-quality-gates). [Pricing](https://www.gitguardian.com/pricing) · [API quotas](https://docs.gitguardian.com/api-docs/usage-and-quotas#quotas)

### Essential security release checks

Use relevant OWASP ASVS controls as a verification reference without requiring formal certification. Use exclusively synthetic financial records and statements. **Block real-user releases while any critical or high-severity security finding remains unresolved.**

- Verify cross-user isolation for reads, writes, linked resources and exports. Check rejection of unauthorised field changes and protection against SQL injection, XSS and CSRF.
- Verify authentication rate limits, generic responses that prevent account enumeration, session expiry and revocation, including [browser history restoration](requirements/ui-ux.md#pwa-acceptance-criteria).
- Verify [malicious file handling](requirements/statement-imports.md#acceptance-criteria) and rejection of [sanitisation bypass attempts](PRIVACY.md#acceptance-criteria) without partial persistence.
- Check for financial data leakage through logs, browser storage, caches and exports. Verify that exports contain only authorised data. Check source, builds, images, workflows and logs for exposed credentials. Review dependency and container vulnerability findings.

Defer PostgreSQL Row-Level Security, application-level field encryption, HashiCorp Vault, a dedicated WAF, SIEM and external security monitoring platforms.

## Export, deletion, backup and recovery

[Decision 11.11](DECISIONS.md#decision-1111--export-deletion-backup-and-recovery) is **Approved**. Target ₹0 in additional monthly infrastructure costs under the [initial operating model](PRODUCT.md#initial-operating-model). Neon native recovery is supplementary. The independent backup design below addresses the gap in Decision 11.3.

### Authenticated exports

Generate UTF-8 CSVs with Apache Commons CSV and assemble complete ZIP downloads with Java `ZipOutputStream` in bounded temporary memory. Use one read-only PostgreSQL `REPEATABLE READ` snapshot per export. Reuse financial calculations, filters and authorisation checks. Preserve precision and internal relationships, prevent CSV formula injection and enforce the [export exclusions](PRIVACY.md#data-export-privacy). Require recent authentication and deliver directly in the authenticated HTTPS response. Never persist exports, publish download links or deliver by email.

### Durable deletion workflow

PostgreSQL and OCI Object Storage do not share an ordinary atomic transaction. Use a durable, retryable workflow for [permanent deletions](requirements/data-management.md#072-data-deletion). Keep database transactions short and release workspace locks before external requests.

1. Under the [workspace write lock](#integrity-and-concurrent-writes), revalidate authorisation, confirmation, eligibility and applicable dependencies. For whole-account deletion require recent authentication, entry of `DELETE` and explicit confirmation. Durably record acceptance and freeze affected workspace operations. Mark a closing workspace as undergoing deletion, block financial access and writes and stop recurring processing.
2. Write and verify the required entries in a separate private OCI Object Storage bucket before destructive changes. This encrypted, access-restricted [deletion registry](PRIVACY.md#backup-and-retention-privacy) must survive PostgreSQL restoration and VM loss. Include applicable deleted associations and occurrence deletion markers using only approved metadata.
3. Reacquire the lock and check pending state before applying the deletion. Prevent concurrent or retried writes from recreating deleted data. For account deletion, permanently remove the entire workspace and authentication account and invalidate all sessions. Use no recycle bin, financial revision history or generic soft deletion.
4. Resume interrupted accepted operations safely. Keep partially deleted workspaces inaccessible. Report success only after verifying active-system removal and completion of all required steps. Backup expiry is separate.

### Daily encrypted backups

- Schedule an Ubuntu systemd timer independently of Spring Boot. Stream compressed PostgreSQL `pg_dump` custom-format output through the open-source `age` utility for public-key encryption before upload. Avoid plaintext backup files on the VM.
- Keep the public encryption key on the backup host, the private decryption key in protected offline storage and a recovery copy under separate protection. Transfer backups over HTTPS to a private OCI Object Storage bucket with OCI-managed encryption in addition to client-side encryption. Separate write and restore permissions wherever practical.
- Apply the [retention and monitoring policy](requirements/data-management.md#backup-policy). A systemd timer cannot run while the VM is unavailable or reclaimed. The 24-hour recovery point and recovery time objectives are best-effort targets subject to measurement, with no guaranteed service level.

### Controlled restoration

1. Disable application access and suspend scheduled processing.
2. Retrieve and verify the encrypted backup.
3. Decrypt and restore PostgreSQL with `pg_restore`.
4. Verify the independent deletion registry for completeness and integrity.
5. Reapply permanent deletions, remove affected associations and enforce occurrence deletion markers.
6. Invalidate restored sessions and outstanding authentication tokens.
7. Validate financial integrity, recalculated balances, user isolation and recurring occurrence relationships.
8. Resume eligible scheduled processing with [duplicate protection](#atomic-execution-and-duplicate-prevention).
9. Reopen access only after all safeguards pass. Fail closed if registry completeness, restoration integrity or user isolation cannot be verified. Never recover intentionally deleted records or accounts for use.

### Recovery release prerequisites

Before introducing real users, resolve and successfully verify the following with exclusively synthetic financial data. Design approval alone establishes no operational compliance.

- Exact CSV schemas, filenames and export memory limits, and the permitted recurring occurrence fields retained after deletion.
- Cross-service deletion failure recovery and independent registry completeness checks.
- Independent detection of missed backups during VM outages, provider-controlled retention and privacy compatibility.
- Encryption key recovery procedures and measured backup and restoration performance against the [recovery acceptance criteria](requirements/data-management.md#essential-acceptance-criteria-for-backup-and-restoration).

Defer dedicated backup platforms, continuous point-in-time recovery infrastructure, multi-region disaster recovery and user-managed workspace restoration. Persistent export storage remains prohibited.

## Testing and development workflows

[Decision 11.12](DECISIONS.md#decision-1112--testing-and-development-workflows) is **Approved**. Follow the [Codex workflow](../AGENTS.md#codex-implementation-workflow) and keep test infrastructure proportional to the [initial operating model](PRODUCT.md#initial-operating-model).

### Development environment

Use Eclipse Temurin Java 25 LTS and the Maven Wrapper with pinned Maven dependency versions. Use Node.js LTS and npm with a committed lockfile. Run local PostgreSQL in Docker with Docker Compose. Run Vue/Vite and Spring Boot as independent development processes, using the Vite API proxy to preserve same-origin browser behaviour.

### Risk-based testing

Use the [feature acceptance criteria](REQUIREMENTS.md#feature-requirements) to select tests. Generate JaCoCo and Vitest V8 coverage reports to identify gaps without arbitrary mandatory coverage percentages.

| Area | Tools and priorities |
| --- | --- |
| Backend | Use JUnit Jupiter and Mockito for financial calculations, monetary precision, transfers, refunds, credit card allocations and recurring execution, recovery and duplicate prevention. |
| API and persistence | Use Spring MockMvc and Spring Security Test for authentication, session management and cross-user isolation. Use Testcontainers with real PostgreSQL for database integration, including constraints, concurrent financial mutations and queries. Never substitute H2 for PostgreSQL-specific tests. |
| Frontend and imports | Use Vitest and Vue Test Utils for component behaviour, statement parsing, sanitisation and malicious inputs. |
| User journeys | Use Playwright for critical workflows, including financial exports and permanent deletion. Verify backup and disaster recovery through [full synthetic restoration exercises](requirements/data-management.md#essential-acceptance-criteria-for-backup-and-restoration). |

Keep deterministic synthetic fixtures under version control. Share [sanitisation fixtures](PRIVACY.md#acceptance-criteria) between TypeScript and Java. Include synthetic CSV, XLSX, PDF and malformed statements. Use injectable clocks and deterministic identifiers where needed. Mock external email and storage services in routine tests. Exclude all production-derived data, including anonymised records.

### Browser and accessibility verification

Run Chromium desktop and mobile viewport checks on application pull requests. Include Firefox and WebKit in release validation and verify on physical Android and iOS devices where available. Use axe-core with `@axe-core/playwright` for automated accessibility checks. Manually verify keyboard navigation, screen reader behaviour, responsive layouts and PWA installation against the [approved design](../DESIGN.md#pending-verification) and [PWA requirements](requirements/ui-ux.md#pwa-acceptance-criteria).

### Mandatory CI checks

Use standard GitHub-hosted Linux runners in GitHub Actions. Select work by changed paths within workflows that report all required branch-protection checks. Ensure each required check reaches a conclusion even when its associated work does not apply.

- Validate documentation and relevant links.
- Compile the backend and run unit and integration tests. Validate [Flyway migrations](IMPLEMENTATION.md#database-migration-sequencing) on fresh databases and relevant schema upgrades.
- Run ESLint with typescript-eslint, check TypeScript and Vue templates with `vue-tsc --noEmit`, run Vitest with Vue Test Utils for component tests and build the frontend for production.
- Run critical Playwright journeys and applicable browser and accessibility checks.
- Apply the [Decision 11.10 security scans and workflow safeguards](#infrastructure-and-repository-safeguards). Build Docker images and scan them with Trivy.

Cache dependencies, cancel superseded runs and initially retain synthetic test artifacts for seven days. Deploy only from `main` after all mandatory checks pass. Require [project owner approval](IMPLEMENTATION.md#quality-gates) for production deployment. Enforce the [security release gates](#essential-security-release-checks) and [recovery prerequisites](#recovery-release-prerequisites).

M01-T04 uses Ubuntu 24.04 hosted runners, lockfile-keyed npm downloads and Maven dependency caching. The Compose job generates disposable database credentials on its runner, validates Compose in quiet mode and leaves the credentials out of logs, caches and artifacts. It checks the non-root application, restricted management endpoint and restart, then runs Chromium and axe on the packaged application.

Compose and Testcontainers build PostgreSQL from the same [synthetic-only Dockerfile](../local/postgres/Dockerfile). It keeps the official PostgreSQL 18.7 Alpine base and entrypoint, rebuilds upstream gosu 1.20 with Go 1.27.5 and applies the Alpine BusyBox updates. The application Dockerfile applies compatible Noble updates for `dpkg` and `perl-base` alongside the existing shadow package updates. The [image remediation approval](DECISIONS.md#m01-t04-synthetic-postgresql-image-remediation) does not extend the earlier glibc disposition.

The BusyBox packages must be at least `1.38.0-r13`. The [approved AMD64 synthetic baseline](DECISIONS.md#m01-t04-native-arm64-synthetic-builds) prevents native ARM64 PostgreSQL builds until the patched packages are published for that platform.

For the current synthetic application images, assess each unfiltered finding against the workload. The Java application and fixed Bash health command have no user-callable shell, Perl, package-management, archive extraction or native TLS operations. Native JRE library linkage and service availability were inspected on the rebuilt AMD64 and ARM64 images. The package findings in these groups have no affected operation in the current synthetic workload.

| Component | Current finding disposition |
| --- | --- |
| Dash, shadow, gpgv and Perl | The application starts Java directly as UID 10001. The health command invokes Bash with a fixed command. The affected shell expansion, user management, package verification, Perl filesystem and module loading code has no caller in the workload. |
| libexpat | No caller-supplied XML or native Expat operation is present. |
| GCC runtime libraries | No application invocation of the affected C++ parallel algorithms, bitset, numeric conversion or stream APIs. |
| OpenSSL and GnuTLS | The browser and database connections in the packaged synthetic stack use HTTP and non-TLS JDBC. The affected native TLS, certificate, cryptographic and encoding operations are absent. |
| systemd and udev | The daemon, journal daemon and GPT generator are absent. |
| glibc | The [M01-T04 synthetic CI risk acceptance](DECISIONS.md#m01-t04-synthetic-ci-glibc-disposition) and the [M01-T06 synthetic glibc residual risk acceptances](DECISIONS.md#m01-t06-synthetic-glibc-residual-risks) apply to their respective advisories and documented synthetic scopes. |
| PostgreSQL gosu Go module | The remaining Low CVE-2026-39824 affects the Windows implementation. The rebuilt binary is Linux-only. |

Reassess these operation-specific dispositions on workload, image or package changes. The supplementary ARM64 PostgreSQL BusyBox findings are unresolved and the image build now enforces the minimum patched package versions.

Dependency Review checks pull request changes and CodeQL analyzes Java and JavaScript/TypeScript on every CI run so merge protection can evaluate the result for the candidate. Only the CodeQL job receives security-event write permission. The production npm audit must succeed. The full npm audit keeps the existing development findings visible and checks the exact approved versions and advisories. Trivy retains full vulnerability reports for the application and PostgreSQL images and fails on High or Critical findings. Findings at other severities still require review. Earlier image dispositions must be reassessed against the tested digests and workload. The full npm and Trivy reports have seven-day artifact retention.

Defer dedicated staging infrastructure, external testing platforms, mandatory mutation testing, complex visual regression infrastructure and paid coverage services.

## Operational costs, monitoring and maintenance

[Decision 11.13](DECISIONS.md#decision-1113--operational-costs-monitoring-and-maintenance) is **Approved**. Retain the [single-instance deployment](#application-deployment) and follow the [operations reference](OPERATIONS.md) for free-tier allowances, quota thresholds, paid infrastructure approval, maintenance and incident recovery.

- Use Spring Boot Actuator privately for application health and Docker health checks for containers. Use OCI Monitoring for infrastructure metrics and OCI synthetic monitoring for availability. Probe only a minimal public status without exposing management endpoints or unnecessarily waking Neon.
- Track database consumption in Neon Console. Use Healthchecks.io Free for [independent job monitoring](OPERATIONS.md#independent-job-monitoring) and OCI Notifications for applicable alerts. Send alerts only to the authorised project owner. Retain the [GitHub security tools](#infrastructure-and-repository-safeguards) for dependency and code checks.
- Defer Prometheus, Grafana, Sentry, ELK, distributed tracing, dedicated monitoring servers, automated scaling and enterprise observability infrastructure.

## Pending decisions

See the [Decision 03 technical design topics](REQUIREMENTS.md#deferred-decision-03-technical-design) for shared design questions and links to feature-specific work.

- OCI home region, corresponding Neon database region and actual Always Free capacity.
- Application domain, HTTPS configuration, final cookie settings within the approved safeguards, email sending domain and associated costs.
- Exact Ubuntu LTS and compatible container image versions, detailed deployment automation and infrastructure configuration.
- Provider privacy terms and applicable data-processing requirements. Resolve these before introducing real users.
- Detailed rate-limit implementation.
- Actual operating costs, supported platform details and exact compatible stable dependency versions.
- Retry backoff, bounded batch sizes, authentication cleanup frequency, Render fallback scheduling and validation of scheduling performance and actual Neon compute consumption.
- [Exact occurrence fields retained after deletion](requirements/recurring-transactions.md#deferred-decision-03-product-refinements).
- Detailed same-day credit card allocation ordering remains pending implementation planning. Preserve the [open refund allocation questions](requirements/reconciliation.md#deferred-decision-03-product-refinements).
- Detailed data flows and any storage or synchronisation model within the approved processing boundaries.
- Exact sanitisation patterns and detection algorithms, measurable accuracy criteria and [remaining parser compatibility and benchmarking work](requirements/statement-imports.md#deferred-decision-03-technical-design).
- [Export, deletion and recovery release prerequisites](#recovery-release-prerequisites).
- Final CSP configuration, provider-controlled logging and retention, and applicable data protection obligations.
- Validate Codex cloud Docker and Testcontainers compatibility, physical device availability and GitHub Actions artifact storage consumption. Detailed CI workflow configuration and exact compatible dependency versions remain open.
- Verify [provider allowances](OPERATIONS.md#free-tier-planning-reference), monitoring privacy, probe behaviour, measured backup transfer and independent alert delivery. Test the [recovery runbooks](OPERATIONS.md#recovery-runbooks) using synthetic data.
