# Contributing

- **Improve a kit skill**: open the PR in its home kit (see the README table). This repo copies it.
- **Better triggering**: if a skill did not load for a request it should handle, open an issue with the exact request text and the agent + version. Trigger descriptions are tuned from these reports.
- **New agent targets** (Windsurf, Cline, Copilot…): extend `tools/install.mjs` with a test in `test/`.

`npm test` must pass. Contributions are released under the MIT License.
