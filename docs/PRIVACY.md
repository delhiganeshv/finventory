# Privacy

## Approved policies

- Do not collect or store PAN, Aadhaar, KYC documents, bank account numbers, card numbers, financial credentials or OTPs.
- Prefer on-device financial statement processing. Never persist original financial statements on servers, including in temporary files or backups.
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

## Public repository safeguards

- Use exclusively synthetic financial data in repository examples, fixtures, screenshots and demos.
- Never commit credentials, secrets, personal information or actual financial records. Keep them out of issues, pull requests, review comments and attachments.
- Review staged changes before committing. Keep sensitive local files out of Git and use the [ignore rules](../.gitignore) as a safeguard against accidental staging.

## Pending decisions

- Which remaining financial fields are permitted, and what detailed sanitisation rules apply to transaction descriptions and other permitted fields?
- What data is included in export and permanent deletion?
- Will backups exist? If so, what retention period applies, when do deleted records expire from backups, and how will restores respect earlier deletions?
