// Só para quem mantém o curso: grava o estado inicial que as checagens comparam.
import fs from 'node:fs'; import crypto from 'node:crypto';
const h = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const l = d => fs.existsSync(d) ? fs.readdirSync(d) : [];
const base = {
	hashes: Object.fromEntries(['AGENTS.md', '.claude/settings.json'].map(p => [p, h(p)])),
	listas: Object.fromEntries(['.claude/skills', '.claude/agents', '.claude/hooks', 'docs/specs', 'docs/plans'].map(d => [d, l(d)])),
};
fs.writeFileSync('.curso/base.json', JSON.stringify(base, null, '\t') + '\n');
console.log('base.json gravado');
