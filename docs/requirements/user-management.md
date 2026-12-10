# User management

[Requirements index](../REQUIREMENTS.md) · [Decision log](../DECISIONS.md#phase-0-user-management-decisions) · [Privacy policy](../PRIVACY.md#authentication-and-session-privacy)

## 06.1 Authentication and Session Management

### Registration and login

- Support registration and login with email and password. Collect only essential authentication information.
- Require password confirmation during registration and discard the confirmation value without storing it. Do not require a display name or collect mobile numbers, dates of birth or identity verification documents.
- Require acceptance of the applicable Terms of Service and Privacy Policy before account activation. Require email verification before granting access to financial features.

### Password policy

- Require at least 15 characters and support passwords of at least 64 characters without truncation. Do not impose character composition rules or periodic password changes. Reject common or compromised passwords.
- Support password visibility controls, password managers and autofill. Apply the approved [responsive interaction and accessibility requirements](ui-ux.md).
- Rate-limit failed authentication attempts. Store passwords only as secure salted hashes and never retain plaintext passwords.

### Verification and recovery

- Allow users to request another verification email, subject to rate limits.
- Provide password recovery through time-limited, single-use email reset links. Invalidate all existing authenticated sessions on successful password reset.
- Use generic responses for failed login, password reset requests and verification email resend requests to prevent account enumeration.
- Exclude security questions, recovery phone numbers and identity document verification.

### Sessions and financial access

- Expire sessions after 30 minutes of inactivity or 7 days from authentication, whichever comes first. Require authentication again after expiry.
- Allow concurrent authenticated sessions on multiple devices. Provide logout for the current device and logout for all devices.
- On logout or session expiry, clear temporary financial information and unsaved drafts, including [transaction drafts](../PRIVACY.md#unsaved-transaction-information), [import review data](../PRIVACY.md#temporary-processing-and-file-safety) and [report filters](../PRIVACY.md#transaction-history-search-and-summaries). Prohibit offline access to financial records.

### Security and privacy

- Require HTTPS. Enforce authentication and resource-level authorisation on the server and strictly isolate each user's financial data.
- Require recent authentication before sensitive operations, including email changes, financial data export and account deletion.
- Keep authentication secrets and financial information out of application logs, analytics, AI services and persistent browser caches. Apply the [authentication and session privacy policy](../PRIVACY.md#authentication-and-session-privacy).

### Essential acceptance criteria

Use synthetic accounts and financial records for verification.

- **Registration and activation.** A user can register with an email, a valid password and matching confirmation, without a display name, mobile number, date of birth or identity document. A mismatched confirmation blocks registration and the confirmation is never stored. Omitting either required policy acceptance prevents activation. An unverified user cannot access financial features, including through direct server requests. After fulfilling both gates, the user can log in with email and password and access their financial features.
- **Password rules and usability.** Reject a 14-character password and accept otherwise valid 15- and 64-character passwords without truncation or mandatory character mixes. Reject common or compromised passwords at registration and reset. Verify there is no periodic change requirement. Verify visibility controls, password manager use and autofill. Repeated failed login attempts are rate-limited. Stored credentials use secure salted hashes and contain no plaintext passwords or confirmation values.
- **Verification and recovery.** Verification email resends are rate-limited. A valid reset link works once, and expired or used links cannot reset a password. After a successful reset, previously authenticated sessions on all devices lose access. Failed login, reset request and verification resend responses do not reveal whether an email is registered. Recovery requires no security questions, phone numbers or identity documents.
- **Session lifecycle.** With two devices signed in, logging out from one ends only its session. Logging out from all devices ends both. A session expires at 30 minutes of inactivity, and continued activity cannot extend it past 7 days. Expired sessions require authentication again. Logout and expiry clear temporary financial information and drafts. Financial records cannot be viewed offline, including from previously visited screens or cached responses.
- **Authorisation and recent authentication.** Financial access requires HTTPS and valid server-side authentication. With two synthetic users, direct requests for the other user's financial resources cannot read or change them. An otherwise valid session without recent authentication cannot change the email address, export financial data or delete the account until the user authenticates again.
- **Data exposure.** Inspect application logs, analytics, AI service payloads and persistent browser caches, including service worker caches, during normal and failed flows. Verify that authentication secrets and financial information are absent.

### Scope and deferred work

| Classification | Scope |
| --- | --- |
| Essential | Email authentication, verification, password recovery, session management and financial data isolation. |
| Deferred | At technical design and implementation planning, resolve authentication provider, hashing algorithms, token management, session storage, email delivery provider, exact rate limits and technical security mechanisms. |
| Future | Social login, email magic links, passkeys, MFA, device management dashboard and biometric application lock. |
