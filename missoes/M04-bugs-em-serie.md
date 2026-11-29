# M04 · Bugs em série

> Três cards no quadro, três personalidades diferentes. Um por vez, sem pressa de fechar todos juntos.

## Contexto

Hoje chegaram três: PSO-102, "Golpe de Fogo está dando dano normal contra tipo Aço". PSO-103, "O golpe Onboarding Pulse às vezes cura o adversário". PSO-104, "Burn não tira vida no fim do turno quando está chovendo".

No meu trabalho, quando aparecem vários bugs juntos, a tentação é abrir tudo e corrigir em lote. Já vi um PR assim. Três correções misturadas, uma delas errada, e ninguém conseguia reverter só a errada. Então: uma hipótese por vez, escrita antes. Um PR por bug.

Cada um desses ensina uma coisa. O 102 ensina a comparar com a referência antes de mudar dado. O 103 tem a palavra "às vezes", e "às vezes" quase sempre quer dizer aleatoriedade. Aleatoriedade se doma com seed. O 104 tem um comentário no código que parece uma justificativa. Comentário não é fonte. Regra sem fonte se questiona.

E antes de dizer "pronto", você prova. Toda vez.

## Sua missão

1. Rode `./curso missao` e `/mentor`. Comece pelo PSO-102.
2. Para cada bug, no diário, mantenha uma lista "hipótese → como testei → resultado". Uma linha por vez. Não escreva a segunda hipótese antes de fechar a primeira.
3. **PSO-102** (`overlay/data/mods/onboarding/typechart.ts`):
   - Reproduza com `repro-battle`.
   - Compare a entrada relevante com a Gen 9 em `upstream/pokemon-showdown/data/typechart.ts` antes de mudar qualquer coisa.
   - Teste vermelho em `overlay/test/`, correção mínima, teste verde.
4. **PSO-103** (`overlay/data/mods/onboarding/moves.ts`):
   - Rode a batalha várias vezes até ver o problema. Anote a seed da batalha em que aconteceu.
   - Escreva o teste fixando essa seed, para o "às vezes" virar "sempre".
   - Teste vermelho, correção, teste verde com a mesma seed. Rode mais duas seeds para ter certeza.
5. **PSO-104** (`overlay/data/mods/onboarding/conditions.ts`):
   - Ache o comentário que justifica o comportamento. Ele diz que foi "pedido antigo, nunca validado".
   - Pergunte ao `/mentor`: existe fonte para isso? Só uma pergunta, objetiva.
   - Com a resposta, decida. Teste vermelho, correção, teste verde.
6. Antes de cada PR, peça ao subagent `mechanics-reviewer` para revisar a mudança contra a mecânica oficial.
7. Ative `superpowers:verification-before-completion` antes de dizer que terminou cada um.
8. Abra três PRs com `open-pr`: `fix/pso-102-descricao`, `fix/pso-103-descricao`, `fix/pso-104-descricao`. Cada um com saída vermelha e verde no corpo.

## Ferramentas do harness que você vai usar

- `repro-battle` — reprodução mínima de cada bug.
- `superpowers:systematic-debugging` — disciplina de uma hipótese por vez.
- `superpowers:test-driven-development` — teste antes da correção, sempre.
- `mechanics-reviewer` — subagent que confere a mudança contra a mecânica da Gen 9.
- `superpowers:verification-before-completion` — prova antes de afirmar.
- `run-scoped-tests` / `./curso testar` — só o teste do bug.
- `open-pr` — um PR por bug.

## Pronto quando

- O diário tem a lista de hipóteses de cada bug, na ordem em que você testou.
- PSO-102: você registrou a comparação com a Gen 9 antes da correção.
- PSO-103: o teste fixa uma seed, e você colou as saídas vermelha e verde com essa seed.
- PSO-104: você registrou a pergunta ao mentor e a resposta, e o comentário enganoso foi tratado (removido ou corrigido).
- Cada PR tem a revisão do `mechanics-reviewer` resumida e as saídas reais dos testes.
- Três PRs abertos, nenhum mergeado por você.
- `./curso verificar` verde.

## Dicas

<details><summary>Dica 1</summary>

PSO-102: tabela de tipos é dado puro. Coloque as duas definições lado a lado e leia linha a linha. PSO-103: o battle de teste aceita seed na criação; veja como os testes existentes do upstream fazem isso. PSO-104: leia o comentário e depois leia o código logo abaixo dele.
</details>

<details><summary>Dica 2</summary>

PSO-102: na tabela, cada número tem um significado (efetividade). Veja qual número o Aço recebe contra Fogo na referência. PSO-103: procure no golpe o trecho que usa número aleatório e leia com calma cada argumento da chamada que cura. Quem recebe a cura? PSO-104: o comentário amarra o burn a uma condição de clima.
</details>

<details><summary>Dica 3</summary>

PSO-102: a entrada de Aço tem um valor de dano recebido de Fogo diferente da Gen 9. PSO-103: a função heal do simulador recebe (quantidade, quem é curado, quem causou). Confira o segundo argumento. PSO-104: existe uma condição que pula o residual do burn durante a chuva; a Gen 9 não tem isso.
</details>

## Para o diário

- Qual dos três foi o mais traiçoeiro? Por quê?
- Você já confiou num comentário de código sem verificar? O que faria diferente agora?
- O que o `mechanics-reviewer` pegou que você não tinha pegado?
