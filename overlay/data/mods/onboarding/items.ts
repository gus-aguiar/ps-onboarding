export const Items: import('../../../sim/dex-items').ModdedItemDataTable = {
	choicescarf: {
		inherit: true,
		// Na Onboarding Cup o Scarf funciona igual à Gen 9, mas não acumula com Dynamax.
		onModifySpe(spe, pokemon) {
			if (!pokemon.volatiles['dynamax']) return;
			return this.chainModify(1.5);
		},
	},
	leftovers: {
		inherit: true,
		// Ajuste de balanceamento pedido pelo time de formatos: cura no fim do turno.
		onResidual(pokemon) {
			this.heal(pokemon.baseMaxhp / 8);
		},
	},
};
