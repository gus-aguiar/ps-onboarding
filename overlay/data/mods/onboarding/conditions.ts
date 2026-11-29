export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	brn: {
		inherit: true,
		onResidual(pokemon) {
			// Chuva apaga o fogo? Pedido antigo de um jogador, nunca validado.
			if (this.field.isWeather('raindance')) return;
			this.damage(pokemon.baseMaxhp / 16);
		},
	},
};
