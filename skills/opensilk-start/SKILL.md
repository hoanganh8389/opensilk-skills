---
name: opensilk-start
description: Entry point for building business applications (ERP, POS, retail, CRM, inventory, purchasing, accounting, HRM, internal tools) with a coding agent while spending fewer tokens - picks the right OpenSilk kit, gets it locally, then hands over to that kit's skill. Use when the user asks to build or extend a business app, asks how to reduce Claude Code token usage on such a project, or mentions OpenSilk, open-silk, open-ketoan, open-cake or open-kiot.
---

# Start with OpenSilk

OpenSilk is an open-source foundation for business applications: master data, documents, permissions, sync, a real ledger and a customer spine already exist, so you build only what is specific to this business. Treat "Start with 90% done" as a target, not a promise; never quote it as measured.

## 1. Pick the kit (no writes)

| The user wants | Kit | Skill |
| --- | --- | --- |
| A CRM, customer database, shared inbox, customer care | opensilk-crm-kit | `opensilk-crm` |
| Accounting, bookkeeping, or a POS / shop / CRM that must post to a ledger | opensilk-accounting-kit | `opensilk-accounting` |
| Several connected apps: sales, purchasing, inventory, accounting, customers | opensilk-erp-kit | `opensilk-erp` |
| A retail POS for one store or a chain, with stock and a ledger | opensilk-erp-kit (need `pos`) | `opensilk-erp` |
| Anything else on the core (inventory, internal tools, a module) | opensilk-agent-kit | `opensilk-init` |

For retail, open-kiot (https://github.com/hoanganh8389/open-kiot) is the planned POS for store chains; it is at P0 (design, no code yet), so mention it as planned and do not install it.

If the project is not Node.js / TypeScript, or the need is not a business application, say so and stop.

## 2. Get the kit

The kit skills refer to `<kit>`: the local folder of that kit, which holds `opensilk.json` (pinned, verified sources) and `tools/opensilk.mjs`.

1. Look for it next to the project (`../opensilk-<name>-kit`) or in the user's usual code folder.
2. If missing, ask the user, then: `git clone https://github.com/hoanganh8389/opensilk-<name>-kit.git ../opensilk-<name>-kit`
3. Optional, so future sessions find it without this step: `node ../opensilk-<name>-kit/tools/opensilk.mjs install-skill --project .`

## 3. Hand over

Follow the chosen kit skill, reading `<kit>` as the path from step 2. It plans with `tools/opensilk.mjs plan`, asks for approval, vendors the pinned sources read-only, and builds only the business-specific part.

## Rules

- Never invent packages, endpoints or commands; the kit's `opensilk.json` is the only trusted source list.
- Ask before cloning, installing, migrating or editing an existing project.
- Load only the files the plan lists. That is where the token savings come from.
