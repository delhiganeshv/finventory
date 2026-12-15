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

## Verify delivery

Compare remote head with the reviewed SHA and inspect CI status. Keep pending checks visible. Confirm owner approval and every gate before reporting merge readiness. Follow the separate M01-T01 dependency when applicable.
