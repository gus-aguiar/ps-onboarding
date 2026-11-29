'use strict';
const assert = require('../../assert');
const common = require('../../common');

describe('[PSO-102] Tabela de tipos da Onboarding Cup', () => {
	const dex = common.mod('onboarding').dex;
	it('Fogo é super efetivo contra Aço', () => {
		assert.equal(dex.getEffectiveness('Fire', 'Steel'), 1);
	});
	it('o resto da linha do Aço continua igual à Gen 9', () => {
		const gen9 = common.gen(9).dex;
		for (const type of ['Fighting', 'Ground', 'Water', 'Electric', 'Ice', 'Dragon', 'Fairy']) {
			assert.equal(dex.getEffectiveness(type, 'Steel'), gen9.getEffectiveness(type, 'Steel'), type);
		}
	});
});
