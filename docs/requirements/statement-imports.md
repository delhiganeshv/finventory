# Statement imports and duplicate detection

[Requirements index](../REQUIREMENTS.md)

## 03.8 Statement Imports and Duplicate Detection

The project owner approved all eight subdecisions on 10 December 2026. These are functional requirements for the Expense Tracker. Apply the [Decision 11.8 parser selections and processing architecture](../ARCHITECTURE.md#on-device-statement-processing). Implementation remains pending.

[Decision 10.7](../DECISIONS.md#decision-107--statement-imports-and-duplicate-detection) approves the [Batch 7 references](../../DESIGN.md#batch-7--statement-imports-and-duplicate-detection) and [implementation considerations](../../DESIGN.md#batch-7-implementation-considerations). The existing [statement import privacy policy](../PRIVACY.md#statement-import-privacy) applies throughout.

### Final import workflow refinements

[Decision 10.7.1](../DECISIONS.md#decision-1071--final-import-workflow-refinements) resolves the review and counting questions below. Use the same definitions across extraction, review, financial impact preview, completion and Import History.

| Measure | Counting rule |
| --- | --- |
| Non-transaction rows | Count separately during temporary extraction only. Omit them from extracted and excluded transaction candidates and retain neither their count nor details in permanent history. |
| Extracted candidates | Count transaction candidates before matching, exclusion or conversion to logical records. Preserve this count independently of how many financial records are created. |
| Matched existing | Count confirmed matches separately. They create no new financial record and have no repeat balance impact. |
| Excluded candidates | Include skipped candidates once. A proposed skip awaits review. A confirmed match belongs in Matched Existing. |
| New financial records | Preview new records and report only committed records as imported. Count each logical transfer once across both sides. Count each new linked transfer charge separately as an Expense. |
| Failed batch | All-or-nothing persistence leaves zero newly committed records, associations or balance changes. Show the failure and recovery options. No permanent failed-batch history is required. Verify an uncertain outcome before retrying. |

Keep permanent history limited to the [approved metadata](#minimal-import-history). Explicit removal of an import matching association marks its associated batch Partially Modified even when the financial record is unchanged. [Independent history deletion](#privacy-and-deletion) removes the selected history itself.

### 03.8.1 Import Scope and Supported Formats

- Support CSV, XLSX, text-based PDF and password-protected text-based PDF.
- Use generic spreadsheet imports with configurable column mapping and institution-specific PDF extraction.
- Reject unsupported PDF layouts rather than producing unreliable transaction records.
- Introduce additional institution-specific compatibility incrementally.
- Support bank accounts, credit cards, compatible digital wallet statements and cash transaction imports through CSV/XLSX.
- Require an existing active financial account. Apply the [account lifecycle and eligibility requirements](accounts.md#014-account-lifecycle).
- Apply the [per-session processing limits](#processing-limits).
- Allow sequential imports and overlapping statement periods with duplicate detection.
- Process statements entirely on the user's device.
- Require explicit approval before saving extracted transactions.
- Maintain mobile and desktop feature parity.
- Display imported, skipped and failed transaction counts in the completion experience.

#### Deferred scope

Defer XLS, scanned PDFs, screenshots, XML, OFX, QIF, investment account imports, multi-file and multi-account imports, direct banking integrations, RBI Account Aggregator integration, email and SMS extraction, scheduled imports, OCR and AI-based statement interpretation.

Universal PDF extraction and advanced similarity matching remain deferred. Deferral grants no exception to the prohibitions on server-side statement processing, AI document processing or external OCR.

### 03.8.2 Statement Processing and Privacy

Process statement imports on the user’s device as required by the [statement import privacy policy](../PRIVACY.md#statement-import-privacy).

#### Data boundaries

- Never transmit original statements, passwords or unsanitised statement contents to servers.
- Extract, sanitise, categorise and review candidates locally.
- Submit only explicitly approved, sanitised transaction records and [permitted metadata](#minimal-import-history) for persistence.
- Revalidate approved records at the server boundary.
- Never fall back to server-side statement processing.
- Never use external AI, OCR or document-processing services.

#### Permitted information

Retain only approved transaction fields, including transaction date, optional time, amount, financial direction, sanitised description, payment method, category, subcategory and internal account relationships.

Use running balances and statement periods only during temporary local processing.

#### Prohibited information

Never persist or transmit original statements, raw extracted text, original filenames, statement passwords, account holder names extracted from statements, account and card numbers, UPI IDs, UTR numbers, customer identifiers or other prohibited external references.

Do not retain hashes of external transaction identifiers or original statement fingerprints.

#### Description sanitisation

- Use deterministic, non-AI sanitisation under the [financial text validation policy](../PRIVACY.md#financial-text-validation). Never transmit descriptions that fail local privacy validation.
- Remove prohibited identifiers while preserving meaningful transaction context.
- Flag uncertain sanitisation results.
- Require correction or safe removal of uncertain descriptions and revalidate before approval. Acknowledgement alone cannot bypass privacy validation.
- Allow transactions without descriptions.
- Reject descriptions that fail privacy validation.
- Apply the [Decision 03.2 description limit](transactions.md#032-transaction-fields-and-validation) of 250 characters.
- Revalidate descriptions at the server boundary.
- Never include prohibited values in server-side error messages.

#### Password-protected statements

- Request passwords only when required.
- Unlock and validate passwords locally.
- Mask passwords by default and offer visibility toggling.
- Allow retries after incorrect passwords.
- Clear passwords immediately after unlocking or cancellation.
- Never transmit, log or persist passwords.

#### Temporary data lifecycle

- Keep temporary import data exclusively in application memory.
- On completion, cancellation, logout or session expiry, follow the [parser and memory cleanup rules](../PRIVACY.md#temporary-processing-and-file-safety).
- Do not restore unsaved import sessions after browser refresh.
- Preserve temporary review data during recoverable network failures while the authenticated session remains valid.
- Prohibit persistence in browser storage, service worker caches, server-side drafts, logs, analytics and crash reports.

#### Processing limits

| Scope | Limit |
| --- | --- |
| Import session | One file and one selected active account |
| XLSX selection | One worksheet |
| File size | 10 MB |
| PDF length | 100 pages |
| Expanded XLSX contents | 100 MB |
| Extracted transaction candidates before matching or exclusions | 5,000 |
| Active parsing time | 60 seconds |
| Transaction description | 250 characters |

Treat the new size, page, candidate and time limits as configurable initial defaults. Enforce them during processing, including during decompression. Stop safely on excess resource use without silently truncating results. Preserve the existing description and session rules.

#### Security

- Treat all imported files as untrusted.
- Validate file contents rather than relying solely on extensions.
- Never execute spreadsheet macros, formulas or embedded scripts.
- Prevent automatic retrieval of externally referenced resources.
- Reject malformed, unsupported or unsafe files.
- Use exclusively synthetic statements for development and testing.

Render extracted text as plain text. Apply a restrictive Content Security Policy. Guard against compressed-file expansion and excessive resource consumption independently of worker isolation.

### 03.8.3 Transaction Extraction and Normalisation

#### Column mapping

- Automatically suggest spreadsheet column mappings and require user confirmation.
- Allow users to correct suggested mappings.
- Use predefined extraction rules for recognised PDF layouts.
- Allow reviewing and correcting extracted candidates regardless of file format.
- Support separate debit/credit columns, signed amounts and amounts with direction indicators.
- Require sufficient information to establish date, amount and financial direction.
- Support optional descriptions, transaction times, payment methods and temporary running balances.
- Allow selecting one worksheet per XLSX import.

#### Dates

- Support common numeric, ISO, month-name and Excel date formats.
- Default ambiguous numeric dates to DD/MM/YYYY with explicit confirmation.
- Allow alternative date format selection.
- Prefer transaction dates over value or settlement dates.
- Reject invalid dates and flag dates outside the [existing transaction validation limits](transactions.md#032-transaction-fields-and-validation).
- Never substitute missing dates with today's date. Apply the [financial timezone](recurring-transactions.md#financial-timezone) to future-date validation.

#### Amounts and direction

- Support Indian and international number grouping, signed amounts, parentheses and debit/credit indicators.
- Require confirmation of ambiguous sign conventions.
- Normalise amounts to positive values with up to two decimal places.
- Reject zero amounts and invalid precision without silent rounding.
- Interpret bank debits as balance reductions and credits as balance increases.
- Interpret credit card debits as liability increases and credits as liability reductions, accounting for institution-specific conventions.
- Keep financial direction separate from final transaction classification.

#### Extraction validation

- Exclude confidently identified headers, footers, empty rows, opening and closing balances, carried-forward balances and statement totals.
- Retain actual fee and interest transactions.
- Flag unrecognised or ambiguous rows for review.
- Display non-transaction row counts separately during temporary extraction under the [counting rules](#final-import-workflow-refinements).
- Use available statement totals and running balances for temporary consistency checks.
- Warn about inconsistencies without automatically creating balance adjustments.
- Describe these checks as consistency checks only.
- Allow correction or exclusion of invalid candidates.
- Never invent missing financial information or silently merge similar rows.

Defer saved mapping templates, multi-worksheet aggregation, foreign currency conversion, OCR, AI extraction and automatic discrepancy correction.

### 03.8.4 Categorisation and Bulk Editing

Use deterministic categorisation suggestions with user review.

#### Suggestion priority

1. User-defined categorisation rules.
2. Previously confirmed matching sanitised descriptions.
3. Built-in keyword rules.
4. Type-specific Uncategorized fallback.

Flag conflicting suggestions for review rather than arbitrarily selecting a category.

#### Categorisation rules

Each rule supports the following fields.

- Matching keyword or phrase.
- Exact Match or Contains condition.
- Income or Expense transaction type.
- Category and optional subcategory.
- All accounts or selected accounts.
- Active or Disabled status.

Apply case-insensitive matching against sanitised descriptions.

- Offer an optional Remember This Categorisation action, disabled by default.
- Persist only explicitly approved rules.
- Suggest active and financially compatible categories.
- Support [inline category creation under Decision 03.4](transactions.md#034-transaction-entry-experience) and apply [Decision 03.3 category eligibility and lifecycle rules](categories.md#033-categories-and-subcategories).
- Never automatically create categories.
- Never overwrite explicit user selections.
- Do not classify Transfers or Refunds automatically using keyword rules.

#### Bulk editing

Support bulk category, subcategory and payment method changes, exclusion, restoration and clearing descriptions.

Restrict operations to financially compatible selected candidates.

Do not support bulk changes to amounts, dates, accounts or financial direction. Require individual review for Transfers and Refunds.

#### Rule management

- Provide categorisation rule management within Settings.
- Support creation, editing, enabling, disabling, deletion and search by keyword or category.
- Apply changes only to future suggestions.
- Automatically disable rules referencing archived accounts or categories.
- Require manual reactivation after restoration.
- Never modify saved transactions retroactively.
- Apply the [financial text validation policy](../PRIVACY.md#financial-text-validation) to rule keywords and phrases.
- Perform categorisation processing locally.
- Do not retain raw descriptions, merchant profiles or behavioural datasets.

Defer AI categorisation, regular expressions, advanced conditions, automatic category creation, retroactive bulk categorisation and shared rule libraries.

### 03.8.5 Duplicate Detection Across Entry Sources

Use deterministic exact and probable matching across Manual, Imported and Recurring transactions. Use the [entry source classifications under Decision 03.5](transactions.md#entry-source-classification).

#### Matching fields

Require matching account, exact amount and financial direction.

Use transaction date and sanitised description as primary matching information. Use time, payment method and category as supporting information. Treat entry source as context only.

Category differences must not prevent duplicate detection.

#### Confidence levels

- High: same account, amount, direction, date and meaningful normalised description.
- Possible: same account, amount, direction and date, with differing or unavailable descriptions.
- Possible: same account, amount and direction, with matching descriptions within plus or minus one calendar day.
- No Match: applicable matching conditions are not satisfied.

Default high-confidence candidates to proposed exclusion pending review. Require review of possible duplicates.

Never treat matching confidence as proof of duplication.

#### Resolution

- Allow skipping candidates, importing anyway after confirmation, viewing existing records and editing candidates.
- Repeat validation and duplicate detection after relevant edits.
- Never automatically replace, merge or delete existing transactions.
- Warn about possible duplicates during [manual entry](transactions.md#034-transaction-entry-experience) and require explicit confirmation before saving.
- Detect repeated and overlapping imports.
- Detect duplicates involving Recurring transactions.

#### Identical legitimate transactions

- Use one-to-one matching between existing records and candidates within an import session. When candidates compete for a saved record, require explicit selection of the candidate to match. Review the others independently and never choose a winner automatically.
- Never collapse identical rows solely because their fields match.
- Flag potentially repeated rows for review.
- Allow users to confirm legitimate identical transactions.

#### Privacy and integrity

- Match statement candidates locally against relevant existing records retrieved through authenticated access.
- Never transmit unapproved candidates for matching.
- Do not retain external identifiers, their hashes or statement fingerprints.
- Revalidate duplicate risks before persistence.
- Prevent accidental duplicates caused by repeated submissions, concurrent requests and retries.
- Distinguish accidental duplicate submissions from intentional identical transactions.

Defer AI similarity detection, configurable thresholds, automatic merging, cross-currency matching and advanced merchant matching.

### 03.8.6 Transfer, Refund and Recurring Transaction Matching

Use deterministic relationship suggestions with explicit user confirmation.

#### Transfers

Use the following information to suggest matches.

- Distinct tracked accounts.
- Identical amounts.
- Opposite financial effects, accounting for credit card liabilities.
- Same date or plus or minus one calendar day.
- Compatible descriptions or payment methods where available.

Support matching existing transfer sides and creating a complete logical transfer when the first statement is imported. Apply [Decision 03.1 financial classification](transactions.md#031-transaction-management-and-transaction-types) and [Decision 03.6 transfer eligibility](reconciliation.md#0363-transfer-edge-cases-and-charges).

- Never create an additional transfer side when the logical transfer already exists.
- Match each existing transfer side to at most one candidate per import session.
- Require selection when multiple destination accounts are possible.
- Treat credit card repayments, ATM withdrawals and wallet top-ups as internal transfer candidates.
- Require explicit classification under an eligible transaction type or exclusion when a proposed transfer involves an untracked account.
- When transfer dates differ, require the user to confirm one logical transaction date before accepting the transfer.
- Apply the [approved separate linked expense rules for transfer charges](reconciliation.md#0363-transfer-edge-cases-and-charges). Follow the approved [credit card payment allocation and billing rules](reconciliation.md#0366-credit-card-payment-allocation-and-billing-edge-cases) for recorded card repayments.
- Offer navigation to correct existing misclassified transactions explicitly.
- Apply the [archived-account reversal restrictions](reconciliation.md#0364-transfer-editing-and-deletion) to imported reversals.

#### Refunds

Suggest original expenses using sanitised descriptions, eligible original expense dates and remaining refundable amounts.

Use account and payment method compatibility as supporting information.

- Detect already recorded refunds as possible duplicates.
- Require confirmation of original expense associations.
- Allow partial refunds and different eligible receiving accounts.
- Apply [credit card refund allocation](reconciliation.md#credit-card-refund-allocation) when the refund is received by the original card. A refund to another account leaves the original card’s liability and billed dues unchanged.
- Reject refunds exceeding remaining refundable amounts.
- Apply [Decision 03.6.1](reconciliation.md#0361-refund-handling-and-reporting) when an original expense is unavailable. A refund requires an existing expense. For a purchase before the account opening date, offer the explicit balance adjustment allowed by that decision.
- Never create missing historical expenses automatically.
- Require review of unknown credits before financial classification. Never automatically classify unidentified credits as Income.

#### Recurring occurrences

Apply these suggestions to the [occurrence statuses defined in Decision 03.7](recurring-transactions.md#0374-execution-and-missed-occurrences).

- Upcoming: do not automatically fulfil.
- Pending Confirmation: suggest fulfilment.
- Recorded: check existing transactions for duplicates.
- Failed: allow resolution through matching imports.
- Skipped: do not automatically reopen.
- Record Deleted: use the [explicit manual recovery flow](recurring-transactions.md#record-deleted-and-manual-recovery) for recreation and the [rollback exception](#cross-batch-rollback-and-dependency-resolution) where applicable.

When an import fulfils an unresolved occurrence by recording a transaction, apply the following requirements.

- Create only one financial transaction.
- Mark the occurrence Recorded.
- Preserve internal transaction, occurrence and rule relationships.
- Use Imported as the [entry source](transactions.md#entry-source-classification).
- Do not modify the recurring rule.

#### Automatic recurring duplicate prevention

When a possible duplicate already exists, move an automatic occurrence to Pending Confirmation instead of generating another transaction.

Allow users to associate the existing record, confirm a separate legitimate transaction or skip the occurrence.

Do not permanently change the rule's recording mode.

#### Relationship safeguards

- Never automatically convert existing Income or Expense records into Transfers or Refunds.
- Never silently alter existing financial records.
- Prevent one transaction from fulfilling multiple recurring occurrences.
- Preserve existing entry sources when matching saved records.
- Revalidate linked relationships and apply the [Decision 03.6 dependency requirements](reconciliation.md#036-refund-transfer-and-reconciliation-edge-cases).
- Perform statement candidate matching locally.

Defer automatic linking without confirmation, split transfers, refunds spanning multiple original expenses, cross-currency matching and AI relationship detection.

### 03.8.7 Import Review, Validation and Confirmation

Provide bulk review with exception-based validation.

#### Temporary candidate statuses

- Ready
- Needs Review
- Possible Duplicate
- Invalid
- Excluded
- Matched Existing

These statuses apply only to the temporary import review. The [system-controlled transaction types](transactions.md#031-transaction-management-and-transaction-types) govern saved financial records.

#### Review workspace

- Display extracted candidate counts and review status summaries.
- Search sanitised descriptions.
- Filter by status, date, direction, category and transaction type.
- Default to Needs Review when unresolved candidates exist.
- Sort by date, amount and review status.
- Allow individual editing of applicable permitted fields.
- Support approved bulk editing.
- Provide side-by-side duplicate comparisons.
- Allow viewing and restoring excluded candidates.
- Support individual selection, all visible and all matching candidates.
- Maintain mobile and desktop feature parity.

#### Confirmation

- Require resolution or explicit exclusion of unresolved candidates before confirmation.
- Allow bulk exclusion after reviewing affected counts.
- Never silently discard unresolved candidates.
- Require explicit final import approval.

#### Financial impact preview

Show the following counts, totals and balances before approval.

- Extracted candidate count and separate new financial record count under the [approved counting rules](#final-import-workflow-refinements).
- Matched existing transaction count.
- Excluded candidate count.
- Income, gross expenses, refunds and transfer amounts.
- Current and expected balances for every affected account.

Existing matched transactions must not affect balances again.

#### Final validation

Revalidate mandatory fields, privacy restrictions, account and category eligibility, dates, amounts, duplicate risks, concurrent changes, refund limits, transfer relationships and recurring occurrence fulfilment.

Preserve the [existing non-blocking insufficient balance and exceeded credit limit warnings](transactions.md#034-transaction-entry-experience).

Require renewed confirmation when relevant changes alter the approved result.

#### Session behaviour

- Confirm discard when cancelling.
- Clear temporary data after cancellation, completion or session expiry.
- Lose unsaved sessions after browser refresh.
- Preserve temporary review data during recoverable network failures while the session remains valid.
- Disable repeated submissions while processing.
- Return validation failures for correction.
- Show completion summaries after successful imports.

Defer persistent import drafts, cross-device continuation, automatic approval, custom layouts and unsanitised error exports.

### 03.8.8 Import History, Failure Recovery and Rollback

#### Persistence

- Use all-or-nothing persistence for an approved import.
- Include financial records, linked transfers, refunds and recurring occurrence associations in the same logical operation.
- Leave existing records unchanged if the operation fails.

#### Minimal import history

Limit permanent import history to the following metadata.

- Internal import batch ID.
- Import timestamp.
- Associated Finventory account.
- File format.
- Extracted, imported, matched and excluded counts.
- Internal transaction associations.
- Import status.

Do not retain original filenames, statement periods, original contents, statement fingerprints, hashes or excluded candidate details.

Provide Import History within transaction management, defaulting to newest first. Link to the associated records in [Transaction History](transactions.md#035-transaction-history-search-and-filtering).

Support filtering by account, import date, file format and status, and navigation to associated transactions.

#### Failure recovery

- Allow another file selection after processing failure.
- Return validation failures to review without persistence.
- Preserve temporary review data during recoverable network failures.
- Check submission outcomes before retrying uncertain submissions.
- Recover previously committed results when responses are lost.
- Prevent duplicate creation during retries.
- Generate a unique internal operation UUID and reuse it when retrying the same approved submission.
- Clear local data after session expiry while preserving successfully committed imports.
- Do not persist failed drafts or raw extraction errors.

#### Dependency-aware rollback

- Allow rollback after explicit confirmation and financial impact preview.
- Remove eligible newly imported transactions.
- Preserve previously existing matched transactions.
- Remove both sides of imported transfers together.
- Recalculate original expenses when imported refunds are removed.
- Block rollback when imported expenses have unresolved refund dependencies.
- Block rollback when subsequently edited transactions require individual resolution.
- Do not delete already-deleted transactions again.
- Apply the [existing transfer reversal and deletion restrictions](reconciliation.md#0364-transfer-editing-and-deletion) and [refund dependency rules](reconciliation.md#0362-refund-editing-and-deletion).
- Apply the recurring association safeguards in [cross-batch rollback](#cross-batch-rollback-and-dependency-resolution).
- Apply rollback as an all-or-nothing operation.
- Never reverse actual banking transactions or initiate payments.

#### Cross-batch rollback and dependency resolution

- Block rollback when a subsequent batch depends on records created by the selected batch. Identify every blocker, including applicable refund, reversal, linked transaction and recurring dependencies. Provide navigation to the affected transactions and batches. Preserve unrelated records and never cascade rollback automatically.
- Let the user explicitly remove import matching associations while keeping the financial records, correct or delete dependent transactions under existing restrictions, or roll back dependent batches independently. On removal of an association, update import history and explain that the corresponding statement entry is no longer represented by the association.
- When rollback removes an imported transaction that fulfilled an occurrence, restore the prior unresolved occurrence status where safe. If rollback only removes an import-created occurrence association, preserve the pre-existing transaction. Block rollback when subsequent changes to an occurrence relationship require resolution. Require manual review of restored occurrences and never automatically regenerate records.
- Show financial impact for every affected account and revalidate all dependencies immediately before applying rollback. Prevent concurrent changes from invalidating rollback eligibility. Preserve original entry sources. Use internal associations for dependency tracking and keep original statements and prohibited identifiers out of that process.

#### Import batch statuses

- Completed.
- Partially Modified when associated imported records are subsequently edited or deleted, or when an import matching association is explicitly removed.
- Rolled Back.

Failed and cancelled imports do not require permanent history entries.

#### Privacy and deletion

- Allow independent deletion of import history metadata. Remove only the selected metadata and its import matching associations. Preserve financial transactions and refund, transfer and recurring relationships. Revalidate remaining dependencies before any later rollback operation.
- Warn that metadata deletion removes batch rollback capability and import provenance.
- Continue field-based duplicate detection after history deletion.
- Preserve permanent financial data deletion rights.
- Never retain original statements for recovery or rollback.
- Keep financial import information out of logs and analytics.

Defer partial, automatic and cascading rollback, automated dependency resolution, advanced dependency visualisation, restoration of rolled-back batches, persistent failed import history, import analytics and cross-device recovery.

### Acceptance criteria

- **Resource boundaries.** Use synthetic files at and just beyond each configured limit. Verify that valid inputs at the limit pass the resource checks and excessive inputs stop safely without partial imports. Include a small XLSX exceeding the expansion limit, a parsing timeout and 5,001 candidates before matching. Enforce one file, one account, one worksheet for XLSX and the 250-character description limit.
- **Parser safety and precision.** Verify local on-demand loading and dedicated worker use for expensive parsing. Render markup literally under the restrictive Content Security Policy. Verify that a CSV amount of `90071992547409.93` becomes exactly `9007199254740993` paise and matches the equivalent authorised record without floating-point conversion.
- **Cleanup.** On completion, cancellation, logout and expiry, verify that parser instances are destroyed, workers terminate and temporary references are released. Check that no failed statement archive or server draft remains.
- **Supported inputs.** On mobile and desktop, a user can import multiple files sequentially, choosing one file and one active account each time. A synthetic CSV or XLSX can populate a cash account. Recognised statements from bank accounts, credit cards and compatible wallets work in their supported formats. An unsupported PDF layout, a scanned PDF, a malformed file and a file with misleading extension and unsupported contents each fail safely. After failure, the user can select another file.
- **Spreadsheet and PDF extraction.** A synthetic XLSX with two worksheets processes only the selected sheet, after the user confirms or corrects suggested mappings. Separate debit and credit columns, signed amounts, and amount-plus-direction columns identify the same financial effects when correctly mapped. A recognised text PDF uses its layout rules and produces the expected dates, amounts and directions for the synthetic statement, with every genuine transaction represented and corrections available. Opening balances, totals, empty rows and other recognised metadata contribute to the excluded row count. Fees and interest remain transactions. Unrecognised rows require review. An inconsistent running balance prompts a warning without creating an adjustment.
- **Date and amount fidelity.** An ambiguous date such as `03/04/2026` defaults to 3 April after confirmation and changes to 4 March if the user selects month-first for the same year. Valid Excel, ISO and month-name dates resolve to the expected calendar date. Transaction dates take precedence over settlement dates. Missing dates never become today's date. Invalid dates are rejected and dates outside existing limits are flagged. Synthetic amounts using Indian and international grouping normalise to the expected positive amount with up to two decimal places. Zero, excess precision and unknown direction require correction or exclusion. Bank debits reduce balance and bank credits increase it. Credit card debits increase liability and card credits reduce it under the applicable confirmed convention.
- **Local security and passwords.** A synthetic protected statement prompts only when needed, masks the password with an optional visibility toggle, allows retry and clears the password after unlocking or cancellation. Files, passwords, raw text, filenames and unapproved candidates never appear in network requests, server storage, client persistent storage, logs, analytics or crash reports. Embedded macros, formulas and scripts never run and external references are never fetched. There is no server processing fallback.
- **Sanitisation and privacy validation.** A candidate with synthetic prohibited identifiers never persists those values or their hashes. Acknowledging an uncertain description leaves approval blocked until the user corrects or safely clears it and validation passes. An empty description is accepted. A description that fails privacy validation or exceeds 250 characters cannot be saved. Apply the [financial text validation acceptance criteria](../PRIVACY.md#acceptance-criteria), including synthetic identifier variants and server rejection of an attempted local bypass. Only approved sanitised records are submitted for persistence, and the server rejects prohibited values without echoing them. Running balances and statement periods remain temporary and local.
- **Categorisation and editing.** A compatible user-defined rule takes precedence over confirmed descriptions and built-in keywords. Conflicting suggestions require review. An unmatched Income or Expense uses its type-specific Uncategorized option. A user selection survives repeated suggestions. Remember This Categorisation is off by default. A confirmed rule can be managed in Settings, respects account scope and case-insensitive matching, and is disabled on archive until manually reactivated after restoration. Changes leave previously saved transactions unchanged. Bulk category, subcategory and payment method edits, exclusion, restoration and description clearing apply to compatible selections. Changes to dates, amounts, accounts and direction and review of Transfers or Refunds are individual.
- **Duplicate confidence and resolution.** A saved synthetic ₹300 record with the same account, date, direction and meaningful normalised description yields High confidence despite a different category or source. A missing or different description on the same date, or a matching description one calendar day away, yields Possible. A different account, amount or direction yields No Match. High confidence proposes exclusion, and possible matches require review. The user can compare, view, skip, edit or explicitly import anyway. A relevant edit reruns matching. Manual entry warns, and repeat and overlapping imports check Manual, Imported and Recurring records without changing the existing records.
- **Legitimate identical transactions.** When two identical synthetic candidate rows overlap one saved record, the user must explicitly select the matching row before association. The saved record is matched at most once. The other row can be reviewed and confirmed as a legitimate separate transaction. Repeating an approved operation creates no extra records, while intentionally approved identical transactions remain possible.
- **Credit and transfer review.** An unidentified synthetic credit stays unclassified until reviewed, even if an Income keyword matches. A proposed transfer to an untracked account remains unresolved until explicitly classified or excluded. For eligible sides dated 10 and 11 December, confirmation is blocked until the user confirms one transaction date for both sides.
- **Candidate and record counts.** Extract a header, a closing balance and four synthetic candidates. Match one existing expense, skip one candidate, exclude another and save one logical transfer with a separately entered linked charge. Show two temporary non-transaction rows, four extracted candidates, one match, two exclusions and two new records (transfer and charge). The matched expense has no second balance effect. History retains no non-transaction row details or excluded contents.
- **Transfer and refund integrity.** A synthetic ₹1,000 repayment from a bank account to an eligible credit card can create one complete logical transfer after confirmation. Importing the card side later matches the existing side once and has no second balance effect. Multiple possible accounts or differing dates require review. A transfer charge uses a separate linked Expense. A synthetic ₹200 partial refund of an eligible ₹500 expense can go to a different eligible account, with confirmation and inheritance of category. A further refund above the remaining cap or with an invalid relationship is rejected. An unidentified credit does not automatically become Income, and a missing historical expense is never fabricated.
- **Recurring integrity.** Upcoming and Skipped occurrences are not automatically fulfilled or reopened. Pending Confirmation and eligible Failed occurrences can be resolved by a confirmed import. Recorded occurrences trigger duplicate checks. Fulfilment that creates a transaction creates one record with Imported as its source, marks the occurrence Recorded and preserves internal links without modifying the rule. A possible duplicate during automatic execution moves the occurrence to Pending Confirmation. The user can associate the existing record with its original source, confirm a separate transaction or skip. One transaction cannot fulfil two occurrences.
- **Review and financial approval.** Both form factors provide search, filters, sorting, selection, comparison and restoration with the specified review statuses. The review defaults to Needs Review when candidates are unresolved. The user must resolve or explicitly exclude every unresolved candidate and confirm the final import. For a batch with one matched existing transaction, its value contributes nothing to the previewed balance changes. The preview shows the required counts, financial totals and balances of every affected account. Non-blocking warnings remain visible. A concurrent change that invalidates a category, account, duplicate decision, link or amount is revalidated before persistence. When a change alters the approved result, renewed confirmation is required.
- **Atomic commit and retry.** If a synthetic batch includes a transfer, refund and recurring association and one operation fails final validation, the batch reports zero new records, leaves no partial associations or balance changes and requires no permanent failed-batch entry. Concurrent submissions revalidate affected records, refundable amounts and occurrence fulfilment. If the successful response is lost, checking the operation UUID recovers the committed outcome and retrying with the same UUID creates no duplicate records or associations. A recoverable network failure preserves temporary review while authenticated. Completion, confirmed cancellation, logout, expiry and refresh clear unsaved data as specified. Completion shows imported, skipped and failed transaction counts.
- **History and rollback.** A completed synthetic batch is discoverable by date, account, format and status and links to its transactions. Its metadata contains only the approved fields. Later edits or deletions mark it Partially Modified. Confirmed rollback previews the effects, preserves matched existing transactions, removes an eligible imported transfer as a unit, recalculates the refundable amount when a refund is removed, skips already-deleted records and restores eligible recurring occurrences to their prior unresolved status for manual review. An unresolved refund, reversal or subsequent edit that blocks rollback leaves the entire batch unchanged. A successful rollback marks the batch Rolled Back and creates no banking activity. Deleting its history separately warns that batch rollback and provenance will be lost, removes only the selected metadata and import matching associations, preserves financial records and their refund, transfer and recurring relationships, and leaves field-based duplicate detection available.
- **Cross-batch dependencies.** A synthetic batch creates an expense and a transfer. A later batch matches the transfer and creates a refund against the expense. Attempting rollback of the first batch identifies both blockers, links to the records and batches, and leaves all records unchanged. Explicitly removing the transfer match marks the later matching batch Partially Modified without changing either transfer side. Resolving the refund through ordinary validation or independently rolling back its batch permits revalidation of the first rollback. A concurrent blocking change prevents any partial rollback.
- **Recurring links on rollback.** An imported transaction that fulfilled a previously unresolved occurrence is removed and the occurrence is restored for manual review when safe. If only an import-created association is removed, the existing transaction and original source remain. If the relationship was subsequently changed and requires resolution, the entire rollback is blocked. Neither case automatically generates another transaction.

## Deferred Decision 03 product refinements

Obtain human approval before implementing the affected functionality. See the [shared Decision 03 refinements](../REQUIREMENTS.md#deferred-decision-03-product-refinements).

| Topic | Status | Resolution stage | Original questions |
| --- | --- | --- | --- |
| Initial statement compatibility | Deferred — Pending Approval | Statement import planning | Which institutions and PDF layouts are supported first? |
| Competing candidates, unknown credits and transfer review | Resolved — Approved | [Decision 10.7.1](../DECISIONS.md#decision-1071--final-import-workflow-refinements) | How should review handle competing matches, unidentified credits, untracked accounts and differing transfer dates? |
| Import counts and batch statuses | Resolved — Approved | [Decision 10.7.1](../DECISIONS.md#decision-1071--final-import-workflow-refinements) | How do candidate counts differ from new records, and what happens when a matching association is removed? |
| Transfer charges during rollback | Deferred — Pending Approval | Import implementation planning | What options should rollback offer when a charge linked to an imported transfer was created outside the batch and does not itself block rollback under the existing dependency rules? |

## Deferred Decision 03 technical design

See also the [shared technical design topics](../REQUIREMENTS.md#deferred-decision-03-technical-design).

- Specific financial institutions and PDF layouts, compatible stable parser versions and exact sanitisation patterns and detection algorithms remain open.
- Benchmark the initial resource limits and mobile performance in Phase 1 using exclusively synthetic statements.
