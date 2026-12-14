# Finventory — Batch 7: Statement Imports and Duplicate Detection Guide

This document defines the **Phase 0** design specifications, responsive layout adaptations, privacy boundaries, synthetic financial calculations, and exported file paths for **Batch 7: Statement Imports and Duplicate Detection**.

---

## 1. Responsive Adaptation (Mobile, Tablet, Desktop)

- **Mobile (`< 640 px`, 390 px reference)**:
  - Accessed via **More → Statement Imports** (or **Settings → Categorisation Rules**).
  - Single-column setup, password prompt, and 6-step local processing pipeline.
  - Review workspace uses 3×2 status tabs (`Needs Review` default), search/filter trigger, `Select All Visible` / `Select All Matching`, all 6 bulk operations (`Category`, `Subcategory`, `Method`, `Exclude`, `Restore`, `Clear Desc`), and stacked candidate cards with `min-h-[44px]` targets.
- **Tablet (`640–1023 px`, 768 px reference)**:
  - Collapsible `240 px` sidebar (`72 px` icon rail in portrait).
  - Column mapping fields pair into 2-column rows; review table sits above the contextual detail panel (`lg` places them side-by-side 7:5).
  - Duplicate comparison cards sit side-by-side (`grid-cols-2`).
- **Desktop (`1024 px+`, 1280 px reference)**:
  - Full `240 px` sidebar with `Statement Imports` active.
  - 7:5 split for Setup + Pipeline, Mapping + Preview, and Review Table + Contextual Detail Panel.
  - Preserve all review controls in both appearances, with 2 px focus indicators and 2 px offsets.

---

## 2. Privacy & Validation Boundaries

- **Local-only processing**: Files (`CSV`, `XLSX`, supported text-based `PDF`, password-protected `PDF`) and passwords are processed strictly in local memory—never uploaded, stored, logged, or transmitted. Server-side processing is never offered as a fallback.
- **Sanitisation & Review Gating**:
  - Outcomes: `Safe`, `Sanitised`, `Uncertain`, `Prohibited` (descriptions capped at **250 characters**).
  - Automated sanitisation assists review and does **not** guarantee detection of every sensitive identifier.
  - Correct or safely clear uncertain or prohibited descriptions and revalidate before approval. Acknowledgement alone cannot clear a privacy warning.
  - **Final Confirmation** is blocked until all unresolved candidates are resolved or explicitly excluded, showing the remaining unresolved count.
  - Income/Expense classification is category-derived; `Transfer` and `Refund` use dedicated relationship review.
- **Column Mapping**: Prefers `Transaction Date` over `Value Date` or `Settlement Date`; provides conditional controls for separate debit/credit, signed amount, and amount-with-direction; distinguishes bank asset balance effects from credit card liability effects; never invents missing dates or amounts.
- **Permanent Import History & Rollback**:
  - History stores only internal batch reference, timestamp, associated account, file format, counts, and status (`Completed`, `Partially Modified`, `Rolled Back`).
  - Rollback is all-or-nothing, never cascades automatically, and surfaces dependency blockers with navigation to affected transactions/batches.
  - Metadata deletion is visually distinct from rollback: financial transactions and relationships remain, field-based duplicate detection remains active, and the selected metadata and matching associations are removed, and batch provenance and rollback capability are lost.
- **Completion, Offline & Session Expiry**:
  - All-or-nothing persistence; validation failures return to review without persisting; uncertain outcomes require checking before allowing another submission.
  - Offline reconnection (within valid session) is distinct from expired-session reauthentication (which clears unsaved import data and hides all financial records).

---

## 3. Synthetic Financial Example (Isolated)

- **Four extracted candidates**: Salary income `₹20,000.00`, Groceries expense `₹1,250.00`, Utility expense `₹1,450.00` (matched to existing transaction), Wallet top-up transfer `₹2,000.00`.
- **Confirmation Preview**:
  - `New financial records: 3` | `Matched existing transactions: 1` | `Excluded: 0`
  - `New Income: ₹20,000.00` | `New Gross Expenses: ₹1,250.00` | `New Refunds: ₹0.00` | `New Transfers: ₹2,000.00`
  - `Primary Savings Bank`: `₹45,000.00 → ₹61,750.00` (`+₹16,750.00`)
  - `Digital UPI Wallet`: `₹3,500.00 → ₹5,500.00` (`+₹2,000.00`)
  - Matched existing Utility (`₹1,450.00`) does **not** affect balances again.

---

## 4. Review across layouts and appearances

Use all six statuses, sanitised description search, date, direction, category and type filters, and sorting by date, amount or review status. The mobile reference shows the filter sheet open. Use the same category and optional subcategory selection, inline creation, bulk actions and individual relationship review on every layout. Follow the [approved workflow](../../../requirements/statement-imports.md#final-import-workflow-refinements) for candidate counts, competing matches and credit or transfer review. The 18-candidate review and four-candidate confirmation are independent examples.

## 5. Archived files

| Flow | Archived HTML |
| --- | --- |
| Setup, passwords and local processing | [Mobile](statement_import_setup_local_processing_mobile/code.html) · [Desktop](statement_import_setup_password_local_processing_desktop/code.html) |
| Column mapping, extraction and validation | [Reference](column_mapping_extraction_validation/code.html) |
| Review, sanitisation, categorisation and bulk edits | [Mobile](import_review_workspace_mobile/code.html) · [Desktop light](import_review_workspace_desktop_light/code.html) · [Desktop dark](import_review_workspace_desktop_dark/code.html) |
| Duplicates, transfers, refunds and recurring matches | [Reference](duplicate_transfer_refund_recurring_matching/code.html) |
| Impact, confirmation, completion, history, rollback and metadata deletion | [Reference](import_confirmation_history_rollback_deletion/code.html) |
| Categorisation rules, failures and recovery | [Reference](categorisation_rules_import_application_states/code.html) |
