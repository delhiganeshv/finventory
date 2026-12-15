---
name: database-migration
description: Plan or change PostgreSQL constraints, persistence queries and versioned Flyway migrations within the current milestone. Skip pure service calculations and tasks without schema or query changes.
---

# Database migration

## Establish the baseline

Check Database migration sequencing in docs/IMPLEMENTATION.md and integrity rules in docs/ARCHITECTURE.md. Compare the milestone with the migration history. M01 covers configuration and validation only.

1. Identify the prior schema, existing rows and invariants. Use the next approved version and preserve applied migrations.
2. Choose exact numeric precision from approved rules. Check nullability, uniqueness, workspace ownership, foreign keys and deletion effects across linked rows.
3. Assess locks, transaction safety, backfill and recovery. Stop on destructive or unapproved changes. Justify indexes with actual filters, ordering and query plans.

## Verify

Run Flyway validation and test both empty installation and upgrade from the preceding synthetic state on PostgreSQL. Check invalid relationships, rollback and concurrent writes where relevant. Compare resulting constraints and retained balances with expectations. Report missing upgrade evidence separately.
