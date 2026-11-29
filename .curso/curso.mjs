#!/usr/bin/env node
// Motor do curso. Sem dependências: só Node.
// Comandos: status, missao, verificar, dica, proxima, testar, servidor, ligar-overlay, iniciar
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync, spawnSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PS = path.join(RAIZ, 'upstream/pokemon-showdown');
const PROGRESSO = path.join(RAIZ, '.curso/progresso.json');
const BASE = JSON.parse(fs.readFileSync(path.join(RAIZ, '.curso/base.json'), 'utf8'));
const MISSOES = JSON.parse(fs.readFileSync(path.join(RAIZ, '.curso/missoes.json'), 'utf8'));

const cor = (c, s) => process.stdout.isTTY ? `\x1b[${c}m${s}\x1b[0m` : s;
const verde = s => cor(32, s), vermelho = s => cor(31, s), amarelo = s => cor(33, s), negrito = s => cor(1, s), cinza = s => cor(90, s);

function lerProgresso() {
	try { return JSON.parse(fs.readFileSync(PROGRESSO, 'utf8')); } catch { return { atual: 'M00', concluidas: [], dicas: {}, inicio: null }; }
}
function salvarProgresso(p) { fs.writeFileSync(PROGRESSO, JSON.stringify(p, null, '\t') + '\n'); }
const missao = id => MISSOES.find(m => m.id === id);
const arquivoMissao = m => path.join(RAIZ, 'missoes', m.arquivo);
const existe = p => fs.existsSync(path.join(RAIZ, p));
const hash = p => crypto.createHash('sha256').update(fs.readFileSync(path.join(RAIZ, p))).digest('hex');
const listar = d => existe(d) ? fs.readdirSync(path.join(RAIZ, d)) : [];

// ---------- overlay ----------
const LIGACOES = [
	['overlay/data/mods/onboarding', 'data/mods/onboarding'],
	['overlay/config/custom-formats.ts', 'config/custom-formats.ts'],
	['overlay/server/chat-plugins/onboarding.ts', 'server/chat-plugins/onboarding.ts'],
];
function ligarOverlay() {
	if (!fs.existsSync(PS)) throw new Error('Simulador não encontrado. Rode ./comecar.sh primeiro.');
	for (const [de, para] of LIGACOES) {
		const destino = path.join(PS, para);
		const alvo = path.relative(path.dirname(destino), path.join(RAIZ, de));
		try { fs.rmSync(destino, { recursive: true, force: true }); } catch {}
		fs.symlinkSync(alvo, destino);
	}
	console.log(verde('✓ Overlay ligado (mod onboarding, formatos e plugin de chat)'));
}

// ---------- testes ----------
function build() {
	const r = spawnSync(process.execPath, ['build'], { cwd: PS, encoding: 'utf8' });
	if (r.status !== 0) { console.log(r.stdout, r.stderr); throw new Error('O build falhou. Leia o erro acima: quase sempre é erro de TypeScript no overlay.'); }
}
function prepararPasta(nome, origem, arquivos) {
	const dest = path.join(PS, 'test/sim', nome);
	fs.rmSync(dest, { recursive: true, force: true });
	fs.mkdirSync(dest, { recursive: true });
	for (const a of arquivos) fs.copyFileSync(path.join(origem, a), path.join(dest, a));
	return arquivos.map(a => path.join('test/sim', nome, a));
}
function mocha(arquivos, { silencioso = false } = {}) {
	const args = ['mocha', '--no-config', '--exit', '--ui', 'bdd', '--reporter', silencioso ? 'dot' : 'spec', 'test/main.js', ...arquivos];
	const r = spawnSync('npx', args, { cwd: PS, encoding: 'utf8' });
	return { ok: r.status === 0, saida: (r.stdout || '') + (r.stderr || '') };
}
function testarAluno(filtro) {
	build();
	const origem = path.join(RAIZ, 'overlay/test');
	let arquivos = listar('overlay/test').filter(f => f.endsWith('.js'));
	if (filtro) arquivos = arquivos.filter(f => f.includes(path.basename(filtro)));
	if (!arquivos.length) { console.log(amarelo('Nenhum teste seu em overlay/test/ (ou nenhum bate com o filtro).')); return; }
	const r = mocha(prepararPasta('onboarding-aluno', origem, arquivos));
	console.log(r.saida);
	process.exitCode = r.ok ? 0 : 1;
}
function aceite(ids) {
	const origem = path.join(RAIZ, '.curso/verificacoes');
	const arquivos = fs.readdirSync(origem).filter(f => ids.some(id => f.startsWith(id.toLowerCase())));
	return mocha(prepararPasta('onboarding-aceite', origem, arquivos), { silencioso: true });
}

