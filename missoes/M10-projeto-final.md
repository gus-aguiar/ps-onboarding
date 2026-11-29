# M10 · Projeto final

> Hoje eu não vou segurar sua mão. Vou estar aqui do lado, tomando café, olhando você trabalhar.

## Contexto

Dois cards de bug e uma feature. PSO-105: "O /rank mostra o pior jogador em primeiro". PSO-107: "O validador deixou passar time com 3 Dragões". E o time quer um comando novo de chat, `/cupstats`, com estatísticas da Onboarding Cup.

No meu trabalho, chega um dia em que a pessoa nova pega um card e simplesmente resolve. Abre o quadro de manhã, reproduz, escreve o teste, corrige, abre o PR com prova, e só me chama na hora da revisão. Esse é o dia de hoje.

Tem uma parte nova. Quando o `pr-reviewer` devolver os achados, você não vai corrigir tudo. Revisor erra. Já vi PR piorar porque alguém aplicou cegamente cada sugestão. Você vai conferir cada achado contra o código real, corrigir só os válidos e listar os descartados com o motivo.

E no fim, você me apresenta. Não o código. O que o harness fez por você e o que você mudaria nele.

## Sua missão

1. Comece o dia como um dev do time: `./curso status`, leia os cards, confira o estado dos seus PRs anteriores.
2. **PSO-105** (`overlay/server/chat-plugins/onboarding.ts`):
   - Reproduza no navegador com `./curso servidor` e alguns resultados registrados.
   - Teste vermelho em `overlay/test/`, correção mínima, teste verde.
   - PR `fix/pso-105-descricao` com as saídas reais.
3. **PSO-107** (`overlay/data/mods/onboarding/rulesets.ts`):
   - Reproduza tentando registrar um time com 3 Dragões. O limite é 2.
   - Teste vermelho, correção, teste verde. Inclua o caso de exatamente 2, que deve passar.
   - PR `fix/pso-107-descricao`.
4. **`/cupstats`**:
   - Intenção em `docs/` (a partir do template), aprovada pelo `/mentor`.
   - Spec em `docs/specs/cupstats.md` com critérios testáveis.
   - Plano em `docs/plans/cupstats.md` com tarefas de 2 a 5 minutos.
   - Implementação com TDD em `overlay/server/chat-plugins/onboarding.ts`.
   - `test-gap-auditor` contra a spec.
5. Rode o `pr-reviewer` no PR do `/cupstats`. Para cada achado:
   - abra o `arquivo:linha` citado;
   - decida: válido ou não;
   - corrija os válidos;
   - liste os descartados no corpo do PR, com o motivo.
6. Abra o PR `feat/cupstats` com `open-pr`.
7. Feche o dia com `diario/` atualizado.
8. Prepare a apresentação final em `diario/apresentacao-final.md` e chame o `/mentor`.

## Ferramentas do harness que você vai usar

- Todas. Você escolhe. Mas registre no diário quais usou e em que momento.
- No mínimo: `triage-issue`, `repro-battle`, `run-scoped-tests`, `open-pr`, `test-gap-auditor`, `pr-reviewer`, `superpowers:systematic-debugging`, `superpowers:test-driven-development`, `superpowers:verification-before-completion`.
- Sua skill da M05 e seu subagent da M06, se fizerem sentido.

## Pronto quando

- PRs `fix/pso-105-descricao` e `fix/pso-107-descricao` abertos com saídas vermelha e verde reais.
- `/cupstats` com intenção aprovada, spec, plano e testes, e o PR `feat/cupstats` aberto.
- O PR do `/cupstats` lista os achados do `pr-reviewer` em duas partes: corrigidos e descartados (com motivo e `arquivo:linha`).
- `diario/apresentacao-final.md` existe e responde às perguntas abaixo.
- `./curso verificar` verde.

## Dicas

<details><summary>Dica 1</summary>

PSO-105: "pior em primeiro" é uma pista sobre ordenação. PSO-107: "deixou passar 3" é uma pista sobre limite. Os dois bugs são pequenos. O trabalho está em provar.
</details>

<details><summary>Dica 2</summary>

PSO-105: olhe a função de comparação usada para ordenar o ranking e pense em qual valor vem primeiro. PSO-107: olhe a comparação com o limite e teste os casos 1, 2 e 3 no papel.
</details>

<details><summary>Dica 3</summary>

PSO-105: o sinal da comparação está invertido. PSO-107: a condição usa um operador que só reprova a partir de um valor acima do limite. Os dois são uma linha. A correção é pequena; o teste é o que prova.
</details>

## Para o diário

- O que o harness fez por você que você não teria feito sozinho?
- O que você mudaria nele: uma regra, uma skill, um hook, um subagent?
- Releia `diario/dia-01.md`. O que mudou em você?

---

Uma última coisa, de mim para você.

Quando eu comecei, ninguém me deu um mapa. Fui aprendendo no tropeço, com PR rejeitado e bug que voltou. Montei este curso para você tropeçar menos e aprender o que importa mais cedo: reproduzir antes de corrigir, provar antes de afirmar, perguntar antes de desfazer o trabalho de alguém.

As ferramentas vão mudar. Essas manias não. Leve elas com você.

Foi um prazer trabalhar do seu lado. Agora o quadro é seu também.

Gus
