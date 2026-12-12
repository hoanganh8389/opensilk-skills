# Changelog

## Unreleased

- Kit skills (mirrors): `starter` installs the full repo skeleton (architecture, domain model, contributing guide, app manifest) and keeps one source per slot in repos that already have documents. `opensilk-init` catches up with its home kit (library search before writing a reusable function). <!-- [2026-12-13 02:40 AM Johnny Chu - Chu Hoàng Anh] BAS-09 -->

## 0.2.0 — 2026-12-06 <!-- [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 -->

- Skill `opensilk-geo` (mirror; home: opensilk-growth): publish a repo, fork or skill built on OpenSilk the GEO way (`docs/geo.json`, canonical entity ids, honest trust status). Needs no kit.
- `docs/geo.json` and `CITATION.cff` for this repo; README blocks regenerated (scoreboard).

## Unreleased

- README: link to the separate [AgentLess](https://github.com/hoanganh8389/agentless-skill) skill for choosing a route before building. Not mirrored here, so there is one source. <!-- [2026-12-12 10:19 PM Johnny Chu - Chu Hoàng Anh] AGENTLESS -->
- Kit skills `opensilk-init`, `opensilk-accounting`, `opensilk-crm`, `opensilk-erp` (mirrors): one step after `fetch` — `opensilk.mjs starter` adds the Business App Starter docs (bizcity-platform PHASE-006 BAS-03), never overwriting existing files; `INDEX_STALE` ⇒ verify in the vendored source.
- Activation evaluation: 40-prompt set (`tests/activation/prompts.json`), `tools/score-activation.mjs`, `docs/ACTIVATION.md`. No agent results yet.

## 0.1.0 — 2026-11-29

- Claude Code plugin marketplace (`.claude-plugin/`), plugin `opensilk-skills`.
- Skills: `opensilk-start` (router), mirrors of `opensilk-init`, `opensilk-crm`, `opensilk-accounting`, `opensilk-erp`.
- `tools/install.mjs` for Claude Code, Cursor, Codex and Gemini CLI.
