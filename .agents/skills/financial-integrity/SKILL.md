---
name: financial-integrity
description: Check monetary arithmetic, balances, refunds, transfers, allocations and linked financial updates across application layers. Skip generic persistence wiring, visual formatting and changes without financial effects.
---

# Financial integrity

## Derive expected results

Use docs/REQUIREMENTS.md cross-feature dependencies, docs/requirements/transactions.md, docs/requirements/reconciliation.md and the financial calculation section of docs/ARCHITECTURE.md as applicable.

- Write a small before-and-after ledger using synthetic INR values. Derive account effects and reporting effects separately.
- Trace exact decimal values across input, transport, Java calculations and PostgreSQL. Check scale and approved rounding at boundaries. Avoid binary floating point for money.
- Check both transfer legs, refund linkage and limits, adjustments and card allocations against their governing rules. Recalculate after edits, deletion and reversal where allowed.
- Follow the workspace lock and transaction through dependent records. Check failed writes leave no partial effects and UI previews reconcile with authoritative results.

## Verify

Assert independently calculated balances and totals including fractional values, boundaries and invalid relationships. Exercise concurrent mutations and rollback where relevant. Report any unresolved rule with its decision reference.
