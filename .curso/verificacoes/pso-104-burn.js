'use strict';
const assert = require('../../assert');
const common = require('../../common');

describe('[PSO-104] Burn na Onboarding Cup', () => {
	it('tira 1/16 da vida no fim do turno mesmo com chuva', () => {
		const battle = common.mod('onboarding').createBattle([[
			{ species: 'Snorlax', moves: ['splash'] },
		], [
			{ species: 'Pelipper', ability: 'drizzle', moves: ['splash'] },
		]]);
		const alvo = battle.p1.active[0];
		alvo.setStatus('brn');
		battle.makeChoices();
		assert(battle.field.isWeather('raindance'), 'a chuva deveria estar ativa');
		assert.equal(alvo.hp, alvo.maxhp - Math.floor(alvo.baseMaxhp / 16));
		battle.destroy();
	});
});
