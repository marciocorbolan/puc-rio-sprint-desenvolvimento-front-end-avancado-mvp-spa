// Campo de busca com botão para limpar, usado na tabela e na rodada
function CampoBusca({ valor, aoAlterar, placeholder = 'Buscar...', rotulo = 'Buscar' }) {
    return (
        <div className="campo-busca input-group">
            <span className="input-group-text" aria-hidden="true">🔍</span>
            <input
                type="search"
                className="form-control"
                value={valor}
                placeholder={placeholder}
                aria-label={rotulo}
                onChange={(evento) => aoAlterar(evento.target.value)}
            />
            {valor && (
                <button type="button" className="btn btn-outline-secondary" onClick={() => aoAlterar('')} title="Limpar busca">
                    Limpar
                </button>
            )}
        </div>
    );
}

export default CampoBusca;
