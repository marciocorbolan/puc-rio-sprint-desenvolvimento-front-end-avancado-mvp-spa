// Erro padronizado das requisições (API real ou simulada)
export class ErroApi extends Error {
    constructor(mensagem, status = 0) {
        super(mensagem);
        this.name = 'ErroApi';
        this.status = status;
    }
}

export function mensagemPorStatus(status) {
    if (status === 401) return 'Sessão inválida ou expirada. Entre novamente.';
    if (status === 403) return 'Você não tem permissão para acessar este recurso.';
    if (status === 404) return 'Registro não encontrado.';
    if (status === 429) return 'Muitas requisições. Aguarde alguns instantes.';
    if (status >= 500) return 'O servidor não conseguiu processar a requisição.';
    return 'Erro ao processar a requisição.';
}
