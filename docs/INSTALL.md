# Installing OpenSilk skills

| Agent | Where skills go | Command |
| --- | --- | --- |
| Claude Code (plugin) | plugin cache, namespaced `/opensilk-skills:<skill>` | `/plugin marketplace add hoanganh8389/opensilk-skills` then `/plugin install opensilk-skills@opensilk-skills` |
| Claude Code (files) | `<project>/.claude/skills/<skill>/SKILL.md`, or `~/.claude/skills` with `--user` | `node tools/install.mjs --agent claude --project <dir>` |
| Cursor | `<project>/.cursor/rules/<skill>.mdc` (agent-requested, `alwaysApply: false`) | `node tools/install.mjs --agent cursor --project <dir>` |
| Codex | `<project>/.agents/skills/*` + a marked section in `AGENTS.md` | `node tools/install.mjs --agent codex --project <dir>` |
| Gemini CLI | `<project>/.agents/skills/*` + a marked section in `GEMINI.md` | `node tools/install.mjs --agent gemini --project <dir>` |

The AGENTS.md / GEMINI.md section sits between `<!-- opensilk:skills:start -->` and `<!-- opensilk:skills:end -->`; re-running replaces only that section and keeps the rest of the file.

## Kit paths

Kit skills say `<kit>` for the kit folder. With `--kits <dir>` (a folder containing `opensilk-agent-kit`, `opensilk-crm-kit`, …) the installer writes the real path. Without it, `opensilk-start` tells the agent to find or clone the kit first. Installing from a kit itself (`node tools/opensilk.mjs install-skill --project <dir>`) always writes the real path.

## Update

Claude Code plugin: `/plugin marketplace update opensilk-skills`. Files: re-run the same install command.
