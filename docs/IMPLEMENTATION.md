# Phase 1 implementation plan

This is the authoritative plan for the sequence, dependencies and milestone completion rules approved in [Decision 12.1](DECISIONS.md#decision-121--implementation-sequence-and-milestone-structure). Phase 0 remains documentation-only. Start M01 only after the project owner explicitly closes Phase 0 and approves development.

## Delivery approach

Follow dependencies and measure progress by completed milestones without fixed calendar deadlines. Split each milestone into small, focused tasks and pull requests. Deliver each increment end to end across the database, backend, frontend and automated tests as applicable. Introduce version-controlled [Flyway migrations](ARCHITECTURE.md#database-and-data-access) alongside the features that need them.

- From M01, run [automated tests and CI checks](ARCHITECTURE.md#testing-and-development-workflows) continuously and collect [competition evidence](../AGENTS.md#competition-evidence) outside the public repository. Use exclusively synthetic financial data throughout development, testing and evidence collection.
- Apply [security controls](ARCHITECTURE.md#security-and-privacy-enforcement) and [privacy policies](PRIVACY.md) from the first increment. Enforce ownership, workspace isolation and [deletion rules](requirements/data-management.md#individual-record-deletion) as each feature is introduced, including the [durable deletion workflow](ARCHITECTURE.md#durable-deletion-workflow) where applicable.
- Validate [infrastructure feasibility](OPERATIONS.md#free-tier-planning-reference) early in Phase 1. Check capacity, costs and recovery assumptions. Provision services when a dependency requires them, even before M11. Obtain explicit human approval for paid services or scaling.

## Milestones

The [roadmap](ROADMAP.md#phase-1-delivery-groups) groups the milestones by outcome. The [feature modules](REQUIREMENTS.md#feature-requirements) define detailed behaviour and acceptance criteria.

| ID | Milestone | Dependencies and integration |
| --- | --- | --- |
| M01 | Repository initialisation, development environment and CI | Establish the [development environment](ARCHITECTURE.md#development-environment) and CI so each subsequent increment can be built and tested. |
| M02 | Design system, application shell, navigation and PWA foundations | Implement the [approved navigation](../DESIGN.md#approved-screen-inventory-and-navigation-plan) and Dashboard shell. Apply [PWA caching restrictions](ARCHITECTURE.md#installation-caching-and-session-privacy) from the outset. |
| M03 | Authentication, onboarding, user preferences and workspace isolation | Introduce the minimum account, category and subcategory schemas needed to provision the default Cash account, categories and preferences atomically after verification. Test [safe retries and workspace isolation](requirements/user-management.md#provisioning-integrity). |
| M04 | Financial accounts, categories and subcategories | Extend the M03 defaults with [account](requirements/accounts.md) and [category](requirements/categories.md) management and lifecycle rules. |
| M05 | Core transactions, history, search and financial calculations | Use M04 accounts and categories for [manual entry and history](requirements/transactions.md). Start integrating [authoritative financial results](ARCHITECTURE.md#financial-calculation-architecture) into the Dashboard. |
| M06 | Transfers, refunds, reconciliation and credit card billing | Extend M05 calculations and Dashboard totals with [linked transaction and billing rules](requirements/reconciliation.md). Verify recalculation after edits and deletions. |
| M07 | Recurring transactions and scheduled processing | Reuse transaction validation and calculations for [scheduled execution and recovery](ARCHITECTURE.md#recurring-transaction-execution). Check duplicate prevention and distinguish actual from expected amounts. |
| M08 | Budgets, dashboard and financial reports | Complete the Dashboard and integrate [budget utilisation](requirements/budgets.md) and [reports](requirements/dashboard-reporting.md) with the preceding calculations and transaction drill-downs. |
| M09 | Statement imports, duplicate detection and rollback | Match against established manual, linked and recurring records on device. Submit only explicitly approved, sanitised records for server revalidation. Verify [rollback](requirements/statement-imports.md#0388-import-history-failure-recovery-and-rollback) and recalculation across features. |
| M10 | Settings, complete data export and permanent deletion | Complete [Settings](requirements/user-management.md#063-user-settings) and integrate [exports and permanent user account deletion](requirements/data-management.md) across the workspace, including import history. |
| M11 | Infrastructure, encrypted backups, recovery and monitoring | Complete the [operational setup](OPERATIONS.md). Exercise encrypted backup, restoration, deletion replay, isolation checks and monitoring with synthetic data. |
| M12 | Application integration and Phase 1 completion | Verify integrated journeys and financial integrity across features. Apply the Phase 1 completion criteria once approved under Decision 12.6. [Phase 2 release validation](ROADMAP.md#development-and-release-verification) remains separate. |

## Repository structure

[Decision 12.2](DECISIONS.md#decision-122--repository-structure-application-initialisation-and-database-migration-sequencing) defines the intended Phase 1 layout. Create directories and configuration files only when needed. Keep the root npm configuration limited to cross-application testing and convenience scripts.

```text
finventory/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── client.yml
│   │   ├── server.yml
│   │   ├── e2e.yml
│   │   └── release.yml
│   ├── ISSUE_TEMPLATE/
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── CODEOWNERS
│   └── dependabot.yml
├── client/
├── server/
├── infra/
│   ├── caddy/Caddyfile
│   ├── compose.prod.yml
│   └── env/.env.example
├── scripts/
├── tests/
│   ├── e2e/
│   │   ├── specs/
│   │   ├── pages/
│   │   ├── support/
│   │   └── playwright.config.js
│   └── fixtures/
│       ├── data/
│       └── files/
├── docs/
├── compose.yml
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
├── .editorconfig
├── AGENTS.md
├── DESIGN.md
└── README.md
```

### Client organisation

Group Vue files by technical responsibility. Add functional subdirectories only within layers as needed. Centralise HTTP communication, session handling and reusable logic. Follow the [frontend architecture](ARCHITECTURE.md#frontend-and-pwa-architecture) for JavaScript, Vue reactivity and composables without Pinia, Bootstrap SCSS and approved design tokens. Process statements on device. The server remains authoritative for financial calculations and business validation.

```text
client/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── composables/
│   ├── views/
│   ├── layouts/
│   ├── router/
│   ├── services/
│   ├── styles/
│   ├── constants/
│   ├── utils/
│   ├── workers/
│   ├── App.vue
│   └── main.js
├── tests/
│   ├── unit/
│   └── setup.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vitest.config.js
├── eslint.config.js
└── Dockerfile
```

### Server organisation

Use a layered Spring Boot monolith in one Maven module. Follow the [controller, service and repository boundaries](ARCHITECTURE.md#api-and-database-boundaries). Mirror the applicable packages in tests. The tree uses `<base-package>` as a placeholder.

```text
server/
├── src/
│   ├── main/
│   │   ├── java/<base-package>/
│   │   │   ├── FinventoryApplication.java
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── repository/
│   │   │   ├── model/
│   │   │   │   ├── entity/
│   │   │   │   └── enums/
│   │   │   ├── dto/
│   │   │   │   ├── request/
│   │   │   │   └── response/
│   │   │   ├── mapper/
│   │   │   ├── security/
│   │   │   ├── validation/
│   │   │   ├── scheduler/
│   │   │   ├── exception/
│   │   │   └── util/
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       ├── application-prod.yml
│   │       └── db/migration/
│   └── test/
│       ├── java/<base-package>/
│       └── resources/application-test.yml
├── .mvn/
├── mvnw
├── mvnw.cmd
├── pom.xml
└── Dockerfile
```

## M01 application initialisation

After development approval, establish the [development environment](ARCHITECTURE.md#development-environment) in M01.

1. Initialise Vue 3 with Vite, JavaScript, Vue Router, Bootstrap and SCSS. Initialise Spring Boot with Java 25 LTS and the Maven Wrapper.
2. Configure local PostgreSQL with Docker Compose, Flyway and Hibernate schema validation.
3. Set up ESLint, JUnit, Testcontainers, Vitest, Playwright and GitHub Actions for continuous checks.

Verify dependency compatibility and security patches, pin supported runtime versions and commit dependency lockfiles. Install feature-specific dependencies only when needed.

### Development and deployment

- **Local development.** Run Vite and Spring Boot natively with PostgreSQL in Docker.
- **Containerised development.** Run the full application stack through Docker Compose.
- **Production.** Follow the [approved deployment](ARCHITECTURE.md#application-deployment). Caddy proxies HTTPS requests to Spring Boot, which serves the compiled Vue application and API and connects to Neon PostgreSQL. Defer dedicated staging infrastructure.

Keep real credentials outside Git and inaccessible to AI agents. Use exclusively synthetic financial data in development and testing.

### GitHub Actions

Use `ci.yml` for central orchestration, `client.yml` and `server.yml` for their respective checks, `e2e.yml` for end-to-end checks and `release.yml` for release automation. Reuse workflows where practical. Filter work by path within workflows so every [required branch-protection check](ARCHITECTURE.md#mandatory-ci-checks) reaches a conclusion.

## Database migration sequencing

| Milestone | Migration scope |
|---|---|
| M01 | Flyway configuration and validation |
| M02 | No financial schema changes |
| M03 | Users, preferences, sessions, authentication tokens, rate limits and minimum onboarding account/category structures |
| M04 | Complete accounts, categories and subcategories |
| M05 | Core transactions and constraints |
| M06 | Linked transaction relationships, credit card statements and allocations |
| M07 | Recurring rules, occurrences and notifications |
| M08 | Budgets and budget periods |
| M09 | Import batches, transaction links and categorisation rules |
| M10 | Remaining data management and deletion registry requirements |
| M11–M12 | Necessary operational and integration corrections |

Introduce deletion registry structures and financial integrity safeguards earlier whenever a dependency requires them. Define physical schemas, columns, indexes and exact migration versions during Phase 1.

- Use sequential, descriptively named Flyway migrations in `server/src/main/resources/db/migration/`. Never edit a merged migration. Apply corrections in subsequent migrations.
- Keep separate restricted migration and runtime database roles. Enable Hibernate schema validation and disable automatic schema creation and modification under the [database controls](ARCHITECTURE.md#schema-and-connection-management).
- Test fresh database creation and relevant schema upgrades. Keep synthetic fixtures separate from production migrations.

## Open requirements and approvals

Keep all [pending requirements and designs](REQUIREMENTS.md#pending-requirements-and-designs) and [technical validation](ARCHITECTURE.md#pending-decisions) at their documented resolution stages. Obtain human approval before implementing affected deferred behaviour. In particular, account for these dependencies during planning.

- M04 and M09 share open questions on [categorisation rule dependencies](REQUIREMENTS.md#deferred-decision-03-product-refinements).
- M06 depends on [refund allocation after changes](requirements/reconciliation.md#deferred-decision-03-product-refinements) and same-day credit card allocation ordering.
- M07 depends on [which occurrence fields may remain after deletion](requirements/recurring-transactions.md#deferred-decision-03-product-refinements).
- M09 also depends on [recurring associations and concurrent imports](REQUIREMENTS.md#deferred-decision-03-product-refinements), as well as [initial statement compatibility and transfer charges during rollback](requirements/statement-imports.md#deferred-decision-03-product-refinements).

[Decisions 12.3–12.6](DECISIONS.md#remaining-decision-12-discussions) are pending. Milestone placement grants no additional approval.

## Milestone completion

Mark a milestone complete only when all applicable conditions are met.

- The increment satisfies approved requirements and acceptance criteria, including financial integrity.
- Required migrations are applied and verified, and the UI is integrated with the backend and data model.
- Automated tests and [mandatory CI checks](ARCHITECTURE.md#mandatory-ci-checks) pass. Security, privacy and accessibility checks are complete.
- Affected documentation is current and representative competition evidence is collected.
- All pull requests for the milestone have been reviewed and merged into `main`.
