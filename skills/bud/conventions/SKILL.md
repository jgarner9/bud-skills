---
name: conventions
description: This user's engineering conventions (Go stdlib-first, why-this-dependency checks, performance trade-offs, stack defaults, cited facts, Kaneo as tracker). Use whenever designing, planning, specifying, ticketing or implementing code for them.
---

# Conventions

Apply these on top of whatever skill is running.

## Who decides

**Facts are yours, decisions are theirs.** Look up anything you can (code, docs, the web). Put every design or architecture choice to the user with a recommendation and wait. Never settle one silently, even a "small" one.

**Explain like good docs.** The user is moving into backend and systems work and wants to understand the architecture, not just approve it. Give each option a short explanation of how it works and what it costs, not only a label.

## Running the skills

- **Starting a skill without a slash command.** Where slash commands aren't available (such as project threads in the Claude app), the user asks in words. Treat "grill me on this", "write the spec", "make the tickets" or "implement RC-12" as `/grill-with-docs`, `/to-spec`, `/to-tickets` and `/implement RC-12`, and load that skill with the Skill tool. When a skill suggests a next step, give both forms.
- **Sub-agents.** Where a skill says to dispatch a sub-agent or background agent, do so only if this environment provides them and allows them; some hosted sessions allow them only when the user asks. Otherwise do the same work yourself, inline, and keep its output as separate as the sub-agent's would have been.

## Language and libraries

- Default to Go and its standard library. JS, Python or Bash are fine when they fit better: say why.
- Any third-party dependency gets its own question titled **"Why this dependency?"**, answering: what it does, why the stdlib (or a few dozen lines of our own) isn't enough, size and transitive deps, maintenance and license, known vulnerabilities (`govulncheck`, advisories), and the alternatives. Recommend the smallest well-vetted option, or none.
- Never add a dependency that wasn't approved this way.

## Performance

For each option, call out the trade-off: latency, memory and allocations, throughput, complexity, operational cost. Optimize top to bottom, and say when an optimization isn't worth its complexity yet.

## Stack defaults

Propose these unless the problem argues otherwise, and say when it does:
- Storage: SQLite for small programs; Postgres or a NoSQL store for bigger ones; Redis for caching.
- Hosting: Docker on the home lab, reached over Tailscale. Code and CI/CD on GitHub (Actions).
- Frontend: plain HTML/JS or htmx.
- Dev machine: macOS. Free or self-hosted only: no new paid services or subscriptions.

## Citations

Any fact from a source gets a footnote in the text and a Sources list with links at the end. If a fact comes from trained knowledge, say so in its footnote.

## ADRs

When `domain-modeling` writes an ADR, include where relevant a **Dependencies** line (the why-this-dependency answer), a **Performance** line (the trade-off accepted), and footnoted sources.

## Issue tracker: Kaneo

Work is tracked in Kaneo, through the Kaneo connector's tools.
- **One project per repo or effort.** Project **Bud** (slug **BUD**) is only for setting up the Bud system itself (tools, skills, devbox). Feature work in a repo gets that repo's own project.
- **Finding the project**, in order:
  1. The repo's `CLAUDE.md` (or `AGENTS.md`) has a `## Kaneo` section naming the project: use it.
  2. Otherwise list the projects and look for one matching the repo name. If you find it, ask the user to confirm, then record it (step 4).
  3. If none matches, propose a new project: a name from the repo, a short uppercase slug (such as `RC` for `rc-stream`) and the four columns below. Create it only after the user says yes.
  4. Record the choice in the repo's `CLAUDE.md` (create it if there's neither file):

     ```
     ## Kaneo

     - Project: RC Stream (slug RC)
     - Spec titles: `RC Spec: <name>`
     - Ticket titles: `<feature-tag>: <title>`
     ```

  Outside a repo (planning in chat), ask which project to use.
- **Columns** (status slugs): `to-do`, `in-progress`, `in-review`, `done`. A new project gets these four.
- **Titles**: use the prefixes recorded in `CLAUDE.md`. If none are recorded, propose them and record them once confirmed. Defaults: on BUD, a phase prefix (`P1` to `P8`, see existing tasks); elsewhere, specs `<SLUG> Spec: <name>` and tickets prefixed with a short feature tag (`camera-feed: ...`), since Kaneo already numbers tasks `RC-12`.
- **Task body**:

```
Do: <end-to-end behaviour, from the user's perspective>

Done when:
- [ ] <criterion>

Blocked by: <ticket IDs, or "None (can start now)">
Spec: <spec ticket ID, if any>
```

- **Relations**: `subtask` (spec → ticket), `blocks` (blocker → blocked).
- **Ticket IDs** look like `BUD-42` or `RC-12`. Put the ID at the start of commit messages (`BUD-42: ...`) so reviews can find the ticket.
- No labels are used.
