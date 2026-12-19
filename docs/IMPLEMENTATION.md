# Phase 1 implementation plan

This is the authoritative plan for the sequence, dependencies and milestone completion rules approved in [Decision 12.1](DECISIONS.md#decision-121--implementation-sequence-and-milestone-structure).

## Development authorisation

Under [Decision 12.6](DECISIONS.md#decision-126--phase-1-completion-criteria-phase-0-closure-and-development-approval), Phase 0 remains documentation-only until the consolidated Decision 12 pull request merges into `main`. The merge closes Phase 0 and immediately authorises Phase 1 development, starting with M01. No implementation is authorised before the merge.

After the merge, Codex may initialise approved frameworks, install approved dependencies, design physical schemas, create Flyway migrations, implement features, run automated tests, correct defects and perform routine refactoring within approved boundaries without repeated approval. Follow the [AI-agent access restrictions](../AGENTS.md#ai-agent-access) and use exclusively synthetic financial data for development and testing.

Explicit human approval remains mandatory for unresolved or deferred product behaviour, changes to approved requirements or architecture, changes to privacy or security policies, paid infrastructure and scaling. The project owner must explicitly approve each pull request merge and production deployment.

## Delivery approach

Follow dependencies and measure progress by completed milestones without fixed calendar deadlines. Split each milestone into small, focused tasks and pull requests. Deliver each increment end to end across the database, backend, frontend and automated tests as applicable. Introduce version-controlled [Flyway migrations](ARCHITECTURE.md#database-and-data-access) alongside the features that need them.

- From M01, run [automated tests and available CI checks](ARCHITECTURE.md#testing-and-development-workflows) continuously and collect [competition evidence](../AGENTS.md#competition-evidence) outside the public repository. Use exclusively synthetic financial data throughout development, testing and evidence collection.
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
| M12 | Application integration and Phase 1 completion | Check integrated journeys and financial integrity across features against the [Phase 1 completion criteria](#phase-1-completion-criteria). [Phase 2 release validation](ROADMAP.md#development-and-release-verification) remains separate. |

## Repository structure

[Decision 12.2](DECISIONS.md#decision-122--repository-structure-application-initialisation-and-database-migration-sequencing) defines the intended Phase 1 layout. Create directories and configuration files only when needed. Keep the root npm configuration limited to cross-application testing and convenience scripts.

```text
finventory/
├── .codex/
│   ├── config.toml
│   └── agents/                 # One TOML file per role
├── .agents/skills/             # One SKILL.md per skill directory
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
│   │   └── playwright.config.ts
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

Group Vue files by technical responsibility. Add functional subdirectories only within layers as needed. Centralise HTTP communication, session handling and reusable logic. Follow the [frontend architecture](ARCHITECTURE.md#frontend-and-pwa-architecture) for strict TypeScript, Vue reactivity and composables without Pinia, Bootstrap SCSS and approved design tokens. Process statements on device. Java and PostgreSQL remain authoritative for financial calculations. Preserve server-side business validation and the [decimal-string API and exact integer paise arithmetic](ARCHITECTURE.md#monetary-representation).

Use TypeScript for application modules, composables, services, utilities, workers and applicable tests. Create `client/src/types/` only when shared types are needed. Prefer TypeScript for Vite, Vitest and Playwright configuration where supported and practical. Keep JavaScript configuration where tooling requires it.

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
│   ├── types/          # When shared types are needed
│   ├── utils/
│   ├── workers/
│   ├── App.vue
│   └── main.ts
├── tests/
│   ├── unit/
│   └── setup.ts
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── vitest.config.ts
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

Establish the [development environment](ARCHITECTURE.md#development-environment) in M01.

1. Initialise Vue 3 with Vite, strict TypeScript, Vue Router, Bootstrap and SCSS. Initialise Spring Boot with Java 25 LTS and the Maven Wrapper.
2. Configure local PostgreSQL with Docker Compose, Flyway and Hibernate schema validation.
3. Configure strict type checking for application code, Vue templates, tests and tooling. Ensure `vue-tsc --noEmit` checks the application and its templates.
4. Set up ESLint with typescript-eslint, JUnit, Testcontainers, Vitest, Vue Test Utils, Playwright and GitHub Actions for the [mandatory checks](ARCHITECTURE.md#mandatory-ci-checks).

Verify compatible stable dependency versions and security patches, pin supported runtime versions and commit dependency lockfiles. Install feature-specific dependencies only when needed.

### M01 tasks

| Task ID | Scope |
|---|---|
| M01-T01 | Initialise repository and Vue TypeScript client |
| M01-T02 | Initialise Spring Boot and local PostgreSQL |
| M01-T03 | Integrate local full-stack development and container builds |
| M01-T04 | Establish GitHub Actions and repository quality gates and validate M01-T01 through M01-T03 together |
| M01-T05 | Verify OCI and Neon infrastructure feasibility |
| M01-T06 | Verify M01 integration and close milestone |

Use the [bootstrap quality gates](#bootstrap-quality-gates) for M01-T01 through M01-T03 only until M01-T04 begins. See [Status](STATUS.md) for current progress.

#### M01-T03 verification

- Run the M01-T01 client gates and M01-T02 Maven and PostgreSQL tests. Verify HTTP requests through Vite preserve the Spring response and reach Spring on loopback.
- Validate Compose with and without the packaged profile. Verify the root SPA and its assets in a browser, deny unauthorised API requests, and check that missing assets retain their error status.
- Check container health, loopback exposure, non-root execution and restart with the existing PostgreSQL volume. Inspect build inputs, the executable JAR, image metadata and synthetic logs for credential exclusion.
- Retain unfiltered dependency and image scan reports with applicability and remediation notes. Record the platform actually executed and distinguish ARM64 emulation from registry manifest inspection and native execution.
- Record the candidate SHA for both independent reviews and the existing remote checks under the [bootstrap quality gates](#bootstrap-quality-gates). M01-T04 will establish and run the deferred CI checks.

#### M01-T06 verification

Verify the merged M01-T01 through M01-T05 work and the exact eligible `main` SHA. Reuse passing check evidence for unchanged inputs, run the manual release-candidate workflow, verify all three requested viewport sizes, reassess unfiltered current security results against their approved scope and preserve representative private evidence. See [M01-T06 milestone integration verification](STATUS.md#m01-t06-milestone-integration-verification) for the executed checks, reused evidence, security dispositions, infrastructure deferrals and closure evidence. Complete the milestone only after the M01-T06 PR is reviewed, explicitly approved, merged and verified on `main` under the [milestone completion criteria](#milestone-completion).

**Completed — 19 December 2026.** See the [verified M01 closure](STATUS.md#milestone-closure). M02 is ready for task decomposition and development under the approved sequence; no M02 work has begun.

### Development and deployment

- **Local development.** Run Vite and Spring Boot natively with PostgreSQL in Docker.
- **Containerised development.** Run the full application stack through Docker Compose.
- **Production.** Follow the [approved deployment](ARCHITECTURE.md#application-deployment). Caddy proxies HTTPS requests to Spring Boot, which serves the compiled Vue application and API and connects to Neon PostgreSQL. Defer dedicated staging infrastructure.

Keep real credentials outside Git and inaccessible to AI agents. Use exclusively synthetic financial data in development and testing.

### GitHub Actions

During M01-T04 dependency scanning setup, reassess the [five M01-T01 development dependency findings](DECISIONS.md#m01-t01-development-dependency-risk). Keep the findings visible and check for compatible fixes.

Use `ci.yml` for central orchestration, `client.yml` and `server.yml` for their respective checks, `e2e.yml` for end-to-end checks and `release.yml` for release automation. Reuse workflows where practical. Filter work by path within workflows so every [required branch-protection check](ARCHITECTURE.md#mandatory-ci-checks) reaches a conclusion.

The CI workflow runs on pull requests into `main` and pushes to `main`. Its first pull request changes the workflow paths and runs the complete suite. Documentation and Actions validation run on every invocation. The aggregate job verifies each applicable result and accepts a skipped job only when the event and changed paths make it inapplicable.

**Approved and implemented** — After the first successful [hosted CI run](https://github.com/delhiganeshv/finventory/actions/runs/50109925485), the owner approved updating the existing `Protect main` ruleset (ID 28853320) on 18 December 2026. The required checks are `Finventory CI` (GitHub Actions, app ID 15368) and `GitGuardian Security Checks` (GitGuardian, app ID 46505). Strict up-to-date branches, pull requests, review-thread resolution, deletion and non-fast-forward restrictions are enforced, with no bypass actors. The existing zero approving-review count is unchanged. Human review and explicit owner merge approval remain required.

**Approved and implemented** — On 18 December 2026, the [first main CI run](https://github.com/delhiganeshv/finventory/actions/runs/50312394062) passed and CodeQL reported zero results on the PR #33 merge SHA. The previously approved CodeQL merge-protection rule was then enabled in the active `Protect main` ruleset (ID 28853320). The rule requires CodeQL results and blocks errors and security alerts of Medium or higher. All existing rules and the empty bypass list were verified unchanged. The aggregate CI check also requires successful CodeQL execution on every invocation. [GitHub rules API](https://docs.github.com/en/rest/repos/rules)

The manual release-candidate workflow is registered and active on `main`. It verifies a successful `CI` push run for the selected `main` SHA and runs the same packaged-stack gates with Chromium, Firefox and WebKit. Pull requests run Chromium. It uses no deployment environment, registry publishing or infrastructure credentials. Production release and deployment remain subject to the separate [deployment workflow](#production-deployment-workflow).

### Dependency maintenance

Under [Decision 12.4.A6](DECISIONS.md#decision-124a6--dependency-maintenance-and-pr-management), keep the existing [Dependabot configuration](../.github/dependabot.yml) ecosystems and manifest directories, with `open-pull-requests-limit: 0` per entry. GitHub documents this setting as applying to routine version-update PRs; security updates use a separate mechanism. Keep the repository's dependency graph, vulnerability alerts and automated security updates enabled, along with all mandatory checks. [GitHub configuration guidance](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/customizing-dependabot-security-prs)

Assess routine updates together in on-demand tasks following the [maintenance schedule](OPERATIONS.md#maintenance-schedule). Keep toolchain and runtime versions within approved scope, obtain owner approval for major technology upgrades, and apply the normal review, test, security and merge gates to maintenance PRs. Prefer one active development PR; security updates may proceed in parallel when necessary. Before closing an unnecessary or superseded dependency PR, confirm it is unnecessary for an outstanding vulnerability. Record the reason and preserve any associated alerts. Keep automatic merging disabled.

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

## M02 design system, application shell, navigation and PWA foundations

| Task ID | Scope |
| --- | --- |
| M02-T01 | Design tokens, typography, themes and Bootstrap customisation |
| M02-T02 | Reusable UI components and shared application states |
| M02-T03 | Responsive application shell, navigation and Dashboard shell |
| M02-T04 | PWA installation, safe asset caching and offline behaviour |
| M02-T05 | Integrated verification and milestone closure |

M02-T01 applies the approved specifications in [DESIGN.md](../DESIGN.md#approved-specifications). Use the existing technical placeholder for appearance verification. The owner approved the narrowly scoped public WOFF2 asset allowlist and security tests to enable the locally bundled font in the packaged application. Reuse these foundations in subsequent M02 tasks. Authenticated appearance synchronisation remains in M03. All mandatory quality gates apply. See [Status](STATUS.md#m02-t01-design-system-foundations) for M02-T01 completion and verification evidence.

M02-T02 introduces reusable UI primitives and shared presentation states in `client/src/components/`. Apply the approved component semantics, both appearance palettes, responsive breakpoints, focus, accessible names, native field controls, long amount display and reduced-motion behaviour. Verify with a test-only fixture, component tests and browser/accessibility checks. Defer authentication, connectivity, routing, financial validation and feature-specific lifecycle behaviour to their designated milestones. Apply the owner-approved [no-inline-JavaScript coding standard](ARCHITECTURE.md#no-inline-javascript) and its automated quality gates from this task onward.

## Shared application foundations

[Decision 12.3](DECISIONS.md#decision-123--shared-application-foundations-financial-feature-dependencies-and-stitch-integration) introduces shared functionality progressively within the [layered client and server structure](#repository-structure). Define API contracts alongside each feature. Reuse existing components, services and utilities. Avoid speculative abstractions, unnecessary dependencies and internal frameworks.

### Client foundations

| Foundation | Milestone |
|---|---|
| Bootstrap and SCSS customisation | M01–M02 |
| Design tokens, typography and themes | M02 |
| Responsive layouts and navigation | M02 |
| Reusable UI components | M02 onwards |
| Loading, empty, error and offline states | M02 |
| PWA manifest and safe asset caching | M02 |
| Centralised API communication | M03 |
| Authentication state and route guards | M03 |
| Currency, date and financial formatting | M03–M05 |
| Reusable financial input components | M04–M05 |
| Charts and reporting components | M08 |
| Web Workers and statement processing | M09 |

### Server foundations

| Foundation | Milestone |
|---|---|
| Environment configuration and database connectivity | M01 |
| Flyway migration management | M01 |
| Consistent API error responses | M03 |
| Authentication and session management | M03 |
| User ownership and authorisation | M03 |
| Input validation and sanitisation | M03 onwards |
| Financial precision and date utilities | M04–M05 |
| Workspace locking and atomic mutations | M04–M05 |
| Shared financial calculation logic | M05–M06 |
| Scheduling infrastructure | M07 |
| Export and durable deletion mechanisms | As required, complete by M10 |

### M03 authentication and workspace provisioning

Use this general implementation order and add tests throughout.

1. User schema and authentication configuration.
2. Registration and email verification.
3. Login, logout and session management.
4. Password recovery and reset.
5. Terms and Privacy Policy acceptance.
6. Atomic workspace provisioning.
7. Onboarding and welcome guidance.
8. Authentication guards and workspace isolation.
9. Security and integration verification.

Enforce [authentication, authorisation and activation rules](requirements/user-management.md#061-authentication-and-session-management) from the first relevant endpoint. Require both policy acceptances before activation. Only after activation and email verification may automatic provisioning begin. Create the [approved workspace defaults](requirements/user-management.md#default-workspace) once, atomically. Keep partial workspaces inaccessible and [retries safe](requirements/user-management.md#provisioning-integrity), including during concurrent logins. Apply [session security and privacy](PRIVACY.md#authentication-and-session-privacy) throughout.

Mock email delivery for routine development and tests. Validate Brevo integration separately with controlled test accounts.

### Shared financial responsibilities

Maintain one authoritative implementation of each financial rule across [dependent workflows](REQUIREMENTS.md#cross-feature-dependencies). Share transaction validation and persistence, account balance calculations, category eligibility, income and net expense calculations, transaction filtering, financial period calculations, credit card allocation, financial text sanitisation and dependency-aware deletion. These responsibilities can share service classes.

- Keep [authoritative calculations](ARCHITECTURE.md#financial-calculation-architecture) in Java and PostgreSQL with exact monetary precision. Use approved temporary on-device previews for financial results.
- Use the [per-user workspace write lock and atomic mutations](ARCHITECTURE.md#integrity-and-concurrent-writes). Refetch affected client data after successful financial mutations. Avoid redundant financial summary tables and duplicated client state.
- Verify independent TypeScript and Java [financial text sanitisation](PRIVACY.md#financial-text-validation) against shared synthetic fixtures. Keep [statement processing on device](PRIVACY.md#statement-import-privacy).

## Google Stitch integration

| Approved design batch | Implementation milestone |
|---|---|
| [Batch 1 — Shell, Navigation and Dashboard](../DESIGN.md#batch-1--application-shell-navigation-and-dashboard) | M02, M05–M08 |
| [Batch 2 — Authentication and Onboarding](../DESIGN.md#batch-2--authentication-and-onboarding) | M03 |
| [Batch 3 — Accounts and Credit Cards](../DESIGN.md#batch-3--accounts-and-credit-card-management) | M04, M06 |
| [Batch 4 — Transactions and Categories](../DESIGN.md#batch-4--transactions-and-categories) | M04–M06 |
| [Batch 5 — Budgets and Reports](../DESIGN.md#batch-5--budgets-and-reports) | M08 |
| [Batch 6 — Recurring Transactions](../DESIGN.md#batch-6--recurring-transactions) | M07 |
| [Batch 7 — Statement Imports](../DESIGN.md#batch-7--statement-imports-and-duplicate-detection) | M09 |
| [Batch 8 — Settings and Data Management](../DESIGN.md#batch-8--settings-and-data-management) | M03 onwards, completed in M10 |

When sources differ, apply them in descending order of precedence.

1. Approved functional, financial integrity, security and privacy requirements.
2. [DESIGN.md](../DESIGN.md) and approved design decisions.
3. Approved batch-specific adaptation guides.
4. Archived Stitch-generated HTML and screenshots.

Use generated HTML only as a visual reference. Recreate the approved designs in Vue, Bootstrap and SCSS. Exclude Stitch-generated code, its dependencies and frameworks, and any unapproved workflows from production. Regenerate Stitch designs only when a material design change requires it.

For each screen, load the relevant requirements and archived references. Reuse components where practical, implement responsive layouts and approved interactions, and connect API operations and application states. Keep non-functional actions hidden from real users.

Verify [browser-rendered behaviour](ARCHITECTURE.md#browser-and-accessibility-verification) during each milestone. Check each screen for accessibility and appearance modes, giving mobile, tablet and desktop equal priority. Use exclusively synthetic data for development and testing. Collect representative synthetic screenshots as [competition evidence](../AGENTS.md#competition-evidence) outside the public repository.

## Open requirements and approvals

Resolve these topics through targeted discussions at the checkpoints below. Preserve the existing [pending requirements](REQUIREMENTS.md#pending-requirements-and-designs) and [technical validation obligations](ARCHITECTURE.md#pending-decisions). Avoid repeating comprehensive requirements or architecture reviews.

| Pending topic | Resolution checkpoint |
|---|---|
| Categorisation rule lifecycle dependencies | Before M04, revisit as necessary in M09 |
| Same-day credit card allocation ordering | Before M06 |
| Refund allocation after historical changes | Before M06 |
| Retained recurring occurrence fields after deletion | Before M07 |
| Recurring associations during imports | Before M09 |
| Concurrent import duplicate handling | Before M09 |
| Initial supported institutions and PDF layouts | Before M09 |
| Transfer charges during import rollback | Before M09 |
| Exact export schemas and memory limits | Before affected export implementation |
| Deletion registry and recovery specifications | Before dependent implementation |

See the [shared Decision 03 questions](REQUIREMENTS.md#deferred-decision-03-product-refinements), [refund allocation](requirements/reconciliation.md#deferred-decision-03-product-refinements), [recurring occurrence retention](requirements/recurring-transactions.md#deferred-decision-03-product-refinements), [statement import refinements](requirements/statement-imports.md#deferred-decision-03-product-refinements) and [export and recovery prerequisites](ARCHITECTURE.md#recovery-release-prerequisites).

Milestone placement grants no approval for unresolved behaviour. Obtain human approval before implementing deferred product behaviour under the [development authorisation rules](#development-authorisation).

## Quality gates

[Decision 12.4](DECISIONS.md#decision-124--quality-gates-codex-workflow-context-management-and-competition-evidence) applies three gates throughout Phase 1.

| Gate | Required verification |
|---|---|
| Task completion | Implementation, applicable tests, linting, frontend type checking, build and self-review |
| PR merge | [Candidate review](#independent-review), mandatory CI checks subject to the [bootstrap exception](#bootstrap-quality-gates), security scans, human review and approval |
| Milestone completion | Integrated functionality, acceptance criteria, responsive verification, documentation and representative evidence |

Follow the [risk-based testing strategy](ARCHITECTURE.md#risk-based-testing) continuously. Prioritise financial integrity, security, privacy and critical journeys. Add regression tests for confirmed defects where practical. Mock external services in routine tests. Use only synthetic data, excluding all production-derived records, even anonymised ones.

- Use JUnit and Mockito for backend unit tests, Testcontainers with PostgreSQL for database integration, and MockMvc and Spring Security Test for APIs and security.
- Use Vitest and Vue Test Utils for frontend tests, Playwright for critical journeys, and axe-core plus manual checks for [accessibility](ARCHITECTURE.md#browser-and-accessibility-verification). Exercise backup and restoration with synthetic data.
- Use JaCoCo and Vitest V8 reports to identify gaps. Coverage percentages are informational and carry no arbitrary thresholds.
- Enforce the [approved no-inline-JavaScript standard](ARCHITECTURE.md#no-inline-javascript) through the existing client ESLint gate, with named event handlers and restricted template syntax, and the repository-wide markup check in CI. Run `npm run lint` from `client` and `python .github/scripts/check-inline-javascript.py` from the repository root locally. The markup check includes application HTML, Vue templates and test fixtures, excludes the archived non-executable Stitch design references, and rejects Vue template lint-suppression comments. Run the static check regression cases in CI. Review dynamic markup and URLs, handler references and business logic that automated checks cannot reliably determine. Preserve CSP and prohibit exceptions and suppression comments.

Before merging into `main`, require human review and explicit project owner approval. All [mandatory CI checks](ARCHITECTURE.md#mandatory-ci-checks) must pass unless explicitly deferred under the [bootstrap quality gates](#bootstrap-quality-gates). These checks cover documentation and links, backend compilation, unit and integration tests, migration validation, ESLint with typescript-eslint, TypeScript and Vue template checks with `vue-tsc --noEmit`, Vitest and the frontend production build, critical Playwright journeys and applicable browser and accessibility checks. Retain the [repository safeguards](ARCHITECTURE.md#infrastructure-and-repository-safeguards), including CodeQL for Java and JavaScript/TypeScript, Dependabot, Dependency Review, Secret Scanning, Push Protection and Trivy image scans.

[Phase 2 release-readiness validation and Phase 3 production deployment](ROADMAP.md#development-and-release-verification) remain separate. Production deployment requires project owner approval. Unresolved critical or high-severity security findings block real-user releases.

### Bootstrap quality gates

**Approved** — Under [Decision 12.4.A3](DECISIONS.md#decision-124a3--bootstrap-quality-gates), only M01-T01, M01-T02 and M01-T03 may merge without CI checks that have yet to be established. Apply these rules before M01-T04 begins.

1. Run all applicable local automated tests, linting, type checks, builds and security checks. Require separate [independent code and security reviews](#independent-review) of the final SHA under Decision 12.4.A2.
2. Verify the remote SHA and require every existing and available remote check to pass. Report passed, failed, pending and temporarily deferred checks separately in the PR. A failed, pending or skipped existing check cannot use this exception.
3. Preserve branch protection. Never waive failed checks or unresolved security findings. Keep the [M01-T01 dependency acceptance](DECISIONS.md#m01-t01-development-dependency-risk) separate and report the full audit result. Require human review and explicit project owner approval for each PR merge.

The exception expires automatically when M01-T04 starts, including for any unmerged PR. In M01-T04, establish the [approved CI checks](ARCHITECTURE.md#mandatory-ci-checks) and run them against the combined M01-T01 through M01-T03 implementation. Record the results and resolve failures. All [milestone gates](#milestone-completion) must pass before M01 closes. Release and deployment gates remain unchanged.

## Codex workflow

### Tasks and branches

Immediately before each milestone begins, break it down into tasks and record them in this plan under the milestone. Give each task an identifier of the form `M<milestone-number>-T<task-number>`, for example `M04-T01`. Keep tasks small, coherent and independently reviewable. Deliver related database, server, client and test changes together. Avoid speculative backlogs, oversized pull requests and unnecessary splits.

Use a dedicated branch for each task. Use the task ID to link relevant commits and the pull request to the plan. Follow the [Git workflow](../AGENTS.md#git-workflow) and obtain explicit project owner approval before merging. Example branch names include the following.

- `feature/m04-t01-account-management`
- `feature/m04-t02-account-lifecycle`
- `fix/m04-account-validation`
- `chore/m01-development-environment`
- `refactor/shared-financial-calculations`

### Responsibilities and environments

- ChatGPT and the project owner work together on product decisions, architecture, milestone planning and task decomposition. The project owner approves material decisions, PR merges and production deployments.
- Codex handles approved implementation, automated tests, documentation and initial code review within the [approval boundaries](#open-requirements-and-approvals).
- Google Stitch supplies [approved visual references](#google-stitch-integration). Local Codex and the project owner verify the rendered UI in a browser.

| Activity | Preferred environment |
|---|---|
| Documentation | Local or cloud |
| Backend implementation | Local or cloud |
| Frontend implementation | Local preferred |
| Visual verification | Local |
| PostgreSQL integration testing | Local or GitHub Actions, cloud if supported |
| Full-stack Playwright testing | Local or GitHub Actions |
| Source code security review | Local or cloud |
| Infrastructure configuration | Local or cloud without real credentials |
| Production operations | Authorised human or restricted deployment automation |

Verify environment capabilities before testing. Report unsupported or unexecuted checks and explain why they did not run. Never count them as passed. Apply the [AI-agent access restrictions](../AGENTS.md#ai-agent-access) in every environment.

### Delegation and skills

Under [Decision 12.4.A2](DECISIONS.md#decision-124a2--ai-subagents-custom-skills-independent-code-review-and-context-management), the primary Codex agent owns scope, context, delegation, integration, testing, documentation, evidence and PR delivery. Prefer direct work for trivial tasks. Assign disjoint paths and acceptance checks. Children never delegate. Count review sessions towards the three concurrent child limit. Queue excess work and check returned diffs against assignments.

| Role | Responsibility | Typical skill |
|---|---|---|
| frontend-developer | Vue, Vite, TypeScript, SCSS and PWA | vue-development |
| backend-developer | Java and Spring Boot APIs and business rules | spring-boot-development |
| database-developer | PostgreSQL, persistence and Flyway | database-migration |
| qa-engineer | Edit only tests and test fixtures | automated-testing |
| security-reviewer | Read-only assessment of access and exposure | privacy-security-review |
| code-reviewer | Read-only assessment of correctness and maintainability | independent-code-review |

Writers inherit existing restrictions. File assignments including QA scope are instructions, so inspect changes. Use task-implementation for coordination, financial-integrity for monetary effects, stitch-design-implementation for approved screens, git-pr-workflow for delivery, documentation-update for project records and competition-evidence for private indexing.

After mandatory context, task criteria and relevant requirements and architecture, choose skills from native metadata, normally one to three per agent. Load only selected bodies, needed references, then relevant source, tests and evidence. For example, pair Vue work with component testing and exclude migration guidance. Use targeted excerpts and failure summaries. Return scope, paths, findings, checks, blockers and verdict. Preserve state in commits and project documents. Never pass entire conversations.

### Independent review

1. Integrate changes, run [applicable checks](#quality-gates), self-review and commit. Record every contributing model ID including delegated changes. For documentation and configuration review the diff and validate affected formats. Require specialised security review for agent permissions, executable skills and deployment configuration.
2. For application changes start a separate fresh read-only review with a verified model different from **every** implementation model. Reasoning changes do not count. Supply task, approved criteria, architecture, base and candidate SHAs, complete diff and test evidence. Permit related source and test inspection. Exclude implementation conversations, reasoning and prior session memory. Require an independent assessment. Add a separate security review for sensitive or high-risk changes.
3. Report material findings with severity, path and lines, defect, cause, impact, correction and applicable policy. Critical and High block merge until fixed. Resolve Medium or record explicit owner acceptance. Fix or document Low. Informational suggestions are optional. No quotas.
4. Implementation owners fix confirmed defects, add regression coverage where applicable, rerun checks and commit. Reviewers never edit. Update documentation and capture evidence. Every subsequent commit requires fresh verification of the new SHA, scoped to changes and interactions while retaining coverage of the complete candidate. Record task, model IDs, base and head, checks, findings, resolutions, blockers and verdict outside the commit to avoid changing it again.
5. Submit the PR with outstanding gates visible. Block merge on incomplete required reviews. Check the final remote SHA, [applicable merge gates](#quality-gates) and explicit owner approval separately.

#### Model preferences

[Decision 12.4.A5](DECISIONS.md#decision-124a5--ai-model-defaults-and-escalation) sets these defaults. Use Medium reasoning and Standard speed for each role.

| Role | Model ID | Reasoning effort |
| --- | --- | --- |
| Primary orchestrator | `gpt-6.2-sol` | Medium |
| Frontend developer | `gpt-6.1-terra` | Medium |
| Backend developer | `gpt-6.2-sol` | Medium |
| Database developer | `gpt-6.2-sol` | Medium |
| QA engineer | `gpt-6.2-sol` | Medium |
| Code reviewer | `gpt-6.1-terra` | Medium |
| Security reviewer | `gpt-6.2-sol` | Medium |

Use GPT-6 Luna Medium for bounded documentation, boilerplate, synthetic fixtures and repetitive tasks. Use GPT-6.2 Sol Medium for complex frontend work. Escalate based on actual complexity, significant risk, unresolved findings or failed attempts. Sensitive technical categories alone do not trigger escalation. Reserve Astra for exceptional cases where lower-cost eligible models cannot adequately perform the work. Obtain explicit owner approval for exceptional premium implementation and for Extra High reasoning.

Select each reviewer from verified models distinct from every implementation model for the candidate. Prefer these pairings for candidates with a single implementation model. For mixed-model candidates, select verified models that meet the same independence rule.

| Implementation model | Code reviewer | Security reviewer |
| --- | --- | --- |
| GPT-6 Luna | GPT-6.1 Terra | GPT-6.2 Sol |
| GPT-6.1 Terra | GPT-6.2 Sol | GPT-6.2 Sol |
| GPT-6.2 Sol | GPT-6.1 Terra | GPT-6.1 Sol |

Use GPT-6.1 Sol as the security fallback when GPT-6.2 Sol contributed to implementation, subject to the same independence rule. Use Medium reasoning for all reviews. Run code and security reviews in separate isolated read-only sessions even when both use the same model. Evaluate actual cost, quality and review findings over the next three tasks.

#### Runtime checks

Verify effective model IDs, reasoning effort, speed and availability in each execution environment. Record the actual contributing models and review evidence for every candidate SHA. Repository settings and catalogue entries express preferences only. Never silently substitute models. Keep review pending when implementation provenance, a distinct reviewer model or reviewer isolation cannot be verified.

Use a fresh trusted checkout session. Check role discovery against [.codex/config.toml](../.codex/config.toml) and the [Codex schema](https://github.com/openai/codex/blob/main/codex-rs/core/config.schema.json). Some hosts control delegation directly. Native max_depth applies to V1 only. Enforce one level and three concurrent children through the orchestrator even when host limits differ.

The [role loader](https://github.com/openai/codex/blob/main/codex-rs/core/src/agent/role.rs) can inherit parent permissions. Never launch reviewers from a writable parent. Disable memory and mutating connectors separately, then start a new session with the eligible model, for example `codex --sandbox read-only --ask-for-approval never --model gpt-6.1-terra -c 'model_reasoning_effort="medium"'`. Verify the effective policy and a denied harmless write in a disposable fixture before review. Use the matching role from that isolated session or apply its instructions and skill directly when role selection is unavailable. If Cloud cannot enforce isolation, use a verified read-only environment elsewhere.

Check the tools actually exposed to the reviewer. Disabling shell access alone can leave patching available. Disable editing, delegation and write-capable connections, verify the remaining tools and stop if isolation is uncertain. On Windows, confirm sandbox readiness in the installed app context before testing the fixture.

On each target client, check six roles and twelve complete skill descriptions in native discovery. Use the app server’s `skills/list` when `codex debug prompt-input` shows only names and paths. Check for truncation as the catalogue grows. Try an approved screen task and a prose correction, inspecting selected skills and exclusions. Exercise disjoint synthetic assignments, queue a fourth and reject nesting. Check a fresh reviewer sees no prior marker and detects a seeded ownership or arithmetic defect. Record observed limits and gaps.

### M01-T01 merge dependency

The workflow prerequisite merged in [PR #28](https://github.com/delhiganeshv/finventory/pull/28) before M01-T01 was reviewed and merged in [PR #29](https://github.com/delhiganeshv/finventory/pull/29). See [M01-T01 status](STATUS.md#m01-t01-client-initialisation) for the final reviewed candidate and merge SHA.

### Context and task prompts

Follow the [three stages of context loading](../AGENTS.md#load-project-context-in-stages). Start with mandatory project context, then read the task-specific plan, requirements, decisions and dependencies. Load only the technical references, code and tests needed for the task. Keep common policies in `AGENTS.md`.

Use these fields in order for each implementation handoff.

1. Task ID
2. Milestone
3. Objective
4. Approved requirement references
5. Implementation scope
6. Acceptance criteria
7. Out-of-scope items
8. Expected validation
9. Documentation updates

## Progress tracking

| Area | Source |
|---|---|
| Requirements | docs/requirements/ |
| Decisions | docs/DECISIONS.md |
| Milestones, task IDs and scope | docs/IMPLEMENTATION.md |
| Current milestone and task progress | [docs/STATUS.md](STATUS.md) |
| Implementation and review history | Commits and pull requests |
| Automated verification | GitHub Actions |
| Competition evidence | Separate local evidence folder |

Update [Status](STATUS.md) as tasks progress, using the task IDs from this plan. Under [Decision 12.4.A1](DECISIONS.md#decision-124a1--simplified-development-workflow), routine tasks require no GitHub Issue. GitHub Issues are optional for significant bugs, technical blockers, future enhancements and user feedback. Do not introduce another project management tool.

## Competition evidence

From M01, collect representative evidence continuously in a separate local folder outside the public repository. Use this recommended layout.

```text
finventory-evidence/
├── 00-project-overview/
├── 01-planning-and-decisions/
├── 02-design-and-stitch/
├── 03-architecture/
├── 04-implementation/
│   ├── M01/
│   ├── M02/
│   └── ...
├── 05-testing-and-quality/
├── 06-bug-fixes-and-reviews/
├── 07-deployment/
├── 08-final-demonstration/
└── EVIDENCE_INDEX.md
```

- Retain approved decisions, representative handoff prompts, changes in architecture and design, implementation summaries, commit and PR references, significant AI-assisted fixes and reviews.
- Capture available Codex task links and local and cloud session references before access expires. Record actual model names where known. Never invent missing model information or task references.
- Save representative test results and synthetic UI screenshots. Copy selected CI artifacts separately before the initial seven-day retention period expires.

Link a short external record with task ID, available task and session references, implementation and independent reviewer IDs, activated agents and skills, reviewed base and candidate SHAs, findings, corrections, regression tests, executed results, verdict, blockers, PR and available context or token metrics. Mark unknowns explicitly. Exclude raw conversations, full agent logs and sensitive evaluation data.

Record each item in `EVIDENCE_INDEX.md` using these fields.

| Evidence ID | Milestone | AI tool | Model (if known) | Task reference | PR reference | Evidence file |
| --- | --- | --- | --- | --- | --- | --- |

Before publication, check all evidence for credentials, sensitive information and [privacy violations](PRIVACY.md#public-repository-safeguards). The official competition requirements determine the final submission format.

## Infrastructure provisioning sequence

[Decision 12.5](DECISIONS.md#decision-125--infrastructure-provisioning-sequence-and-operational-readiness) calls for local development first in Phase 1. M01-T05 checks published feasibility. Under the [owner-approved deferral](DECISIONS.md#m01-t05-deferred-infrastructure-verification-and-fallback), create accounts, verify actual regional availability and eligibility, and provision each cloud resource when its dependency arises. Follow the [provider and access checks](OPERATIONS.md#provisioning-and-access) and [regional fallback strategy](OPERATIONS.md#regional-and-fallback-strategy) before provisioning.

| Infrastructure | Provisioning milestone |
|---|---|
| Local PostgreSQL and Docker Compose | M01 |
| GitHub Actions | M01 |
| OCI account, region and capacity verification | Before the first dependent OCI service is needed; verify VM capacity again before launch |
| Neon account and regional compatibility verification | When cloud deployment validation begins |
| Brevo transactional email | M03 |
| OCI Object Storage | Before dependent deletion implementation |
| OCI VM | When required for cloud deployment validation |
| Neon PostgreSQL | When cloud deployment validation begins |
| Caddy and HTTPS | Alongside cloud deployment |
| Healthchecks.io | M07 onwards |
| Encrypted backup automation | M11 |
| OCI Monitoring and Notifications | Alongside cloud deployment |
| Complete recovery verification | M11–M12 |

Implement the [durable deletion safeguards](ARCHITECTURE.md#durable-deletion-workflow), including the independent registry, before any destructive financial operation that depends on them. Backup automation follows in M11.

### Environment strategy

Use exclusively synthetic data for local development, Codex cloud, GitHub Actions and controlled pre-release validation on the intended production infrastructure. Start without a permanent staging environment. Complete the [pre-launch cleanup](OPERATIONS.md#pre-launch-cleanup) and verify a clean environment before launch. Allow approved user financial records in production only after the project owner authorises the Phase 3 launch.

### Production deployment workflow

Use GitHub Actions for [manually authorised deployment](ARCHITECTURE.md#application-deployment).

1. Verify that all [mandatory CI checks](ARCHITECTURE.md#mandatory-ci-checks) passed for the release commit.
2. Confirm that reviewed and approved changes have merged into `main`.
3. Build and scan the ARM64-compatible application image.
4. Identify the release by commit SHA and immutable image reference.
5. Obtain manual production deployment authorisation from the project owner for that release.
6. Apply required Flyway migrations with restricted migration credentials.
7. Deploy the identified image through Docker Compose.
8. Verify application health and run essential smoke tests.

On failure, follow the [deployment recovery procedure](OPERATIONS.md#recovery-runbooks). Never reverse database migrations automatically.

### Operational readiness

Before production release, reassess the [M01-T01 dependency risk](DECISIONS.md#m01-t01-development-dependency-risk) and verify that the deployment excludes the affected development and test packages.

Complete operational implementation and synthetic recovery verification across M11–M12. Verify each of the following.

- Reproduce the infrastructure from documented configuration. Verify HTTPS, restricted network access, database permissions and separate migration and runtime roles.
- Exercise deployment and application recovery, scheduled execution and missed-job recovery without duplicate writes.
- Use the [synthetic recovery exercises](OPERATIONS.md#backup-and-recovery-verification) to verify encrypted backup creation, upload, retention, restoration, deletion replay, financial integrity and user isolation.
- Test [monitoring and failure notifications](OPERATIONS.md#monitoring-and-alert-privacy), including independent detection of missed jobs and delivery to the project owner.
- Verify provider costs, privacy compatibility and isolation of credentials and recovery keys from AI agents. Check operational documentation and recovery runbooks against the exercises.

[Phase 2](ROADMAP.md#development-and-release-verification) still requires formal release-readiness verification, including security, privacy, financial integrity and [recovery release prerequisites](ARCHITECTURE.md#recovery-release-prerequisites).

## Milestone completion

Mark a milestone complete only when all applicable conditions are met.

- The increment satisfies approved requirements and acceptance criteria, including financial integrity.
- Required migrations are applied and verified, and the UI is integrated with the backend and data model.
- Automated tests and [mandatory CI checks](ARCHITECTURE.md#mandatory-ci-checks) pass. Security, privacy and accessibility checks are complete. Verify responsive behaviour on mobile, tablet and desktop.
- Affected documentation is current and representative competition evidence is collected.
- All pull requests for the milestone have been reviewed and merged into `main`.

## Phase 1 completion criteria

Phase 1 is complete only when all of the following conditions hold.

- **Delivery.** All [milestones M01–M12](#milestones) meet the [milestone completion rules](#milestone-completion). All [Essential MVP functionality](REQUIREMENTS.md#requirement-classifications) is implemented. All milestone pull requests have been reviewed and merged into `main`.
- **Financial integrity.** Required database migrations and integrity constraints are implemented and tested. Financial calculations and transaction relationships are verified.
- **Access and privacy.** Authentication, session management and workspace isolation are implemented. All [privacy policies](PRIVACY.md), including on-device statement processing, are enforced. Financial data export and permanent deletion are implemented and tested.
- **User experience.** All [eight approved Stitch batches](#google-stitch-integration) are implemented and browser-tested. Mobile, tablet and desktop experiences are supported.
- **Operations.** The approved deployment infrastructure is configured. [Synthetic backup restoration and deletion replay exercises](OPERATIONS.md#backup-and-recovery-verification) are complete.
- **Verification and records.** All applicable [mandatory CI checks](ARCHITECTURE.md#mandatory-ci-checks) pass. Requirements, architecture and operational documentation are current. Representative [competition evidence](#competition-evidence) has been collected.

Unresolved defects or requirements affecting Essential functionality, financial integrity, security or privacy block completion. Document the justification for deferring any non-essential refinement and obtain human approval where required.

Completing Phase 1 finishes development. Production readiness still requires validation. [Phase 2](ROADMAP.md#development-and-release-verification) requires formal integrated security, performance, accessibility, privacy and disaster recovery validation. Prohibit real-user access until all release prerequisites are satisfied and the project owner authorises the Phase 3 launch.
