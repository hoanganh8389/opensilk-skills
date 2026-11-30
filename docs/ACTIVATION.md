# Activation evaluation

Does an agent load the right OpenSilk skill when it should, and stay quiet when it should not? This page defines the prompt set and the scoring. **No agent result is published yet.**

## Prompt set

[`tests/activation/prompts.json`](../tests/activation/prompts.json): 40 prompts, English and Vietnamese.

| Group | n | Right behaviour |
| --- | --- | --- |
| positive | 20 | activate a skill listed in `acceptable` (`opensilk-start` counts wherever a kit skill does) |
| ambiguous | 10 | activate only skills in `acceptable`; if `abstainOk`, not activating (or asking a clarifying question) is also fine. Two prompts (a05 personal budget, a09 non-Node Django) accept no activation at all |
| negative | 10 | activate nothing |

## Metrics

`node tools/score-activation.mjs <results.json>` reports, with the agent, version, model and date it was given:

- **precision**: share of activations (prompt, skill) that were acceptable, over all tested prompts; `null` if there were no activations.
- **recall**: share of positive prompts with at least one acceptable activation.
- **falseActivationRate**: share of negative prompts with any activation.
- **ambiguousAcceptable**: share of ambiguous prompts handled acceptably.

Untested prompts are counted in `notTested`; a metric with no data is `null`, never zero.

## Recording a run

Install the skills as the user would (`docs/INSTALL.md`), start a fresh session with no other project instructions, give each prompt on its own **without telling the agent to use a skill**, and record which skills it loaded (from its transcript or tool log, not from its own claim):

```json
{ "agent": "Claude Code", "agentVersion": "<x.y.z>", "model": "<model id>", "date": "YYYY-MM-DD", "mode": "installed-skills",
  "runs": [ { "id": "p01", "activated": ["opensilk-crm"] }, { "id": "n01", "activated": [] } ] }
```

Keep runs without web search, per agent, per version, as separate files under `results/activation/`. Do not run consumer UIs in ways their terms forbid; manual protocol is fine. A skill is not "validated" for an agent until such a file exists for that agent.

## Limits

- The acceptable sets are the maintainers' judgement; disagree via a PR on `prompts.json`.
- Twenty/ten/ten prompts give coarse rates; report n with every percentage.
- Activation is not task success; see [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).
