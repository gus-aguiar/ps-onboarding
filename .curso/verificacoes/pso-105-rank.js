'use strict';
const assert = require('../../assert');

describe('[PSO-105] /rank da Onboarding Cup', () => {
	const { rankPlayers, CUP_PLAYERS } = require('../../../dist/server/chat-plugins/onboarding');
	it('mostra o melhor jogador primeiro', () => {
		const ranking = rankPlayers(CUP_PLAYERS);
		assert.equal(ranking[0].name, 'Mestre Caju');
		for (let i = 1; i < ranking.length; i++) assert(ranking[i - 1].elo >= ranking[i].elo);
	});
	it('não altera a lista original', () => {
		const copia = CUP_PLAYERS.map(p => p.name);
		rankPlayers(CUP_PLAYERS);
		assert.deepEqual(CUP_PLAYERS.map(p => p.name), copia);
	});
});
