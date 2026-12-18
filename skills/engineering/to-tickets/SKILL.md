---
name: to-tickets
description: Break a plan, spec, or the current conversation into tracer-bullet Kaneo tasks in the Do / Done when format, with native subtask and blocking links. Use only when the user asks for it.
---

# To Tickets

Break a plan, spec, or conversation into **tickets**: tracer-bullet vertical slices, each declaring the tickets that **block** it, published as Kaneo tasks.

Call the Skill tool for "conventions" first: it defines the Kaneo tracker, task body, relations and dependency rules.

## Process

### 1. Gather context

Work from the conversation. If the user passes a Kaneo ticket ID (such as `BUD-41`), fetch it and its comments, and treat it as the spec. Note its project and title convention.

### 2. Explore the codebase (optional)

If you haven't already, explore the code. Use the vocabulary in `GLOSSARY.md` and respect ADRs. Look for prefactoring that makes the work easier ("make the change easy, then make the easy change"); prefactoring goes first.

### 3. Draft vertical slices

<vertical-slice-rules>

- Each slice cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests): vertical, NOT a horizontal slice of one layer
- A completed slice is demoable or verifiable on its own
- Each slice is sized to fit in a single fresh context window
- Any prefactoring is done first

</vertical-slice-rules>

Give each ticket its **blocking edges**: the tickets that must finish before it can start.

**Wide refactors are the exception.** One mechanical change whose blast radius breaks call sites across the codebase can't land as a green vertical slice. Sequence it as **expand–contract**: expand (add the new form beside the old), then migrate call sites in batches sized by blast radius (one ticket per batch, each blocked by the expand), then contract (delete the old form, blocked by every batch).

No ticket may add a third-party dependency the spec didn't approve. If one seems needed, raise it as a "Why this dependency?" question.

### 4. Quiz the user

Show the breakdown as a numbered list. For each ticket:

- **Title**: `[<area>]: <short title>` (see conventions)
- **Blocked by**: which tickets, if any
- **Do**: the end-to-end behaviour it makes work
- **Done when**: the acceptance criteria
- **Label**: `bug`, `chore`, or none

Ask: is the granularity right? Are the blocking edges right (each depends only on tickets that truly gate it)? Should any be merged or split? Iterate until the user approves.

### 5. Publish to Kaneo

Create the tasks in dependency order (blockers first) so each can reference real IDs. Each task: status `to-do`, the spec's priority unless told otherwise, and the task body from conventions. Attach the `bug` or `chore` label to a ticket that is one (see conventions); feature tickets get none.

Then add native relations: `subtask` from the spec task to each ticket (when there is one), and `blocks` from each blocker to the ticket it blocks.

Avoid file paths and code snippets in tickets (they go stale), except a trimmed prototype snippet that encodes a decision.

Do NOT edit or move the spec task beyond adding relations.

### 6. Report

List the created IDs and titles, and name the **frontier**: tickets with no open blockers. Suggest `/implement <ID>` for the first, in a fresh session.
