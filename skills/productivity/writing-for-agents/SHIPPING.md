# Shipping a skill in bud-skills

The user's skills live in the `jgarner9/bud-skills` plugin, a fork of `mattpocock/skills`. Installed copies are a read-only cache: change the repo.

**Earn the slot first.** Every listed skill's description loads on every turn. Extend an existing skill if one already covers the ground, and show the user what the new one would add before building it.

1. **Place it.** New skills go in `skills/bud/<name>/`, which upstream never touches. Edit an upstream skill in place only to change its behaviour, and keep the edit small so upstream merges stay clean. `AGENTS.md` describes upstream's process: its docs pages, bucket READMEs, `openai.yaml` files and changesets don't apply to `skills/bud/`.
2. **List it** in the `skills` array of `.claude-plugin/plugin.json`. An unlisted skill doesn't ship. To retire one, remove its line and leave an upstream skill's files in the tree.
3. **Route to it** from `skills/bud/ask-bud/SKILL.md`, and add a line under "What changed from upstream" in `README.md`.
4. **Bump the version** in `package.json` (minor for a new skill, patch for a fix), then run `node scripts/sync-plugin-version.mjs` to copy it to both manifests.
5. **Check**: `npm ci && npm run check-frontmatter`, `npm run check-plugin-version`, and `claude plugin validate . --strict`. Then run the skill once on a real task: all three can pass on a skill that doesn't work.
6. **Open a pull request.** After the merge, claude.ai syncs the plugin to Claude Code; a running session may keep the old copy for a few hours.

Hooks, MCP servers and agents ship in the same plugin. For their file layout, read the [plugin reference](https://code.claude.com/docs/en/plugins-reference).
