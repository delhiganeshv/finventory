# Finventory operations

[Decision 11.13](DECISIONS.md#decision-1113--operational-costs-monitoring-and-maintenance) approves this operating plan. Phase 0 is documentation-only. Provisioning, testing and operational verification remain pending.

## Cost and capacity

Target ₹0 per month for the [non-commercial hobby project](PRODUCT.md#initial-operating-model). Start with one OCI ARM application instance (1 OCPU, 4 GB RAM) and one primary Neon PostgreSQL database. Accept reasonable cold starts and best-effort availability. Preserve financial integrity, privacy, security and backups even if free capacity proves insufficient.

Track existing AI subscriptions and domain costs separately from the infrastructure target. Track domain registration and renewal costs separately from any unresolved sender-domain and transactional email delivery costs.

### Provisioning and access

Follow the [provisioning sequence](IMPLEMENTATION.md#infrastructure-provisioning-sequence) approved under [Decision 12.5](DECISIONS.md#decision-125--infrastructure-provisioning-sequence-and-operational-readiness). Before provisioning each service, check current official allowances, account eligibility, regional capacity, privacy compatibility and potential costs. In M01, check the OCI home region and VM capacity against compatible Neon regions. If OCI capacity is unavailable, continue local development while evaluating the [conditional Render Free fallback](ARCHITECTURE.md#availability-and-recovery).

The project owner manages cloud accounts, service selection, credentials, recovery keys and production access. Codex develops configuration, scripts, tests and deployment automation within the [AI-agent access boundaries](../AGENTS.md#ai-agent-access). Only authorised humans or restricted deployment automation perform production operations. Automation may use restricted credentials without exposing their values to AI agents. Never expose real financial records, production credentials, recovery private keys or live application logs to AI agents.

### Free-tier planning reference

Planning snapshot dated 15 December 2026. Allowances can change. Verify current official terms, regional availability, account eligibility and actual quotas before provisioning and monthly thereafter. Published maxima do not reserve capacity.

| Service and source | Allowance and operating constraint |
| --- | --- |
| [OCI Always Free](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) compute and block volumes | Use a conservative Ampere A1 planning allowance of 2 OCPUs and 12 GB RAM. Allow for 200 GB total block storage including boot volumes and five volume backups. Verify current Oracle documentation, actual tenancy limits and home-region capacity before provisioning. Idle instances may be reclaimed. |
| [OCI Object Storage](https://github.com/oracle/free#readme) | 20 GB total across Standard, Infrequent Access and Archive, with 50,000 API requests per month. Count both private buckets, retained backups and deletion registry entries against shared capacity. |
| [OCI Monitoring, APM and Notifications](https://github.com/oracle/free#readme) | Monthly allowances of 500 million metric ingestion and 1 billion retrieval data points, 1 million HTTPS deliveries and 1,000 email deliveries. APM includes 10 synthetic monitoring runs per hour. Count each probe location against the available allowance. |
| [Neon Free](https://github.com/neondatabase/website/blob/main/content/docs/introduction/plans.md) | Per project, 100 CU-hours and 5 GB public network transfer per month, 1 GB PostgreSQL storage with a 20 GB account total. Compute scales to zero after five idle minutes. Compute or transfer exhaustion can suspend access, including backups. Storage exhaustion can block writes. |
| [Brevo Free](https://www.brevo.com/pricing/) | Provisional planning figure of 300 emails per day across sending activity. Official limit and transactional sending eligibility still require confirmation. Check sender verification and [email privacy](ARCHITECTURE.md#operations-and-transactional-email) before use. |
| [Healthchecks.io Free](https://github.com/healthchecks/healthchecks/blob/master/templates/docs/api.md) | 20 checks per account. The initial plan uses three. Confirm notification and data retention terms before real-user deployment. |
| [GitHub Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions) | Standard GitHub-hosted runner minutes are free for this public repository. Larger runners are billable. Track artifact storage separately from the 10 GB included cache per repository. Apply [seven-day synthetic artifact retention](ARCHITECTURE.md#mandatory-ci-checks). |
| [Caddy automatic HTTPS](https://caddyserver.com/docs/automatic-https) | Budget ₹0 for automated certificate issuance and renewal with a free issuer. For example, [Let’s Encrypt](https://letsencrypt.org/docs/rate-limits/) generally limits new issuance to 50 certificates per registered domain and five per identical identifier set per seven days. Verify issuer limits and renewal exemptions before deployment. |

### Quota response

Use provider quotas and spending alerts where available. Alerts cannot guarantee a spending cap. For each applicable limit, compare measured consumption with the allowance for its own reporting period. Track compute, disk, database and backup storage, network transfer, storage requests, email, monitoring and CI usage.

| Initial utilisation | Owner response |
| --- | --- |
| 70% — Review | Check usage trends and forecast demand through the next reset, including upcoming backups. |
| 85% — Corrective action | Reduce avoidable queries, transfers and optional consumption. Check that scheduled work and required retention still fit. |
| 95% — Critical intervention | Alert the owner immediately. Protect essential operations, restrict non-essential work and seek a decision before capacity runs out. |

Measure Neon transfer before and after daily PostgreSQL dumps and reconcile with other traffic and retries. Compressed archive sizes do not measure database egress. Reserve capacity for required backups and recovery. Never shorten safeguards to stay free.

Require explicit human approval before adding paid services or scaling infrastructure. Base proposals on actual sustained usage, repeated reclamation, unacceptable cold starts, backup or retention feasibility, provider privacy restrictions or future commercialisation needs.

## Monitoring and alert privacy

Under the [approved monitoring architecture](ARCHITECTURE.md#operational-costs-monitoring-and-maintenance), check Spring Boot Actuator and Docker health privately. Use OCI Monitoring for infrastructure metrics, OCI synthetic monitoring for public availability, OCI Notifications for applicable alerts, Neon Console for database quotas and GitHub security alerts for code and dependencies. Keep management endpoints private. Public availability probes may receive only a minimal application status without financial data, database details or dependency information. Avoid database work on this path and synthetic traffic intended to defeat provider inactivity policies.

Send operational alerts only to the authorised project owner. Apply the [logging allowlist](PRIVACY.md#operational-logging) and verify provider privacy, logging and retention compatibility before real-user deployment. Use only synthetic data in checks and exercises.

### Independent job monitoring

Use Healthchecks.io Free independently of the VM with these configurable initial checks.

| Job | Frequency | Grace period |
| --- | --- | --- |
| Database backup | Daily | 1 hour |
| Recurring scheduler | Hourly | 15 minutes |
| Backup retention verification | Daily | 1 hour |

Send an empty HTTPS request only after the monitored work succeeds. For backups, require successful creation, encryption, upload and verification before reporting success. Protect heartbeat URLs and embedded authentication identifiers as [secrets](ARCHITECTURE.md#database-and-secrets). Never send financial information, backup contents, record counts, exception details or sensitive identifiers.

Missing heartbeats can reveal interrupted execution even when the VM is down. They cannot guarantee availability, successful recovery or retention compliance. Independently check stored backups and expiry. Before launch, simulate missed runs and failed uploads, verify owner-only alert delivery after each grace period and confirm that failed jobs produce no success heartbeat.

## Maintenance schedule

| Frequency | Tasks |
| --- | --- |
| Continuous | Monitor health and security alerts. Apply automatic OS security updates. Address serious vulnerabilities promptly without waiting for a scheduled review. |
| Daily | Verify backup creation and uploads, missing backups, retention, storage consumption and scheduled-job health. |
| Weekly | Review dependencies, quotas and operational health. |
| Monthly | Review costs, current provider allowances and resource utilisation. |
| Quarterly | Perform a full synthetic disaster recovery exercise, verify recovery key availability and review infrastructure access. |

Also verify every backup run and complete the [pre-launch recovery checks](requirements/data-management.md#essential-acceptance-criteria-for-backup-and-restoration).

## Backup and recovery verification

Implement [Decision 11.11](ARCHITECTURE.md#daily-encrypted-backups) with documented restoration scripts and the [recovery runbooks](#recovery-runbooks). Using only synthetic data, verify that the daily job triggered by the Ubuntu systemd timer streams `pg_dump` through `age` public-key encryption and uploads the encrypted backup to its private OCI Object Storage bucket. Verify the separate private deletion registry bucket survives database restoration and VM loss.

Check actual expiry under the [14-day lifecycle and independent 30-day ceiling](PRIVACY.md#backup-and-retention-privacy). Simulate failed uploads and outages to verify [Healthchecks.io alerts](#independent-job-monitoring). Run the [controlled restoration](ARCHITECTURE.md#controlled-restoration), replay deletions and verify financial integrity and user isolation before restoring access. Measure recoverable data age and time to reopen against the best-effort 24-hour RPO and 24-hour RTO.

## Pre-launch cleanup

Before admitting real users, remove synthetic records and test accounts, revoke and remove test credentials, and remove test backups. Verify the intended production environment is clean. Apply [deletion and retention safeguards](PRIVACY.md#backup-and-retention-privacy) throughout. Keep deletion markers until all affected backups have actually expired. Keep launch blocked until cleanup and the [release checks](IMPLEMENTATION.md#quality-gates) are complete.

## Recovery runbooks

Keep credentials and customer financial information out of procedures, incident notes and alerts. Keep affected access closed whenever integrity or isolation is uncertain.

| Incident | Recovery procedure |
| --- | --- |
| Failed deployment or smoke test | Stop the rollout. Check sanitised errors, the deployed image reference and actual Flyway schema state. Redeploy a known-good image only if compatible with the current schema. Otherwise prepare a reviewed fix. Route either recovery through the [deployment workflow](IMPLEMENTATION.md#production-deployment-workflow). Never automatically reverse migrations. Verify health, essential smoke tests and data integrity before reopening access. |
| Application crash | Check container health, resource pressure and sanitised error codes. Restart or redeploy a known-good compatible image. Verify private health, public reachability and scheduled catch-up without duplicate writes. |
| OCI VM reclamation | Confirm reclamation and free capacity. Rebuild the approved host with restricted access, redeploy and reconnect to the existing database and independent buckets. Reinstate timers and checks. Verify missed jobs and take a verified backup if overdue. |
| Neon outage or exhausted quota | Check service status and Neon Console limits. Stop avoidable retries, protect pending writes and check backup age. Restore connectivity or resolve the quota under the approval policy. Reconcile uncertain outcomes before retrying and verify scheduled recovery. |
| Failed backup or retention violation | Withhold success, alert the owner and check timer, permissions, transfer and storage. Retry and verify the encrypted upload. Check actual expiry against the [14-day policy and 30-day ceiling](PRIVACY.md#backup-and-retention-privacy), correct lifecycle failures and remove overdue backups. Preserve deletion markers until every affected backup has actually expired. |
| Credential exposure or security incident | Contain affected access, revoke and rotate exposed credentials, assess scope using permitted evidence and remediate the cause. Verify isolation and [security release checks](ARCHITECTURE.md#essential-security-release-checks) before restoring access. |
| Interrupted deletion | Keep affected operations frozen. Verify durable acceptance and independent registry entries, then [resume the accepted operation](ARCHITECTURE.md#durable-deletion-workflow). Verify removal before reporting success. |
| Disaster recovery | Disable access and scheduling. Follow the [controlled restoration sequence](ARCHITECTURE.md#controlled-restoration), including registry verification, deletion replay and invalidation of restored sessions and outstanding authentication tokens. Validate integrity, isolation and recurring relationships before resuming eligible work and reopening access. Record measured recovery time and data age. |
