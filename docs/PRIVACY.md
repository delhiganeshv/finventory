# Privacy

## Approved policies

- Do not collect or store PAN, Aadhaar, KYC documents, bank account numbers, card numbers, financial credentials or OTPs.
- Prefer on-device financial statement processing. Never persist original financial statements on servers, including in temporary files or backups.
- Sanitise imported transaction descriptions. Prevent prohibited identifiers and credentials from entering retained transaction descriptions.
- Never expose customer financial data to AI agents, external AI services, analytics or application logs.
- Use exclusively synthetic financial data in development and testing, including fixtures, examples and debugging.
- Support financial data export and permanent deletion, subject to documented backup retention policies.

## Public repository safeguards

- Use exclusively synthetic financial data in repository examples, fixtures, screenshots and demos.
- Never commit credentials, secrets, personal information or actual financial records. Keep them out of issues, pull requests, review comments and attachments.
- Review staged changes before committing. Keep sensitive local files out of Git and use the [ignore rules](../.gitignore) as a safeguard against accidental staging.

## Pending decisions

- Which financial fields are permitted and what sanitisation rules apply to them?
- What data is included in export and permanent deletion?
- Will backups exist? If so, what retention period applies, when do deleted records expire from backups, and how will restores respect earlier deletions?
