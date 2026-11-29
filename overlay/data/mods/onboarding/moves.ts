export const Moves: import('../../../sim/dex-moves').ModdedMoveDataTable = {
	onboardingpulse: {
		num: -1001,
		accuracy: 100,
		basePower: 70,
		category: "Special",
		name: "Onboarding Pulse",
		pp: 15,
		priority: 0,
		flags: { protect: 1, mirror: 1, pulse: 1, metronome: 1 },
		// 30% de chance de o usuário recuperar 1/8 da vida máxima depois de acertar.
		onAfterHit(target, source) {
			if (this.randomChance(3, 10)) {
				this.heal(source.baseMaxhp / 8, target, source);
			}
		},
		secondary: null,
		target: "normal",
		type: "Water",
		desc: "Has a 30% chance to restore 1/8 of the user's maximum HP after hitting.",
		shortDesc: "30% chance to heal user by 1/8 max HP.",
	},
};
