# Data management

[Requirements index](../REQUIREMENTS.md) · [Decision log](../DECISIONS.md#phase-0-data-management-decisions) · [Export privacy policy](../PRIVACY.md#data-export-privacy)

## 07.1 Data Export

**Approved** by the project owner. Phase 0 records the requirements and acceptance criteria.

### Complete export

- Provide a complete export from **Settings → Data & Privacy**. Deliver one ZIP archive containing separate CSV datasets and a README explaining the datasets and how related records can be linked.
- Include financial accounts and other retained archived records, transactions, transfers, refunds, balance adjustments, categories and subcategories, recurring rules and occurrences, budgets and retained budget history, import categorisation rules, permitted import history and provenance, user preferences and basic user account information.
- Limit account information and preferences to information permitted by [User Management](user-management.md). Limit import history and provenance to the [approved minimal metadata and retained internal associations](statement-imports.md#minimal-import-history).
- Preserve financial relationships across the datasets using non-sensitive identifiers. Preserve links such as source and destination accounts for transfers, original expenses for refunds, parent categories for subcategories, and retained associations among transactions, recurring occurrences and import batches.
- Exclude deleted records and their removed associations. A retained recurring occurrence with a **Record Deleted** status may include its permitted occurrence information. Exclude the deleted transaction, its former association and any hidden copy. After budget or import history deletion, include only data that remains under the respective [budget lifecycle](budgets.md#budget-lifecycle) and [import deletion rules](statement-imports.md#privacy-and-deletion).

### Filtered transaction CSV

- Offer a transaction CSV download from [Transaction History](transactions.md#035-transaction-history-search-and-filtering), including [report drill-down results](dashboard-reporting.md#043-reporting-periods-filters-and-transaction-drill-down). Include the full matching set of authorised records across pages and incremental loading. Apply the active search, date range, account scope and filters, including any applicable report metric, category or period carried into the result.
- Use the approved transaction matching and deduplication rules. Preserve qualifying refund reversals and financial direction, and count each matching logical transfer once.

### Security, privacy and delivery

- Require recent authentication, HTTPS, server-side authorisation and user-level data isolation for both complete exports and filtered CSVs. Apply the [authentication and session rules](user-management.md#061-authentication-and-session-management) to export access and retries.
- Exclude authentication secrets, password hashes, session tokens, internal security records, original statements and prohibited identifiers. Apply the [export privacy policy](../PRIVACY.md#data-export-privacy) to both export types.
- Deliver files directly through the authenticated application. Prohibit email delivery, public download links and persistent application-managed export storage.
- Prevent CSV formula injection in every CSV. Preserve legitimate numeric values, including signs and precision, when making exported text safe for spreadsheets.
- Before download, inform users that the files contain private financial information and remain outside Finventory's control once downloaded.

### Financial integrity and usability

- Export financially accurate values and relationships from a consistent snapshot. Keep each complete export coherent across datasets, including when records change during generation. Keep export read-only for source records, balances and relationships.
- Clearly indicate export or download failure and provide a retry. A failed or incomplete export must not be presented as a successful download.
- Provide equivalent complete and filtered export functionality, privacy notices and failure recovery on mobile and desktop. Apply the [approved responsive and accessibility requirements](ui-ux.md#approved-ui-and-ux-requirements).

### Essential acceptance criteria

- From Settings → Data & Privacy, an authorised user can download a ZIP and open its README and separate CSV datasets. Using synthetic data, verify that every approved dataset is represented, including retained archived records, budget history and permitted import history. Join related rows using only non-sensitive identifiers and verify that transfers, refunds and other retained associations resolve to the correct records.
- Using synthetic records across multiple result pages, combine search with date, account and other filters. Verify that the CSV contains exactly the full matching set, preserves signs and refund attribution, and contains each matching logical transfer once. From a report drill-down, verify that the CSV preserves the contributing-record scope, including refund reversals for Net Expenses.
- With two synthetic users, verify for both export types that unauthenticated requests, sessions without recent authentication and cross-user access cannot yield files or records. Verify HTTPS and direct authenticated delivery, with no email delivery, public download links or persistent application-managed export files.
- Inspect every dataset for excluded data. Confirm that secrets, original statements, prohibited identifiers and deleted records are absent. A retained **Record Deleted** occurrence does not reveal the removed transaction or association. Deleting an import batch's history removes its exportable metadata and provenance while an otherwise retained financial transaction remains eligible for export.
- Verify that formula-like text stays inert when the CSV is opened in a spreadsheet and that legitimate signed amounts retain their value and precision. During a concurrent financial change, verify that the output corresponds to one coherent state and that successful, failed and retried exports leave financial data unchanged.
- On mobile and desktop, verify that the private-data notice appears before download, a failed export is clearly identified, and an authorised retry can successfully download the requested export.

### Deferred and future work

| Classification | Scope |
| --- | --- |
| Deferred | Screen design at the design stage. Exact CSV schemas, file naming, generation mechanisms, resource limits, and implementation of snapshot consistency and failure recovery at the technical design stage. |
| Future | PDF, XLSX and JSON exports, dedicated formatted report downloads, export re-import, workspace restoration, scheduled exports and cloud storage integrations. |

## 07.2 Permanent Deletion

**Pending** project owner approval of the detailed requirements.

## 07.3 Backup and Retention

**Pending** project owner approval of the detailed requirements.
