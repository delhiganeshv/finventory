# Data management

[Requirements index](../REQUIREMENTS.md) · [Decision log](../DECISIONS.md#phase-0-data-management-decisions) · [Export privacy policy](../PRIVACY.md#data-export-privacy)

[Decision 10.8](../DECISIONS.md#decision-108--settings-and-data-management) approves the [Batch 8 designs](../../DESIGN.md#batch-8--settings-and-data-management) for complete ZIP and filtered CSV exports, permanent account deletion, recovery and backup retention disclosure. Apply the [implementation considerations](../../DESIGN.md#batch-8-implementation-considerations) alongside the existing requirements and acceptance criteria.

Apply [Decision 11.11](../DECISIONS.md#decision-1111--export-deletion-backup-and-recovery) throughout. Verify all [release prerequisites](../ARCHITECTURE.md#recovery-release-prerequisites) before introducing real users. Use exclusively synthetic financial data for development, testing and recovery exercises.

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

- Export financially accurate values and relationships from a [consistent read-only snapshot](../ARCHITECTURE.md#calculation-consistency). Keep each complete export coherent across datasets, including when records change during generation. Keep export read-only for source records, balances and relationships.
- Clearly indicate export or download failure and provide a retry. A failed or incomplete export must not be presented as a successful download.
- Provide equivalent complete and filtered export functionality, privacy notices and failure recovery on mobile and desktop. Apply the [approved responsive and accessibility requirements](ui-ux.md#approved-ui-and-ux-requirements).

### Essential acceptance criteria

- Verify both [export formats](../ARCHITECTURE.md#authenticated-exports) preserve UTF-8 text, precision and relationships within the configured memory bound. Simulate memory pressure and verify that any failure is handled safely without persistent files or a false success indication.
- From Settings → Data & Privacy, an authorised user can download a ZIP and open its README and separate CSV datasets. Using synthetic data, verify that every approved dataset is represented, including retained archived records, budget history and permitted import history. Join related rows using only non-sensitive identifiers and verify that transfers, refunds and other retained associations resolve to the correct records.
- Using synthetic records across multiple result pages, combine search with date, account and other filters. Verify that the CSV contains exactly the full matching set, preserves signs and refund attribution, and contains each matching logical transfer once. From a report drill-down, verify that the CSV preserves the contributing-record scope, including refund reversals for Net Expenses.
- With two synthetic users, verify for both export types that unauthenticated requests, sessions without recent authentication and cross-user access cannot yield files or records. Verify HTTPS and direct authenticated delivery, with no email delivery, public download links or persistent application-managed export files.
- Inspect every dataset for excluded data. Confirm that secrets, original statements, prohibited identifiers and deleted records are absent. A retained **Record Deleted** occurrence does not reveal the removed transaction or association. Deleting an import batch's history removes its exportable metadata and provenance while an otherwise retained financial transaction remains eligible for export.
- Verify that formula-like text stays inert when the CSV is opened in a spreadsheet and that legitimate signed amounts retain their value and precision. During a concurrent financial change, verify that the output corresponds to one coherent state and that successful, failed and retried exports leave financial data unchanged.
- On mobile and desktop, verify that the private-data notice appears before download, a failed export is clearly identified, and an authorised retry can successfully download the requested export.

### Deferred and future work

| Classification | Scope |
| --- | --- |
| Deferred | Exact CSV schemas, file naming, export memory limits and detailed failure recovery. |
| Future | PDF, XLSX and JSON exports, dedicated formatted report downloads, export re-import, workspace restoration, scheduled exports and cloud storage integrations. |

## 07.2 Data Deletion

**Approved** by the project owner. Phase 0 records the requirements and acceptance criteria. Apply the [data deletion privacy policy](../PRIVACY.md#data-deletion-privacy).

### Individual record deletion

- Preserve feature-specific deletion and dependency rules for [financial accounts](accounts.md#014-account-lifecycle), [categories and subcategories](categories.md#lifecycle-management), [transactions](transactions.md#transaction-actions), [linked refunds and transfers](reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases), [recurring rules and occurrences](recurring-transactions.md#0375-editing-pausing-and-deletion), [budgets and budget history](budgets.md#budget-lifecycle), and [import history and rollback](statement-imports.md#0388-import-history-failure-recovery-and-rollback).
- Require explicit confirmation and explain any blocking dependency. After successful deletion, recalculate affected balances, reports and budgets using the existing financial rules.
- Keep archiving distinct from permanent deletion. Apply existing archival rules to retained records and their references.
- Keep no hidden copies of deleted financial records. Retain only previously permitted metadata, without preserving deleted transaction contents. When a transaction linked to a recurring occurrence is deleted, remove the transaction association and apply the existing [Record Deleted rules](recurring-transactions.md#record-deleted-and-manual-recovery). Apply [Decision 07.1](#071-data-export) to any export of retained data.

### Permanent user account deletion

- Provide **Settings → Data & Privacy → Delete Account**. Explain the scope and permanence of deletion and offer an optional [data export](#071-data-export) before deletion processing begins. Explain that previously downloaded exports remain outside Finventory's control.
- Require recent authentication, entry of `DELETE` and explicit confirmation before deletion begins.
- Once processing begins, prevent further financial access and writes, including from other sessions or in-flight operations. Stop recurring processing for the workspace.
- Permanently remove the entire user workspace and authentication account from active systems, including all sessions, preferences, onboarding state, notifications and derived financial records. Internal financial dependencies must not block deletion of the entire workspace.
- Invalidate all sessions and clear temporary application data. After successful deletion, redirect the initiating user to an unauthenticated completion screen. Subsequent registration with the same email provisions a completely new workspace under the approved [onboarding rules](user-management.md#062-user-onboarding).

### Security and failure recovery

- Enforce server-side authentication, authorisation and user-level isolation for deletion. Apply the [session and authorisation requirements](user-management.md#061-authentication-and-session-management).
- Apply the [durable deletion workflow](../ARCHITECTURE.md#durable-deletion-workflow) to individual and whole-account deletion. Verify independent registry entries before destructive changes.
- Keep deletion consistent across duplicate and concurrent requests. Recover securely from interrupted or partially completed operations and prevent any access to partially deleted workspaces.
- Report completion only after successful deletion from active systems. Communicate backup retention separately under [Decision 07.3](#073-backup-and-retention).

### Essential acceptance criteria for deletion

Use exclusively synthetic users and financial data.

- Attempt to delete an expense with an associated refund and verify that the dependency is explained and the expense is preserved. Cancel a permitted deletion and verify that the records stay intact. Confirm a permitted transaction deletion and verify the expected updates to the affected account balance, reports and budgets under their approved calculation rules. Verify that archiving an eligible record preserves its approved historical references.
- Delete a transaction linked to a recurring occurrence and verify that the occurrence has the approved **Record Deleted** status and that its former transaction association and deleted contents are absent from active data and subsequent exports. Verify that only previously permitted occurrence or import metadata remains. Check that deleting budget or import history preserves unrelated transactions under the approved feature rules.
- Open Delete Account from Data & Privacy and verify the scope explanation, optional export, and notice about previously downloaded files. With two synthetic users, verify that an unauthenticated request, a session without recent authentication, an incorrect or missing `DELETE`, a missing explicit confirmation or a request for the other user's account cannot start deletion.
- Confirm whole-account deletion for a workspace with linked transfers, refunds, recurring data and dependent budgets. Verify that these links do not block deletion, that no financial access or writes succeed after processing begins, and that recurring processing stops. Verify that the workspace, authentication account, sessions, preferences, onboarding state, notifications and derived financial records are removed from active systems and that the other synthetic user's workspace remains intact.
- Interrupt an accepted multi-record deletion before the first registry write, after only some entries are written and after registration but before deletion completes. Restart with the operation incomplete. Verify affected operations remain frozen, no workspace lock spans an external request and no destructive change occurs until all required entries are verified. Resume safely without losing or altering immutable markers.
- Exercise duplicate and concurrent requests and interrupt deletion partway through. Verify that the workspace remains inaccessible throughout recovery, that no concurrent write recreates data, and that no completion is shown until active-system removal succeeds. Verify that backup retention is communicated separately.
- On completion, verify that all prior sessions are invalid, temporary application data is cleared, and the initiating user lands on an unauthenticated completion screen. Register again with the same synthetic email and verify that a new workspace is provisioned with no prior workspace data or preferences.

### Deferred and outside MVP scope for deletion

| Classification | Scope |
| --- | --- |
| Deferred | Exact retained recurring occurrence fields during technical design, subject to the approved metadata limits. Detailed cross-service failure recovery and registry completeness verification. |
| Outside MVP scope | Recycle bins, soft deletion, undo deletion, revision history, account recovery periods and bulk transaction deletion. |

## 07.3 Backup and Retention

**Approved** by the project owner. Apply the [backup and retention privacy policy](../PRIVACY.md#backup-and-retention-privacy).

### Backup policy

- Run [daily encrypted backups](../ARCHITECTURE.md#daily-encrypted-backups) independently of Spring Boot. Configure OCI lifecycle deletion at 14 days and independently enforce the absolute 30-day maximum.
- Target a recovery point objective (RPO) of 24 hours for data loss and a recovery time objective (RTO) of 24 hours for service restoration, subject to feasibility verification during technical planning.
- Encrypt backups in transit and at rest. Restrict backup access to authorised parties and monitor access, backup failures and retention compliance.
- Verify creation and successful upload after every run. Check for missing backups, storage consumption and retention compliance daily. Monitor backup access wherever supported and keep alerts free of customer financial information.

### Permanent deletion and backup retention

- Remove deleted records and user accounts from active systems under [Decision 07.2](#072-data-deletion). Allow any existing encrypted backup containing deleted data to expire within its original retention period, up to the 30-day maximum. Exclude deleted data from subsequent active-system backups.
- Disclose the 14-day policy and 30-day maximum in the Privacy Policy and in the account deletion confirmation. Explain that active-system deletion and backup expiry occur on separate timelines.
- Use backups for disaster recovery. Never use them to recover intentionally deleted records or accounts.

### Restoration safeguards

- Maintain a minimal deletion registry containing only internal identifiers, record types and deletion timestamps. Exclude financial contents, email addresses and copies of deleted records. Require encrypted, restricted and immutable entries in a separate private OCI bucket that survives VM loss and restoration of an older backup. Retain each entry until all backups affected by that deletion have expired, then remove it.
- Reapply permanent deletions before restored data becomes accessible. Remove affected records and their deleted associations, including deleted account workspaces. Validate the remaining financial relationships, recalculate affected balances under the approved financial rules and prevent duplicate recurring records. Invalidate restored authentication sessions and outstanding authentication tokens.
- Verify data integrity and user isolation before reopening access to restored systems. Fail closed when the deletion safeguards cannot be verified.

### Essential acceptance criteria for backup and restoration

Use exclusively synthetic users and financial data.

- Verify the timer runs with Spring Boot stopped. Check compressed custom-format dumps, encryption before upload, HTTPS, OCI storage encryption, restricted access, access monitoring where supported and upload verification. Simulate failed uploads and VM loss. Verify independent detection of missed backups, daily storage checks and alerts without financial data.
- Verify automatic deletion at 14 days. Simulate lifecycle failure and verify independent checks detect overdue backups and enforce the 30-day maximum. Confirm registry entries remain immutable until actual expiry, even if lifecycle deletion is delayed.
- Back up two synthetic workspaces, permanently delete an individual record in one and delete the other workspace and its user account under Decision 07.2. Verify active-system removal, absence from subsequent backups, and the 30-day maximum disclosed in the Privacy Policy and account deletion confirmation. Inspect the registry to verify that it contains only the permitted fields. Verify that entries remain while any affected backup exists and are removed after the last affected backup expires.
- Restore a backup taken before those deletions. Verify that the current deletion registry survives the restore, that deletions are reapplied before access reopens, and that the deleted record, account and workspace remain inaccessible. Verify that subsequent exports exclude the deleted record and its removed associations. Repeat with an accepted deletion still incomplete at the time of the outage. Verify recovery keeps affected operations frozen until the required markers are verified and deletion completes. Repeat with an unavailable or unverifiable registry and confirm that restored data stays inaccessible.
- Restore an older synthetic backup containing linked transfers, refunds and fulfilled recurring occurrences that predate later deletions. Replay the deletions and verify that deleted records and associations stay absent, surviving relationships remain valid and balances reconcile. Verify that occurrence deletion markers prevent automatic recreation and that fulfilled occurrences are never recorded twice. In controlled recovery checks before reopening service, verify that restored sessions and outstanding authentication tokens are invalid and that authorisation isolates each surviving workspace.
- Perform a full synthetic [controlled restoration](../ARCHITECTURE.md#controlled-restoration) before real-user launch and every three months thereafter. Verify recovery key availability every three months. Fail closed if registry completeness, financial integrity or user isolation cannot be verified. Confirm that scheduled processing and application access remain disabled in each case. Measure backup and restoration performance, including the recoverable data age and time to reopen service with all safeguards in place to assess feasibility of the 24-hour RPO and 24-hour RTO targets.

### Deferred and future work for backup and retention

| Classification | Scope |
| --- | --- |
| Deferred | [Release prerequisites](../ARCHITECTURE.md#recovery-release-prerequisites) include provider retention and privacy compatibility, independent outage detection, key recovery procedures and measured RPO and RTO feasibility. |
| Future | Point-in-time recovery, multi-region disaster recovery and user-managed backup and restoration. |
