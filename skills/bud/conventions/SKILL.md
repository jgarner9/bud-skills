---
name: conventions
description: This user's engineering conventions (Go stdlib-first, why-this-dependency checks, performance trade-offs, home lab deployment, stack defaults, cited facts, Kaneo as tracker). Use whenever designing, planning, specifying, ticketing or implementing code for them.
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
- **Before designing, writing or reviewing Go code, read [`GO.md`](GO.md)**: the chosen SQLite driver, error handling, logging, project layout and HTTP rules.

## Performance

For each option, call out the trade-off: latency, memory and allocations, throughput, complexity, operational cost. Optimize top to bottom, and say when an optimization isn't worth its complexity yet.

- **Measure what adds complexity.** An optimization that makes the code harder to follow needs numbers from before and after: `go test -bench` with `-benchmem`, a `pprof` profile, a query plan, or Lighthouse for pages. Without them, call it a guess and measure first. A simple fix, such as moving a query out of a loop, needs no benchmark.
- **Redis comes last.** Add it after a measured slow read that an in-process cache can't fix, for example because several processes must share the cache.
- **Cached data**: delete the key when the source changes, and give every key an expiry as a safety net. Give a Redis cache a `maxmemory` limit and the `allkeys-lru` policy.

## Stack defaults

Propose these unless the problem argues otherwise, and say when it does:
- Storage: SQLite for small programs; Postgres or a NoSQL store for bigger ones; Redis for caching, once the Performance rules call for it.
- Hosting: Docker on the home lab, reached over Tailscale. Code and CI/CD on GitHub (Actions). **Before writing or reviewing a Compose file, a Dockerfile or a deployment plan, read [`HOMELAB.md`](HOMELAB.md)**: networking, image pinning, secrets, service limits and backups.
- Frontend: plain HTML/JS or htmx.
- Dev machine: macOS. Free or self-hosted only: no new paid services or subscriptions.

## Citations

Any fact from a source gets a footnote in the text and a Sources list with links at the end. If a fact comes from trained knowledge, say so in its footnote.

## ADRs

When `domain-modeling` writes an ADR, include where relevant a **Dependencies** line (the why-this-dependency answer), a **Performance** line (the trade-off accepted), and footnoted sources.

## Issue tracker: Kaneo

Work is tracked in Kaneo, through the Kaneo connector's tools. **Kaneo is the record**: a task holds everything needed to pick the work up again.

### Projects

- **One project per real project** (a repo, or an effort outside a repo), so each one is separate and has a clear finish. Project **Bud** (slug **BUD**) is only for setting up the Bud system itself (tools, skills, devbox). Feature work in a repo gets that repo's own project.
- **Someday** (slug **SD**) holds earmarked items that don't belong to a project yet. Capture a loose idea there with the `idea` label rather than inventing a project for it. When one becomes real work, move it into its project with `move_task` (status `to-do`), retitle it with that project's prefixes, and drop `idea` if it is now committed work. Someday is never archived.
- **Finished means archived.** A project is finished when every task is in `done`. When you move a project's last open task to `done`, tell the user and suggest archiving the project. The user archives it in Kaneo (the connector has no archive call). Before creating a project, check archived ones too (`includeArchived`), in case the work is a return to an old project: ask whether to reuse it.
- **Finding the project**, in order:
  1. The repo's `CLAUDE.md` (or `AGENTS.md`) has a `## Kaneo` section naming the project: use it.
  2. Otherwise list the projects and look for one matching the repo name. If you find it, ask the user to confirm, then record it (step 4).
  3. If none matches, propose a new project: a name from the repo, a short uppercase slug (such as `RC` for `rc-stream`) and the four columns below. Create it only after the user says yes.
  4. Record the choice in the repo's `CLAUDE.md` (create it if there's neither file):

     ```
     ## Kaneo

     - Project: RC Stream (slug RC)
     - Spec titles: `RC Spec: <name>`
     - Ticket titles: `[<feature-tag>]: <title>`
     ```

  Outside a repo (planning in chat), ask which project to use, offering Someday for anything not yet tied to one.
- **Columns** (status slugs): `to-do`, `in-progress`, `in-review`, `done`. A new project gets these four.

### Tasks

- **Titles**: use the prefixes recorded in `CLAUDE.md`. If none are recorded, propose them and record them once confirmed. Tickets start with the area being worked on in square brackets, then a colon: `[nvim]: completion with blink.cmp`, `[camera-feed]: stream one camera`. The area is a short lowercase tag (a feature, a tool, a docs page) that groups tickets inside the project; Kaneo already numbers tasks `RC-12`, so the tag carries meaning, not order. Specs are titled `<SLUG> Spec: <name>`, with no tag. Defaults when nothing is recorded: on BUD, the phase stays in front of the tag (`P4 [devbox]: ...`, phases `P1` to `P8`, see existing tasks); elsewhere, a feature tag as above.
- **Task body**:

```
Do: <end-to-end behaviour, from the user's perspective>

Done when:
- [ ] <criterion>

Blocked by: <ticket IDs, or "None (can start now)">
Spec: <spec ticket ID, if any>
```

- **Relations**: `subtask` (spec → ticket), `blocks` (blocker → blocked).
- **Labels**: three workspace labels, with the same meaning in every project, so the user can filter across all of them:
  - `idea`: not committed to yet (most Someday items).
  - `bug`: something that worked, or should work, is broken.
  - `chore`: upkeep with no new behaviour (dependency bumps, cleanup, docs, config).

  Feature tickets and specs get no label. A task gets at most one. Don't create other labels without asking the user. Look the labels up with `list_workspace_labels` and attach them with `attach_label_to_task`.

### The task is the record

- **Specs and planning notes live in the task**: the spec in its description, and decisions, findings and review notes as comments. A repo file is only for a spec too long for Kaneo; the task then links to it.
- **Decisions made in conversation go back to the task.** When the user settles something that changes a ticket (scope, a "Done when" line, a blocker), update the task or comment on it in the same turn, so nobody has to dig through a chat to find it.
- **Ticket IDs** look like `BUD-42` or `RC-12`. Put the ID at the start of commit messages (`BUD-42: ...`) and branch names, so reviews can find the ticket.
- **PRs link back.** A PR title starts with the ticket ID, and its body names it (see the `pr` skill). When a PR opens, comment its link on the task.
