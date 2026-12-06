#!/usr/bin/env node
// Install OpenSilk skills for a coding agent.
//   node tools/install.mjs --agent claude --project ../my-app            # <project>/.claude/skills/<name>/SKILL.md
//   node tools/install.mjs --agent claude --user                         # ~/.claude/skills (every project)
//   node tools/install.mjs --agent cursor --project ../my-app            # <project>/.cursor/rules/<name>.mdc
//   node tools/install.mjs --agent codex  --project ../my-app            # section in <project>/AGENTS.md (+ .agents/skills)
//   node tools/install.mjs --agent gemini --project ../my-app            # section in <project>/GEMINI.md (+ .agents/skills)
// Options: --skills a,b (default: all)  --kits <dir> (folder holding opensilk-*-kit clones; fills in <kit>)  --dry-run
// Claude Code users can instead: /plugin marketplace add hoanganh8389/opensilk-skills
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 — skills that need no kit: the router and the publishing skill (home: opensilk-growth).
export const STANDALONE = ['opensilk-start', 'opensilk-geo'];
export const KIT_OF = { 'opensilk-init': 'opensilk-agent-kit', 'opensilk-crm': 'opensilk-crm-kit', 'opensilk-accounting': 'opensilk-accounting-kit', 'opensilk-erp': 'opensilk-erp-kit' };
const START = '<!-- opensilk:skills:start -->', END = '<!-- opensilk:skills:end -->';

export function listSkills() {
  return readdirSync(join(ROOT, 'skills')).filter((n) => existsSync(join(ROOT, 'skills', n, 'SKILL.md'))).sort();
}

export function frontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  const fm = {};
  for (const l of (m?.[1] ?? '').split(/\r?\n/)) { const kv = /^(\w+):\s*(.*)$/.exec(l); if (kv) fm[kv[1]] = kv[2]; }
  return { fm, body: m ? text.slice(m[0].length) : text };
}

export function resolveKit(text, name, kits) {
  const kit = KIT_OF[name];
  if (!kits || !kit || !existsSync(join(kits, kit, 'opensilk.json'))) return text;
  return text.replaceAll('<kit>', resolve(kits, kit).replaceAll('\\', '/'));
}

export function plan({ agent, project, user, skills, kits }) {
  const names = skills ?? listSkills();
  const read = (n) => resolveKit(readFileSync(join(ROOT, 'skills', n, 'SKILL.md'), 'utf8').replace(/\r\n/g, '\n'), n, kits);
  const writes = [];
  const skillDirs = (base) => names.map((n) => ({ path: join(base, n, 'SKILL.md'), content: read(n) }));
  if (agent === 'claude') writes.push(...skillDirs(user ? join(homedir(), '.claude', 'skills') : join(project, '.claude', 'skills')));
  else if (agent === 'cursor') {
    for (const n of names) {
      const { fm, body } = frontmatter(read(n));
      writes.push({ path: join(project, '.cursor', 'rules', `${n}.mdc`), content: `---\ndescription: ${fm.description}\nalwaysApply: false\n---\n${body}` });
    }
  } else if (agent === 'codex' || agent === 'gemini') {
    writes.push(...skillDirs(join(project, '.agents', 'skills')));
    const file = join(project, agent === 'codex' ? 'AGENTS.md' : 'GEMINI.md');
    const section = [START, '## OpenSilk skills', '', 'For business application work, load the matching skill before writing code:', '',
      ...names.map((n) => `- \`.agents/skills/${n}/SKILL.md\` — ${frontmatter(read(n)).fm.description}`), END].join('\n');
    const cur = existsSync(file) ? readFileSync(file, 'utf8') : '';
    const s = cur.indexOf(START), e = cur.indexOf(END);
    const next = s >= 0 && e > s ? cur.slice(0, s) + section + cur.slice(e + END.length) : (cur ? cur.replace(/\s*$/, '\n\n') : '') + section + '\n';
    writes.push({ path: file, content: next });
  } else throw new Error('--agent must be claude | cursor | codex | gemini');
  return writes;
}

function parse(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const k = a.slice(2);
    if (['user', 'dry-run'].includes(k)) o[k] = true;
    else o[k] = argv[++i];
  }
  return o;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const o = parse(process.argv.slice(2));
  if (o.agent === 'list' || !o.agent) { console.log(listSkills().join('\n')); if (!o.agent) console.error('\nusage: install.mjs --agent claude|cursor|codex|gemini (--project <dir> | --user) [--skills a,b] [--kits <dir>] [--dry-run]'); process.exit(o.agent ? 0 : 2); }
  if (!o.user && !o.project) { console.error('--project <dir> or --user is required'); process.exit(2); }
  const skills = o.skills ? o.skills.split(',') : undefined;
  for (const n of skills ?? []) if (!listSkills().includes(n)) { console.error(`unknown skill ${n}`); process.exit(2); }
  const writes = plan({ agent: o.agent, project: o.project && resolve(o.project), user: o.user, skills, kits: o.kits && resolve(o.kits) });
  for (const w of writes) {
    if (!o['dry-run']) { mkdirSync(dirname(w.path), { recursive: true }); writeFileSync(w.path, w.content); }
    console.log(`${o['dry-run'] ? 'would write' : 'wrote'} ${w.path}`);
  }
  if (!o.kits) console.log('\nTip: pass --kits <folder with opensilk-*-kit clones> to fill in kit paths; otherwise the opensilk-start skill tells the agent how to get the kit.');
}
