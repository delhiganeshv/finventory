# Finventory — Batch 8: Settings and Data Management Guide

This document defines the **Phase 0** design specifications, responsive behaviour, appearance adaptation, privacy boundaries, and actual exported file paths for **Batch 8: Settings and Data Management**.

---

## 1. Responsive Behaviour (Mobile, Tablet, Desktop)

- **Mobile (`< 640 px`, 390 px reference)**:
  - Accessed via **More → Settings**.
  - Grouped settings rows for the five primary sections (`Account`, `Security`, `Appearance`, `Financial Preferences`, `Data & Privacy`), plus direct links to `Category Management` (Batch 4) and `Import Categorisation Rules` (Batch 7).
  - Permanent `Delete Account` card is visually separated at the bottom with destructive styling.
- **Tablet (`640–1023 px`, 768 px reference)**:
  - Collapsible `240 px` sidebar (`72 px` icon rail in portrait).
  - Section cards stack in one column or pair in two columns where space permits with `44 × 44 px` minimum interactive targets and `2 px` focus rings with `2 px` offsets.
- **Desktop (`1024 px+`, 1280 px reference)**:
  - Full `240 px` sidebar with `Settings` active.
  - Section-based layout where each setting saves independently (no global Save button).
  - Preserve all settings, actions and recovery states in both appearances.

---

## 2. Appearance & Financial Preferences Adaptation

- **Appearance**: `Light`, `Dark`, and `System` (default). Changes apply immediately, sync across authenticated devices, and preserve the previously saved preference if saving fails. In `System` mode, each device follows its own OS appearance.
- **Fixed Conventions (Read-Only)**: `Currency: INR`, `Number formatting: Indian`, `Financial year: 1 April–31 March`.
- **Financial Timezone**: Initial `Asia/Kolkata`, searchable standard IANA timezone selection with explicit confirmation explaining that changes affect future scheduling, date defaults, and reminder eligibility without rewriting historical transaction dates, scheduling anchors, or existing occurrence dates. Never requests location permissions.
- **Default Accounts**: Independently set or clear `Default Income Account` and `Default Expense Account` from eligible active accounts only.

---

## 3. Privacy, Export & Account Deletion Boundaries

- **Account & Security**: Registered email (`user@example.com`) preserved until new email is verified; notifies previous email on success; no personal profile fields (no display name, photo, phone, or ID). Password policy: minimum 15 characters, supports 64+ characters without truncation, no composition rules, rejects common and compromised passwords, supports password managers and autofill, invalidates other sessions on change.
- **Complete ZIP & Filtered CSV Exports**:
  - Check recent authentication for both export types and retries. Show a privacy notice before download. Distinguish preparation, success and failure.
  - Delivered directly through the authenticated application (no email delivery, public links, persistent export storage, or cloud storage).
  - ZIP excludes authentication secrets, original statements, prohibited identifiers, deleted records, and removed relationships.
  - Filtered CSV exports the full matching dataset (not just the current page), counts logical transfers once, and preserves refund attribution and financial direction.
- **Permanent Account Deletion**:
  - Distinct from deleting an individual tracked financial account.
  - Requires recent authentication, exact word `DELETE`, and explicit final confirmation; offers optional complete export beforehand.
  - **Backup Retention Disclosure**:
    > Your account and financial data will be permanently removed from active systems. Existing encrypted backups may contain deleted data until they expire, within a maximum of 30 days. These backups are used for disaster recovery and cannot be used to recover an intentionally deleted account.
  - Once deletion starts, block financial reads and writes across all sessions, stop recurring processing and keep the workspace inaccessible throughout recovery. Show completion only after active-system removal and session invalidation. Processing and signed-out completion have no authenticated navigation or financial actions. There is no undo or recovery period.
- **Offline & Session Expiry**: Financial records are never exposed offline or after session expiry.

---

## 4. Archived files

| Flow | Archived HTML |
| --- | --- |
| Settings overview | [Mobile](settings_overview_mobile/code.html) · [Desktop light](settings_overview_desktop_light/code.html) · [Desktop dark](settings_overview_desktop_dark/code.html) |
| Email verification, password changes and sessions | [Account and security](account_settings_email_change_security/code.html) |
| Appearance, default accounts and timezone | [Preferences](appearance_financial_preferences/code.html) |
| Data & Privacy and export | [Complete ZIP and filtered CSV](complete_zip_filtered_csv_data_export/code.html) |
| Permanent user account deletion and backup disclosure | [Confirmation](permanent_account_deletion_processing_completion/confirmation.html) · [Processing and recovery](permanent_account_deletion_processing_completion/code.html) · [Signed-out completion](permanent_account_deletion_processing_completion/completion.html) |
| Preference, security, export and session states | [Application states](settings_data_management_application_states/code.html) |
