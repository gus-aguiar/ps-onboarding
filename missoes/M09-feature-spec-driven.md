# M09 · Feature spec-driven

> Bug com reprodução pode ir direto pro teste. Feature nova começa com intenção, não com código.

## Contexto

O time de formatos quer um golpe novo na Onboarding Cup: **Mentor Guard**. A proposta inicial é um golpe de status que reduz pela metade o dano do próximo golpe recebido, com um uso por troca. Parece simples. Não é.

No meu trabalho, toda feature nova passa por um documento de intenção antes de qualquer linha de código. Já vi uma feature de três dias virar três semanas porque ninguém perguntou "e se o Pokémon trocar no meio?" antes de começar. A intenção é curta: o problema, o que entra, o que não entra, como saber que deu certo. Quem pediu aprova. Só aí vira spec.

Depois vem a spec, com critérios de aceite que viram teste. Depois o plano, com tarefas pequenas. Depois a execução, uma tarefa por vez, com TDD. E antes de pedir revisão humana, uma revisão por subagent. Eu nunca peço revisão de colega sem passar antes pelo revisor automático. Ele pega o óbvio e libera o humano para pensar no difícil.

É o fluxo completo. Vai devagar.

## Sua missão

1. Rode `./curso missao` e `/mentor`.
2. Ative `superpowers:brainstorming`. Discuta o Mentor Guard até ter respostas para perguntas como: o que conta como "próximo golpe"? Golpe de status conta? E crítico? "Um uso por troca" reseta quando? Funciona em doubles? Faça uma pergunta bloqueante por vez ao mentor.
3. Copie `docs/intencao-template.md` para `docs/intencao-mentor-guard.md` e preencha.
4. Peça aprovação ao `/mentor`. Não siga sem ela. Registre a aprovação no diário.
5. Escreva `docs/specs/mentor-guard.md` com critérios de aceite testáveis. Cada critério no formato "dado... quando... então...".
6. Ative `superpowers:writing-plans` e gere `docs/plans/mentor-guard.md` com tarefas de 2 a 5 minutos cada, cada uma ligada a um critério.
7. Crie uma branch `feat/mentor-guard`.
8. Ative `superpowers:subagent-driven-development` com `superpowers:test-driven-development`. Cada tarefa: teste vermelho em `overlay/test/`, implementação em `overlay/data/mods/onboarding/moves.ts` (e `conditions.ts`, se precisar), teste verde. A skill `new-move` ajuda no esqueleto do golpe.
9. Rode o subagent `test-gap-auditor` contra a spec. Feche as lacunas que ele achar e que forem reais.
10. Rode o subagent `pr-reviewer`. Valide cada achado contra o código antes de corrigir.
11. Teste no navegador: jogue uma batalha usando o Mentor Guard (formato **[Onboarding] Custom Game** ajuda).
12. Abra o PR com `open-pr`, linkando intenção, spec e plano.

## Ferramentas do harness que você vai usar

- `superpowers:brainstorming` — explorar a ideia antes de decidir.
- `docs/intencao-template.md` — formato da intenção.
- `superpowers:writing-plans` — plano com tarefas pequenas.
- `superpowers:subagent-driven-development` — executar o plano tarefa por tarefa.
- `superpowers:test-driven-development` — teste antes de cada tarefa.
- `new-move` — esqueleto de golpe no mod.
- `test-gap-auditor` — acha critério da spec sem teste.
- `pr-reviewer` — revisão antes do humano.
- `open-pr` — o PR final.

## Pronto quando

- `docs/intencao-mentor-guard.md` existe e o diário registra a aprovação do mentor.
- `docs/specs/mentor-guard.md` existe com critérios "dado/quando/então".
- `docs/plans/mentor-guard.md` existe com tarefas de 2 a 5 minutos.
- Existem testes em `overlay/test/` cobrindo cada critério, com a saída real verde colada.
- O relatório do `test-gap-auditor` e do `pr-reviewer` estão resumidos no PR, com o que foi corrigido.
- PR `feat/mentor-guard` aberto.
- `./curso verificar` verde.

## Dicas

<details><summary>Dica 1</summary>

Se a intenção passou de uma página, você está escrevendo spec cedo demais. Intenção é o porquê e o limite. Os detalhes vêm depois.
</details>

<details><summary>Dica 2</summary>

Golpes com efeito que dura até algo acontecer costumam ser uma condição volátil no Pokémon. Procure golpes parecidos na Gen 9 (efeitos que se gastam ao receber um golpe) e veja como usam `volatileStatus` e eventos de dano.
</details>

<details><summary>Dica 3</summary>

"Um uso por troca" vira estado no Pokémon que é limpo quando ele sai de campo. Escreva primeiro o teste de "usar duas vezes seguidas falha" e o de "trocar e voltar libera de novo". Esses dois pegam a maioria dos erros.
</details>

## Para o diário

- Qual pergunta do brainstorming mudou a feature?
- Quanto tempo foi para intenção e spec, e quanto para código? Valeu a pena?
- Qual achado do `pr-reviewer` você descartou, e por quê?
