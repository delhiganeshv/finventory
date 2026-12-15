# Privacy

## Approved policies

- Do not collect or store PAN, Aadhaar, KYC documents, bank account numbers, card numbers, financial credentials or OTPs.
- Process financial statements entirely on the user’s device. Never transmit original statements, passwords or unsanitised statement contents to servers. Submit only explicitly approved, sanitised transaction records for persistence and revalidate them at the server boundary. See [Statement import privacy](#statement-import-privacy).
- Apply layered, deterministic policy to financial text as described in [Financial text validation](#financial-text-validation).
- Never expose customer financial data to AI agents, external AI services, analytics or application logs.
- Use exclusively synthetic financial data in development and testing, including fixtures, examples and debugging.
- Support financial data export and permanent deletion, subject to documented backup retention policies.

## Authentication and session privacy

[Decision 06.1](requirements/user-management.md#061-authentication-and-session-management) governs authentication and financial access.

- Collect only essential authentication information. Require email verification for financial access and acceptance of the applicable Terms of Service and Privacy Policy for account activation. Do not require a display name or collect mobile numbers, dates of birth or identity verification documents. Exclude recovery phone numbers, security questions and identity document verification from recovery.
- Follow the [Decision 11.4 safeguards](ARCHITECTURE.md#authentication-and-authorisation). Store only salted password hashes and hashes of verification, reset and email change tokens. Never store plaintext passwords or confirmation values. Keep authentication secrets and financial information out of application and URL logs, analytics, AI agents, external AI services and persistent browser caches.
- Keep account and IP throttling data minimal and short-lived. Use generic responses to prevent account enumeration. Do not grant administrators access to customer financial records.
- Require HTTPS, server-side authentication and resource-level authorisation to isolate each user's financial data. Require recent authentication for sensitive operations, including email changes, financial data export and account deletion.
- Prohibit offline access to financial records. Keep financial records and authenticated responses out of persistent browser caches, including service worker caches. Clear temporary financial information and unsaved drafts on logout or session expiry. Invalidate all existing authenticated sessions after a successful password reset.

## Browser privacy

Apply the [browser controls](ARCHITECTURE.md#api-and-browser-controls) and [PWA cache restrictions](ARCHITECTURE.md#installation-caching-and-session-privacy). Revalidate authentication with the server before revealing financial information on pages restored from browser history. Block financial access offline. During recoverable network interruptions, preserve [unsaved entries](#unsaved-transaction-information) and [import review data](#temporary-processing-and-file-safety) only in memory while the session remains valid. Clear temporary financial state and drafts on logout or expiry.

## Operational logging

Apply an allowlist for structured operational logs across the application, database, reverse proxy, containers and infrastructure. Permit only non-sensitive fields such as application lifecycle events, sanitised error codes, response status, duration and aggregate resource utilisation.

- Exclude financial amounts, balances, descriptions, search queries, report filters, statement contents, extracted information and financial export contents.
- Exclude request and response bodies, authentication secrets, cookies, credentials, SQL parameter values and sensitive URL parameters, including on error paths.
- Rotate application-controlled operational logs automatically and expire them after seven days. Verify provider-managed logging and retention before introducing real users. [AI agents](../AGENTS.md#ai-agent-access) must never access live application logs.

## Onboarding privacy

- [Decision 06.2](requirements/user-management.md#062-user-onboarding) requires email verification before workspace initialisation. Onboarding collects no additional personal information, financial profiles, location information or banking credentials and includes no surveys or tracking permission requests.
- Initialise `Asia/Kolkata` directly as the [financial timezone preference](#financial-timezone-preference). Do not infer it from device location. Any future onboarding profiling requires separate approval and must comply with the approved privacy policies.

## Settings privacy

- [Decision 06.3](requirements/user-management.md#063-user-settings) limits Settings persistence to approved preferences and essential authentication information. Synchronise saved preferences across authenticated devices and enforce server-side validation and authorisation. Exclude display names, profile pictures, mobile numbers and additional personal information. Apply the [financial timezone privacy policy](#financial-timezone-preference) to the stored timezone preference.
- Require recent authentication for email changes and verify the new email address before replacing the current one. Preserve access through the current address when a change fails or remains incomplete. Notify the previous address after a successful change. Apply the [authentication and session privacy policy](#authentication-and-session-privacy) to password changes and session management.
- Provide access to the Privacy Policy, Terms of Service, financial data export and permanent user account deletion. Require recent authentication for export and user account deletion, and explicit confirmation for user account deletion. Apply the approved privacy and data isolation policies. [Decision 07.1](requirements/data-management.md#071-data-export) governs data export and [Decision 07.2](requirements/data-management.md#072-data-deletion) governs data deletion.

## Data export privacy

- Require recent authentication, HTTPS, server-side authorisation and user-level data isolation for complete and filtered downloads. Apply the [authentication and session privacy policy](#authentication-and-session-privacy) throughout.
- Limit exports to the approved data. For import history and provenance, follow the [statement import privacy policy](#statement-import-privacy). Exclude authentication secrets, password hashes, session tokens, internal security records, original statements, prohibited identifiers and deleted records. Use non-sensitive identifiers to preserve permitted relationships.
- Deliver downloads directly through the authenticated application. Prohibit email delivery, public download links and persistent application-managed export storage. Keep export data out of persistent application caches, application logs, analytics, AI agents and external AI services.
- Prevent CSV formula injection. Inform users before downloading that the files contain private financial information and remain outside Finventory's control after download.

## Data deletion privacy

- Require explicit confirmation for permanent record deletion and enforce feature-specific dependencies. Keep no hidden copies of deleted financial records. Retain only previously permitted metadata without deleted transaction contents. Apply the [approved export exclusions](#data-export-privacy) to subsequent downloads.
- Require recent authentication, entry of `DELETE` and explicit confirmation for permanent user account deletion. Enforce authentication, authorisation and user isolation on the server. Explain the deletion scope and offer optional export before processing begins. Previously downloaded exports remain outside Finventory's control.
- Follow the [durable deletion workflow](ARCHITECTURE.md#durable-deletion-workflow). Freeze affected operations and verify independent registry entries before destructive changes. Prevent further financial access and writes once account deletion begins. Keep partially deleted workspaces inaccessible during processing and recovery. Remove the complete workspace and authentication account from active systems, invalidate all sessions and clear temporary application data. Report completion only after active-system deletion succeeds and communicate backup retention separately under [Decision 07.3](requirements/data-management.md#073-backup-and-retention).

## Backup and retention privacy

- Use automated daily disaster recovery backups with 14-day lifecycle deletion. Independently enforce the absolute 30-day maximum. Encrypt before upload, in transit and at rest. Restrict and monitor access. Never place real financial backups in GitHub, GitHub Actions artifacts or AI-accessible environments. Keep customer financial information out of alerts.
- Remove deleted records and accounts from active systems under [Decision 07.2](requirements/data-management.md#072-data-deletion) and exclude them from subsequent backups. Existing encrypted backups may contain deleted data until they expire within the 30-day maximum. Disclose this retention in the Privacy Policy and account deletion confirmation.
- Never use backups to recover intentionally deleted records or accounts. Keep only internal identifiers, record types and deletion timestamps in the deletion registry. Exclude financial contents, email addresses and copies of deleted records. Keep the encrypted registry in a separate restricted private OCI bucket independent of database restores and VM loss. Keep entries immutable, including association and occurrence deletion markers, until all affected backups have actually expired. Only then remove the entries.
- Verify registry completeness and integrity, reapply deletions and invalidate restored sessions and outstanding authentication tokens before allowing access. Verify financial integrity and user isolation and keep restored data inaccessible when deletion safeguards cannot be verified. See [Decision 07.3](requirements/data-management.md#073-backup-and-retention).

## Transaction privacy restrictions

Decision 03.2 prohibits collecting or retaining the following through transaction entry and import.

- Bank account numbers, card numbers and UPI IDs.
- UTR numbers and other external transaction reference identifiers.
- Receipt images and financial document attachments.
- Merchant contact information and geolocation.
- Any identifiers or credentials prohibited by the approved policies above. Payment methods must never collect payment credentials or sensitive payment identifiers.

Apply [financial text validation](#financial-text-validation) to descriptions from both manual entry and statement import, including edits. See [Decision 03.2](requirements/transactions.md#032-transaction-fields-and-validation) for the description length limit and related validation requirements.

## Financial text validation

Apply Decision 03.R.09 to manual and imported transaction descriptions and edits, account names, category and subcategory names, recurring rule names and descriptions, and categorisation keywords and phrases.

- Validate all fields above at runtime using independent, deterministic implementations in TypeScript on the client and Java on the server. Fail closed locally and on the server. Revalidate permitted submitted fields at the server boundary. Never transmit locally rejected descriptions or allow privacy validation to be bypassed.
- Remove or reject PAN, Aadhaar, bank account numbers, full or masked card numbers, UPI IDs, UTR numbers and other external references, mobile numbers, email addresses, banking credentials, OTPs, names of people identified in statements, and any other potentially sensitive identifiers that cannot safely be retained. Preserve safe merchant names and meaningful general transaction context.
- Use the temporary outcomes **Safe**, **Sanitised**, **Uncertain** and **Prohibited**. An uncertain value requires correction or removal. Reject prohibited values. Allow optional descriptions to be cleared if safe sanitisation is uncertain. Require correction of mandatory names and never silently clear them.
- Reject affected submissions when server validation fails. Apply all-or-nothing persistence to imports. Never keep rejected values for debugging or reproduce them in errors, logs or analytics. Deterministic sanitisation has limited coverage and must never be presented as detecting every possible sensitive value.

### Acceptance criteria

- Use exclusively synthetic inputs. Run shared fixtures through both implementations. Verify identical Safe, Sanitised, Uncertain and Prohibited outcomes and permitted output text. Cover standard, masked and separated identifiers, several identifiers in one field, Unicode, whitespace and punctuation variations, and legitimate merchant names and numbers. Safe values retain meaningful context and repeating sanitisation yields the same result.
- Locally rejected descriptions produce no network submission. An uncertain optional description can be cleared, and a mandatory name needs correction. In synthetic client validation bypass checks, server validation rejects unsafe permitted fields without reproducing the rejected values. One failing approved import candidate blocks persistence of the entire batch. Inspect logs, analytics and errors for leakage and verify rejected text is absent.
- Exact patterns, detection algorithms and measurable accuracy criteria remain pending technical design.

## Financial timezone preference

Store only the selected financial timezone. Never request location permission, track location or retain timezone history. The setting changes only with explicit user confirmation. See the [financial timezone requirements](requirements/recurring-transactions.md#financial-timezone).

## Category name privacy

Apply the approved privacy policies to category and subcategory names. Prevent prohibited financial identifiers from being retained in either field. See [Decision 03.3](requirements/categories.md#033-categories-and-subcategories).

## Unsaved transaction information

Keep unsaved financial details only in temporary application memory. Never persist them in `localStorage`, `sessionStorage`, IndexedDB, service worker caches or server-side draft storage. Clear unsaved financial information on session expiry or logout. See [Decision 03.4](requirements/transactions.md#034-transaction-entry-experience) for form behaviour on interruptions, saving and discard.

## Transaction history search and summaries

Keep search history temporary. Never persist it or expose transaction search queries to logs, analytics, external search services or AI services. Do not persistently cache financial summaries on the device. See [Decision 03.5](requirements/transactions.md#035-transaction-history-search-and-filtering).

Apply the same financial summary restrictions to the [Dashboard and Reports](requirements/dashboard-reporting.md#approved-dashboard-and-financial-reporting-requirements). Limit summaries and drill-down records to the authorised user in the authenticated application. Keep report filters in temporary session state and clear them on logout or session expiry. Keep financial report data and filter values out of logs, analytics and external AI services. Exclude financial data and authenticated responses from service worker caches.

## Budget privacy

Apply the [financial summary restrictions](#transaction-history-search-and-summaries) to budget limits, utilisation metrics and related financial information. Make budget information accessible only to the authorised user in the authenticated application. Keep it out of persistent device caches, service worker caches, application logs, analytics, AI agents and external AI services. See the [budget calculation requirements](requirements/budgets.md#052-budget-utilisation-and-financial-calculation-rules).

Apply these restrictions to the Dashboard budget summary, contextual warnings and contributing transaction drill-down. Enforce authorisation for budget management actions and access to contributing transactions. Keep budget warnings inside the authenticated application, with no background notification processing, alert history, push, email or SMS. Confirm permanent budget deletion and remove its associated budget history while preserving financial transactions. See the [budget monitoring and lifecycle requirements](requirements/budgets.md#053-budget-monitoring-alerts-and-lifecycle).

## Recurring transactions and notifications

Apply the approved financial data and privacy validation rules to recurring rule names and descriptions. Recurring searches inherit the [transaction search privacy rules](#transaction-history-search-and-summaries). Deliver recurring notifications only in the app and show financial details only inside the authenticated application. Automatic recording creates Finventory records and must never access banking services or initiate actual payments. Preserve permanent financial data deletion rights for recurring data. On transaction deletion, remove its occurrence association and keep no hidden copy of the deleted transaction. Use only permitted occurrence information when offering Record Again. Import rollback may restore a prior unresolved occurrence where safe. See [Record Deleted and manual recovery](requirements/recurring-transactions.md#record-deleted-and-manual-recovery).

## Statement import privacy

[Decision 03.8](requirements/statement-imports.md#038-statement-imports-and-duplicate-detection) requires on-device unlocking, extraction, sanitisation, categorisation, duplicate and relationship matching, and review. Server-side statement processing and external AI, OCR and document processing services are prohibited.

### Permitted information and prohibited data

- Submit only explicitly approved, sanitised transaction records for persistence. Approved fields include transaction date, optional time, amount, financial direction, sanitised description, payment method, category, subcategory and internal account relationships. The server revalidates the approved records before saving.
- Use running balances and statement periods only for temporary local processing.
- Never transmit or persist originals, original filenames, passwords, raw extracted text, account holder names extracted from statements, account or card numbers, UPI IDs, UTR numbers, customer identifiers or other prohibited external references. Never retain hashes of external transaction identifiers or original statement fingerprints.
- Retain only the [approved minimal batch metadata and internal associations](requirements/statement-imports.md#0388-import-history-failure-recovery-and-rollback) for history. Keep excluded candidate details out of permanent history. Allow independent deletion of selected import history metadata and matching associations. Warn that this removes batch rollback capability and import provenance. Preserve financial transactions and refund, transfer and recurring relationships. Revalidate remaining dependencies before subsequent rollback and preserve financial data deletion rights. See [cross-batch rollback](requirements/statement-imports.md#cross-batch-rollback-and-dependency-resolution).

### Sanitisation and password handling

- Use the deterministic, non-AI [financial text validation rules](#financial-text-validation). Flag uncertain results and let users correct or clear descriptions. Descriptions are optional. Reject descriptions that fail privacy validation and enforce the 250-character limit under [Decision 03.2](requirements/transactions.md#032-transaction-fields-and-validation). Revalidate at the server boundary and keep prohibited values out of error messages.
- Request passwords only when needed and handle validation and unlocking locally. Mask passwords by default, offer a visibility toggle and allow retries after incorrect passwords. Clear them immediately after unlocking or cancellation. Never transmit, persist or log them.

### Temporary processing and file safety

- Keep temporary import data exclusively in application memory. On completion, cancellation, logout or authenticated session expiry, clear temporary data, release references, destroy parser instances and terminate workers. This cleanup cannot guarantee physical memory zeroisation. Web Workers do not provide a complete security sandbox. Browser refresh discards unsaved sessions. Recoverable network failures preserve review data only during a valid authenticated session.
- Keep temporary data out of browser storage, service worker caches, server-side drafts, failed statement archives, logs, analytics and crash reports. Keep financial import information out of logs and analytics.
- Validate the contents of untrusted files and reject malformed, unsupported or unsafe files. Never execute spreadsheet macros, formulas or embedded scripts and never automatically retrieve external references. Use exclusively synthetic statements during development and testing.

### Categorisation and matching

- Categorise locally using sanitised descriptions. Persist only explicitly approved categorisation rules and validate keywords and phrases for privacy. Never retain raw descriptions, merchant profiles or behavioural datasets. See [Decision 03.8.4](requirements/statement-imports.md#0384-categorisation-and-bulk-editing).
- Match statement candidates locally against relevant records retrieved through authenticated access. Never transmit unapproved candidates for duplicate or relationship matching. Revalidate duplicate risks and linked relationships before saving approved records. Field-based matching remains available after import history deletion. See [Decision 03.8.5](requirements/statement-imports.md#0385-duplicate-detection-across-entry-sources) and [Decision 03.8.6](requirements/statement-imports.md#0386-transfer-refund-and-recurring-transaction-matching).

## Public repository safeguards

- Use exclusively synthetic financial data in repository examples, fixtures, competition evidence packs, screenshots and demonstrations.
- Never commit credentials, secrets, personal information or actual financial records. Keep them out of issues, pull requests, review comments and attachments.
- Review staged changes before committing. Keep sensitive local files out of Git and use the [ignore rules](../.gitignore) as a safeguard against accidental staging.

## Pending decisions

- Which remaining fields are permitted outside the approved scope, and which exact sanitisation patterns, detection algorithms and accuracy criteria should apply? See the [deferred Decision 03 technical design](REQUIREMENTS.md#deferred-decision-03-technical-design).
