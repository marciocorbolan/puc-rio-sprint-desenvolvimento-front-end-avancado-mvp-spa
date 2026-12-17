import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Cabecalho from './Cabecalho';
import Rodape from './Rodape';
import { useModoDados } from '../context/ModoDadosContext';

// Estrutura comum das páginas: cabeçalho, conteúdo da rota e rodapé
function Layout() {
    const { pathname } = useLocation();
    const { dadosSimulados } = useModoDados();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="d-flex flex-column min-vh-100">
            <Cabecalho />
            {dadosSimulados && (
                <div className="faixa-modo-simulado text-center small py-1">
                    Modo simulado: os dados vêm de arquivos JSON locais, sem acessar a API.
                </div>
            )}
            <main className="flex-grow-1">
                <Outlet />
            </main>
            <Rodape />
        </div>
    );
}

export default Layout;
