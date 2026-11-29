---
name: repro-battle
description: Use para reproduzir um bug de batalha do mod onboarding de forma determinística, com seed fixa e log de protocolo, antes de qualquer correção.
---

# Reproduzir bug de batalha

Bug sem reprodução é boato. O objetivo é um teste que falha sempre, pelo motivo certo.

1. Escreva o relato em uma frase verificável: "com X, esperado Y, aconteceu Z".
2. Ache a referência: o que a Gen 9 faz? Leia o dado em `upstream/pokemon-showdown/data/` (só leitura).
3. Crie `overlay/test/<id>-<assunto>.js` no estilo dos testes do simulador:
   ```js
   'use strict';
   const assert = require('../../assert');
   const common = require('../../common');

   describe('[PSO-XXX] assunto', () => {
   	it('comportamento esperado', () => {
   		const battle = common.mod('onboarding').createBattle({ seed: [1, 2, 3, 4] }, [[
   			{ species: 'Snorlax', item: 'leftovers', moves: ['splash'] },
   		], [
   			{ species: 'Snorlax', moves: ['splash'] },
   		]]);
   		battle.makeChoices();
   		// console.log(battle.log.join('\n')); // o protocolo mostra o que aconteceu
   		assert.equal(/* real */, /* esperado */);
   		battle.destroy();
   	});
   });
   ```
4. Se o bug é "às vezes", fixe a seed ou rode um laço de seeds e conte as ocorrências.
5. Rode `./curso testar <arquivo>` e confirme que fica **vermelho pelo motivo do relato**.
6. Cole a saída vermelha no diário ou no PR. Só depois corrija.
