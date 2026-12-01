# OpenSilk Skills

**English** · [Tiếng Việt](README.vi.md)

[![skills.sh](https://skills.sh/b/hoanganh8389/opensilk-skills)](https://skills.sh/hoanganh8389/opensilk-skills)

<!-- opensilk:value:start -->
> **Stop wasting AI tokens rebuilding the same business infrastructure.**
>
> Every time we vibe-code a business application, AI tends to rebuild master data, document workflows, permissions, database structures and integrations. What if most of that foundation was already available?
>
> - Start with 90% done. Just add your business document.
> - Focus AI on your unique business logic.
> - Own your code and your data.
>
> <sub>The 90% figure is a design target, not a measured result. Actual results depend on scope and implementation. Proof: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).</sub>
<!-- opensilk:value:end -->

### Agent skills for business applications: teach Claude Code, Cursor, Codex and Gemini CLI to build on OpenSilk instead of rebuilding infrastructure.

When you ask a coding agent for an ERP, a POS or a CRM, it usually spends most of its tokens regenerating customers, items, documents, permissions and integrations. These skills tell the agent what already exists in OpenSilk, how to plan reuse, and to build only your business logic. Fewer files to generate and read is how they aim to reduce Claude Code token usage. Vibe coding business applications goes further when the agent starts from a foundation instead of a blank schema.

## Skills

| Skill | Use when the user wants | Home (source of truth) |
| --- | --- | --- |
| [`opensilk-start`](skills/opensilk-start/SKILL.md) | any business app; picks the right kit and gets it | this repo |
| [`opensilk-init`](skills/opensilk-init/SKILL.md) | an app or module on the core: POS, inventory, internal tools | [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) |
| [`opensilk-crm`](skills/opensilk-crm/SKILL.md) | a CRM, customer database, shared inbox | [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) |
| [`opensilk-accounting`](skills/opensilk-accounting/SKILL.md) | accounting, or posting a POS / shop / CRM to a ledger | [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) |
| [`opensilk-erp`](skills/opensilk-erp/SKILL.md) | sales, purchasing, inventory, accounting and customers together | [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) |

Kit skills are byte-identical mirrors of their home kit; CI fails on drift. They need the kit itself (pinned registry + `tools/opensilk.mjs`); `opensilk-start` fetches it with your approval.

## Install

**Claude Code (plugin marketplace)**

```text
/plugin marketplace add hoanganh8389/opensilk-skills
/plugin install opensilk-skills@opensilk-skills
```

Skills are then available as `/opensilk-skills:opensilk-start` and load automatically when a request matches.

**Any agent, with the skills CLI** ([skills.sh](https://skills.sh/hoanganh8389/opensilk-skills))

```bash
npx skills add hoanganh8389/opensilk-skills --skill opensilk-start   # the entry point
npx skills add hoanganh8389/opensilk-skills                          # all five
npx skills add hoanganh8389/opensilk-skills --list                   # just list them
```

**Any agent, from a clone** (Node ≥ 22.12)

```bash
git clone https://github.com/hoanganh8389/opensilk-skills.git
node opensilk-skills/tools/install.mjs --agent claude --project ./my-app    # .claude/skills
node opensilk-skills/tools/install.mjs --agent cursor --project ./my-app    # .cursor/rules/*.mdc
node opensilk-skills/tools/install.mjs --agent codex  --project ./my-app    # AGENTS.md section + .agents/skills
node opensilk-skills/tools/install.mjs --agent gemini --project ./my-app    # GEMINI.md section + .agents/skills
```

Add `--kits <folder>` if the opensilk-*-kit repos are cloned there, so skills point at the real kit path. `--dry-run` shows what would be written. More: [docs/INSTALL.md](docs/INSTALL.md).

## Try this prompt

```text
I want a sales app for my shop: products with variants, stock per warehouse, POS sales, and every sale posted to accounting.
Use the OpenSilk skills. Plan what to reuse versus build, ask before any change, and do not invent packages or APIs.
```

## Does it actually save tokens?

That is the target, not yet a measurement. The method and runs are public in [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).

<!-- opensilk:ecosystem:start -->
## OpenSilk ecosystem

| Repo | Role |
| --- | --- |
| **opensilk-skills** (this repo) | Agent Skills catalog and Claude Code plugin marketplace |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Proof: reproducible token and cost benchmarks |
| [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) | Distribution: value statement, keywords, SEO audit |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) | Start here: skills + pinned core + `plan/fetch/verify` tool |
| [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) | ERP: sales, purchasing, inventory, accounting, customers |
| [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | Accounting software, or post any app to a real ledger |
| [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) | CRM: one contact_id across channels, inbox |
| [clone-everything](https://github.com/hoanganh8389/clone-everything) | One business document → one app in 10 minutes |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | One Excel → one working app |
| [open-silk](https://github.com/hoanganh8389/open-silk) | Core runtime `@bizcity/*`: master data, documents, sync |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Accounting engine (Vietnam, double-entry ledger) |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Customer framework (web CRM) |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | Retail POS for store chains (P0: design, no code yet) |

_Build less infrastructure. Build more business. Own your code. Own your data._
<!-- opensilk:ecosystem:end -->

## License

[MIT](LICENSE). The sources the kits pin have their own licenses (open-silk, open-ketoan, open-cake: GPL-2.0-or-later).

<!-- opensilk:footer:start -->
---

## [Clone Everything](https://github.com/hoanganh8389/clone-everything)

**Start with 90% done.**

One Business Document. One App. 10 Minutes.

- 90% of the foundation is ready.
- Focus on your unique business logic.
- Build with trust.
- Connect applications by design.
- Own your code. Own your data.

**[Powered by OpenSilk](https://github.com/hoanganh8389/open-silk).**

<sub>The 90% figure is a design target, not a measured result.</sub>
<!-- opensilk:footer:end -->
