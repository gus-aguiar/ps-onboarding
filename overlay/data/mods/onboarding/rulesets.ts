export const Rulesets: import('../../../sim/dex-formats').ModdedFormatDataTable = {
	onboardingcupclause: {
		effectType: 'ValidatorRule',
		name: 'Onboarding Cup Clause',
		desc: "Times podem ter no máximo 2 Pokémon do tipo Dragão.",
		onValidateTeam(team) {
			const dragons = team.filter(set => this.dex.species.get(set.species).types.includes('Dragon'));
			if (dragons.length > 3) {
				return [`Sua equipe tem ${dragons.length} Pokémon do tipo Dragão; o limite da Onboarding Cup é 2.`];
			}
		},
	},
};
