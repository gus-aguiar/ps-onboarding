# M01 · Lendo código alheio

> Você vai passar muito mais tempo lendo código do que escrevendo. Melhor aprender a ler bem.

## Contexto

O Showdown tem anos de história e centenas de contribuidores. Ninguém no time conhece tudo. O que a gente conhece é o caminho para achar as coisas.

No meu trabalho, quando caio num módulo que nunca vi, eu não abro arquivo por arquivo. Eu mando um explorador na frente, peço um mapa e confiro o mapa. A palavra importante é "confiro". Já recebi resposta linda de agente apontando para uma função que não existia naquela linha. Parecia certo. Estava errado.

Por isso a regra de hoje: toda afirmação sobre o código vem com `arquivo:linha`. E você abre a linha para conferir. Se não bate, a afirmação não vale.

O objetivo é sair daqui com um mapa seu, em `docs/arquitetura.md`, que você vai usar em todas as próximas missões.

## Sua missão

1. Rode `./curso missao` e `/mentor` para abrir a missão.
2. No Claude Code, peça ao subagent `code-explorer`:
   "Onde o dano de um golpe é calculado no simulador? Me dê arquivo:linha de cada etapa."
   A resposta deve passar por `sim/battle-actions.ts` em `upstream/pokemon-showdown`.
3. Abra cada `arquivo:linha` que ele citou. Marque quais bateram e quais não.
4. Peça um segundo mapa: "Onde e como os itens agem durante a batalha? Ex.: onde um item modifica velocidade ou cura no fim do turno."
5. Agora siga um golpe pelo protocolo:
   - Jogue uma batalha (`./curso servidor`) e copie do log do cliente um trecho com `|move|` e `|-damage|`.
   - Descubra onde o servidor escreve essas linhas (procure por `'move'` e `'-damage'` no `sim/`).
   - Ligue as pontas: da escolha do golpe até a linha `|-damage|`.
6. Descubra como o nosso mod entra nisso: abra `overlay/data/mods/onboarding/scripts.ts` e veja de onde ele herda.
7. Escreva `docs/arquitetura.md` com:
   - Um parágrafo explicando o caminho de um golpe.
   - Pelo menos 8 referências `arquivo:linha` que você mesmo conferiu.
   - Uma seção "Onde o nosso mod se encaixa" com os arquivos de `overlay/`.
   - Uma seção "O que o agente errou" (se errou).

## Ferramentas do harness que você vai usar

- `code-explorer` — subagent read-only que explora o código e devolve um mapa com referências.
- `/mentor` — para tirar dúvida sobre o que é do upstream e o que é do overlay.
- `docs/glossario.md` — para termos do protocolo como `|move|`, `|-damage|`, `side`, `slot`.
- Busca no terminal (`grep -rn`) — para conferir com os próprios olhos.
- `/mentor` — se o agente disser "não achei", peça a ele o comando de busca usado e por que ele cobriria o caso.
- `docs/arquitetura.md` — o mapa que você vai consultar em todas as próximas missões.

## Pronto quando

- `docs/arquitetura.md` existe e tem pelo menos 8 referências `arquivo:linha`.
- Cada referência aponta para uma linha que realmente faz o que o texto diz. `./curso verificar` checa se os arquivos e linhas existem; o mentor confere o sentido.
- O documento explica o caminho de `|move|` até `|-damage|`.
- Você registrou pelo menos uma referência que o agente deu e que precisou ser corrigida, ou escreveu como provou que todas estavam certas.

## Dicas

<details><summary>Dica 1</summary>

Não peça "me explica o sistema de batalha". É grande demais. Peça uma pergunta só, com formato de resposta: "três etapas, cada uma com arquivo:linha".
</details>

<details><summary>Dica 2</summary>

O cálculo de dano tem nome bem óbvio dentro de `sim/battle-actions.ts`. Procure por funções com `damage` no nome e veja quem chama quem. O log é escrito via `this.battle.add(...)`.
</details>

<details><summary>Dica 3</summary>

Para itens, os eventos têm nomes como `onModifySpe` e `onResidual`. Procure em `sim/battle.ts` como um evento é disparado (`runEvent`) e depois veja um item real em `data/items.ts` usando esse evento. Número de linha muda quando o arquivo muda: confira no dia em que escrever.
</details>

## Para o diário

- Quantas referências do agente estavam certas de primeira? O que isso muda na forma como você vai pedir as coisas?
- Qual parte do caminho de um golpe ainda é nebulosa para você?
