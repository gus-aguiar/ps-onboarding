# M06 · Montando um subagent

> Skill é receita. Subagent é um colega especialista, com mesa própria e acesso limitado.

## Contexto

Você já usou o `code-explorer` e o `mechanics-reviewer`. Eles rodam numa janela de contexto separada, fazem um trabalho focado e devolvem só o resultado. A sessão principal fica limpa.

No meu trabalho, eu uso subagents principalmente para duas coisas: explorar e revisar. Os dois são read-only. Eles leem, comparam, apontam. Não escrevem código de produção e, principalmente, não mexem em branch. No máximo add e commit, quando o trabalho deles é implementar uma tarefa pequena dentro da branch que eu já preparei.

Por quê? Porque já vi um subagent trocar de branch no meio do trabalho. A sessão principal continuou achando que estava na branch certa. Os commits foram parar no lugar errado e levou uma tarde para desembaraçar. Quem decide branch é quem está no comando. Subagent não vê o quadro inteiro.

Hoje você monta o seu, com ferramentas restritas e uma missão curta.

## Sua missão

1. Rode `./curso missao` e `/mentor`.
2. Leia os subagents existentes em `.claude/agents/`. Repare em três coisas: a descrição, a lista de ferramentas e o tamanho do prompt.
3. Escolha a especialidade. Sugestão: `data-diff-auditor`, que compara cada arquivo de `overlay/data/mods/onboarding/` com o equivalente da Gen 9 em `upstream/pokemon-showdown/data/` e lista as diferenças.
4. Crie `.claude/agents/<nome>.md` com:
   - descrição que diz quando chamar;
   - ferramentas restritas: só leitura e busca (nada de Edit, Write ou Bash livre);
   - prompt de missão em até 20 linhas, com formato de saída fixo (ex.: "arquivo | chave | mod | gen9 | intencional?").
   - a regra explícita: não troca de branch, não edita arquivos.
5. Rode a mesma pergunta duas vezes:
   - sem o subagent, direto na sessão principal;
   - com o subagent.
6. Compare no diário: qualidade da resposta, quantas diferenças cada um achou, se alguma era falsa, e quanto a sessão principal ficou poluída em cada caso.
7. Tente fazer o subagent editar um arquivo. Ele deve recusar ou não ter a ferramenta. Cole o que aconteceu.
8. Escreva no diário, com suas palavras, por que subagent não mexe em branch.

## Ferramentas do harness que você vai usar

- `.claude/agents/` — onde os subagents do repo moram.
- `code-explorer` e `mechanics-reviewer` — exemplos de subagents read-only para copiar a estrutura.
- Sua skill da M05 — se ela compara com Gen 9, o subagent pode usar a mesma lógica.
- `/mentor` — para revisar o prompt antes do teste.
- `AGENTS.md` (regra 9) — a lista de comandos de git que o subagent nunca roda, para copiar por extenso no prompt.
- `upstream/pokemon-showdown/data/` — a referência da Gen 9, só leitura.
- `./curso dica` — se o subagent não aparecer na lista da sessão.

## Pronto quando

- Existe `.claude/agents/<nome>.md` com ferramentas restritas e prompt de até 20 linhas.
- O diário tem a comparação com e sem subagent, com trechos reais das duas respostas.
- Você mostrou a tentativa de edição sendo recusada ou impossível.
- Você conferiu pelo menos três diferenças apontadas pelo subagent abrindo os arquivos (lembra: arquivo:linha).
- `./curso verificar` verde.

## Dicas

<details><summary>Dica 1</summary>

Comece pelo formato de saída. Se você sabe exatamente que tabela quer receber, o resto do prompt quase se escreve sozinho.
</details>

<details><summary>Dica 2</summary>

Se o subagent devolve diferenças demais, muitas são esperadas: o mod herda da Gen 9 e só sobrescreve algumas coisas. Peça para ele separar "sobrescrito de propósito" de "diferente sem explicação".
</details>

<details><summary>Dica 3</summary>

Os bugs que você já corrigiu viraram teste de verdade para o seu subagent. Volte temporariamente um deles numa cópia mental (não no código) e pergunte: ele teria achado? Se não, o prompt está largo demais ou as ferramentas não deixam ele ler o que precisa.
</details>

## Para o diário

- O que o subagent achou que a sessão principal não achou? E o contrário?
- Que outro especialista read-only faria falta neste time?
