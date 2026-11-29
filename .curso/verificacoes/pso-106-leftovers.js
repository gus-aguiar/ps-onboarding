'use strict';
const assert = require('../../assert');
const common = require('../../common');

describe('[PSO-106] Leftovers na Onboarding Cup', () => {
	it('cura 1/16 da vida máxima no fim do turno, como na Gen 9', () => {
		const battle = common.mod('onboarding').createBattle([[
			{ species: 'Snorlax', item: 'leftovers', moves: ['splash'] },
		], [
			{ species: 'Snorlax', moves: ['splash'] },
		]]);
		const mon = battle.p1.active[0];
		mon.sethp(Math.floor(mon.maxhp / 2));
		const antes = mon.hp;
		battle.makeChoices();
		assert.equal(mon.hp, antes + Math.floor(mon.baseMaxhp / 16));
		battle.destroy();
	});
});
