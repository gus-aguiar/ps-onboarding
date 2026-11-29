# M08 · Hooks

> Na M02 você viu hooks funcionando. Hoje você escreve um.

## Contexto

Relembrando: o `AGENTS.md` pede. O hook impede. A regra escrita é lida e quase sempre seguida. O hook roda antes da ação e, se a ação for proibida, ela simplesmente não acontece.

No meu trabalho, uma regra vira hook quando ela já falhou uma vez ou quando o custo de falhar é alto demais. "Teste com escopo, nunca a suíte inteira" é um exemplo. Lá a suíte completa leva muito tempo, trava a máquina e ninguém lê o resultado. Estava escrito nas regras. Mesmo assim, de vez em quando o agente rodava tudo. Virou hook. Nunca mais aconteceu.

Mas hook também tem custo. Hook mal escrito bloqueia coisa legítima e todo mundo começa a desligar. Hook bom tem mensagem clara: diz o que foi bloqueado, por quê, e o que fazer no lugar.

E todo hook precisa de um teste que mostra o bloqueio. Senão você não sabe se ele funciona, só acha.

## Sua missão

1. Rode `./curso missao` e `/mentor`.
2. Leia cada script em `.claude/hooks/` e a seção de hooks do `.claude/settings.json`. Para cada um, anote: em qual evento roda, o que ele lê da entrada, como decide bloquear e qual mensagem mostra.
3. Provoque cada hook existente, um por vez:
   - editar algo em `upstream/` fora do overlay;
   - `git stash`;
   - push na `main`;
   - ler `.env`.
   Cole no diário a mensagem real de cada bloqueio.
4. Escolha o seu hook novo. Duas sugestões:
   - bloquear `npm test` (ou equivalente) sem escopo, apontando para `./curso testar <arquivo>`;
   - bloquear commit quando `overlay/data/` mudou e nenhum arquivo em `overlay/test/` mudou junto.
5. Escreva o script em `.claude/hooks/` e registre no `.claude/settings.json`.
6. Escreva um teste para o hook: um script ou arquivo de teste que alimenta o hook com uma entrada proibida e confere que ele bloqueia, e com uma entrada permitida e confere que ele deixa passar.
7. Rode o teste e cole a saída.
8. Provoque o hook novo de verdade, numa sessão do Claude Code. Cole o bloqueio.
9. Escreva no diário uma regra que você não transformaria em hook, e por quê.

## Ferramentas do harness que você vai usar

- `.claude/hooks/` — scripts existentes, para ler e copiar a estrutura.
- `.claude/settings.json` — onde o hook é ligado ao evento.
- `AGENTS.md` — de onde vêm as regras candidatas.
- `/mentor` — para discutir se a regra merece hook.

## Pronto quando

- O diário tem a análise de cada hook existente e a mensagem real de cada bloqueio.
- Existe um hook novo em `.claude/hooks/` registrado no `settings.json`.
- Existe um teste do hook mostrando um caso bloqueado e um caso permitido, com a saída real colada.
- Você mostrou o hook bloqueando numa sessão real.
- A mensagem do hook diz o que fazer no lugar.
- `./curso verificar` verde.

## Dicas

<details><summary>Dica 1</summary>

Os hooks recebem a ação proposta como JSON na entrada padrão. Comece fazendo um hook que só imprime essa entrada num arquivo, para ver o formato real antes de escrever a lógica.
</details>

<details><summary>Dica 2</summary>

O código de saída decide o bloqueio. Leia um hook existente e veja qual código ele usa para bloquear e para onde manda a mensagem. Copie esse contrato.
</details>

<details><summary>Dica 3</summary>

Para o teste, você não precisa do Claude Code. Use `echo '<json>' | .claude/hooks/seu-hook.sh; echo $?` com um JSON proibido e outro permitido. Cuidado com falso positivo: `./curso testar overlay/test/x.js` precisa passar mesmo contendo a palavra "test".
</details>

## Para o diário

- Qual regra do time você nunca transformaria em hook? Por quê?
- Seu hook bloqueou alguma coisa legítima durante os testes? Como você resolveu?
