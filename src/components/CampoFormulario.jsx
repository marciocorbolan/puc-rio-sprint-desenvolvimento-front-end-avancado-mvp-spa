// Campo de formulário com rótulo, dica e mensagem de validação
function CampoFormulario({ id, rotulo, tipo = 'text', valor, aoAlterar, erro, dica, obrigatorio = false, ...outros }) {
    return (
        <div className="mb-3">
            <label htmlFor={id} className="form-label">
                {rotulo} {obrigatorio && <span className="text-danger" aria-hidden="true">*</span>}
            </label>
            <input
                id={id}
                name={id}
                type={tipo}
                className={`form-control ${erro ? 'is-invalid' : ''}`}
                value={valor}
                onChange={(evento) => aoAlterar(evento.target.value)}
                required={obrigatorio}
                aria-invalid={Boolean(erro)}
                aria-describedby={erro ? `${id}-erro` : (dica ? `${id}-dica` : undefined)}
                {...outros}
            />
            {erro && <div id={`${id}-erro`} className="invalid-feedback">{erro}</div>}
            {!erro && dica && <div id={`${id}-dica`} className="form-text">{dica}</div>}
        </div>
    );
}

export default CampoFormulario;
