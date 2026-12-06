import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { listSkills, plan, frontmatter, resolveKit, KIT_OF, STANDALONE } from '../tools/install.mjs';

test('every skill has valid frontmatter and a known kit or is the router', () => {
  const names = listSkills();
  assert.ok(names.includes('opensilk-start'));
  for (const n of names) {
    const { fm } = frontmatter(readFileSync(join('skills', n, 'SKILL.md'), 'utf8'));
    assert.equal(fm.name, n);
    assert.ok(fm.description.length >= 40 && fm.description.length <= 1024, n);
    assert.match(fm.description, /Use when/i, n);
    assert.ok(STANDALONE.includes(n) || KIT_OF[n], `${n} has no kit mapping`);
  }
});

test('plugin manifests are consistent', () => {
  const p = JSON.parse(readFileSync('.claude-plugin/plugin.json', 'utf8'));
  const m = JSON.parse(readFileSync('.claude-plugin/marketplace.json', 'utf8'));
  assert.equal(p.name, 'opensilk-skills');
  assert.match(p.version, /^\d+\.\d+\.\d+$/);
  assert.ok(m.plugins.some((x) => x.name === p.name));
});

test('cursor rules and codex section', () => {
  const dir = mkdtempSync(join(tmpdir(), 'oss-'));
  const cursor = plan({ agent: 'cursor', project: dir, skills: ['opensilk-crm'] });
  assert.match(cursor[0].path, /\.cursor[\\/]rules[\\/]opensilk-crm\.mdc$/);
  assert.match(cursor[0].content, /^---\ndescription: Build or extend a CRM/);
  assert.match(cursor[0].content, /alwaysApply: false/);

  writeFileSync(join(dir, 'AGENTS.md'), '# Mine\n\nkeep me\n');
  const codex = plan({ agent: 'codex', project: dir, skills: ['opensilk-start'] });
  const agents = codex.find((w) => w.path.endsWith('AGENTS.md'));
  assert.match(agents.content, /keep me/);
  assert.match(agents.content, /opensilk:skills:start/);
  writeFileSync(agents.path, agents.content);
  const again = plan({ agent: 'codex', project: dir, skills: ['opensilk-start'] }).find((w) => w.path.endsWith('AGENTS.md'));
  assert.equal(again.content, agents.content, 'idempotent');
});

test('kit paths are filled in only when the kit exists', () => {
  const kits = mkdtempSync(join(tmpdir(), 'oss-kits-'));
  assert.equal(resolveKit('run <kit>/tools', 'opensilk-crm', kits), 'run <kit>/tools');
  mkdirSync(join(kits, 'opensilk-crm-kit'));
  writeFileSync(join(kits, 'opensilk-crm-kit', 'opensilk.json'), '{}');
  assert.doesNotMatch(resolveKit('run <kit>/tools', 'opensilk-crm', kits), /<kit>/);
});
