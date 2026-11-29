'use strict';
const assert = require('../../assert');
const common = require('../../common');

describe('[PSO-101] Choice Scarf na Onboarding Cup', () => {
	it('multiplica a Velocidade por 1.5', () => {
		const battle = common.mod('onboarding').createBattle([[
			{ species: 'Snorlax', item: 'choicescarf', moves: ['splash'] },
		], [
			{ species: 'Snorlax', moves: ['splash'] },
		]]);
		battle.makeChoices();
		const comScarf = battle.p1.active[0].getActionSpeed();
		const semScarf = battle.p2.active[0].getActionSpeed();
		assert.equal(comScarf, Math.floor(semScarf * 1.5));
		battle.destroy();
	});
});
