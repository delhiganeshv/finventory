# Refunds, transfers and reconciliation

[Requirements index](../REQUIREMENTS.md)

[Decision 10.4](../DECISIONS.md#decision-104--transactions-and-categories) approves the [Batch 4 designs](../../DESIGN.md#batch-4--transactions-and-categories) for transfers, linked charges, reversals, refunds and linked expense management. Apply the [implementation considerations](../../DESIGN.md#batch-4-implementation-considerations) alongside the requirements and acceptance criteria below.

## 03.6 Refund, Transfer and Reconciliation Edge Cases

The project owner approved the [Batch 3 reconciliation and credit card design references](../../DESIGN.md#batch-3--accounts-and-credit-card-management) in [Decision 10.3](../DECISIONS.md#decision-103--accounts-and-credit-card-management). Follow the [implementation considerations](../../DESIGN.md#batch-3-implementation-considerations) and the [existing acceptance criteria](#acceptance-criteria) for balance reconciliation, billing, confirmation, discrepancies, repayment allocation and card metrics.

### 03.6.1 Refund Handling and Reporting

- Record completed refunds only, with an existing expense reference. Support full, partial and multiple refunds up to the original expense amount. Reject standalone refunds and any refund beyond the remaining refundable amount.
- Allow any eligible receiving account, including an active account different from an archived original payment account. Preserve the inherited category and subcategory even when archived.
- For refunds relating to purchases before the account opening date, allow an explicit balance adjustment in place of an invalid historical expense.
- Classify cashback and promotional rewards unrelated to expense reversals as Income. Treat final successful chargebacks as refunds. Omit failed or cancelled payments without an actual debit. When a debit and reversal both occurred, record the actual financial events.
- Derive **Not Refunded**, **Partially Refunded** and **Fully Refunded** from the cumulative refund amount. Apply refunds on their actual transaction dates and preserve earlier reporting periods. Allow negative net expenses.
- Defer pending refund tracking, reminders, dispute management and standalone refunds. Apply [Decision 03.8](statement-imports.md#0386-transfer-refund-and-recurring-transaction-matching) to refund suggestions during statement review.

### 03.6.2 Refund Editing and Deletion

- Allow edits to refund amount, receiving account, date, description and payment method subject to the existing validation rules. Keep the original expense reference fixed. To correct an incorrect association, delete and recreate the refund.
- Inherit category and subcategory changes from the original expense automatically. Allow changes to the expense amount only if cumulative refunds fit within the revised amount. Allow expense account changes subject to existing validation and reject an expense date change that places a linked refund before the expense.
- Block conversion of an expense to Income and deletion of the expense while associated refunds exist. Explain dependency restrictions and provide navigation to linked records. Allow refund deletion after confirmation.
- Show financial impact before destructive operations. Recalculate affected balances, expense totals, remaining refundable amounts and refund statuses after changes. Revalidate cumulative refund limits during concurrent changes and apply related updates in full or preserve the prior records. Preserve [permanent data deletion rights](../PRIVACY.md#approved-policies).

### 03.6.3 Transfer Edge Cases and Charges

- Support transfers between distinct eligible accounts owned by the user, including credit card repayments and cash withdrawals. Classify external payments by actual financial purpose. Reject new transfers involving archived accounts and warn about insufficient balances while allowing otherwise valid transfers.
- Allow an optional charge as a separate linked Expense. Default the charged account to the source and allow either source or destination. Require an expense category and use the transfer date as the charge date.
- Omit failed transfers without a debit. Record completed reversals as new linked reverse transfers. Apply the standard refund rules to refunded transfer charges.
- Count each transfer once in unified history. Include charges in expense and budget calculations and exclude the transfer amounts. Provide navigation between transfers, charges and reversals.
- Defer pending transfer tracking and foreign exchange handling.

### 03.6.4 Transfer Editing and Deletion

- Keep both sides together as one logical transaction and keep the Transfer type fixed. Allow edits to amount, accounts, date, description and payment method subject to the dependency rules below. Recalculate balances for all affected accounts, including previously associated accounts.
- Preserve the charge amount when the transfer amount changes. Synchronise charge dates with transfer date changes and update the linked expense when its charged account changes. Apply refund dependency checks to charge edits and removals. Propagate charge category changes to linked refunds.
- When deleting a transfer, explicitly offer to retain its charge as an independent expense or delete the charge. Remove the association when retaining it. Block charge deletion while associated refunds exist.
- Allow partial and multiple reversals up to the original transfer amount, in the opposite direction between the original accounts. While linked reversals exist, block edits to the original amount, accounts and date and block deletion of the original. Allow description corrections. Allow reversal deletion after confirmation and applicable dependency validation.
- Block a new manual or imported reversal when either original account is archived. Keep historical transactions accessible, explain the restriction and link to the [manual restoration action](accounts.md#014-account-lifecycle). Revalidate the reversal after explicit restoration. Never automatically restore, rearchive or substitute an account. Apply the existing zero-balance condition before rearchiving.
- Show financial impact before destructive operations. Prevent orphaned relationships and apply linked transaction changes in full or preserve the prior records.

### 03.6.5 Balance Reconciliation and Adjustments

- Support reconciliation for cash, bank, digital wallet and credit card accounts. Require restoration before reconciling an archived account. Accept an actual balance from the user and calculate the difference against the read-only calculated balance as of the selected date. For credit cards, use the [signed balance reconciliation rules](#signed-credit-card-balance-reconciliation).
- Default the date to today and allow valid historical dates. Revalidate the calculated balance before saving. Encourage recording or correcting known transactions before using an adjustment. On confirmation, record an explicit Balance Adjustment for a non-zero difference. Preserve transaction-derived balances and skip adjustment creation for zero differences.
- Allow adjustment edits, confirmed deletion and repeat reconciliation through new adjustments. Recalculate subsequent balances following backdated changes. Preserve existing adjustment records when historical transactions change unless the user explicitly edits or deletes them.
- Include adjustments in account balances and net financial position. Exclude them from income, expenses, budgets, net savings and transfer totals.
- Defer detailed statement reconciliation, transaction-level reconciliation statuses, reconciliation locks and automated discrepancy resolution. [Decision 03.8 import consistency checks](statement-imports.md#0383-transaction-extraction-and-normalisation) can warn about discrepancies during review.

#### Signed credit card balance reconciliation

- Accept a non-negative actual amount and require an explicit **Outstanding Liability** or **Excess Credit** selection. Convert Outstanding Liability to a positive signed balance and Excess Credit to a negative signed balance. Zero represents a fully settled card with either selection.
- At the selected reconciliation date, calculate the adjustment as actual signed balance minus the read-only calculated signed balance. Exclude available credit from the reconciliation input.
- For a non-zero difference, record the positive magnitude and the corresponding increase or decrease direction under the existing Balance Adjustment validation and confirmation rules. An increase raises the signed balance and a decrease lowers it. A zero difference creates no adjustment.
- Keep confirmed statement dues unchanged by the balance adjustment and display billing discrepancies separately. Apply the existing balance adjustment reporting exclusions.

### 03.6.6 Credit Card Payment Allocation and Billing Edge Cases

- Use a statement-cycle-based model. Calculate expected statement amounts from configured billing cycles and use the last calendar day when a configured billing date is unavailable in a shorter month. Keep opening credit card liabilities outside automatic billing-cycle allocation.
- Track total outstanding liability, statement amount, remaining statement due, unbilled amount, calculated available credit and excess credit. Use the [approved credit card metrics](#credit-card-metrics-and-presentation).
- Allocate payments automatically to the oldest outstanding statement dues first, then to unbilled outstanding amounts. Count carried-forward dues only once. Support partial payments, full payments and overpayments. Apply pre-statement payments against current outstanding amounts. Apply excess credit toward subsequent purchases.
- Let users confirm or correct statement amounts and due dates. Distinguish calculated values, user-confirmed values and actual issuer values. Correcting a statement amount alone leaves account balances unchanged. Offer reconciliation when a confirmed statement exposes a discrepancy.
- Apply the [credit card refund allocation rules](#credit-card-refund-allocation) to refunds received into the original card account.
- Restore outstanding liability and recalculate allocations after payment reversal. Classify issuer-charged interest and late payment fees as expenses. Recalculate affected billing values following historical transaction changes and flag discrepancies with confirmed statements. Balance adjustments from [signed credit card reconciliation](#signed-credit-card-balance-reconciliation) leave confirmed statement dues unchanged.
- Derive **Unpaid**, **Partially Paid** and **Paid** statement statuses. Show **Overdue** independently when dues remain unpaid after the due date. Base existing in-app reminders on remaining statement dues and due dates.
- Defer EMI management, automatic interest and penalty calculations, minimum amount due tracking, issuer-specific allocation rules, reward points and automatic statement retrieval.

#### Credit card refund allocation

- Apply pre-statement refunds received into the original card account against unbilled amounts. Reflect post-statement refunds immediately in that card's liability. Reduce billed dues for those refunds only after user confirmation, and apply no second reduction to liability during allocation. A refund received into another account changes neither the original card's liability nor its billed dues.
- Allocate a confirmed post-statement refund first to the statement containing the original expense, up to its remaining dues. Apply any remainder to other outstanding statements oldest first, then to unbilled outstanding amounts and then to excess credit. If the original statement is paid in full or cannot be identified, start with the oldest outstanding dues. Keep ordinary repayments oldest first.
- Present outstanding liability and billed dues separately and show an allocation discrepancy indicator when billed dues exceed outstanding liability. Keep each original confirmed statement amount separate from remaining dues. Prevent negative statement dues and duplicate refund allocation.
- Recalculate allocations and flag affected confirmed statements after refund edits or deletion. Let users correct remaining statement dues through the existing confirmation workflow. Distinguish calculated allocations from issuer behaviour.

#### Credit card metrics and presentation

| Metric | Calculation |
| --- | --- |
| Outstanding liability | `max(0, signed outstanding balance)` |
| Excess credit | `max(0, −signed outstanding balance)` |
| Calculated available credit | Credit limit minus signed outstanding balance |
| Credit utilisation (%) | `max(0, signed outstanding balance ÷ credit limit × 100)` |

- Show available credit labelled as calculated and display excess credit separately. Available credit can exceed the limit. Show negative available credit with an exceeded-limit warning.
- Show 0% utilisation on fully repaid or overpaid cards. Allow numeric utilisation over 100% and cap the visual indicator at 100%. Hide available credit and utilisation when no limit is configured. A configured limit must be positive. Recalculate metrics when it changes.
- Include excess credit once as a positive financial position. Exclude available credit from assets and overpayments from income.

### Acceptance criteria

- **Refund reporting.** A synthetic ₹1,000 expense in January with completed refunds of ₹300 in February and ₹700 in March progresses through Not Refunded, Partially Refunded and Fully Refunded. January expenses remain ₹1,000. If the ₹300 refund is February's only expense-related event, February net expenses are −₹300. A further refund fails validation. An eligible active receiving account remains available even if the original payment account is archived, and archived inherited category references are preserved.
- **Refund dependencies and concurrency.** With ₹700 already refunded on a synthetic ₹1,000 expense, simultaneous refund requests for ₹200 and ₹150 cannot both succeed. A rejected change leaves balances, links and totals intact. An expense edit below the refunded total, an expense date after a refund, an Income conversion, and expense deletion while a refund exists all fail. Correcting category information propagates to refunds. Confirmed refund deletion shows impact and restores the refundable amount and derived status after recalculation.
- **Transfer charges and history.** A synthetic ₹1,000 transfer with a ₹20 source charge changes the source by −₹1,020 and destination by ₹1,000. Unified history has one logical transfer and a separate linked expense. Only the ₹20 enters expense and budget totals. Changing the transfer amount preserves the charge amount, changing the date updates the charge date, and reassigning the charged account updates the expense and relevant balances. Invalid linked changes leave the prior records intact.
- **Transfer reversals and deletion.** A synthetic ₹1,000 transfer can have linked reverse transfers of ₹300 and ₹700. Attempts to exceed ₹1,000 or use a different routing fail. While the reversals exist, changing the original amount, date or accounts and deleting the original are blocked. Destructive actions show financial impact. After the reversals are removed, retaining a charge when deleting the transfer detaches it as an expense and preserves any refund links. The delete-charge option is blocked while the charge has refunds.
- **Archived accounts.** Manual and imported attempts to reverse a transfer with either account archived are blocked and link to restoration. History remains accessible. The user explicitly restores the account before the reversal can be revalidated, and a subsequent archive attempt requires a zero balance.
- **Reconciliation and historical changes.** A synthetic account calculated at ₹500 on the selected date with an actual balance of ₹450 yields a confirmed decrease adjustment of ₹50. Equal balances produce no adjustment. Revalidation uses the balance as of the selected date. Backdated changes recalculate later balances without rewriting earlier adjustments. Adjustments affect balances and net financial position and contribute zero to income, expenses, budgets, net savings and transfer totals.
- **Signed credit card reconciliation.** On a valid selected date, a calculated liability of ₹500 and actual liability of ₹450 yield a ₹50 decrease. A calculated ₹200 excess credit and actual ₹300 excess credit yield a ₹100 decrease. Moving from a ₹40 liability to ₹60 excess credit yields a ₹100 decrease, and moving from ₹60 excess credit to a ₹40 liability yields a ₹100 increase. An actual zero yields a ₹40 decrease from a ₹40 liability or a ₹60 increase from ₹60 excess credit. Zero against zero creates no adjustment. Reject negative input amounts and require an explicit selection. Available credit is absent from the input. Confirmed statement dues stay unchanged, billing discrepancies appear separately, and the adjustment follows existing validation and reporting rules.
- **Credit card allocation and billing.** With synthetic outstanding dues of ₹600 and ₹400 in successive statements and ₹300 unbilled, a payment of ₹1,100 clears both statements and leaves ₹200 unbilled without duplicating any carried-forward due. Reversing the payment restores liability and recalculates allocation. A partial payment leaves remaining dues and a Partially Paid status, while overdue is shown independently after the due date. Overpayment yields excess credit that offsets subsequent purchases. For a synthetic cycle configured on day 31, February uses its last calendar day.
- **Credit card corrections and refunds.** A pre-statement refund reduces unbilled amounts. A post-statement refund reduces outstanding liability, and billed dues change for that refund only upon user confirmation. A statement-only correction leaves the account balance unchanged. Historical changes recalculate billing values and flag discrepancies with confirmed statements. Reminders use remaining dues and due dates.
- **Refund allocation across statements.** Synthetic dues of ₹400, ₹300 and ₹100 from oldest to newest and ₹50 unbilled give ₹850 in liability. A ₹350 refund to the card for an expense on the newest statement reduces liability to ₹500 immediately. Billed dues stay ₹800 and are flagged until confirmation. Confirmation allocates ₹100 to the newest statement and ₹250 to the oldest, leaving ₹450 in billed dues and ₹500 in liability. Confirming again does not reapply the refund. A refund linked to a fully paid or unidentified statement starts with the oldest due. Edits or deletion recalculate allocations and flag affected statements. Receiving the refund in another account leaves the original card's dues and liability unchanged.
- **Credit card metrics.** A synthetic ₹1,000 limit and signed balance of −₹200 show ₹0 liability, ₹200 excess credit, ₹1,200 calculated available credit and 0% utilisation. A signed balance of ₹1,100 shows −₹100 available credit with a warning and 110% numerical utilisation with the visual indicator capped at 100%. A zero balance shows 0% utilisation. Removing the limit hides available credit and utilisation, and a nonpositive limit is rejected. Excess credit contributes to net financial position once.
- **Classification and opening balances.** A final chargeback follows refund rules, a reward unrelated to an expense reversal counts as income and an issuer-charged late fee counts as an expense. Failed payments or transfers with no debit create no transaction. Actual debits and completed reversals appear as separate linked events where applicable. Opening card liabilities count toward outstanding liability without automatic statement allocation.

## Deferred Decision 03 product refinements

Obtain human approval before implementing the affected functionality. See the [shared Decision 03 refinements](../REQUIREMENTS.md#deferred-decision-03-product-refinements).

| Topic | Status | Resolution stage | Original questions |
| --- | --- | --- | --- |
| Refund allocation after subsequent changes | Deferred — Pending Approval | Credit card implementation planning | If several refunds are confirmed out of transaction-date order, what ordering should apply when recalculating allocations after an edit or deletion? How should a user correction of remaining dues interact with a later recalculation? |
