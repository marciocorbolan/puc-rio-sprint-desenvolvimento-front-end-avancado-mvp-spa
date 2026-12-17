// Persistência da sessão (tokens JWT) no localStorage, nas mesmas chaves do projeto base
const CHAVES_SESSAO = ['access_token', 'access_expires_in', 'refresh_token', 'refresh_expires_in', 'user_id'];

export function lerSessao() {
    try {
        const accessToken = localStorage.getItem('access_token');
        if (!accessToken) return null;
        return Object.fromEntries(CHAVES_SESSAO.map((chave) => [chave, localStorage.getItem(chave)]));
    } catch {
        return null;
    }
}

export function salvarSessao(dados) {
    CHAVES_SESSAO.forEach((chave) => {
        if (dados[chave] !== undefined && dados[chave] !== null) {
            localStorage.setItem(chave, String(dados[chave]));
        }
    });
}

export function limparSessao() {
    CHAVES_SESSAO.forEach((chave) => localStorage.removeItem(chave));
}

export function obterAccessToken() {
    try {
        return localStorage.getItem('access_token');
    } catch {
        return null;
    }
}
