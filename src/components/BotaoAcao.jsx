// Botão que mostra um spinner e fica desabilitado enquanto a ação é processada
function BotaoAcao({ carregando = false, textoCarregando = 'Aguarde...', variante = 'marrom', className = '', children, disabled, ...outros }) {
    return (
        <button className={`btn btn-${variante} ${className}`} disabled={carregando || disabled} aria-busy={carregando} {...outros}>
            {carregando ? (
                <>
                    <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                    {textoCarregando}
                </>
            ) : children}
        </button>
    );
}

export default BotaoAcao;
