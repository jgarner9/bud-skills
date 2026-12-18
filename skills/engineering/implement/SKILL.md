---
name: implement
description: "Implement one Kaneo ticket test-first, then stop for the user's review before it moves on. Use only when the user asks for it."
---

Implement exactly one ticket, then stop for review.

Call the Skill tool for "conventions" first.

## 1. Load the ticket

- Fetch the Kaneo task by its ID, with its comments and relations. Fetch its spec task too (the `subtask` parent or the `Spec:` line).
- State the ticket's title before starting. If the reference is ambiguous, ask.
- If any blocker is not in `done`, stop and say which.
- Move the task to `in-progress`.

If the user gives no ticket and the work is small and was just discussed, implement it from the conversation and skip the Kaneo steps.

## 2. Branch

On the default branch, create `<project-slug>-<number>-<short-slug>` in lowercase (such as `rc-12-camera-feed`). Otherwise stay on the current branch.

## 3. Build

- Call the Skill tool for "tdd" and work red-green at the seams the spec agreed.
- No unapproved third-party dependencies: stop and ask with a "Why this dependency?" answer.
- Call out the performance trade-offs you make.
- Run checks often and narrowly: for Go, `gofmt`/`go vet` and `go test` on the package you're changing. At the end, run the full suite once (`go test ./...`) and `govulncheck ./...` if installed. For other languages, the equivalent typecheck, lint and tests.

## 4. Commit and review

- Commit with messages that start with the ticket ID (`RC-12: ...`).
- Call the Skill tool for "code-review" over the commits made in this session. Commit fixes on top.

## 5. Stop for review

Do NOT move the ticket to `done` and do NOT start another ticket. Kaneo is the record, so what you report goes on the task as well as to the user. Instead:

1. Move the task to `in-review`.
2. Add a Kaneo comment: branch, commits, what changed, how it was verified (commands and results), dependencies added (or none), performance notes, open questions.
3. Give the user the same as a short summary, with each "Done when" criterion marked met or not met, and ask them to review.

Only when the user approves: move the task to `done`, or open a draft PR first if they want one (the "pr" skill shapes the body, and the PR title starts with the ticket ID). When a PR opens, comment its link on the task. If that was the project's last open task, say so and suggest archiving the project (see conventions). Otherwise suggest `/clear` before the next ticket in the frontier.
