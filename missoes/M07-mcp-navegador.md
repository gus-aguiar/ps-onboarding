# M07 · MCP navegador

> Hoje o agente ganha olhos e mãos no navegador. E você aprende a perguntar antes de corrigir.

## Contexto

O card é o PSO-106: "Leftovers está curando demais". Desta vez não basta um teste. Quero que você veja o bug do jeito que o jogador vê: na tela, numa batalha real, lendo o log.

Para isso existe o MCP. É um jeito de ligar ferramentas externas ao agente. O `playwright` deixa ele abrir o navegador, clicar e ler a página. O `context7` busca documentação atualizada de bibliotecas, em vez de confiar na memória do modelo.

No meu trabalho, uso o Playwright via MCP para validar tela depois de mudança e para reproduzir bug que só aparece no cliente. Mas a lição principal de hoje não é a ferramenta. Quando você abrir o código, vai achar um comentário dizendo que aquilo foi "ajuste de balanceamento pedido pelo time de formatos". Já vi colega "corrigir" uma mudança intencional e quebrar o trabalho de outra pessoa. E já vi o contrário: um bug sobreviver anos porque tinha um comentário bonito em cima.

Então antes de corrigir: é bug ou é mudança intencional? Quem sabe é quem pediu. Pergunte.

## Sua missão

1. Rode `./curso missao` e `/mentor`.
2. Suba o servidor com `./curso servidor`.
3. No Claude Code, use o MCP `playwright` para:
   - abrir `https://play.pokemonshowdown.com/~~localhost:8000` (ou o cliente local do setup);
   - montar um time no Teambuilder com um Pokémon segurando Leftovers;
   - desafiar uma segunda conta no formato **[Gen 9] Onboarding Cup** e jogar alguns turnos;
   - ler o log da batalha e achar as linhas de cura do Leftovers (`|-heal|...|[from] item: Leftovers`).
4. Meça: quanto de HP voltou por turno, em relação ao HP máximo? Compare com a Gen 9, que é 1/16.
5. Tire um print da batalha mostrando a cura. Guarde como "antes".
6. Ache o código em `overlay/data/mods/onboarding/items.ts`. Leia o comentário.
7. Pergunte ao `/mentor`, numa pergunta só: "O comentário do Leftovers fala de um pedido do time de formatos. Esse pedido existe? Tem fonte?" Espere a resposta antes de mexer.
8. Use o MCP `context7` para buscar na documentação do Playwright como tirar screenshot de um elemento específico, e use isso no print "depois".
9. Com a resposta do mentor: teste vermelho em `overlay/test/`, correção mínima, teste verde.
10. Repita a batalha pelo navegador e tire o print "depois".
11. Abra o PR com `open-pr` (`fix/pso-106-descricao`), com saída vermelha, verde, os dois prints e a resposta do mentor.

## Ferramentas do harness que você vai usar

- MCP `playwright` — abre o cliente, joga a batalha, lê o log, tira prints.
- MCP `context7` — busca documentação atualizada (aqui, do próprio Playwright).
- `/mentor` — quem responde se a mudança foi intencional.
- `superpowers:test-driven-development` — teste antes da correção.
- `open-pr` — PR com evidência visual.

## Pronto quando

- O diário tem a medição da cura vinda do log real (linhas coladas e a conta feita).
- O diário tem a pergunta ao mentor e a resposta, antes da correção.
- Teste em `overlay/test/` com saída vermelha e verde reais coladas.
- O comentário enganoso foi removido ou reescrito.
- PR `fix/pso-106-descricao` com print antes e depois no corpo.
- `./curso verificar` verde.

## Dicas

<details><summary>Dica 1</summary>

Se o agente se perder no Teambuilder, importe o time como texto. O formato de exportação do Showdown é simples e o agente consegue colar na caixa de importação.
</details>

<details><summary>Dica 2</summary>

Na conta, use o HP máximo do Pokémon, não o HP atual. Faça a divisão em pelo menos dois turnos diferentes. Se o número for o mesmo, você achou a fração que o mod está usando.
</details>

<details><summary>Dica 3</summary>

A diferença está na fração usada em `onResidual` do Leftovers. Compare com `upstream/pokemon-showdown/data/items.ts`. O mentor vai confirmar que não houve pedido nenhum: o comentário foi escrito sem fonte.
</details>

## Para o diário

- Se o mentor tivesse dito "sim, foi pedido", o que você faria com o card?
- O que você viu no navegador que um teste unitário não mostraria?
