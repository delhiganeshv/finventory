# Finventory operations

[Decision 11.13](DECISIONS.md#decision-1113--operational-costs-monitoring-and-maintenance) approves this operating plan. M01 feasibility research is complete under the [approved deferred provisioning strategy](DECISIONS.md#m01-t05-deferred-infrastructure-verification-and-fallback). Account-specific checks, provisioning and operational verification remain pending.

## Cost and capacity

Target ₹0 per month for the [non-commercial hobby project](PRODUCT.md#initial-operating-model). Start with one OCI ARM application instance (1 OCPU, 4 GB RAM) and one primary Neon PostgreSQL database. Accept reasonable cold starts and best-effort availability. Preserve financial integrity, privacy, security and backups even if free capacity proves insufficient.

Track existing AI subscriptions and domain costs separately from the infrastructure target. Track domain registration and renewal costs separately from any unresolved sender-domain and transactional email delivery costs.

### Provisioning and access

Follow the [provisioning sequence](IMPLEMENTATION.md#infrastructure-provisioning-sequence). Before provisioning each service, check current official allowances, account eligibility, regional capacity, privacy compatibility and potential costs. Defer account creation and the account-specific checks below until the relevant dependency arises. If OCI capacity is unavailable, continue local development under the [fallback strategy](#regional-and-fallback-strategy).

The project owner manages cloud accounts, service selection, credentials, recovery keys and production access. Codex develops configuration, scripts, tests and deployment automation within the [AI-agent access boundaries](../AGENTS.md#ai-agent-access). Only authorised humans or restricted deployment automation perform production operations. Automation may use restricted credentials without exposing their values to AI agents. Never expose real financial records, production credentials, recovery private keys or live application logs to AI agents.

### Free-tier planning reference

OCI and Neon allowances verified against provider documentation on 18 December 2026. Other service figures retain their 15 December 2026 planning status. Verify current official terms, regional availability, account eligibility and actual quotas before provisioning and monthly thereafter. Published maxima do not reserve capacity.

| Service and source | Allowance and operating constraint |
| --- | --- |
| [OCI Always Free](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) compute and block volumes | Ampere A1 Flex includes 1,500 OCPU-hours and 9,000 GB-hours monthly (free tenancy equivalent of 2 OCPUs and 12 GB RAM). Shared home-region allowance of 200 GB including boot volumes and five volume backups. Outbound traffic allowance is 10 TB/month. |
| [OCI Object Storage](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#object-and-archive-storage) | After the trial, 20 GB combined across storage tiers and 50,000 API requests/month. Count both private buckets, encrypted backups and deletion registry entries against capacity. During a trial or paid status, Oracle lists separate 10 GB allowances per tier. |
| [OCI Monitoring, APM and Notifications](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) | Monthly monitoring allowance of 500 million ingestion and 1 billion retrieval data points, 1 million HTTPS and 1,000 email notifications. APM includes 10 synthetic runs/hour. Count each probe location. |
| [Neon Free](https://neon.com/docs/introduction/plans) | Per project, 100 CU-hours and 5 GB public egress monthly, 1 GB PostgreSQL storage with 20 GB account-wide. Compute from 0.25 to 2 CU with mandatory suspension after five idle minutes. Compute/egress exhaustion suspends access until the next billing period or an approved upgrade. Storage exhaustion can block inserts, updates and deletes. Native restore history is at most six hours or 1 GB of changes, with one manual snapshot and one day of monitoring history. No uptime SLA or Free-plan spending notifications. |
| [Brevo Free](https://www.brevo.com/pricing/) | Provisional planning figure of 300 emails per day across sending activity. Official limit and transactional sending eligibility still require confirmation. Check sender verification and [email privacy](ARCHITECTURE.md#operations-and-transactional-email) before use. |
| [Healthchecks.io Free](https://github.com/healthchecks/healthchecks/blob/master/templates/docs/api.md) | 20 checks per account. The initial plan uses three. Confirm notification and data retention terms before real-user deployment. |
| [GitHub Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions) | Standard GitHub-hosted runner minutes are free for this public repository. Larger runners are billable. Track artifact storage separately from the 10 GB included cache per repository. Apply [seven-day synthetic artifact retention](ARCHITECTURE.md#mandatory-ci-checks). |
| [Caddy automatic HTTPS](https://caddyserver.com/docs/automatic-https) | Budget ₹0 for automated certificate issuance and renewal with a free issuer. For example, [Let’s Encrypt](https://letsencrypt.org/docs/rate-limits/) generally limits new issuance to 50 certificates per registered domain and five per identical identifier set per seven days. Verify issuer limits and renewal exemptions before deployment. |

### M01-T05 feasibility and account checks

The published limits support a conditional ₹0/month infrastructure estimate for one application host and one managed database. A 31-day month at the approved 1 OCPU and 4 GB uses 744 OCPU-hours and 2,976 GB-hours. OCI publishes [Ubuntu 24.04 ARM64 images](https://docs.oracle.com/en-us/iaas/images/ubuntu-2404/index.htm). Actual VM capacity, memory pressure, application latency and operational consumption require synthetic validation.

OCI permits one free account per person, requires valid contact/billing details and typically requires a mobile number and an eligible payment card for verification. An authorisation hold can occur. A standard free trial includes $300 of credits for up to 30 days. Stay within the Always Free allowances from the outset and avoid trial-only resources. Oracle states that the card is charged only following an account upgrade. A paid account can incur excess usage charges. In the free-only account, quota-related operations can fail, including creation of volumes or backups. If Object Storage exceeds 20 GB at trial expiry, Oracle documents deletion of all stored objects. Oracle may suspend an abandoned account after 30 days of inactivity. [Free Tier documentation](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm) · [India FAQ](https://www.oracle.com/in/cloud/free/faq/)

Oracle may reclaim idle A1 capacity when CPU at the 95th percentile, network and memory usage each fall below 20% over seven days. The approved host's memory threshold is approximately 819 MiB. Measure real usage and monitor owner notifications. Do not generate artificial workload. Restart a stopped VM or rebuild after reclamation when capacity is available, following the recovery runbook. No regional capacity guarantee or exemption from reclamation has been established.

Neon advertises Free signup without a payment card and supports email or social sign-in. The application uses PostgreSQL 18, which is among the [supported versions 14–19](https://neon.com/guides/neon-free-plan-vs-cloudflare-d1-workers-free). At 0.25 CU, approximately 105 direct application connections are available after provider reservations; the approved five-connection pool leaves room for migration and backup clients. Cold activation is typically measured by the provider in hundreds of milliseconds; measure the complete application response, including cross-provider routing and TLS, when provisioning. [Pricing](https://neon.com/pricing) · [Accounts](https://neon.com/docs/manage/accounts) · [Connection limits](https://neon.com/docs/connect/connection-pooling) · [Scale to zero](https://neon.com/docs/introduction/scale-to-zero)

**Pending — owner checks deferred until needed.** Neither account exists as of 18 December 2026. The owner should perform the following checks directly, without sharing credentials or creating resources prematurely.

1. At [Oracle signup](https://www.oracle.com/in/cloud/free/), verify available home regions and eligibility before registering. Choose the approved region only after the regional reassessment. In OCI Console, check the home region and Free Tier account type. Open Governance & Administration → Tenancy Management → Limits, Quotas and Usage. Select the home region and inspect A1 OCPU, memory, boot/block volume, Object Storage, transfer and monitoring allowances and current usage.
2. Open Compute → Instances → Create instance. Inspect the Always Free A1 Flex shape, Ubuntu LTS aarch64 image, 1 OCPU, 4 GB RAM, boot volume and any price estimate. Stop before creation until authorised by the provisioning sequence. A visible shape or quota does not establish physical capacity; confirm a successful launch only when the VM is needed. Confirm storage tier and lifecycle capabilities before creating dependent buckets. Check compartment quotas and budget notifications where available.
3. At [Neon Console](https://console.neon.tech/), verify the organisation is Free under Billing, its usage and quota allowances, and the project creation form's Singapore region and PostgreSQL 18 choices. Stop before creating the database until cloud deployment validation begins. At that stage confirm direct connection limits, TLS verification, role grants, restore configuration and quota reset date using synthetic data. Enable owner account protection; share only sanitised verification outcomes.

### Regional and fallback strategy

**Approved —** Defer account creation and regional verification until the relevant dependencies arise. Retain the following region preference order as a planning proposal. Obtain owner confirmation of the final region before registration and creation.

| OCI application and backup region | Neon database region | Assessment |
| --- | --- | --- |
| Mumbai (`ap-mumbai-1`) | Singapore (`aws-ap-southeast-1`) | Preferred Indian host and backup location; cross-border database traffic. |
| Hyderabad (`ap-hyderabad-1`) | Singapore | Alternative Indian host, with similar regional trade-offs. |
| Singapore (`ap-singapore-1`, or Singapore West `ap-singapore-2` if offered) | Singapore | Same metropolitan area across providers may reduce database latency; application, database and backup hosting overseas. |

[OCI regions](https://docs.oracle.com/en-us/iaas/Content/General/Concepts/regions.htm) lists both Indian locations with one availability domain each. [OCI home regions](https://docs.oracle.com/en-us/iaas/Content/Identity/regions/managingregions.htm) cannot change after registration. [Neon regions](https://neon.com/docs/introduction/regions) lists Singapore and Sydney as its Asian-Pacific options, with PostgreSQL available in each listed region and no Indian region. Neon project regions are fixed at creation. Free eligibility, actual capacity and routing are unverified for this owner. Compare synthetic warm/cold query latency and app request latency when resources exist. A post-registration shortage cannot be resolved simply by changing the OCI home region; reassess available options without creating duplicate free accounts or upgrading automatically.

India-hosted application and backup storage still involves overseas processing of persisted financial records on Neon. Verify applicable terms, processor/subprocessor access, logging, retention, deletion and cross-border transfer requirements before real-user deployment. Oracle's [cloud contracts](https://www.oracle.com/contracts/cloud-services/) and [services privacy policy](https://www.oracle.com/legal/privacy/services-privacy-policy/) describe processor responsibilities and global service access. Neon's [platform schedule](https://neon.com/platform-terms) incorporates the Databricks agreement and identifies additional subprocessors, including US infrastructure services. Its cardholder-data restriction aligns with Finventory's prohibited-data policy. Confirm applicability of the actual free-account agreements, including the [Databricks data processing addendum](https://www.databricks.com/legal/dpa). Review [India DPDP Act section 16](https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf) and its [phased commencement notification](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf) alongside applicable sector-specific and other transfer rules at launch. No India-only residency or legal compliance conclusion follows from selecting a region.

If OCI capacity or eligibility prevents deployment, continue local development and CI. Render Free in [Singapore](https://render.com/docs/regions) with a separately provisioned synthetic Neon database is a conditional demonstration/test fallback. The [Free web service limits](https://render.com/docs/free) include 750 running hours/workspace/month, sleep after 15 minutes without inbound traffic, approximately one minute startup, ephemeral filesystem and possible suspension for high outbound service traffic. The [compute plan](https://render.com/docs/compute-plans) has 0.1 CPU and 512 MB RAM. Hobby includes [5 GB monthly outbound bandwidth](https://render.com/docs/outbound-bandwidth) and [500 build minutes](https://render.com/docs/build-pipeline). Without a payment method, exceeding bandwidth suspends services and exhausting build minutes stops builds. With a payment method, additional usage can incur charges. Benchmark the application before even synthetic deployment.

Render cannot guarantee the approved hourly in-process scheduler or independent daily backup timer while sleeping. [Cron jobs](https://render.com/docs/cronjobs) are paid, with a $1/month minimum per job. A separate durable backup and deletion registry service would still be needed. Render's [terms](https://render.com/terms) restrict identifiable financial information, and its [DPA](https://render.com/dpa) describes US processing. Restrict fallback use to synthetic data. If no suitable OCI capacity exists when needed, obtain a new owner decision on production architecture after evaluating a compatible scheduler, backups, recovery, privacy and cost. No automatic paid upgrade or Render production cutover is authorised.

### Estimated scheduled work and backup consumption

For a 31-day month, 744 hourly cycles at 0.25 CU with one minute of work plus five minutes idle consume approximately 18.6 CU-hours. Thirty-one daily dumps with five minutes of work plus five minutes idle consume another 1.3 CU-hours if they wake the database independently. Total illustrative scheduled consumption is 19.9 CU-hours against 100, before user traffic, retries or autoscaling. A constantly active minimum compute would consume 186 CU-hours. Verify that housekeeping, connection pooling, health probes and client queries allow suspension. See the [application health-check finding](ARCHITECTURE.md#m01-t05-cloud-compatibility).

| Illustrative per-dump database egress | Egress for 31 daily dumps | Remaining monthly Neon egress before other traffic |
| --- | --- | --- |
| 50 MB | 1.55 GB | 3.45 GB |
| 100 MB | 3.10 GB | 1.90 GB |
| 200 MB | 6.20 GB | Exceeds allowance |

These are estimates, using decimal units, not measured dump sizes. A hypothetical 100 MB encrypted archive retained for 14 days uses 1.4 GB, before registry entries, retries and expiry lag. Verify actual archive sizes, storage requests and retention, including the independent 30-day ceiling. Size the backup transfer allowance using actual Neon-metered egress, including all other requests, and reserve headroom for recovery. Native six-hour restore history supplements independent daily encrypted backups. Neon compute/transfer exhaustion can also prevent `pg_dump`. Never reduce retention or backup frequency to meet a quota. Reassess under the quota response thresholds below and keep launch blocked until synthetic restore and deletion replay succeed.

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

Apply [Decision 12.4.A6](DECISIONS.md#decision-124a6--dependency-maintenance-and-pr-management) during the weekly dependency review. Assess version currency and compatibility, consolidate routine upgrades into the [on-demand dependency maintenance workflow](IMPLEMENTATION.md#dependency-maintenance) when needed, and address security alerts promptly. Continue OS security updates and container vulnerability scanning. Review fixed upstream image packages and reassess existing security dispositions before deployment and when their scope changes.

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
