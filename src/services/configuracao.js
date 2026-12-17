// Configuração da origem dos dados: "api" (API Flask) ou "mock" (JSONs em public/mock)
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
export const MODO_DADOS_PADRAO = (import.meta.env.VITE_MODO_DADOS === 'api') ? 'api' : 'mock';

const CHAVE_MODO_DADOS = 'modo_dados';

export function obterModoDados() {
    try {
        const modo = localStorage.getItem(CHAVE_MODO_DADOS);
        return ((modo === 'api') || (modo === 'mock')) ? modo : MODO_DADOS_PADRAO;
    } catch {
        return MODO_DADOS_PADRAO;
    }
}

export function salvarModoDados(modo) {
    try {
        localStorage.setItem(CHAVE_MODO_DADOS, modo);
    } catch {
        // Sem localStorage o modo volta ao padrão no próximo carregamento
    }
}

export function usarDadosSimulados() {
    return obterModoDados() === 'mock';
}
