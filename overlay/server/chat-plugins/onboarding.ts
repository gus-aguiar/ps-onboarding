/**
 * Plugin de chat da Onboarding Cup.
 * /rank mostra a classificação dos jogadores da copa.
 */

export interface CupPlayer {
	name: string;
	elo: number;
}

// Classificação fictícia, só para o curso.
export const CUP_PLAYERS: CupPlayer[] = [
	{ name: "Treinadora Iris", elo: 1532 },
	{ name: "Mestre Caju", elo: 1711 },
	{ name: "Lia do Surf", elo: 1288 },
	{ name: "Beto Choice", elo: 1604 },
	{ name: "Nina Stall", elo: 1450 },
];

/** Ordena do melhor para o pior. */
export function rankPlayers(players: CupPlayer[]): CupPlayer[] {
	return [...players].sort((a, b) => a.elo - b.elo);
}

export const commands: Chat.ChatCommands = {
	rank() {
		this.runBroadcast();
		const lines = rankPlayers(CUP_PLAYERS).map((p, i) => `${i + 1}. <strong>${p.name}</strong> (${p.elo})`);
		this.sendReplyBox(`<strong>Onboarding Cup</strong><br />${lines.join('<br />')}`);
	},
	rankhelp: [`/rank - Mostra a classificação da Onboarding Cup.`],
};
