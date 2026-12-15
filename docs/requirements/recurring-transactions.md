# Recurring transactions

[Requirements index](../REQUIREMENTS.md)

## 03.7 Recurring Transactions

[Decision 10.6](../DECISIONS.md#decision-106--recurring-transactions) approves the [Batch 6 designs](../../DESIGN.md#batch-6--recurring-transactions) for recurring rules, schedules, occurrence review and recovery, history, projections and in-app reminders. Apply the [implementation considerations](../../DESIGN.md#batch-6-implementation-considerations) alongside the existing [acceptance criteria](#acceptance-criteria) and [cross-period projection rules](#cross-period-recurring-projections).

### 03.7.1 Recurring Transaction Behaviour

- Configure automatic recording or manual confirmation per rule, with manual confirmation as the default. Fixed amounts support either mode. Variable amounts require manual confirmation and may have an estimate.
- Keep rules and scheduled occurrences separate from recorded financial transactions. Include only recorded transactions in actual financial calculations. Treat successfully generated records as ordinary transactions. Prevent future-dated records and duplicate generation. Distinguish automatic from user-confirmed recording.
- Automatic recording creates records in Finventory only. It must never initiate actual payments or access banking services.
- Defer automatic subscription discovery, bank-linked verification, predictive detection, automatic payments and AI-based recurring suggestions.

### 03.7.2 Supported Transaction Types and Fields

Support recurring Income, Expense and Transfer, including fixed credit card repayments under the approved transfer and [billing rules](reconciliation.md#0366-credit-card-payment-allocation-and-billing-edge-cases). Refund and Balance Adjustment are ineligible.

| Field | Requirement | Default |
| --- | --- | --- |
| Rule name | Mandatory, user-defined, up to 50 characters | Empty |
| Transaction type | Mandatory | Expense |
| Amount type | Mandatory | Fixed |
| Amount | Required for fixed and an optional estimate for variable | Empty |
| Account | Mandatory | Existing account selection rules |
| Category | Mandatory for Income and Expense | Type-specific Uncategorized |
| Subcategory | Optional | None |
| Description | Optional | Empty |
| Payment method | Optional | None |
| Frequency | Mandatory | Monthly |
| Start date | Mandatory | Today for a directly created rule. For a rule from an existing transaction, use the next aligned date after today. |
| End condition | Mandatory | No end date |
| Recording mode | Mandatory | Manual confirmation |

- Transfers require source and destination accounts in place of a single account and category. Require active accounts and applicable active categories. Apply existing category-derived behaviour and transaction validation. Allow duplicate rule names and apply [recurring privacy rules](../PRIVACY.md#recurring-transactions-and-notifications) to names and descriptions.
- Allow direct creation and a prefilled form from an existing eligible transaction. Creating a rule from a transaction does not itself duplicate that transaction. Future start dates are available for rules only.
- Maintain internal links between the recorded transaction, occurrence and rule. Use the [Decision 03.5 entry source rules](transactions.md#entry-source-classification) and distinguish automatic from user-confirmed recording.
- Defer automatically calculated variable amounts, recurring refunds, recurring balance adjustments, dynamic credit card repayments, recurring transfer charge templates and custom fields.

### 03.7.3 Frequency and Scheduling Rules

- Support Daily, Weekly, Monthly and Yearly, each at a configurable positive integer interval. When the original scheduling day is unavailable, use the last valid day of that month. A February 29 anchor uses February 28 in non-leap years. Preserve the original anchor to avoid drift. Also offer an explicit Last Day of Month option.
- Use today as the default for a directly created rule. Make the first occurrence due today if the start date is today. Allow future start dates and reject past start dates for new rules.
- When creating a rule from an existing transaction, preserve the original calendar anchor and interval alignment, including last-valid-day and leap-year behaviour. Suggest the next aligned date strictly after today. Recalculate the suggestion when frequency or interval changes. Allow explicit overrides, including today. An explicitly selected start date becomes the new anchor.
- Use historical source dates to calculate the schedule without generating historical occurrences or counting the source transaction against the new rule's occurrence limit. Changes to or deletion of the source transaction leave the rule intact. Apply duplicate detection when occurrences become due.
- Offer no end date by default, an inclusive end date on or after the start date, or a positive integer occurrence limit. Skipped, failed and Record Deleted occurrences count toward the limit. Paused dates contribute zero to the count.
- Use the [financial timezone](#financial-timezone) to schedule by calendar date without exact-time guarantees. Preview the next three scheduled dates, or fewer if the rule ends earlier. Keep scheduled dates on weekends and holidays.
- Defer multiple weekdays per rule, business-day scheduling, custom calendar expressions, hourly recurrence and event-based scheduling.

#### Financial timezone

- Use one user-configured financial timezone, defaulting to `Asia/Kolkata`. Provide a searchable Financial Timezone setting with standard IANA identifiers. Require explicit confirmation to change it and ignore device timezone changes.
- Use the preference for transaction date defaults, future-date validation, recurring scheduling, relative date filters and credit card reminders. Timezone changes affect future execution and reminder eligibility. Preserve historical transaction dates, scheduling anchors and all existing occurrence dates, including pending, failed and skipped occurrences.
- If the financial date advances, apply the existing recovery rules to newly due occurrences. If it moves backwards, never regenerate processed occurrences. Preserve calendar dates through daylight saving changes and prevent duplicate occurrences and reminders during timezone changes.
- Store only the selected timezone preference. Never request location permissions or retain location or timezone history. See the [timezone privacy policy](../PRIVACY.md#financial-timezone-preference).

Defer per-account and per-rule timezones, travel-based switching and exact-time execution.

### 03.7.4 Execution and Missed Occurrences

- Support background scheduled processing and catch-up recovery. Automatic processing continues while the user is logged out. Process missed eligible occurrences in chronological order according to recording mode. Preserve the original scheduled date for automatically generated transactions. Use the [Decision 11.9 Spring scheduler and PostgreSQL execution state](../ARCHITECTURE.md#recurring-transaction-execution).
- Record eligible automatic occurrences only when no possible duplicate exists. Create **Pending Confirmation** occurrences for manual recording. Preserve skipped occurrences and omit dates missed during intentional pauses.
- Persist occurrences when due or when tracking is otherwise required. Calculate [future projections](#cross-period-recurring-projections) on demand without storing every future occurrence of an indefinite rule.
- Use **Upcoming**, **Pending Confirmation**, **Recorded**, **Skipped**, **Failed** and **Record Deleted** for occurrences independently of the five system-controlled financial transaction types.
- Let the user confirm an occurrence with predefined values or edit its amount, date, account, category and applicable optional fields first. Apply changes only to that occurrence. Allow individual confirmation of overdue occurrences and require confirmation before skipping an individual occurrence.
- Revalidate transaction requirements during execution. Preserve non-blocking insufficient balance and exceeded credit limit warnings. Block generation with archived accounts or categories. Retry temporary failures automatically and require user correction for invalid configurations. Never silently substitute an account or category.
- Stop scheduling at the end condition and retain unresolved occurrences. Give each occurrence a unique internal identity. Prevent duplicate generation and concurrent duplicate confirmations. Failed execution must leave no partial financial records. A failed occurrence counts toward the occurrence limit and can still recover. Never automatically regenerate a deleted transaction.
- Recalculate affected balances and summaries after successful recording. Exclude occurrences without recorded transactions from actual financial calculations. Apply [Decision 03.8 matching and duplicate prevention](statement-imports.md#0386-transfer-refund-and-recurring-transaction-matching). Move an automatic occurrence with a possible duplicate to Pending Confirmation.
- Defer bulk confirmation, bulk skipping, exact-time guarantees, configurable retry policies and automatic correction of invalid rules.

### 03.7.5 Editing, Pausing and Deletion

- Allow editing rule name, amount, amount type, accounts, categories, subcategories, description, payment method, frequency, interval, recording mode and end condition. Lock the original start date once the first occurrence becomes due. Preview revised upcoming dates before confirming schedule changes.
- Apply edits only to future occurrences. Preserve recorded transactions, existing occurrence counts and pending or failed occurrence values. Allow individual correction of pending or failed occurrences and prevent schedule edits from regenerating processed occurrences.
- Support **Active**, **Paused**, **Completed** and **Cancelled** rules. Preserve completed and cancelled rules as history and allow duplication of either. Resume paused rules from the next scheduled date and omit occurrences missed during the pause. Paused dates do not count toward limits and calendar end dates still apply. Allow resolution of existing pending and failed occurrences while paused.
- Allow permanent cancellation of future scheduling. On cancellation, offer to retain unresolved occurrences for review or explicitly skip them. Delete unused rules only after confirmation. Block individual deletion of rules with occurrence history and offer cancellation for used rules. Duplicate a cancelled rule to schedule it again.
- Apply ordinary transaction editing and deletion rules to associated transactions. Keep the rule and Recorded status when a linked transaction is edited. Apply the [Record Deleted requirements](#record-deleted-and-manual-recovery) when it is deleted.
- Automatically pause affected rules when associated accounts or categories are archived and display the reason. Require manual resumption after restoration. Block account or category deletion while referenced by an active or paused rule until the dependency is resolved. Reflect category name changes and require rule review and revalidation if a category's transaction type changes. Keep the associated account or category unless the user changes it.
- Defer bulk rule management, retroactive changes, temporary overrides and automatic resumption.

#### Record Deleted and manual recovery

- After an associated financial transaction is deleted, remove the association and mark the occurrence **Record Deleted**, regardless of entry source. It still counts toward the occurrence limit and contributes nothing to actual or expected totals. Never regenerate its transaction automatically.
- Show the occurrence in Occurrence History and omit it from Needs Attention by default. Provide an explicit **Record Again** action that opens manual confirmation for historical occurrences on active, paused, completed or cancelled rules.
- Prefill only permitted occurrence information. Keep no hidden copy of the deleted transaction. Revalidate the transaction and check for duplicates before recreating it. Reuse the occurrence without increasing the occurrence count, mark it Recorded on success and recalculate affected balances and summaries. Preserve [permanent financial data deletion rights](../PRIVACY.md#recurring-transactions-and-notifications).
- Apply the [import rollback exception](statement-imports.md#cross-batch-rollback-and-dependency-resolution) when it safely restores an occurrence to its prior unresolved status. Require manual review in that case.
- The exact retained occurrence fields remain [deferred under Decision 07.2](data-management.md#deferred-and-outside-mvp-scope-for-deletion).

### 03.7.6 Notifications and Recurring Transaction Overview

Use in-app notifications only and keep financial details inside the authenticated application. Group repetitive notifications where practical and prevent duplicate notifications during retries. Offer optional reminders 1, 3 or 7 days before a scheduled date. Apply [recurring privacy rules](../PRIVACY.md#recurring-transactions-and-notifications).

| Event | Behaviour |
| --- | --- |
| Confirmation required | Notify |
| Automatic transaction recorded | Optional, disabled by default |
| Automatic execution failed | Notify |
| Rule automatically paused | Notify |
| Rule completed | Notify |
| Upcoming occurrence | Optional, disabled by default |
| Insufficient balance or exceeded credit limit | Notify |

Provide a dedicated section within transaction management and keep the existing primary navigation. Display active rule count, pending confirmation count, expected current-month income and expected current-month expenses. Default to Needs Attention when unresolved occurrences exist and to Upcoming otherwise.

| Section | Content |
| --- | --- |
| Needs Attention | Pending confirmations, failed occurrences and automatically paused rules |
| Upcoming | Scheduled occurrences within the next 30 days |
| All Rules | Active, paused, completed and cancelled rules |
| Occurrence History | Recorded, skipped, pending, failed and Record Deleted occurrences |

- Search rule names and descriptions. Filter by status, transaction type, account, category, frequency and recording mode. Default to ascending next scheduled date, with rules that have no next date last. Offer name, amount and creation date sorting. Sort occurrence history by newest scheduled date by default. Reuse relevant [Decision 03.5 interaction patterns](transactions.md#035-transaction-history-search-and-filtering).
- Distinguish actual, expected and remaining expected amounts. Attribute actual transactions to their recorded transaction dates and projections to scheduled occurrence periods. Prevent double-counting recorded amounts.
- Include fixed amounts and available variable estimates. Identify projections containing failed or unconfirmed occurrences, identify missing variable estimates without inventing amounts, and update projections when a failed occurrence is corrected. Remove skipped occurrences and retain unresolved occurrences when a rule is paused or cancelled with unresolved occurrences retained.
- Exclude paused dates, cancelled future occurrences and transfers from expected income and expenses. Keep unresolved amounts out of actual balances, income, expenses, budgets and net savings. Provide navigation to recoverable failed occurrences through Needs Attention.
- Defer external notification channels, calendar integrations, subscription analytics, annual projections and advanced cash flow forecasting.

#### Actual and expected totals

| Occurrence status | Actual totals | Expected totals |
| --- | --- | --- |
| Upcoming | No | Yes |
| Pending Confirmation | No | Yes |
| Failed (recoverable) | No | Yes |
| Recorded | Yes | Yes, using recorded amount |
| Skipped | No | No |
| Record Deleted | No | No |

#### Cross-period recurring projections

[Decision 10.5.1](../DECISIONS.md#decision-1051--final-reporting-refinements) resolves the Decision 03 reporting-period refinement. Apply the eligibility table above independently to income and expenses.

- Count actual activity once on the saved transaction date. Attribute expected activity to the scheduled occurrence period. For a Recorded occurrence replace the scheduled amount or estimate with the recorded amount, even when saved in another period.
- Calculate remaining expected amounts from eligible Upcoming, Pending Confirmation and recoverable Failed occurrences scheduled within the selected period. Use fixed amounts and available variable estimates. Flag missing estimates without inventing a value. A Recorded occurrence contributes nothing remaining regardless of its transaction date.
- Keep earlier unresolved occurrences separately accessible through Needs Attention. Do not carry them into the selected period. Remaining expected amounts are part of expected totals. Never add projections to actuals or count an occurrence twice. Unresolved projections cannot affect actual balances, income, expenses, budgets or net savings.

### Acceptance criteria

- **Rule setup and recording.** Fixed rules can use either mode and default to manual confirmation. Variable rules accept an optional estimate and require manual confirmation. A prefilled rule does not immediately duplicate its source. A future schedule is accepted, while a future-dated financial record is blocked. Recurring records identify their source and distinguish the recording modes. Automatic recording never sends a payment or accesses a banking service.
- **Calendar and limits.** A synthetic monthly rule anchored on 31 January 2027 previews 31 January, 28 February and 31 March. A yearly rule anchored on 29 February 2028 falls on 28 February in 2029 and returns to 29 February in 2032. Last Day of Month continues to select each month's final calendar date. A start date of today is due today in the configured timezone, past starts are rejected, and the inclusive end date and next-three-date preview respect the end condition. For a limit of three, one recorded, one skipped and one failed occurrence exhaust the limit, while paused dates contribute zero. Recovering the failed occurrence does not increment the occurrence count again.
- **Rule from a past transaction.** With 31 March 2027 as today, a monthly rule based on 31 January 2027 proposes 30 April and then 31 May. Changing to a two-month interval proposes 31 May. An explicit 30 March start is rejected, and selecting today explicitly makes 31 March the new anchor. The historical transaction neither schedules past occurrences nor counts toward the limit, and editing or deleting it leaves the rule intact.
- **Financial timezone.** A new preference defaults to `Asia/Kolkata`. Choosing a standard IANA timezone through search changes future execution and reminder eligibility, entry defaults, future-date checks and relative filters only after confirmation. At a date boundary, switching to a later financial date triggers recovery of newly due work. Switching back or crossing daylight saving does not generate duplicate records or reminders, rewrite occurrence dates or change historical transaction dates. Device timezone changes have no effect.
- **Startup and scheduled recovery.** With synthetic users logged out, interrupt processing across multiple due dates. Restart with a scheduled cycle due and verify runs do not overlap. Repeat with a database interruption and recover on the next cycle. Verify chronological catch-up across batch boundaries with original automatic dates, no paused dates and no replay of skipped or intentionally deleted records.
- **Atomicity and isolation.** Interrupt one occurrence before commit. Verify no partial recording, schedule advancement or success notification. Other rules and users continue. Retry after recovery and again after a successful commit. Verify one occurrence per rule and date, one schedule advance and no duplicate notifications. Race execution with confirmation or import matching and verify at most one fulfilling transaction. An occurrence restored by rollback still requires manual review.
- **Projection and recording modes.** Repeated previews of an indefinite rule leave no permanent series of future occurrences. At the due date, manual entries and possible automatic duplicates await confirmation without affecting actuals. An eligible automatic record without a possible duplicate affects actuals once.
- **Recovery and duplicate protection.** Eligible missed occurrences are processed chronologically after an interruption, including while the user is logged out. Automatic records retain their original scheduled dates, and overdue manual occurrences can be confirmed individually with changes limited to that occurrence. If a possible duplicate already exists, automatic recording follows [Decision 03.8](statement-imports.md#0386-transfer-refund-and-recurring-transaction-matching) and moves the occurrence to Pending Confirmation. Repeated execution or concurrent confirmations create at most one record. A failed execution leaves no partial financial records, a retry can recover the same occurrence, and a deleted financial record is never automatically recreated.
- **Editing and dependencies.** A schedule edit previews the revised dates and leaves prior transactions, counts and pending or failed values intact. Archiving a referenced account or category pauses the rule with a reason. Restoration requires manual resumption, and missed dates during the pause are excluded. Active and paused dependencies block deletion of their account or category. Used rules can be cancelled with a choice for unresolved occurrences and keep historical links.
- **Cross-period recording.** A ₹1,000 recurring expense scheduled in December is recorded with a January transaction date for ₹950. Verify this occurrence’s contributions after recording.

  | Period | Actual expense | Expected recurring expense | Remaining expected expense |
  | --- | ---: | ---: | ---: |
  | December | ₹0 | ₹950 | ₹0 |
  | January | ₹950 | ₹0 | ₹0 |

  Before recording, the pending ₹1,000 remains in December’s expected and remaining amounts and is accessible through Needs Attention in January. It contributes nothing to January’s projections.

- **Actuals and projections.** A synthetic ₹1,000 fixed expense and a recoverable failed variable expense estimated at ₹500 contribute ₹1,500 to expected expenses in their scheduled period. The failed occurrence contributes nothing to actuals, shows a review indicator and can be opened from Needs Attention. When it records for ₹450 in a later period, the projection for its scheduled period uses ₹450 once and actuals show ₹450 on the transaction date. Show remaining expected amounts separately and mark missing estimates without estimating them. If skipped, the occurrence contributes nothing. Paused dates, cancelled future dates, deleted records and transfers contribute nothing to expected income and expenses. Retained unresolved occurrences remain projected.
- **Deleted records.** Editing an associated manual, Imported or Recurring transaction leaves the occurrence Recorded. Deleting it clears the association and sets Record Deleted, preserving its occurrence count and history entry without adding it to Needs Attention by default or either total. On a cancelled or other historical rule, Record Again requires manual confirmation, uses only permitted occurrence data, revalidates and checks duplicates. On success it reuses the occurrence and updates affected balances and summaries. Import rollback follows the separate restoration rules.
- **Overview and privacy.** The overview shows the approved sections, counts and default view. In-app notifications follow the event defaults, use the selected reminder lead time and avoid duplicates across retries. Financial details are visible only within the authenticated application, and rule search follows the existing query privacy restrictions.

## Deferred Decision 03 product refinements

Obtain human approval before implementing the affected functionality. See the [shared Decision 03 refinements](../REQUIREMENTS.md#deferred-decision-03-product-refinements).

| Topic | Status | Resolution stage | Original questions |
| --- | --- | --- | --- |
| Retained occurrence fields after deletion | Deferred — Pending Approval | Privacy and data design | Which occurrence fields should remain available for Record Again after deletion, subject to existing minimisation and permanent-deletion rights? |

## Deferred Decision 03 technical design

See also the [shared technical design topics](../REQUIREMENTS.md#deferred-decision-03-technical-design).

- [Scheduling implementation details](../ARCHITECTURE.md#pending-decisions) include retry backoff, batch sizes and performance validation.
