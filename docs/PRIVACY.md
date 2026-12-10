# Privacy

## Approved policies

- Do not collect or store PAN, Aadhaar, KYC documents, bank account numbers, card numbers, financial credentials or OTPs.
- Process financial statements entirely on the user’s device. Never transmit original statements, passwords or unsanitised statement contents to servers. Submit only explicitly approved, sanitised transaction records for persistence and revalidate them at the server boundary. See [Statement import privacy](#statement-import-privacy).
- Validate and sanitise manually entered and imported transaction descriptions. Prevent prohibited identifiers and credentials from entering retained transaction descriptions.
- Never expose customer financial data to AI agents, external AI services, analytics or application logs.
- Use exclusively synthetic financial data in development and testing, including fixtures, examples and debugging.
- Support financial data export and permanent deletion, subject to documented backup retention policies.

## Transaction privacy restrictions

Decision 03.2 prohibits collecting or retaining the following through transaction entry and import.

- Bank account numbers, card numbers and UPI IDs.
- UTR numbers and other external transaction reference identifiers.
- Receipt images and financial document attachments.
- Merchant contact information and geolocation.
- Any identifiers or credentials prohibited by the approved policies above. Payment methods must never collect payment credentials or sensitive payment identifiers.

Apply privacy validation and sanitisation to descriptions from both manual entry and statement import. See [Decision 03.2](REQUIREMENTS.md#032-transaction-fields-and-validation) for the description length limit and related validation requirements.

## Category name privacy

Apply the approved privacy policies to category and subcategory names. Prevent prohibited financial identifiers from being retained in either field. See [Decision 03.3](REQUIREMENTS.md#033-categories-and-subcategories).

## Unsaved transaction information

Keep unsaved financial details only in temporary application memory. Never persist them in `localStorage`, `sessionStorage`, IndexedDB, service worker caches or server-side draft storage. Clear unsaved financial information on session expiry or logout. See [Decision 03.4](REQUIREMENTS.md#034-transaction-entry-experience) for form behaviour on interruptions, saving and discard.

## Transaction history search and summaries

Keep search history temporary. Never persist it or expose transaction search queries to logs, analytics, external search services or AI services. Do not persistently cache financial summaries on the device. See [Decision 03.5](REQUIREMENTS.md#035-transaction-history-search-and-filtering).

## Recurring transactions and notifications

Apply the approved financial data and privacy validation rules to recurring rule names and descriptions. Recurring searches inherit the [transaction search privacy rules](#transaction-history-search-and-summaries). Deliver recurring notifications only in the app and show financial details only inside the authenticated application. Automatic recording creates Finventory records and must never access banking services or initiate actual payments. Preserve the approved permanent financial data deletion rights for recurring data. See [Decision 03.7](REQUIREMENTS.md#037-recurring-transactions).

## Statement import privacy

[Decision 03.8](REQUIREMENTS.md#038-statement-imports-and-duplicate-detection) requires on-device unlocking, extraction, sanitisation, categorisation, duplicate and relationship matching, and review. Server-side statement processing and external AI, OCR and document processing services are prohibited.

### Permitted information and prohibited data

- Submit only explicitly approved, sanitised transaction records for persistence. Approved fields include transaction date, optional time, amount, financial direction, sanitised description, payment method, category, subcategory and internal account relationships. The server revalidates the approved records before saving.
- Use running balances and statement periods only for temporary local processing.
- Never transmit or persist originals, original filenames, passwords, raw extracted text, account holder names extracted from statements, account or card numbers, UPI IDs, UTR numbers, customer identifiers or other prohibited external references. Never retain hashes of external transaction identifiers or original statement fingerprints.
- Retain only the [approved minimal batch metadata and internal associations](REQUIREMENTS.md#0388-import-history-failure-recovery-and-rollback) for history. Keep excluded candidate details out of permanent history. Allow independent history deletion, which removes batch rollback capability. Preserve financial data deletion rights.

### Sanitisation and password handling

- Use deterministic, non-AI sanitisation that removes prohibited identifiers while preserving meaningful context. Flag uncertain results and let users correct or clear descriptions. Descriptions are optional. Reject descriptions that fail privacy validation and enforce the 250-character limit under [Decision 03.2](REQUIREMENTS.md#032-transaction-fields-and-validation). Revalidate at the server boundary and keep prohibited values out of error messages.
- Request passwords only when needed and handle validation and unlocking locally. Mask passwords by default, offer a visibility toggle and allow retries after incorrect passwords. Clear them immediately after unlocking or cancellation. Never transmit, persist or log them.

### Temporary processing and file safety

- Keep temporary import data exclusively in application memory. Clear it on completion, cancellation, logout or authenticated session expiry. Browser refresh discards unsaved sessions. Recoverable network failures preserve review data only during a valid authenticated session.
- Keep temporary data out of browser storage, service worker caches, server-side drafts, logs, analytics and crash reports. Keep financial import information out of logs and analytics.
- Validate the contents of untrusted files and reject malformed, unsupported or unsafe files. Never execute spreadsheet macros, formulas or embedded scripts and never automatically retrieve external references. Use exclusively synthetic statements during development and testing.

### Categorisation and matching

- Categorise locally using sanitised descriptions. Persist only explicitly approved categorisation rules and validate keywords and phrases for privacy. Never retain raw descriptions, merchant profiles or behavioural datasets. See [Decision 03.8.4](REQUIREMENTS.md#0384-categorisation-and-bulk-editing).
- Match statement candidates locally against relevant records retrieved through authenticated access. Never transmit unapproved candidates for duplicate or relationship matching. Revalidate duplicate risks and linked relationships before saving approved records. Field-based matching remains available after import history deletion. See [Decision 03.8.5](REQUIREMENTS.md#0385-duplicate-detection-across-entry-sources) and [Decision 03.8.6](REQUIREMENTS.md#0386-transfer-refund-and-recurring-transaction-matching).

## Public repository safeguards

- Use exclusively synthetic financial data in repository examples, fixtures, screenshots and demos.
- Never commit credentials, secrets, personal information or actual financial records. Keep them out of issues, pull requests, review comments and attachments.
- Review staged changes before committing. Keep sensitive local files out of Git and use the [ignore rules](../.gitignore) as a safeguard against accidental staging.

## Pending decisions

- Which remaining financial fields are permitted, and what detailed sanitisation patterns and validation methods apply to transaction descriptions and rule text? See the [Decision 03.8 details for human review](REQUIREMENTS.md#decision-038-details-for-human-review).
- What data is included in export and permanent deletion?
- Will backups exist? If so, what retention period applies, when do deleted records expire from backups, and how will restores respect earlier deletions?
