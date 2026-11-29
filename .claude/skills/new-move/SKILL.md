---
name: new-move
description: Use para criar um golpe novo no mod onboarding (overlay/data/mods/onboarding/moves.ts) seguindo spec aprovada e com teste primeiro.
---

# Golpe novo no mod

Pré-requisito: spec aprovada em `docs/specs/`. Sem spec, pare e volte para a intenção.

1. Ache um golpe oficial parecido em `upstream/pokemon-showdown/data/moves.ts` e leia como ele é feito.
2. Escreva os testes dos critérios de aceite em `overlay/test/` e veja todos vermelhos.
3. Adicione o golpe em `moves.ts` com `num` negativo (golpe fictício), `name`, `type`, `category`, `basePower`, `accuracy`, `pp`, `priority`, `flags`, `target`, `desc`, `shortDesc`.
4. Comportamento por eventos (`onHit`, `onTryHit`, `condition`...): copie o padrão do golpe de referência.
5. `./curso testar` até ficar verde. Depois jogue uma batalha em `./curso servidor` e confira o protocolo.
