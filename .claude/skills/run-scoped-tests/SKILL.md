---
name: run-scoped-tests
description: Use sempre que for rodar testes no curso. Roda só os testes do que mudou, nunca a suíte inteira do simulador.
---

# Testes com escopo

A suíte do simulador tem milhares de testes. Rodar tudo trava a máquina e esconde o que importa.

- Seus testes: `./curso testar` (todos em `overlay/test/`) ou `./curso testar <parte-do-nome>`.
- Prova da missão: `./curso verificar`.
- Um teste do simulador oficial, para comparar: `cd upstream/pokemon-showdown && npx mocha --no-config --exit test/main.js test/sim/items/leftovers.js`.

Ao reportar, cole o comando e o fim da saída real (linhas `passing`/`failing`). Se cortou, diga que cortou.
