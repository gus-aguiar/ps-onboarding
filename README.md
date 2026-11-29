# ps-onboarding

Seu primeiro mês no time do Pokémon Showdown, como um curso.

Você vai caçar bugs de verdade, criar features com spec e aprender a trabalhar com um agente
de IA (Claude Code) guiado por um **harness**: as regras, skills, subagents, hooks e MCPs que
dizem o que o agente pode fazer, como deve fazer e como provar que fez.

> Exercício de treinamento, sem vínculo com o Pokémon Showdown, seus mantenedores ou a
> The Pokémon Company. O simulador (MIT) é clonado do repositório público numa versão fixa;
> tudo o que é do curso fica em `overlay/`.

## Começar

Precisa de: `git`, Node 22+, [Claude Code](https://docs.claude.com/claude-code) e [GitHub CLI](https://cli.github.com).

```bash
# 1. Faça um fork deste repositório no GitHub e clone o SEU fork
git clone https://github.com/<seu-usuario>/ps-onboarding.git
cd ps-onboarding

# 2. Um comando prepara tudo e abre a primeira aula
./comecar.sh

# 3. Abra o agente aqui na pasta e chame o mentor
claude
> /mentor
```

A partir daí, o curso conduz.

## Comandos

| Comando | Para quê |
|---|---|
| `./curso aula` | material visual da aula atual, no navegador |
| `./curso status` | sua trilha e o progresso |
| `./curso missao` | o texto da missão atual |
| `./curso dica` | uma dica por vez, quando travar |
| `./curso testar` | roda os seus testes (`overlay/test/`) |
| `./curso verificar` | confere a missão sem avançar |
| `./curso proxima` | confere e libera a próxima missão |
| `./curso servidor` | sobe o simulador em `localhost:8000` |

## A trilha

| Semana | Missões |
|---|---|
| 1 | M00 Primeiro dia · M01 Lendo código alheio · M02 Seu primeiro harness |
| 2 | M03 Primeiro bug · M04 Bugs em série · M05 Sua primeira skill |
| 3 | M06 Montando um subagent · M07 MCP no navegador · M08 Hooks |
| 4 | M09 Feature spec-driven · M10 Projeto final |

## Como o repositório é organizado

```
AGENTS.md            regras da casa, o contrato com o agente
.claude/             skills, subagents, hooks e permissões
.mcp.json            playwright e context7
missoes/             o texto de cada missão
portal/              o material visual das aulas
overlay/             o que é nosso: mod onboarding, formatos, plugin de chat, seus testes
upstream/            (criado pelo setup) o simulador oficial; não se edita
docs/                glossário, arquitetura, specs e planos
diario/              um arquivo por dia, escrito por você
.curso/              motor do curso e progresso
```

## Para o mentor

O progresso do aluno fica em `.curso/progresso.json`, commitado no fork dele. Os PRs são abertos
no fork e revisados por você. O merge é sempre seu.
