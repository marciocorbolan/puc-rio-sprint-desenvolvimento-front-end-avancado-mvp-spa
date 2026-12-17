import { useEffect } from 'react';

const ICONES = { sucesso: '✔', erro: '✖', aviso: '⚠', info: 'ℹ' };
const CLASSES = { sucesso: 'alert-success', erro: 'alert-danger', aviso: 'alert-warning', info: 'alert-info' };

// Mensagem de retorno das ações (sucesso, erro, aviso ou informação), com fechamento opcional
function AlertaFeedback({ tipo = 'info', mensagem, aoFechar, fecharEmMs, acao }) {
    useEffect(() => {
        if (!mensagem || !aoFechar || !fecharEmMs) return undefined;
        const temporizador = setTimeout(aoFechar, fecharEmMs);
        return () => clearTimeout(temporizador);
    }, [mensagem, aoFechar, fecharEmMs]);

    if (!mensagem) return null;

    return (
        <div className={`alert ${CLASSES[tipo]} alerta-feedback d-flex align-items-start gap-2`} role={tipo === 'erro' ? 'alert' : 'status'}>
            <span className="alerta-icone" aria-hidden="true">{ICONES[tipo]}</span>
            <div className="flex-grow-1">
                {mensagem}
                {acao && <div className="mt-2">{acao}</div>}
            </div>
            {aoFechar && (
                <button type="button" className="btn-close" aria-label="Fechar mensagem" onClick={aoFechar}></button>
            )}
        </div>
    );
}

export default AlertaFeedback;