// ---------- checagens ----------
const CHECAGENS = {
	arquivo: c => existe(c.caminho) ? [true] : [false, `Crie ${c.caminho}`],
	referencias: c => {
		if (!existe(c.caminho)) return [false, `Crie ${c.caminho}`];
		const n = (fs.readFileSync(path.join(RAIZ, c.caminho), 'utf8').match(/[\w./-]+\.(ts|js):\d+/g) || []).length;
		return n >= c.minimo ? [true] : [false, `${c.caminho} tem ${n} referências arquivo:linha; o mínimo é ${c.minimo}`];
	},
	alterado: c => hash(c.caminho) !== BASE.hashes[c.caminho] ? [true] : [false, `${c.caminho} ainda está igual ao original`],
	novo: c => {
		const novos = listar(c.pasta).filter(f => !BASE.listas[c.pasta].includes(f));
		return novos.length ? [true] : [false, `Nenhum item novo em ${c.pasta}/`];
	},
	testesDoAluno: () => listar('overlay/test').some(f => f.endsWith('.js')) ? [true] : [false, 'Escreva pelo menos um teste seu em overlay/test/'],
	contem: c => {
		const txt = existe(c.caminho) ? fs.readFileSync(path.join(RAIZ, c.caminho), 'utf8') : '';
		return new RegExp(c.regex, 'i').test(txt) ? [true] : [false, c.mensagem];
	},
	aceite: c => {
		try { build(); } catch (e) { return [false, e.message]; }
		const r = aceite(c.bugs);
		if (r.ok) return [true];
		const falhas = [...r.saida.matchAll(/\[(PSO-\d+)\][^\n]*\n\s+([^\n]+):\n\s+([^\n]+)/g)].map(m => `${m[1]} · ${m[2]} → ${m[3].trim()}`);
		return [false, `Testes de aceite vermelhos:\n      ${(falhas.length ? falhas : [r.saida.split('\n').slice(-15).join('\n')]).join('\n      ')}`];
	},
	mentor: c => [null, c.pergunta],
};

function verificar(id) {
	const m = missao(id);
	console.log(negrito(`\nVerificando ${m.id} · ${m.titulo}\n`));
	let ok = true;
	for (const c of m.checagens) {
		const [passou, msg] = CHECAGENS[c.tipo](c);
		if (passou === null) { console.log(`  ${amarelo('?')} ${c.descricao}\n      ${cinza(msg)}`); continue; }
		console.log(`  ${passou ? verde('✓') : vermelho('✗')} ${c.descricao}${passou ? '' : '\n      ' + msg}`);
		if (!passou) ok = false;
	}
	return ok;
}

