import { ErroApi } from './erroApi';
import { obterAccessToken } from './sessao';

// Simula o tempo de resposta de um servidor
export function aguardarLatencia(minimoMs = 300, maximoMs = 900) {
    const tempo = minimoMs + Math.random() * (maximoMs - minimoMs);
    return new Promise((resolve) => setTimeout(resolve, tempo));
}

// Lê um JSON de public/mock no lugar de chamar a API
export async function lerJsonSimulado(caminho, { autenticado = false } = {}) {
    await aguardarLatencia();

    if (autenticado && !obterAccessToken()) {
        throw new ErroApi('Token ausente ou inválido.', 401);
    }

    let resposta;
    try {
        resposta = await fetch(`/mock/${caminho}`);
    } catch {
        throw new ErroApi('Falha ao ler os dados simulados.', 0);
    }

    const tipo = resposta.headers.get('content-type') || '';
    if (!resposta.ok || !tipo.includes('json')) {
        throw new ErroApi('Registro não encontrado.', 404);
    }

    return resposta.json();
}
