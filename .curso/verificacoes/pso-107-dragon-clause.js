'use strict';
const assert = require('../../assert');

const ABILITY = { Dragonite: 'Inner Focus', Garchomp: 'Rough Skin', Haxorus: 'Rivalry', Snorlax: 'Thick Fat' };
const set = (species, move) => ({ species, ability: ABILITY[species], moves: [move], evs: { hp: 1 } });

describe('[PSO-107] Onboarding Cup Clause', () => {
	it('aceita time com 2 Dragões', () => {
		const team = [set('Dragonite', 'dragonclaw'), set('Garchomp', 'dragonclaw'), set('Snorlax', 'bodyslam')];
		assert.legalTeam(team, 'gen9onboardingcup');
	});
	it('recusa time com 3 Dragões', () => {
		const team = [set('Dragonite', 'dragonclaw'), set('Garchomp', 'dragonclaw'), set('Haxorus', 'dragonclaw')];
		assert.false.legalTeam(team, 'gen9onboardingcup');
	});
});