// ---------- comandos ----------
function status(json) {
	const p = lerProgresso();
	if (json) { console.log(JSON.stringify({ ...p, missao: missao(p.atual) }, null, 2)); return; }
	console.log(negrito('\nSua trilha\n'));
	for (const m of MISSOES) {
		const marca = p.concluidas.includes(m.id) ? verde('●') : m.id === p.atual ? amarelo('▶') : cinza('○');
		console.log(`  ${marca} ${m.id}  ${m.titulo.padEnd(32)} ${cinza(m.semana)}`);
	}
	const pct = Math.round(p.concluidas.length / MISSOES.length * 100);
	const barra = '█'.repeat(Math.round(pct / 5)).padEnd(20, '░');
	console.log(`\n  HP do curso ${barra} ${pct}%\n`);
	console.log(cinza(`  Missão atual: ./curso missao   ·   No Claude Code: /mentor\n`));
}
function mostrarMissao(id) {
	const m = missao(id || lerProgresso().atual);
	let txt = fs.readFileSync(arquivoMissao(m), 'utf8');
	txt = txt.replace(/## Dicas[\s\S]*?(?=\n## |$)/, '## Dicas\nUse ./curso dica quando travar. Tente pelo menos 20 minutos antes.\n\n');
	console.log('\n' + txt);
}
function dica() {
	const p = lerProgresso();
	const m = missao(p.atual);
	const txt = fs.readFileSync(arquivoMissao(m), 'utf8');
	const dicas = [...txt.matchAll(/<summary>([^<]*)<\/summary>([\s\S]*?)<\/details>/g)].map(x => x[2].trim());
	const n = p.dicas[m.id] || 0;
	if (!dicas.length) { console.log('Esta missão não tem dicas. Pergunte ao /mentor.'); return; }
	if (n >= dicas.length) { console.log(amarelo('Acabaram as dicas desta missão. Chame o /mentor ou o seu mentor humano.')); return; }
	console.log(negrito(`\nDica ${n + 1} de ${dicas.length} · ${m.id}\n`) + '\n' + dicas[n] + '\n');
	p.dicas[m.id] = n + 1;
	salvarProgresso(p);
}
function proxima() {
	const p = lerProgresso();
	if (!verificar(p.atual)) { console.log(vermelho('\nAinda não. Resolva o que está com ✗ e rode de novo.\n')); process.exitCode = 1; return; }
	if (!p.concluidas.includes(p.atual)) p.concluidas.push(p.atual);
	const i = MISSOES.findIndex(m => m.id === p.atual);
	const prox = MISSOES[i + 1];
	if (!prox) { salvarProgresso(p); console.log(verde('\nVocê terminou a trilha. Marca uma conversa com o seu mentor: a apresentação final é ao vivo.\n')); return; }
	p.atual = prox.id;
	salvarProgresso(p);
	console.log(verde(`\n${MISSOES[i].id} concluída. Commite o progresso (.curso/progresso.json) junto com o seu trabalho.`));
	console.log(`Próxima: ${negrito(prox.id + ' · ' + prox.titulo)}. Rode ./curso missao ou chame /mentor.\n`);
}
function servidor() {
	console.log(`Subindo o servidor em http://localhost:8000 ${cinza('(Ctrl+C para parar)')}`);
	console.log(`Cliente: abra ${negrito('https://play.pokemonshowdown.com/~~localhost:8000')} e escolha o formato "[Gen 9] Onboarding Cup".\n`);
	build();
	spawn(process.execPath, ['pokemon-showdown', 'start', '--skip-build', '8000'], { cwd: PS, stdio: 'inherit' });
}
function aula(id) {
	const m = missao(id || lerProgresso().atual);
	const arquivo = path.join(RAIZ, 'portal/index.html');
	const url = `file://${arquivo}#${m.id.toLowerCase()}`;
	const abrir = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start ""' : 'xdg-open';
	try { execSync(`${abrir} "${url}"`, { stdio: 'ignore' }); console.log(`Abrindo a aula ${m.id} no navegador.`); }
	catch { console.log(`Abra no navegador: ${url}`); }
}
function iniciar() {
	const p = lerProgresso();
	if (!p.inicio) { p.inicio = new Date().toISOString().slice(0, 10); salvarProgresso(p); }
	console.log(`
${negrito('Tudo pronto.')}

Oi! Aqui é o Gus. Montei este curso do jeito que eu queria ter tido no meu
primeiro mês: trabalho de verdade, bug de verdade e um agente de IA do lado,
com regras claras do que ele pode e não pode fazer.

Daqui para frente quem conduz é o curso. Três comandos para decorar:

  ${negrito('./curso aula')}       o material visual da aula, no navegador
  ${negrito('./curso status')}     onde você está na trilha
  ${negrito('./curso missao')}     o que fazer agora
  ${negrito('./curso proxima')}    confere seu trabalho e libera a próxima missão

E o mais importante: abra o Claude Code aqui na pasta (${negrito('claude')}) e digite ${negrito('/mentor')}.
Ele conhece a trilha inteira e vai te guiar sem te dar a resposta pronta.
`);
	status();
}

const [cmd, arg] = process.argv.slice(2);
try {
	switch (cmd) {
	case 'status': status(arg === '--json'); break;
	case 'missao': mostrarMissao(arg); break;
	case 'verificar': process.exitCode = verificar(arg || lerProgresso().atual) ? 0 : 1; break;
	case 'proxima': proxima(); break;
	case 'dica': dica(); break;
	case 'testar': testarAluno(arg); break;
	case 'servidor': servidor(); break;
	case 'ligar-overlay': ligarOverlay(); break;
	case 'iniciar': iniciar(); aula(); break;
	case 'aula': aula(arg); break;
	default:
		console.log(`Uso: ./curso <comando>

  status      sua trilha e o progresso
  aula        abre o material visual da aula no navegador
  missao      a missão atual (ou ./curso missao M03)
  verificar   confere a missão atual sem avançar
  proxima     confere e, se estiver tudo verde, libera a próxima
  dica        uma dica por vez da missão atual
  testar      roda os seus testes em overlay/test (ou ./curso testar nome)
  servidor    sobe o simulador em localhost:8000`);
	}
} catch (e) {
	console.error(vermelho(e.message));
	process.exitCode = 1;
}
