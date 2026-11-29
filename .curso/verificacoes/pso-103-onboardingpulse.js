'use strict';
const assert = require('../../assert');
const common = require('../../common');

describe('[PSO-103] Onboarding Pulse', () => {
	it('quando cura, cura quem usou o golpe, nunca o alvo', () => {
		let curasNoUsuario = 0;
		for (let i = 1; i <= 40; i++) {
			const battle = common.mod('onboarding').createBattle({ seed: [i, i * 7, i * 13, i * 31] }, [[
				{ species: 'Blastoise', moves: ['onboardingpulse'] },
			], [
				{ species: 'Blissey', moves: ['splash'] },
			]]);
			const usuario = battle.p1.active[0];
			usuario.sethp(Math.floor(usuario.maxhp / 2));
			const antes = usuario.hp;
			battle.makeChoices();
			const log = battle.log.join('\n');
			assert.false(/\|-heal\|p2a/.test(log), `seed ${i}: o alvo foi curado`);
			if (usuario.hp > antes) curasNoUsuario++;
			battle.destroy();
		}
		assert(curasNoUsuario > 0, 'em 40 batalhas o usuário nunca se curou');
	});
});
