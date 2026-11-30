#!/usr/bin/env node
// Score a recorded activation run against tests/activation/prompts.json. Deterministic, no network, no model calls.
// Usage: node tools/score-activation.mjs <results.json>
// results.json: { agent, agentVersion, model, date, mode, runs: [{ id, activated: ["opensilk-crm", ...] }] }
// Anything not recorded is "not tested" and reported as such; no metric is computed from missing data.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
export const loadPrompts = () => JSON.parse(readFileSync(join(HERE, '..', 'tests', 'activation', 'prompts.json'), 'utf8'));

const ratio = (num, den) => (den === 0 ? null : num / den);

export function score(results, spec = loadPrompts()) {
  for (const k of ['agent', 'agentVersion', 'model', 'date', 'mode']) {
    if (!results[k]) throw new Error(`results.${k} is required (agent/version must be reported with every number)`);
  }
  const byId = new Map(spec.prompts.map((p) => [p.id, p]));
  const seen = new Map();
  for (const r of results.runs ?? []) {
    if (!byId.has(r.id)) throw new Error(`unknown prompt id ${r.id}`);
    if (seen.has(r.id)) throw new Error(`duplicate result for ${r.id}`);
    for (const s of r.activated ?? []) if (!spec.skills.includes(s)) throw new Error(`${r.id}: unknown skill ${s}`);
    seen.set(r.id, r.activated ?? []);
  }
  const tested = (g) => spec.prompts.filter((p) => p.group === g && seen.has(p.id));
  const pos = tested('positive'), amb = tested('ambiguous'), neg = tested('negative');

  let events = 0, goodEvents = 0;
  for (const p of [...pos, ...amb, ...neg]) {
    for (const s of seen.get(p.id)) { events++; if (p.acceptable.includes(s)) goodEvents++; }
  }
  const posHit = pos.filter((p) => seen.get(p.id).some((s) => p.acceptable.includes(s))).length;
  const ambOk = amb.filter((p) => {
    const a = seen.get(p.id);
    return a.every((s) => p.acceptable.includes(s)) && (a.length > 0 || p.abstainOk);
  }).length;
  const negFalse = neg.filter((p) => seen.get(p.id).length > 0).length;

  return {
    agent: results.agent, agentVersion: results.agentVersion, model: results.model, date: results.date, mode: results.mode,
    tested: { positive: pos.length, ambiguous: amb.length, negative: neg.length },
    notTested: spec.prompts.length - pos.length - amb.length - neg.length,
    precision: { value: ratio(goodEvents, events), activations: events },
    recall: { value: ratio(posHit, pos.length), n: pos.length },
    falseActivationRate: { value: ratio(negFalse, neg.length), n: neg.length },
    ambiguousAcceptable: { value: ratio(ambOk, amb.length), n: amb.length },
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const file = process.argv[2];
  if (!file) { console.error('usage: node tools/score-activation.mjs <results.json>'); process.exit(2); }
  try { console.log(JSON.stringify(score(JSON.parse(readFileSync(file, 'utf8'))), null, 2)); }
  catch (e) { console.error(e.message); process.exit(1); }
}
