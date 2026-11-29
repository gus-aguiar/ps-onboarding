# Glossário

## Do produto
- **sim/**: o motor de batalha. Recebe escolhas, aplica regras, emite o protocolo.
- **data/**: golpes, itens, habilidades, tipos, formatos.
- **mod**: camada que herda de uma geração e sobrescreve só o que muda. O nosso: `data/mods/onboarding`.
- **formato**: conjunto de regras de uma batalha. O nosso: `[Gen 9] Onboarding Cup`.
- **protocolo**: linhas como `|move|`, `|-damage|`, `|-heal|`, `|switch|`. É o melhor log que existe.
- **seed**: semente do sorteio. Mesma seed, mesma batalha.
- **chat plugin**: arquivo em `server/chat-plugins` que cria comandos como `/rank`.
- **validator**: decide se um time é legal no formato.
- **evento**: ganchos como `onModifySpe`, `onResidual`, `onAfterHit`, onde itens, golpes e condições agem.

## Do harness
- **harness**: tudo em volta do modelo: instruções, permissões, hooks, skills, subagents, MCPs.
- **AGENTS.md**: contrato com o agente. Regras da casa.
- **skill**: receita reutilizável em `.claude/skills/<nome>/SKILL.md`.
- **subagent**: especialista com contexto limpo e ferramentas restritas, em `.claude/agents/`.
- **hook**: script que roda antes ou depois de uma ação do agente e pode bloquear.
- **MCP**: servidor que dá ferramentas externas ao agente (navegador, docs).
- **spec-driven**: intenção → spec → plano → teste → código.
- **superpowers**: plugin de skills de processo (brainstorming, TDD, debugging sistemático, verificação).
