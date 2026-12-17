import { API_URL } from './configuracao';
import { ErroApi, mensagemPorStatus } from './erroApi';
import { obterAccessToken } from './sessao';

// Requisição real à API Flask (fetch + JWT)
export async function requisitarApi(caminho, { metodo = 'GET', corpo, autenticado = false } = {}) {
    const headers = { 'Content-Type': 'application/json' };
    if (autenticado) {
        const accessToken = obterAccessToken();
        if (accessToken) {
            headers.Authorization = `Bearer ${accessToken}`;
        }
    }

    let resposta;
    try {
        resposta = await fetch(`${API_URL}${caminho}`, {
            method: metodo,
            headers,
            body: (corpo !== undefined) ? JSON.stringify(corpo) : undefined
        });
    } catch {
        throw new ErroApi('Falha ao se conectar com o servidor.', 0);
    }

    let dados = null;
    try {
        dados = await resposta.json();
    } catch {
        // Resposta sem corpo JSON
    }

    if (!resposta.ok) {
        const mensagem = dados?.message || dados?.mensagem || dados?.error || mensagemPorStatus(resposta.status);
        throw new ErroApi(mensagem, resposta.status);
    }

    return dados;
}
