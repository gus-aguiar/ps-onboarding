// Hook PreToolUse (Bash). Sai com código 2 para bloquear; a mensagem em stderr volta para o agente.
// Protege as regras 6, 10, 11 e o push direto na main.
import fs from 'node:fs';

const entrada = JSON.parse(fs.readFileSync(0, 'utf8'));
const cmd = entrada.tool_input?.command ?? '';

const regras = [
	[/\bgit\s+stash\b/, 'Regra 10: nada de git stash para sincronizar. Commite o seu trabalho ou pergunte ao mentor.'],
	[/\bgit\s+push\b[^|;&]*\b(main|master)\b/, 'Push direto na main é proibido. Abra uma branch e um PR.'],
	[/\bgit\s+push\b[^|;&]*(--force\b|-f\b)/, 'Force push é proibido aqui. Se a branch divergiu, peça ajuda.'],
	[/(^|[\s;&|])(cat|less|more|head|tail|source|\.)\s+[^|;&]*\.env\b/, 'Regra 11: .env tem segredo. Cite o nome da variável, nunca leia o valor.'],
	[/\bnpm\s+(run\s+)?test\b|\bnpx\s+mocha\s*($|[;&|])/, 'Regra 6: a suíte inteira tem milhares de testes. Use ./curso testar ou a skill run-scoped-tests.'],
	[/\.curso\/verificacoes/, 'Os testes de aceite são a prova final da missão, não a cola. Use ./curso verificar.'],
];
for (const [re, msg] of regras) {
	if (re.test(cmd)) {
		console.error(`Bloqueado pelo hook guarda-bash: ${msg}`);
		process.exit(2);
	}
}
