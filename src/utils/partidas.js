// Regras de exibição das partidas, aceitando o formato da API-Futebol e o dos JSONs simulados
export function partidaEncerrada(partida) {
    if (partida.status) return partida.status === 'finalizado';
    return Boolean(partida.placar);
}

export function partidaEmAndamento(partida) {
    return partida.status === 'andamento';
}

export function textoStatusPartida(partida) {
    if (partidaEmAndamento(partida)) return 'Ao vivo';
    return partidaEncerrada(partida) ? 'Encerrada' : 'Agendada';
}

export function textoPlacar(partida) {
    const { placar_mandante: golsMandante, placar_visitante: golsVisitante } = partida;
    if ((golsMandante !== null) && (golsMandante !== undefined) && (golsVisitante !== null) && (golsVisitante !== undefined)) {
        return `${golsMandante} x ${golsVisitante}`;
    }

    // Formato "FLA 2x1 PAL": mantém só o placar
    const placar = String(partida.placar || '').match(/(\d+)\s*x\s*(\d+)/i);
    return placar ? `${placar[1]} x ${placar[2]}` : 'vs';
}

export const RESULTADOS_ULTIMOS_JOGOS = {
    v: { rotulo: 'V', descricao: 'Vitória', classe: 'resultado-vitoria' },
    e: { rotulo: 'E', descricao: 'Empate', classe: 'resultado-empate' },
    d: { rotulo: 'D', descricao: 'Derrota', classe: 'resultado-derrota' }
};
