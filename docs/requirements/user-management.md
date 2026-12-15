# User management

[Requirements index](../REQUIREMENTS.md) · [Decision log](../DECISIONS.md#phase-0-user-management-decisions) · [Privacy policy](../PRIVACY.md#authentication-and-session-privacy)

## 06.1 Authentication and Session Management

Apply the [Decision 11.4 authentication architecture](../ARCHITECTURE.md#authentication-and-authorisation). See the [Decision 10.2 screen approval](#102-authentication-and-onboarding-screen-design) for the authentication references and their implementation considerations.

### Registration and login

- Support registration and login with email and password. Collect only essential authentication information.
- Require password confirmation during registration and discard the confirmation value without storing it. Do not require a display name or collect mobile numbers, dates of birth or identity verification documents.
- Require acceptance of the applicable Terms of Service and Privacy Policy before account activation. Require email verification before granting access to financial features.

### Password policy

- Require 15–128 characters inclusive. Reject out-of-range passwords without truncation. Do not impose character composition rules or periodic password changes. Reject common or compromised passwords using a locally maintained blocklist.
- Support password visibility controls, password managers and autofill. Apply the approved [responsive interaction and accessibility requirements](ui-ux.md).
- Rate-limit failed authentication attempts. Store passwords only as secure salted hashes and never retain plaintext passwords.

### Verification and recovery

- Allow users to request another verification email, subject to rate limits.
- Registration email verification tokens expire after 24 hours. Password reset and email change tokens expire after 30 minutes. Invalidate each token on successful use or replacement.
- Provide password recovery through time-limited, single-use email reset links. Invalidate all existing authenticated sessions on successful password reset.
- Use generic responses for failed login, password reset requests and verification email resend requests to prevent account enumeration.
- Exclude security questions, recovery phone numbers and identity document verification.

### Initial rate limits

Use configurable per-account defaults of five failed login attempts per 15 minutes and three requests per hour each for password resets, verification email resends and email changes. Apply complementary IP-based throttling with minimal, expiring state. Preserve generic responses and avoid permanent account lockouts.

### Sessions and financial access

- Enforce expiry on the server after 30 minutes of inactivity or 7 days from authentication, whichever comes first. Background polling must not reset the inactivity timer. Require authentication again after expiry.
- Override Spring Session JDBC’s default frequent cleanup schedule under [Decision 11.9](../ARCHITECTURE.md#shared-scheduled-work). Physical removal of expired authentication records follows retention requirements. Enforce expiry and revocation independently of cleanup.
- Allow concurrent authenticated sessions on multiple devices. Provide logout for the current device and logout for all devices.
- On logout or session expiry, clear temporary financial information and unsaved drafts, including [transaction drafts](../PRIVACY.md#unsaved-transaction-information), [import review data](../PRIVACY.md#temporary-processing-and-file-safety) and [report filters](../PRIVACY.md#transaction-history-search-and-summaries). Prohibit offline access to financial records.

### Security and privacy

- Require HTTPS. Enforce authentication and resource-level authorisation on the server and strictly isolate each user's financial data.
- Require authentication within the preceding 5 minutes for sensitive operations, including email changes, financial data export and account deletion.
- Keep authentication secrets and financial information out of application logs, analytics, AI services and persistent browser caches. Apply the [authentication and session privacy policy](../PRIVACY.md#authentication-and-session-privacy).

### Essential acceptance criteria

Use synthetic accounts and financial records for verification.

- **Registration and activation.** A user can register with an email, a valid password and matching confirmation, without a display name, mobile number, date of birth or identity document. A mismatched confirmation blocks registration and the confirmation is never stored. Omitting either required policy acceptance prevents activation. An unverified user cannot access financial features, including through direct server requests. After fulfilling both gates, the user can log in with email and password and access their financial features.
- **Password rules and usability.** Reject 14- and 129-character passwords and accept otherwise valid 15-, 64- and 128-character passwords without truncation or mandatory character mixes. Reject common or compromised passwords at registration and reset. Verify there is no periodic change requirement. Verify visibility controls, password manager use and autofill. Repeated failed login attempts are rate-limited. Stored credentials use salted Argon2id hashes and contain no plaintext passwords or confirmation values.
- **Verification and recovery.** Verification email resends are rate-limited. A valid reset link works once, and expired or used links cannot reset a password. After a successful reset, previously authenticated sessions on all devices lose access. Failed login, reset request and verification resend responses do not reveal whether an email is registered. Recovery requires no security questions, phone numbers or identity documents.
- **Token handling.** For each purpose, verify that a valid token works once and that replaced, used and expired tokens fail. Check both sides of each expiry limit and verify that storage contains only token hashes.
- **Throttling.** At the initial defaults, verify throttling after five failed logins in 15 minutes and after three requests in an hour for each limited email action independently. Verify generic responses, complementary IP limits, expiry of throttle state and recovery without permanent lockout.
- **Session protection.** Verify that login changes the session identifier, the session cookie has all approved attributes and state-changing requests without valid CSRF protection fail. Restart the backend with two active sessions and verify both retain their original expiry limits. Verify that polling alone allows server-side expiry after 30 minutes.
- **Deferred physical cleanup.** Delay cleanup with synthetic sessions. Verify the server rejects idle-expired, absolute-expired and revoked sessions even while their rows remain. Run cleanup and verify eligible expired records are removed without disrupting valid sessions.
- **Session lifecycle.** With two devices signed in, logging out from one ends only its session. Logging out from all devices ends both. A session expires at 30 minutes of inactivity, and continued activity cannot extend it past 7 days. Expired sessions require authentication again. Logout and expiry clear temporary financial information and drafts. Financial records cannot be viewed offline, including from previously visited screens or cached responses.
- **Authorisation and recent authentication.** Financial access requires HTTPS and valid server-side authentication. With two synthetic users, direct requests for the other user's financial resources cannot read or change them. Supplying another user’s identifier grants no access, including through linked resources. Check email changes, financial exports and account deletion inside and outside the 5-minute window. After it lapses, require fresh authentication even if the session remains valid.
- **Data exposure.** Inspect application and URL logs, analytics, AI service payloads and persistent browser caches, including service worker caches, during normal and failed flows. Verify that authentication secrets and financial information are absent.

### Scope and deferred work

| Classification | Scope |
| --- | --- |
| Essential | Email authentication, verification, password recovery, session management and financial data isolation. |
| Deferred | Resolve [pending delivery, deployment, throttling and recovery details](../ARCHITECTURE.md#pending-decisions) during technical planning. |
| Future | Social login, email magic links, passkeys, MFA, device management dashboard and biometric application lock. |

## 06.2 User Onboarding

### Onboarding flow

- Automatically provision the approved accounts, categories, subcategories and preferences once account activation requirements and email verification are complete under [Decision 06.1](#061-authentication-and-session-management). Begin initial provisioning without a user action.
- After successful provisioning, take the user to [Dashboard](dashboard-reporting.md#041-dashboard-content-and-financial-overview) without requiring any additional financial setup. Offer optional, dismissible welcome guidance.

### Default workspace

| Area | Initial configuration |
| --- | --- |
| Accounts | One default Cash account with a ₹0 opening balance dated on the current financial date at initialisation. Allow the user to correct the amount and date before associated transactions exist. See the [Cash account rules](accounts.md#default-cash-account-initialisation-and-correction). |
| Currency and timezone | INR and [Asia/Kolkata](recurring-transactions.md#financial-timezone). |
| Appearance | [System appearance](ui-ux.md#024-appearance-and-theme). |
| Categories and subcategories | The [approved Decision 03.3 defaults](categories.md#default-provisioning), including separate system-required Income and Expense Uncategorized categories. |
| Default transaction accounts | Leave the default Income and Expense account preferences unset. Apply the existing [account selection priority](transactions.md#default-account-selection) during transaction entry. |
| Financial activity | Start with no budgets, recurring rules or financial transactions. Never automatically create sample financial transactions. |

### Welcome guidance

Offer optional shortcuts to [add a financial account](accounts.md#014-account-lifecycle), [record a transaction](transactions.md#034-transaction-entry-experience), [import a statement](statement-imports.md#038-statement-imports-and-duplicate-detection), [create a budget](budgets.md#051-budget-types-limits-and-periods) or go directly to Dashboard. Allow users to dismiss the guidance and continue to Dashboard without choosing a setup action. Keep dismissed guidance from reappearing on subsequent visits. Apply the approved [responsive and accessibility requirements](ui-ux.md) and the [Batch 2 welcome guidance references](../../DESIGN.md#batch-2--authentication-and-onboarding).

### Provisioning integrity

- Initialise default records only once per user. Prevent duplicates during retries and concurrent logins.
- Keep partially initialised workspaces inaccessible, including through direct financial requests. Let users retry safely after a provisioning failure.
- Never recreate intentionally deleted default accounts, categories or subcategories during later logins or retries. Apply the approved lifecycle and deletion rules for these records.

### Onboarding privacy

Collect no additional personal information, financial profiles, location information or banking credentials. Include no surveys or tracking permission requests. Use the approved timezone default directly. Apply the [onboarding privacy policy](../PRIVACY.md#onboarding-privacy) and the authentication and session requirements in Decision 06.1.

### Essential onboarding acceptance criteria

Use synthetic users and financial data for verification.

- **Verification and access.** An unverified user has no provisioned workspace and cannot access financial features. After verification and completion of the Decision 06.1 account activation requirements, provisioning begins automatically. The user can reach Dashboard as soon as provisioning succeeds, without completing any financial setup.
- **Approved defaults.** A new workspace has one Cash account with an opening balance of ₹0 and an opening date matching the current date in `Asia/Kolkata`, even when the device shows a different date. Currency is INR, appearance is System, and the Decision 03.3 categories and subcategories are present with the approved hierarchy. The Income and Expense account preferences are unset. There are no budgets, recurring rules or financial transactions, including samples.
- **Cash corrections.** Before any associated transaction exists, a user can correct the Cash account's opening balance and date. The corrected amount sets its starting balance and contributes no income, expense or transaction activity. While an associated transaction exists, both opening fields reject edits.
- **Welcome guidance.** Each of the five shortcuts is available and opens its corresponding approved workflow or Dashboard. Skipping or dismissing guidance reaches Dashboard without creating any additional financial records. Dismissed guidance stays hidden on return and subsequent sign-ins.
- **Safe provisioning and recovery.** Concurrent logins and repeated requests create one complete set of defaults per user. A simulated provisioning failure leaves no accessible partial workspace. A safe retry makes the workspace accessible with one complete set of defaults and no duplicate records. Later retries and sign-ins preserve existing data and do not restore default accounts, categories or subcategories intentionally deleted under their approved lifecycle rules.
- **Privacy.** Verification and provisioning complete without additional personal information, financial profiles, location information, banking credentials or surveys. Onboarding requests no location or tracking permission, and device location is unnecessary to set the financial timezone.

### Onboarding scope and deferred work

| Classification | Scope |
| --- | --- |
| Essential | Automatic provisioning, approved defaults, dismissible welcome guidance and safe provisioning recovery. |
| Deferred | Provisioning implementation mechanism during technical design. |
| Future | Interactive tours, personalised onboarding, demo workspaces and guided financial planning. Any future profiling requires separate approval and must comply with the approved privacy policies. |

## 06.3 User Settings

[Decision 10.8](../DECISIONS.md#decision-108--settings-and-data-management) approves the [Batch 8 designs](../../DESIGN.md#batch-8--settings-and-data-management) for Settings, account security, appearance and financial preferences. Apply the [implementation considerations](../../DESIGN.md#batch-8-implementation-considerations) alongside the existing requirements and acceptance criteria.

### Settings organisation

Provide a central Settings page with Account, Security, Appearance, Financial Preferences, and Data & Privacy. Provide equivalent functionality on mobile and desktop under the approved [responsive and accessibility requirements](ui-ux.md). Keep [statement categorisation rule management](statement-imports.md#rule-management) accessible within Settings as approved in Decision 03.8.

### Account

- Let users view and change their registered email address. Require recent authentication and verify the new address before it replaces the current one. If the change fails or remains incomplete, preserve access using the current address. Notify the previous address after a successful change.
- Exclude display names, profile pictures, mobile numbers and additional personal information.

### Security

- Let users change their password after confirming their existing password. Apply the [approved password policy](#password-policy). After a successful password change, invalidate other authenticated sessions. Password recovery continues to follow the [Decision 06.1 reset rules](#verification-and-recovery).
- Provide current-device logout and logout from all devices under the [approved session rules](#sessions-and-financial-access). Require recent authentication for sensitive operations under [Decision 06.1](#security-and-privacy).

### Appearance

- Reuse the approved [Light, Dark and System appearance options](ui-ux.md#024-appearance-and-theme). Default to System.
- Synchronise the selected appearance across authenticated devices. In System mode, each device follows its own system appearance preference.

### Financial preferences

- Use INR, Indian number formatting and the Indian financial year from 1 April through 31 March as fixed application conventions. Apply the existing [financial year date presets](transactions.md#date-navigation-and-grouping).
- Support the approved [financial timezone preference](recurring-transactions.md#financial-timezone), defaulting to `Asia/Kolkata`. Preserve explicit confirmation, the rules for future scheduling and reminder eligibility, and the treatment of historical transaction dates, scheduling anchors and existing occurrence dates.
- Let users independently set or clear optional default Income and Expense accounts. Accept only eligible active accounts. Apply the approved [transaction account selection priority](transactions.md#default-account-selection), including fallback when a preferred account is unavailable.

### Data & Privacy

- Provide access to [complete financial data export](data-management.md#071-data-export), **Delete Account**, the Privacy Policy and the Terms of Service. Require recent authentication for export and user account deletion. Apply [Decision 07.2](data-management.md#permanent-user-account-deletion), including optional export, entry of `DELETE` and explicit confirmation for user account deletion.
- Keep permanent user account deletion distinct from [deletion of an individual financial account](accounts.md#014-account-lifecycle). Disclose the approved [backup retention and expiry policy](data-management.md#permanent-deletion-and-backup-retention) in the account deletion confirmation. Follow the [approved privacy policy](../PRIVACY.md#settings-privacy).

### Settings persistence

- Save each setting independently, without a global Save action. Require explicit confirmation for sensitive changes.
- Apply successfully saved preferences immediately on the device that saved them and synchronise them across authenticated devices. Preserve previously saved values when an update fails.
- Enforce server-side validation and authorisation. Persist only approved preferences and essential authentication information.

### Essential Settings acceptance criteria

Use synthetic users and financial data for verification.

- **Settings access.** The five sections provide equivalent functionality on mobile and desktop. Statement categorisation rule management remains accessible. Account shows the registered email address and offers no display name, profile picture, mobile number or other personal profile fields.
- **Email changes.** Without recent authentication or verification of the new address, the registered address cannot be replaced. Failed and incomplete changes preserve access through the current address. A successfully verified change updates the registered address and sends notice to the previous address.
- **Password and sessions.** Reject a password change with an incorrect current password or a new password that fails the approved policy. A successful change invalidates other sessions while preserving the session that made the change. Verify that current-device logout and logout from all devices follow Decision 06.1, including revocation for other devices when all-device logout is chosen.
- **Appearance and persistence.** A new workspace defaults to System. With two authenticated devices using different system appearances, System follows each device's preference. Saving Light or Dark applies immediately on the device making the change and synchronises the selected option to the other device. Settings save independently, and a failed update preserves the last saved value.
- **Financial conventions and timezone.** Display INR using Indian number formatting and use 1 April through 31 March for financial year periods. The timezone defaults to `Asia/Kolkata`. A confirmed change synchronises across authenticated devices and preserves historical transaction dates, scheduling anchors and existing occurrence dates while applying the approved scheduling and reminder rules. An unconfirmed change leaves the saved timezone in use.
- **Default transaction accounts.** Set and clear the Income and Expense preferences independently and verify the saved choices on another authenticated device. Reject ineligible, archived and other users' accounts on the server. If a preference is cleared or becomes ineligible, transaction entry follows the approved priority and uses the next eligible option.
- **Privacy and authorisation.** Data & Privacy provides access to export, permanent user account deletion and both policies. User account deletion and individual financial account deletion are separate actions. Export and user account deletion require recent authentication. Sensitive changes require explicit confirmation. The server rejects invalid or unauthorised updates, and persisted Settings data contains only approved preferences and essential authentication information.

### Settings scope and deferred work

| Classification | Scope |
| --- | --- |
| Essential | Account and security management, appearance, financial preferences, cross-device preference synchronisation and privacy controls. |
| Deferred | Preference storage model and security implementation during technical design. See [Decision 07.2](data-management.md#deferred-and-outside-mvp-scope-for-deletion) for deferred deletion work and [Decision 07.3](data-management.md#073-backup-and-retention) for the approved backup requirements. |
| Future | Profile customisation, multiple currencies, multiple languages, custom financial years, notification preferences, device management and advanced appearance customisation. |

## 10.2 Authentication and Onboarding Screen Design

The project owner approved the [Batch 2 references](../../DESIGN.md#batch-2--authentication-and-onboarding) in [Decision 10.2](../DECISIONS.md#decision-102--authentication-and-onboarding). Apply the [implementation considerations](../../DESIGN.md#batch-2-implementation-considerations) alongside the essential acceptance criteria for [authentication and sessions](#essential-acceptance-criteria) and [onboarding](#essential-onboarding-acceptance-criteria). Follow the approved [authentication and session privacy policy](../PRIVACY.md#authentication-and-session-privacy) and [onboarding privacy policy](../PRIVACY.md#onboarding-privacy).

Browser-rendered accessibility, responsiveness, interaction and authentication security testing remain pending. Verify generic authentication, resend and recovery responses, automatic provisioning and safe retry, dismissible guidance, and the approved target sizes and focus treatment across viewports and appearances.
