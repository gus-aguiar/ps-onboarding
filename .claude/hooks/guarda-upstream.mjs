// Hook PreToolUse (Edit/Write). Bloqueia edição no simulador oficial.
// Arquivos do overlay podem ser editados pelo caminho do symlink: o hook resolve o caminho real.
import fs from 'node:fs';
import path from 'node:path';

const entrada = JSON.parse(fs.readFileSync(0, 'utf8'));
const alvo = entrada.tool_input?.file_path || entrada.tool_input?.notebook_path;
if (!alvo) process.exit(0);

const raiz = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const upstream = path.join(raiz, 'upstream');
const absoluto = path.resolve(raiz, alvo);

function caminhoReal(p) {
	// O arquivo pode ainda não existir (Write); resolve o diretório pai mais próximo que existe.
	let atual = p, resto = [];
	while (!fs.existsSync(atual)) { resto.unshift(path.basename(atual)); atual = path.dirname(atual); }
	return path.join(fs.realpathSync(atual), ...resto);
}

const real = caminhoReal(absoluto);
if (real.startsWith(upstream + path.sep)) {
	console.error(`Bloqueado pelo hook guarda-upstream: ${path.relative(raiz, absoluto)} é código oficial do simulador. O que é nosso fica em overlay/.`);
	process.exit(2);
}
if (real.includes(`${path.sep}.curso${path.sep}verificacoes${path.sep}`)) {
	console.error('Bloqueado pelo hook guarda-upstream: os testes de aceite não se editam.');
	process.exit(2);
}
