---
name: git-pr-workflow
description: Prepare a dedicated task branch, review candidate commit or pull request and check merge prerequisites. Skip ordinary coding turns, isolated tests and review-only analysis without Git delivery.
---

# Git pr workflow

## Protect existing work

Follow AGENTS.md Git workflow and docs/IMPLEMENTATION.md task and review gates. Fetch main, inspect status and branch tracking, and isolate concurrent tasks before editing. Use the approved task ID in delivery records.

1. Inspect staged names, full diff, new files, whitespace and sensitive content. Exclude unrelated edits and generated evidence.
2. After applicable checks and self-review, commit the candidate. Record the merge base and candidate with Git and compare their diff with the intended scope.
3. Apply the independent and security gates for the change type. Route fixes to the original owners and renew verification after any commit, including documentation or conflict resolution.
4. Push only the dedicated branch. Target main and describe approval, scope, results, limitations, reviewed SHAs and unresolved dependencies.

## Prevent and triage credential alerts

- Inspect staged credential references before committing. For local Compose role passwords, check the [verified value-free mapping](../../../docs/ARCHITECTURE.md#local-compose-credential-references). Validate using synthetic configuration and quiet output.
- If a scanner flags a PR, inspect the flagged SHA and path and check which commits remain in the PR. Record evidence with credential values omitted. Fix the tracked source in a normal follow-up commit and verify the exact remote head. Keep unresolved checks visible and blocking. Do not add broad exclusions, turn off checks or rewrite history automatically. Escalate persistent historical alerts to the owner before any history rewrite.
- Treat [ggshield pre-push](../../../docs/ARCHITECTURE.md#proposed-local-pre-push-scanning) as a separate owner-approved pilot. Keep tokens out of agent sessions and retain the remote checks. CI integration belongs to M01-T04.

## Verify delivery

Compare remote head with the reviewed SHA and inspect CI status. Keep pending checks visible. Confirm owner approval and every gate before reporting merge readiness. Follow the separate M01-T01 dependency when applicable.
