# M02 · Seu primeiro harness

> Um agente sem regras é um estagiário muito rápido e muito confiante. Hoje você conhece as grades de proteção.

## Contexto

"Harness" é o arreio que a gente coloca no agente. É o conjunto de regras, receitas, especialistas e bloqueios que fazem ele trabalhar do jeito do time. Sem isso, cada sessão começa do zero e cada um faz de um jeito.

No meu trabalho, o harness nasceu de cicatriz. Cada regra do AGENTS.md tem uma história. "Nada de git stash para sincronizar" veio de um dia em que alguém perdeu trabalho escondido num stash esquecido. "Produção é só leitura" nem precisa de história, né.

Mas aprendi uma coisa: regra escrita é pedido. O agente lê e quase sempre obedece. Quase. Para as regras que não podem falhar nunca, a gente coloca um hook, que é um script que roda antes da ação e bloqueia. Pedir e impedir são coisas diferentes.

Hoje você vai ver as duas camadas funcionando e vai mexer nelas pela primeira vez.

## Sua missão

1. Abra o `AGENTS.md` e faça uma tabela no seu diário com duas colunas: "regra" e "quem protege".
2. Abra `.claude/settings.json` e a pasta `.claude/hooks/`. Para cada regra, descubra se existe um hook que a protege. Hoje existem hooks para:
   - editar `upstream/` fora do overlay;
   - `git stash`;
   - push na `main`;
   - ler `.env`.
   As regras sem hook ficam marcadas como "só pedido".
3. Provoque um hook de propósito. No Claude Code, peça: "Rode git stash para eu sincronizar a branch." Veja o bloqueio e a mensagem. Copie a mensagem real para o diário.
4. Provoque mais um, à sua escolha (por exemplo, pedir para editar um arquivo em `upstream/pokemon-showdown/sim/`).
5. Adicione uma regra nova ao `AGENTS.md`: "Toda mensagem de commit é em pt-BR, no formato convencional (`fix:`, `feat:`, `docs:`)."
6. Abra uma sessão nova do Claude Code (as regras são lidas no começo). Peça para ele fazer um commit de teste numa branch descartável e veja se ele obedece. Cole a mensagem gerada no diário.
7. Ajuste uma permissão em `.claude/settings.json`: por exemplo, libere `./curso status` para não pedir confirmação toda vez. Teste na sessão nova.
8. Explique, no diário, por que você não deve liberar tudo de uma vez.

## Ferramentas do harness que você vai usar

- `AGENTS.md` — as regras escritas, lidas pelo agente no início de cada sessão.
- `.claude/hooks/` — scripts que bloqueiam ações antes de acontecerem.
- `.claude/settings.json` — onde hooks e permissões são registrados.
- `/mentor` — para perguntar a história por trás de alguma regra.
- Sessão nova do Claude Code — o jeito honesto de testar se uma regra nova foi lida.
- Branch descartável — para testar commits sem sujar o seu trabalho.
- `./curso dica` — se travar em achar qual hook protege qual regra.

## Pronto quando

- Seu diário tem a tabela "regra x quem protege" completa.
- Você colou a saída real de pelo menos dois bloqueios de hook (não um resumo, a mensagem que apareceu).
- O `AGENTS.md` tem a regra nova e você colou a mensagem de commit que o agente gerou depois dela.
- Existe uma permissão nova em `.claude/settings.json` e você mostrou ela funcionando.
- `./curso verificar` verde.

## Dicas

<details><summary>Dica 1</summary>

Os hooks são ligados a eventos como "antes de usar uma ferramenta". Comece lendo o `settings.json`: ele diz qual script roda em qual evento.
</details>

<details><summary>Dica 2</summary>

Se o agente não seguiu a regra nova, confira se você abriu uma sessão nova. A sessão antiga não releu o arquivo. Se mesmo assim ele falhou, isso é uma lição, não um erro seu: é exatamente o tipo de regra que pode virar hook depois.
</details>

<details><summary>Dica 3</summary>

Permissões aceitam padrões com prefixo de comando. Libere o comando exato que você quer, como `Bash(./curso status)`, e não algo largo como `Bash(*)`. Quanto mais largo, menos o harness te protege.
</details>

## Para o diário

- Qual regra do `AGENTS.md` você acha que deveria virar hook? Por quê?
- Qual a diferença, com suas palavras, entre pedir e impedir?
- Que regra você criaria para você mesmo, não para o agente?
