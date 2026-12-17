// Indicador de carregamento reutilizado nas páginas e nos botões
function Carregando({ texto = 'Carregando...', compacto = false }) {
    return (
        <div className={`carregando ${compacto ? 'carregando-compacto' : ''}`} role="status" aria-live="polite">
            <div className="spinner-border text-marrom" aria-hidden="true"></div>
            <span className="carregando-texto">{texto}</span>
        </div>
    );
}

export default Carregando;
