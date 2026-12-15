# Product

## Approved direction

**Finventory** is a privacy-first personal finance application for the Indian market. Its long-term vision is a **Personal Finance Manager**, and its first release is an **Expense Tracker**. Phase 0 defines the product through documentation and planning. Prioritise simplicity, privacy, maintainability and extensibility. See the [project owner's approval of Decision 08](DECISIONS.md#decision-08--mvp-scope-consolidation).

## Initial operating model

Finventory starts as a small, non-commercial hobby project serving a handful of users. Target ₹0 in monthly infrastructure costs with one backend instance and one application database. Reasonable cold starts and best-effort availability are acceptable. The [approved planning principle](DECISIONS.md#hobby-project-planning-principle) preserves all existing safeguards, the long-term Personal Finance Manager vision and plans for future commercialisation.

## Target users

- **Primary** — Salaried employees, self-employed individuals managing personal finances, and individuals managing multiple financial accounts.
- **Secondary** — Students and other individuals tracking personal expenses.

All users use individual workspaces with the same workflows across segments. Shared family workspaces are future scope. Business accounting is outside scope.

## MVP scope

- Track income and expenses.
- Manage financial accounts and credit cards.
- Analyse spending and view financial reports.
- Monitor budgets.
- Manage recurring transactions.
- Import statements on-device.
- Own and control personal financial data through the approved data management workflows.

All previously approved Essential requirements from Decisions 01–07 apply. The [feature modules](REQUIREMENTS.md#feature-requirements) define the detailed requirements and acceptance criteria.

## Release boundaries

- Serve the Indian market in English and INR using the [approved Indian financial conventions](requirements/user-management.md#financial-preferences).
- Provide a mobile-first PWA and give desktop and tablet adaptation equal importance. Follow the [approved platform and navigation requirements](requirements/ui-ux.md#023-platform-and-navigation).
- Use individual workspaces and an online-first experience subject to the [approved PWA privacy restrictions](PRIVACY.md#authentication-and-session-privacy).
- Offer the initial MVP free of charge. Keep operating costs as close to ₹0 as practical while preserving all approved safeguards.

## Deferred and future scope

Existing deferred refinements retain their designated resolution stages and approval requirements. Expand supported statement layouts incrementally under the [approved import requirements](requirements/statement-imports.md#0381-import-scope-and-supported-formats).

Future scope includes banking and Account Aggregator integrations, investment tracking, financial goals, shared workspaces, multilingual and multi-currency support, native mobile applications, advanced forecasting, receipt scanning and OCR. Future functionality requires separate approval and privacy evaluation. Monetisation and subscription planning are deferred to [Phase 4](ROADMAP.md#approved-development-phases).

## MVP success criteria

- All Essential acceptance criteria pass.
- Financial calculations and transaction relationships are accurate.
- Approved privacy, security and accessibility requirements are satisfied, with no unresolved critical or high-severity security findings.
- Core workflows are independently usable on mobile and desktop.
- Data export, deletion and disaster recovery are validated.
- Operating costs remain within the approved budget.
- Early-user feedback validates practical usefulness.

Quantitative growth, retention and revenue targets are deferred to [Phase 4](ROADMAP.md#approved-development-phases).
