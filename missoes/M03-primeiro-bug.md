# M03 · Primeiro bug

> Chegou o seu primeiro card de suporte. Respira. Ninguém corrige nada antes de ver o bug acontecer.

## Contexto

O card é o PSO-101: "Meu Choice Scarf não deixa ninguém mais rápido na Onboarding Cup". Só isso. Sem passo a passo, sem time, sem print. É assim que bug chega de verdade.

No meu trabalho, toda manhã eu abro o quadro e leio os cards novos do suporte. A maioria vem assim, vaga. E eu tenho uma frase colada na cabeça: bug sem reprodução é boato. Já vi um PR "corrigindo" um bug que nunca existiu, porque a pessoa leu o relato e foi direto no código. O PR passou na revisão. O bug real continuou lá.

Então a ordem é fixa. Entender o relato. Reproduzir. Escrever um teste que falha. Corrigir o mínimo. Ver o teste passar. Abrir o PR com a prova.

Você vai fazer isso pela primeira vez hoje, com o harness te guiando em cada passo.

## Sua missão

1. Rode `./curso missao` e `/mentor`.
2. Use a skill `triage-issue` no PSO-101. Ela vai te ajudar a transformar o relato em algo testável: qual formato, qual item, o que era esperado, o que aconteceu.
3. Use a skill `repro-battle` para montar uma batalha mínima que mostra o problema: dois Pokémon, um deles com Choice Scarf, na Onboarding Cup. Anote o que você esperava e o que aconteceu.
4. Ative o `superpowers:systematic-debugging`. Escreva uma hipótese por vez no diário antes de abrir qualquer arquivo de correção.
5. Ative o `superpowers:test-driven-development`. Escreva o teste em `overlay/test/` (por exemplo `overlay/test/pso-101-choice-scarf.js`) que mostra o bug.
6. Rode só esse teste e veja ficar vermelho:
   ```bash
   ./curso testar overlay/test/pso-101-choice-scarf.js
   ```
   Ou use a skill `run-scoped-tests`. Nunca a suíte inteira.
7. Ache a causa em `overlay/data/mods/onboarding/items.ts`. Faça a menor correção possível.
8. Rode o mesmo teste e veja ficar verde. Guarde as duas saídas, vermelha e verde.
9. Use a skill `open-pr`:
   - branch `fix/pso-101-descricao`;
   - commit convencional em pt-BR (ex.: `fix: ...`);
   - PR no seu fork com a saída vermelha e a verde coladas no corpo.
10. Não faça merge. Merge é humano, e o humano aqui sou eu.

## Ferramentas do harness que você vai usar

- `triage-issue` — transforma relato vago em caso testável.
- `repro-battle` — monta uma batalha mínima que reproduz o problema.
- `superpowers:systematic-debugging` — uma hipótese por vez, com evidência.
- `superpowers:test-driven-development` — teste vermelho antes da correção.
- `run-scoped-tests` / `./curso testar` — roda só o teste que importa.
- `open-pr` — branch, commit e PR no padrão do time.

## Pronto quando

- Existe uma reprodução descrita no diário (passos e resultado observado).
- Existe um teste em `overlay/test/` que falhou antes da correção. Você colou a saída real vermelha.
- A correção mexe só no necessário em `items.ts`.
- O mesmo teste passa. Você colou a saída real verde (nada de "acho que passou").
- O PR existe na branch `fix/pso-101-descricao`, com as duas saídas no corpo.
- `./curso verificar` verde.

## Dicas

<details><summary>Dica 1</summary>

Antes de abrir o nosso `items.ts`, olhe como o Choice Scarf é definido na Gen 9 oficial, em `upstream/pokemon-showdown/data/items.ts`. Comparar com a referência é metade do trabalho.
</details>

<details><summary>Dica 2</summary>

Choice Scarf mexe em velocidade. No seu `docs/arquitetura.md` você anotou qual evento um item usa para modificar velocidade. Confira se o nosso mod usa o mesmo evento e devolve o valor do mesmo jeito.
</details>

<details><summary>Dica 3</summary>

Olhe com atenção o nome do evento e o que a função retorna. Um detalhe pequeno, de uma letra ou de uma conta, faz o modificador simplesmente não ser aplicado. No teste, compare quem age primeiro entre dois Pokémon com velocidades próximas.
</details>

## Para o diário

- Quanto tempo você levou para reproduzir? E para corrigir? Qual dos dois foi mais difícil?
- Se você tivesse ido direto no código, o que teria "corrigido"?
