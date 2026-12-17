import { usarDadosSimulados } from './configuracao';
import { requisitarApi } from './clienteHttp';
import { lerJsonSimulado } from './clienteMock';

// Cada função usa a API Flask ou o JSON equivalente em public/mock, conforme o modo de dados
function buscar(caminhoApi, arquivoSimulado) {
    if (usarDadosSimulados()) {
        return lerJsonSimulado(arquivoSimulado, { autenticado: true });
    }
    return requisitarApi(caminhoApi, { autenticado: true });
}

export function buscarCampeonato() {
    return buscar('/campeonato/', 'campeonato.json');
}

export function buscarTabela() {
    return buscar('/campeonato/tabela', 'tabela.json');
}

export function buscarRodadas() {
    return buscar('/campeonato/rodadas', 'rodadas.json');
}

export function buscarRodada(numero) {
    return buscar(`/campeonato/rodadas/${numero}`, `rodadas/${numero}.json`);
}
