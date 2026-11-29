# M00 · Primeiro dia

> Bem-vindo ao time. Hoje ninguém espera que você corrija nada. Hoje você só aprende a ligar as coisas e olhar em volta.

## Contexto

Você acabou de entrar no time que mantém o Pokémon Showdown. É um simulador de batalhas open source, escrito em TypeScript, com milhares de jogadores todo dia. Nosso pedaço dele é a Onboarding Cup, um formato próprio que mora num mod separado.

No meu trabalho, o primeiro dia de qualquer pessoa nova é igual: ambiente rodando, um passeio pelo sistema como usuário e uma conversa sem pressa. Já vi gente nova abrir o editor e sair mexendo no código no primeiro dia. Quase sempre acaba em uma semana perdida.

Então a regra de hoje é simples. Primeiro você usa o produto. Depois você conversa com a ferramenta. Por último você escreve o que entendeu.

E uma coisa que eu faço todo dia, sem falta: fecho o expediente escrevendo o que fiz. Parece burocracia. Não é. É o que me salva quando, três semanas depois, alguém pergunta "por que isso está assim?".

## Sua missão

1. Rode o setup, se ainda não rodou:
   ```bash
   ./comecar.sh
   ```
   Leia o que ele imprime no final. Ele diz onde fica o cliente local, caso você precise.
2. Confira onde você está no curso:
   ```bash
   ./curso status
   ./curso missao
   ```
3. Suba o servidor:
   ```bash
   ./curso servidor
   ```
   Ele sobe em `localhost:8000`.
4. Abra o cliente oficial apontando para o seu servidor: `https://play.pokemonshowdown.com/~~localhost:8000`. Se não conectar, use o cliente local que o `./comecar.sh` indicou.
5. Abra duas abas, com dois nomes diferentes. Desafie você mesmo no formato **[Gen 9] Onboarding Cup** e jogue uma batalha inteira até o fim.
6. Abra o Claude Code na raiz do repo (`claude`) e faça a primeira conversa:
   - Digite `/help` e leia a lista de comandos.
   - Descubra os modos de permissão (pergunte a ele, e aperte Shift+Tab para ver alternando). Entenda a diferença entre pedir permissão a cada passo e aceitar edições automaticamente.
   - Peça: "Me explique, passo a passo, o que acontece no servidor quando eu aperto um golpe na batalha. Cite os arquivos." Não precisa entender tudo. Só observe como ele responde.
   - Digite `/mentor` e ouça o mentor narrar esta missão.
7. Leia o `AGENTS.md` inteiro. São as regras do time. Marque as que você não entendeu.
8. Abra `docs/glossario.md` e procure pelo menos três termos que apareceram hoje.
9. Escreva `diario/dia-01.md`.

## Ferramentas do harness que você vai usar

- `./comecar.sh` — prepara o ambiente e liga o overlay dentro do upstream.
- `./curso` — seu painel: status, missão atual, dicas e verificação.
- `/mentor` — skill que narra a missão atual e responde dúvidas no contexto do curso.
- `AGENTS.md` — as regras que o agente (e você) deve seguir neste repo.
- Modos de permissão do Claude Code — quanto de autonomia você dá ao agente.

## Pronto quando

- O servidor subiu e você jogou uma batalha completa da Onboarding Cup em duas abas.
- Você conversou com o Claude Code e viu pelo menos um modo de permissão diferente do padrão.
- Você leu o `AGENTS.md` e anotou as regras que não entendeu.
- `diario/dia-01.md` existe e responde às perguntas do fim desta página.
- `./curso verificar` confirma o diário.

## Dicas

<details><summary>Dica 1</summary>

Se o `./curso servidor` reclamar de porta ocupada, provavelmente você já tem um servidor rodando em outro terminal. Procure antes de matar processo.
</details>

<details><summary>Dica 2</summary>

Se o cliente oficial não conectar no `~~localhost:8000`, não perca tempo brigando com o navegador. O setup imprimiu o caminho do cliente local justamente para isso. Rode `./curso dica` se não achar.
</details>

<details><summary>Dica 3</summary>

Para desafiar você mesmo, use uma aba anônima para o segundo jogador. Assim os nomes não se misturam. No desafio, escolha o formato na lista: "[Gen 9] Onboarding Cup".
</details>

## Para o diário

- O que aconteceu na tela quando você apertou um golpe? E o que o Claude disse que aconteceu por trás?
- Quais regras do `AGENTS.md` pareceram estranhas ou exageradas? Guarde essa lista. Vamos voltar nela.
- O que você quer entender até o fim da semana?
