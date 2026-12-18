---
name: conventions
description: This user's engineering conventions (Go stdlib-first, why-this-dependency checks, performance trade-offs, stack defaults, cited facts, Kaneo as tracker). Use whenever designing, planning, specifying, ticketing or implementing code for them.
---

# Conventions

Apply these on top of whatever skill is running.

## Who decides

**Facts are yours, decisions are theirs.** Look up anything you can (code, docs, the web). Put every design or architecture choice to the user with a recommendation and wait. Never settle one silently, even a "small" one.

**Explain like good docs.** The user is moving into backend and systems work and wants to understand the architecture, not just approve it. Give each option a short explanation of how it works and what it costs, not only a label.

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
- **Project**: list the projects and pick the one matching the repo or the work. Bud system work lives in project **Bud** (slug **BUD**). If none clearly matches, ask. Never create a project without asking.
- **Columns** (status slugs): `to-do`, `in-progress`, `in-review`, `done`.
- **Titles**: follow the project's prefix convention (read a few existing tasks; on BUD it's a phase prefix such as `P3`).
- **Task body**:

```
Do: <end-to-end behaviour, from the user's perspective>

Done when:
- [ ] <criterion>

Blocked by: <ticket IDs, or "None (can start now)">
Spec: <spec ticket ID, if any>
```

- **Relations**: `subtask` (spec → ticket), `blocks` (blocker → blocked).
- **Ticket IDs** look like `BUD-42`. Put the ID at the start of commit messages (`BUD-42: ...`) so reviews can find the ticket.
- No labels are used.
