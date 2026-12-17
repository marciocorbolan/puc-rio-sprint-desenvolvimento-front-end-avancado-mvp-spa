import { useTituloPagina } from '../hooks/useTituloPagina';

// Cabeçalho das páginas internas, que também atualiza o título da aba
function TituloPagina({ titulo, subtitulo, children }) {
    useTituloPagina(titulo);

    return (
        <div className="titulo-pagina d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
            <div>
                <h1 className="h3 mb-1">{titulo}</h1>
                {subtitulo && <p className="text-muted mb-0">{subtitulo}</p>}
            </div>
            {children && <div className="d-flex flex-wrap gap-2">{children}</div>}
        </div>
    );
}

export default TituloPagina;
