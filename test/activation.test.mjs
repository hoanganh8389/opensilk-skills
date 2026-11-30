import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { loadPrompts, score } from '../tools/score-activation.mjs';

const spec = loadPrompts();
const meta = { agent: 'fixture', agentVersion: '0', model: 'fixture', date: '2026-01-01', mode: 'installed-skills' };

test('prompt set shape: 20 positive, 10 ambiguous, 10 negative, unique ids', () => {
  const c = (g) => spec.prompts.filter((p) => p.group === g).length;
  assert.deepEqual([c('positive'), c('ambiguous'), c('negative')], [20, 10, 10]);
  assert.equal(new Set(spec.prompts.map((p) => p.id)).size, 40);
  assert.ok(spec.prompts.some((p) => /[ạảãấầẩẫậắằẳẵặẹẻẽếềểễệ]/.test(p.prompt)), 'has Vietnamese prompts');
});

test('acceptable skills exist as folders; negatives accept nothing and allow abstention', () => {
  const dirs = new Set(readdirSync('skills'));
  for (const p of spec.prompts) for (const s of p.acceptable) assert.ok(dirs.has(s), `${p.id}: ${s}`);
  for (const p of spec.prompts.filter((x) => x.group === 'negative')) assert.deepEqual([p.acceptable, p.abstainOk], [[], true]);
  for (const p of spec.prompts.filter((x) => x.group === 'positive')) assert.ok(p.acceptable.length > 0 && !p.abstainOk);
});

test('perfect and worst-case fixtures score as expected (fixtures, not real measurements)', () => {
  const perfect = { ...meta, runs: spec.prompts.map((p) => ({ id: p.id, activated: p.acceptable.slice(0, 1) })) };
  const s = score(perfect);
  assert.equal(s.recall.value, 1);
  assert.equal(s.falseActivationRate.value, 0);
  assert.equal(s.ambiguousAcceptable.value, 1); // a05, a09 accept nothing: abstaining passes
  const wrong = { ...meta, runs: [{ id: 'a09', activated: ['opensilk-init'] }, { id: 'a05', activated: [] }] };
  assert.equal(score(wrong).ambiguousAcceptable.value, 0.5); // activating on the non-Node Django prompt fails
  const always = { ...meta, runs: spec.prompts.map((p) => ({ id: p.id, activated: ['opensilk-start'] })) };
  assert.equal(score(always).falseActivationRate.value, 1);
});

test('missing data stays null / not tested, never guessed', () => {
  const s = score({ ...meta, runs: [{ id: 'n01', activated: [] }] });
  assert.equal(s.recall.value, null);
  assert.equal(s.precision.value, null);
  assert.equal(s.falseActivationRate.value, 0);
  assert.equal(s.notTested, 39);
});

test('agent/version are mandatory and bad input is rejected', () => {
  assert.throws(() => score({ runs: [] }), /agent/);
  assert.throws(() => score({ ...meta, runs: [{ id: 'zz', activated: [] }] }), /unknown prompt/);
  assert.throws(() => score({ ...meta, runs: [{ id: 'n01', activated: ['nope'] }] }), /unknown skill/);
  assert.throws(() => score({ ...meta, runs: [{ id: 'n01' }, { id: 'n01' }] }), /duplicate/);
});

test('prompts.json is valid JSON on disk', () => {
  JSON.parse(readFileSync('tests/activation/prompts.json', 'utf8'));
});
