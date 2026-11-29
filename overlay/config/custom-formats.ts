// Formatos do curso. O Showdown junta este arquivo com config/formats.ts.
export const Formats: import('../sim/dex-formats').FormatList = [
	{
		section: "Onboarding",
	},
	{
		name: "[Gen 9] Onboarding Cup",
		desc: "Formato do curso de onboarding: Gen 9 com as regras do mod onboarding.",
		mod: 'onboarding',
		ruleset: ['Standard', 'Onboarding Cup Clause'],
	},
	{
		// Usado pelos testes: batalha sem restrições no mod onboarding.
		name: "[Onboarding] Custom Game",
		mod: 'onboarding',
		searchShow: false,
		debug: true,
		battle: { trunc: Math.trunc },
		ruleset: ['Team Preview', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100'],
	},
];
