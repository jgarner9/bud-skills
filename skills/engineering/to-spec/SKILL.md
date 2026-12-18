---
name: to-spec
description: "Turn the current conversation into a spec and publish it as a Kaneo task: no interview, just synthesis of what you've already discussed. The user confirms the design choices before it's published. Use only when the user asks for it."
---

Synthesize the conversation and your codebase understanding into a spec, and publish it to Kaneo. Do NOT start a new interview: use what you know.

Call the Skill tool for "conventions" first: it defines the Kaneo tracker, the dependency and performance rules, and citations.

## Process

1. **Find the Kaneo project** (see conventions) and learn its title-prefix convention.

2. **Explore** the repo, if you haven't already. Use the vocabulary in `GLOSSARY.md` and respect the ADRs in the area you're touching.

3. **Seams.** Sketch the seams where the feature will be tested. Prefer existing seams, and the highest seam possible; the ideal number is one. Check with the user that the seams match their expectations.

4. **Confirm the design choices.** List every design choice the spec will contain (modules, interfaces, storage, dependencies, notable performance trade-offs) as a numbered list, each marked **decided in conversation** or **my assumption**. Ask the user to confirm the assumptions. Propose the title prefix and a priority (no-priority, low, medium, high, urgent) in the same message.

5. **Publish.** Create one Kaneo task:
   - title: `<prefix> Spec: <feature name>`
   - status: `to-do`
   - priority: as confirmed
   - no label (labels are for `idea`, `bug` and `chore` tasks)
   - description: the template below, in Markdown.

   Kaneo is the record, so the spec lives in the task. Only if the description is too long for Kaneo, put the full spec at `docs/specs/<feature-slug>.md`, commit it, and make the task description the Problem, Solution, and the file path.

6. **Report** the new ticket ID and suggest `/to-tickets <ID>` next.

<spec-template>

## Problem Statement

The problem the user is facing, from the user's perspective.

## Solution

The solution, from the user's perspective.

## User Stories

A LONG, numbered list covering every aspect of the feature:

1. As an <actor>, I want a <feature>, so that <benefit>

## Implementation Decisions

The decisions made: modules built or modified, their interfaces, architectural decisions, schema changes, API contracts, specific interactions.

Do NOT include file paths or code snippets: they go stale. Exception: a prototype snippet that encodes a decision more precisely than prose (state machine, schema, type shape), trimmed to the decision-rich parts and noted as coming from a prototype.

## Dependencies

Each third-party dependency with its why-this-dependency answer. Write "None: standard library only" when that's the case.

## Performance

The trade-offs accepted (latency, memory, throughput, complexity, cost) and anything deliberately left unoptimized for now.

## Testing Decisions

What makes a good test here (external behaviour, not implementation details), which modules get tested at which seams, and prior art in the codebase.

## Out of Scope

What this spec does not cover.

## Further Notes

Anything else.

## Sources

Footnoted sources for any facts above. Mark trained-knowledge facts as such.

</spec-template>
