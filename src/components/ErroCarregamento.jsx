import AlertaFeedback from './AlertaFeedback';

// Erro de carregamento com botão para tentar de novo
function ErroCarregamento({ mensagem, aoTentarNovamente }) {
    return (
        <AlertaFeedback
            tipo="erro"
            mensagem={mensagem}
            acao={aoTentarNovamente && (
                <button type="button" className="btn btn-sm btn-outline-danger" onClick={aoTentarNovamente}>
                    Tentar novamente
                </button>
            )}
        />
    );
}

export default ErroCarregamento;
