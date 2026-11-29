# M05 · Sua primeira skill

> Se você fez a mesma coisa duas vezes, na terceira ela merece virar receita.

## Contexto

Até aqui você usou skills que eu escrevi: `triage-issue`, `repro-battle`, `open-pr`. Skill é uma receita. Um arquivo que ensina o agente a fazer uma tarefa do jeito do time, sempre igual.

No meu trabalho, quase todas as minhas skills nasceram do mesmo jeito. Eu percebia que estava explicando a mesma coisa para o agente pela segunda vez na semana. Na terceira, eu parava e escrevia a receita. O ganho não é só velocidade. É consistência. A receita não esquece um passo porque está cansada.

Mas skill ruim é pior que nenhuma. Já escrevi skill que nunca disparava, porque a descrição era vaga. E já escrevi skill que disparava em tudo. A descrição é o gatilho. Ela precisa dizer quando usar, com as palavras que alguém usaria de verdade.

Hoje você escreve a sua.

## Sua missão

1. Rode `./curso missao` e `/mentor`.
2. Releia seu diário das missões M03 e M04. Liste o que você fez pelo menos duas vezes. Candidatos comuns:
   - comparar um arquivo do mod com a Gen 9 do upstream;
   - montar o esqueleto de um teste de batalha com seed;
   - escrever o corpo do PR com saída vermelha e verde.
3. Escolha um. Escreva no diário: qual o gatilho (quando alguém pediria isso) e qual o resultado esperado.
4. Ative `superpowers:writing-skills` e siga o processo dele. Ele começa testando o comportamento sem a skill, antes de escrever.
5. Crie `.claude/skills/<nome>/SKILL.md`. Exemplo de nome: `compare-with-gen9`. O arquivo precisa ter:
   - `name` e `description` no cabeçalho. A descrição diz quando usar.
   - Passos numerados, com os caminhos reais do repo.
   - O formato da saída (ex.: tabela "campo | mod | gen9").
   - O que a skill não faz.
6. Teste o disparo: abra uma sessão nova e peça a tarefa com palavras naturais, sem citar o nome da skill. Ela disparou sozinha?
7. Teste um pedido parecido que não deveria disparar. Ela ficou quieta?
8. Ajuste a descrição até as duas coisas acontecerem. Registre cada tentativa.

## Ferramentas do harness que você vai usar

- `superpowers:writing-skills` — processo para escrever e testar uma skill.
- `.claude/skills/` — onde as skills do repo moram. Leia as existentes como exemplo.
- `/mentor` — para revisar sua descrição antes do teste.
- Sessão nova do Claude Code — a única forma honesta de testar o disparo.
- Seu `diario/` — a fonte para descobrir o que você repetiu.

## Pronto quando

- Existe `.claude/skills/<nome>/SKILL.md` com cabeçalho válido e passos com caminhos reais.
- Você colou no diário o pedido natural que fez numa sessão nova e o trecho que mostra a skill sendo carregada.
- Você colou um pedido que não deveria disparar e mostrou que não disparou.
- Você registrou pelo menos uma versão anterior da descrição e por que mudou.
- `./curso verificar` verde.

## Dicas

<details><summary>Dica 1</summary>

Abra `.claude/skills/repro-battle/SKILL.md` e leia só a descrição. Repare que ela começa com "Use quando". Isso não é estilo, é gatilho.
</details>

<details><summary>Dica 2</summary>

Se a skill não dispara, a descrição provavelmente fala do que a skill é, e não de quando usar. Troque "Compara arquivos do mod" por algo como "Use quando for mudar dado do mod onboarding e precisar conferir contra a Gen 9".
</details>

<details><summary>Dica 3</summary>

Se dispara demais, adicione na descrição quando não usar. Ex.: "Não use para código de chat-plugins". E mantenha a skill curta. Uma receita de uma página é seguida. Uma de cinco páginas é resumida.
</details>

## Para o diário

- O que você repetiu e por quê não tinha percebido antes?
- Quantas versões da descrição foram até disparar certo?
- Que outra skill você escreveria se tivesse mais uma hora?
