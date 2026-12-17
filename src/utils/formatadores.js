// Máscara de CPF (000.000.000-00) ou CNPJ (00.000.000/0000-00), igual à do projeto base
export function formatarCpfCnpj(valor) {
    const digitos = String(valor || '').replace(/\D/g, '').slice(0, 14);

    if (digitos.length <= 11) {
        return digitos
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }

    return digitos
        .replace(/^(\d{2})(\d)/, '$1.$2')
        .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d)/, '.$1/$2')
        .replace(/(\d{4})(\d)/, '$1-$2');
}

export function somenteDigitos(valor) {
    return String(valor || '').replace(/\D/g, '');
}

// A API-Futebol envia o fuso como "-0300"; o padrão ISO aceito por todos os navegadores é "-03:00"
export function converterData(dataIso) {
    if (!dataIso) return null;
    const data = new Date(String(dataIso).replace(/([+-]\d{2})(\d{2})$/, '$1:$2'));
    return Number.isNaN(data.getTime()) ? null : data;
}

export function formatarDataHora(dataIso) {
    const data = converterData(dataIso);
    if (!data) return '';
    return data.toLocaleString('pt-BR', {
        weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
    });
}

export function formatarData(dataIso) {
    const data = converterData(dataIso);
    return data ? data.toLocaleDateString('pt-BR') : '';
}

export function formatarSaldo(saldo) {
    return (saldo > 0) ? `+${saldo}` : String(saldo ?? 0);
}

export function capitalizar(texto) {
    const valor = String(texto || '');
    return valor.charAt(0).toUpperCase() + valor.slice(1);
}

// Remove acentos e caixa para comparar buscas ("sao" encontra "São Paulo")
export function normalizarTexto(texto) {
    return String(texto || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}
