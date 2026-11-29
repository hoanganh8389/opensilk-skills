# Agent instructions — opensilk-skills

- `skills/opensilk-init`, `opensilk-crm`, `opensilk-accounting`, `opensilk-erp` are **mirrors**. Never edit them here: change the skill in its home kit, then run `node ../opensilk-growth/automation/validate-skills/run.mjs --mirrors --root .. --fix`. Only `skills/opensilk-start` lives here.
- A new skill: folder name = frontmatter `name`; description says what it builds and "Use when …"; register it in opensilk-growth `registry/skills.json`; add it to both README tables and to `KIT_OF` in `tools/install.mjs` if it belongs to a kit.
- Bump `version` in `.claude-plugin/plugin.json` on every release (trigger change = minor, wording = patch) and add a CHANGELOG entry.
- "90%" is a target; wording comes from opensilk-growth `brand/messaging.json`.

Before you finish: `npm test`, and `claude plugin validate .` if the Claude Code CLI is installed.
