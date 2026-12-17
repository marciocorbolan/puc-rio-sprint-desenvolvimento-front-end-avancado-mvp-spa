import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Janela de confirmação para ações que encerram algo (sair, descartar alterações, trocar o modo de dados)
function ModalConfirmacao({ aberto, titulo, mensagem, textoConfirmar = 'Confirmar', textoCancelar = 'Cancelar', aoConfirmar, aoCancelar, variante = 'marrom' }) {
    const botaoCancelarRef = useRef(null);

    useEffect(() => {
        if (!aberto) return undefined;
        botaoCancelarRef.current?.focus();
        const aoTeclar = (evento) => {
            if (evento.key === 'Escape') aoCancelar();
        };
        document.addEventListener('keydown', aoTeclar);
        document.body.classList.add('modal-aberto');
        return () => {
            document.removeEventListener('keydown', aoTeclar);
            document.body.classList.remove('modal-aberto');
        };
    }, [aberto, aoCancelar]);

    if (!aberto) return null;

    return createPortal(
        <div className="modal-fundo" onClick={aoCancelar}>
            <div className="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" onClick={(evento) => evento.stopPropagation()}>
                <h2 id="modal-titulo" className="h5 mb-3">{titulo}</h2>
                <p className="mb-4">{mensagem}</p>
                <div className="d-flex justify-content-end gap-2">
                    <button type="button" ref={botaoCancelarRef} className="btn btn-outline-secondary" onClick={aoCancelar}>
                        {textoCancelar}
                    </button>
                    <button type="button" className={`btn btn-${variante}`} onClick={aoConfirmar}>
                        {textoConfirmar}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
}

export default ModalConfirmacao;
