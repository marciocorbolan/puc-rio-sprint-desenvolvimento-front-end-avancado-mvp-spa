// Mensagem condicional para listas sem resultado
function MensagemVazia({ icone = '🔎', titulo = 'Nenhum item encontrado', children }) {
    return (
        <div className="mensagem-vazia text-center" role="status">
            <div className="mensagem-vazia-icone" aria-hidden="true">{icone}</div>
            <p className="fw-semibold mb-1">{titulo}</p>
            {children && <div className="text-muted small">{children}</div>}
        </div>
    );
}

export default MensagemVazia;
