import { useLocation, useNavigate } from 'react-router-dom';
import { useTituloPagina } from '../hooks/useTituloPagina';

// Rota 404: qualquer endereço que não corresponda a uma página
function NaoEncontrada() {
    useTituloPagina('Página não encontrada');
    const { pathname } = useLocation();
    const navigate = useNavigate();

    return (
        <div className="container py-5 text-center pagina-404">
            <div className="codigo-404" aria-hidden="true">4⚽4</div>
            <h1 className="h3">Página não encontrada</h1>
            <p className="text-muted">
                O endereço <code>{pathname}</code> não existe. Parece que a bola foi para fora!
            </p>
            <div className="d-flex justify-content-center gap-2">
                <button type="button" className="btn btn-outline-marrom" onClick={() => navigate(-1)}>Voltar</button>
                <button type="button" className="btn btn-marrom" onClick={() => navigate('/')}>Ir para o início</button>
            </div>
        </div>
    );
}

export default NaoEncontrada;
