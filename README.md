# bud-skills

The agent skills I build software with: a [Claude Code](https://code.claude.com/docs/en/overview) plugin that takes an idea from a rough thought to reviewed code, and stops for me at every decision.

It is a personal fork of [mattpocock/skills](https://github.com/mattpocock/skills) (MIT, © Matt Pocock). Most of the skills are his work. I trimmed the set, added my own, and connected the planning flow to [Kaneo](https://kaneo.app), my ticket tracker. [What changed from upstream](#what-changed-from-upstream) says exactly what is mine.

## How it works

```mermaid
flowchart LR
  grill["grill-with-docs<br/>questions until the plan holds up"] --> spec["to-spec<br/>spec in Kaneo"]
  spec --> tickets["to-tickets<br/>small tickets, linked"]
  tickets --> implement["implement<br/>one ticket, test-first"]
  implement --> review{"I review"}
  review -->|next ticket| implement
  review -->|last ticket done| done(["done"])
```

Two ideas run through all of it:

- **Facts are Claude's job, decisions are mine.** The skills tell Claude to look things up and recommend, and never to settle a design choice on its own.
- **My rules live in one place.** The [`conventions`](skills/bud/conventions/SKILL.md) skill holds them (Go and the standard library first, a "Why this dependency?" check, measure before optimizing, cited sources), and the planning skills load it.

## Skills

**Plan and build**

| Skill | What it does |
| --- | --- |
| [`grill-with-docs`](skills/engineering/grill-with-docs/SKILL.md) | Interviews me about a plan and records the terms and decisions as it goes |
| [`grill-me`](skills/productivity/grill-me/SKILL.md) | The same interview, without writing docs |
| [`grilling`](skills/productivity/grilling/SKILL.md) | The interview technique the two above share |
| [`to-spec`](skills/engineering/to-spec/SKILL.md) | Turns the conversation into a spec in Kaneo |
| [`to-tickets`](skills/engineering/to-tickets/SKILL.md) | Splits a spec into small end-to-end tickets with blocking links |
| [`implement`](skills/engineering/implement/SKILL.md) | Builds one ticket test-first, then waits for review |
| [`tdd`](skills/engineering/tdd/SKILL.md) | Red-green-refactor, one slice at a time |
| [`prototype`](skills/engineering/prototype/SKILL.md) | Throwaway code that answers a design question |
| [`conventions`](skills/bud/conventions/SKILL.md) | My engineering, home lab and ticketing rules |

**Review and improve**

| Skill | What it does |
| --- | --- |
| [`code-review`](skills/engineering/code-review/SKILL.md) | Checks a diff against the repo's standards and against its spec |
| [`ui-review`](skills/bud/ui-review/SKILL.md) | Checks a page for usability, WCAG 2.2 AA accessibility and wording |
| [`diagnosing-bugs`](skills/engineering/diagnosing-bugs/SKILL.md) | A strict loop for hard bugs and slowdowns |
| [`codebase-design`](skills/engineering/codebase-design/SKILL.md) | Vocabulary for modules with a small interface and a lot behind it |
| [`domain-modeling`](skills/engineering/domain-modeling/SKILL.md) | Keeps a project's glossary and decision records sharp |
| [`improve-codebase-architecture`](skills/engineering/improve-codebase-architecture/SKILL.md) | Surveys a codebase for design improvements |
| [`pr`](skills/engineering/pr/SKILL.md) | The shape of a pull request description |
| [`retro`](skills/engineering/retro/SKILL.md) | Looks back at a session and improves the setup |

**Learn, research and hand over**

| Skill | What it does |
| --- | --- |
| [`socratic-tutor`](skills/bud/socratic-tutor/SKILL.md) | Teaches a topic by asking questions, with a skill map and spaced review |
| [`research`](skills/engineering/research/SKILL.md) | Answers a question from primary sources, with citations |
| [`handoff`](skills/productivity/handoff/SKILL.md) | Packs a conversation up for another agent |
| [`to-questionnaire`](skills/productivity/to-questionnaire/SKILL.md) | Turns a decision into questions for someone else |
| [`wizard`](skills/engineering/wizard/SKILL.md) | Builds a script that walks a person through manual steps |
| [`wait-what`](skills/productivity/wait-what/SKILL.md) | Explains the last message again, more clearly |
| [`writing-for-agents`](skills/productivity/writing-for-agents/SKILL.md) | How to write skills and `CLAUDE.md` files |
| [`ask-bud`](skills/bud/ask-bud/SKILL.md) | Picks the right skill for the situation |

## Install

- **claude.ai / Desktop (syncs to Claude Code):** Customize > Plugins > Add > Add marketplace > `jgarner9/bud-skills`, then add `bud-skills`. Remove `mattpocock-skills` so the names don't clash.
- **Claude Code only:**

```
/plugin install bud-skills --marketplace jgarner9/bud-skills
```

These are tuned to how I work: `conventions` describes my stack, and the planning skills expect a Kaneo connector. To use them yourself, fork this repo and rewrite `conventions`, or start from [mattpocock/skills](https://github.com/mattpocock/skills), which supports other trackers.

## What changed from upstream

- **New `conventions` skill** (`skills/bud/conventions/`): Go stdlib-first, "Why this dependency?" checks, performance trade-offs, stack defaults, Go rules (`GO.md`), home lab deployment rules (`HOMELAB.md`), citations, and Kaneo as the issue tracker (one project per real project, archived when done; a Someday project for loose items; shared `idea`, `bug` and `chore` labels; the task is the record and PRs link back). The skills below load it.
- **`grill-me`, `grill-with-docs`**: also load `conventions`.
- **`to-spec`**: publishes a Kaneo task (`<prefix> Spec: <name>`) and confirms design choices first; adds Dependencies, Performance and Sources sections.
- **`to-tickets`**: publishes Kaneo tasks in the Do / Done when format with `subtask` and `blocks` relations.
- **`implement`**: one Kaneo ticket per run, commits prefixed `BUD-42:`, stops in `in-review` for my approval.
- **`code-review`**: finds the spec from Kaneo ticket IDs in commits or the branch name.
- **`ask-bud`** (`skills/bud/ask-bud/`): `ask-matt`'s skill router, rewritten for this plugin's skills and Kaneo.
- **`socratic-tutor`** (`skills/bud/socratic-tutor/`): replaces `teach`. Based on Jane Street's [socratic-tutor](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) (MIT, © Jane Street Group, LLC; license in that folder), plus mission, cited sources, Go examples and a `./tutor/` state file.
- **`ui-review`** (`skills/bud/ui-review/`): one pass over a page for usability, accessibility (WCAG 2.2 AA) and UI text. Replaces the critique, accessibility and copy skills of Anthropic's Design plugin. It downloads a pinned [axe-core](https://github.com/dequelabs/axe-core) (MPL-2.0) to a temp folder when it runs; axe-core isn't bundled here.
- **`writing-for-agents`**: adds the steps for shipping a skill in this plugin.
- **Plugin list** (`.claude-plugin/plugin.json`): only the kept skills. Upstream skills not listed stay in the tree so upstream merges stay clean; add a path back to the list to enable one.
- Removed upstream's release and triage-bot workflows.

## Pull upstream updates

```
git remote add upstream https://github.com/mattpocock/skills.git   # once
git fetch upstream
git merge upstream/main
```

Expect conflicts only in the files listed under [What changed from upstream](#what-changed-from-upstream).

`CONTRIBUTING.md`, `SCOPE.md`, `docs/` and the issue templates are upstream's, and describe upstream. Please don't report problems with this fork to Matt.

## Credits and license

[MIT](LICENSE), © Matt Pocock for the upstream work. `socratic-tutor` is adapted from [Jane Street's skill](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) ([MIT](skills/bud/socratic-tutor/LICENSE.md), © Jane Street Group, LLC). `pr` includes text from Dex Horthy's `show-me` ([credits](skills/engineering/pr/CREDITS.md)).
