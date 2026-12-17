import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useModoDados } from '../context/ModoDadosContext';
import { useTituloPagina } from '../hooks/useTituloPagina';

const RECURSOS = [
    { icone: '📊', titulo: 'Classificação', texto: 'Tabela completa com faixas de Libertadores, Sul-Americana e rebaixamento.', destino: '/campeonato' },
    { icone: '🗓', titulo: 'Rodadas', texto: 'Navegue pelas 38 rodadas, filtre partidas encerradas ou agendadas e busque seu time.', destino: '/campeonato/rodada' },
    { icone: '🛡', titulo: 'Times', texto: 'Desempenho de cada clube: aproveitamento, gols e últimos resultados.', destino: '/campeonato' }
];

function Inicio() {
    useTituloPagina('Início');
    const { estaLogado } = useAuth();
    const { dadosSimulados } = useModoDados();
    const navigate = useNavigate();

    // Sem login, os atalhos levam ao login, que devolve o usuário ao destino escolhido
    const abrir = (destino) => navigate(estaLogado ? destino : '/login', {
        state: estaLogado ? undefined : { de: { pathname: destino }, mensagem: 'Entre para acessar o campeonato.' }
    });

    return (
        <>
            <section className="hero text-center text-white">
                <div className="hero-conteudo container py-5">
                    <h1 className="display-5 fw-bold">Acompanhe o Brasileirão</h1>
                    <p className="lead mb-4">Classificação, rodadas e desempenho dos times em um só lugar.</p>
                    <div className="d-flex flex-wrap justify-content-center gap-2">
                        {estaLogado ? (
                            <button type="button" className="btn btn-bege btn-lg" onClick={() => navigate('/campeonato')}>Ver o campeonato</button>
                        ) : (
                            <>
                                <button type="button" className="btn btn-bege btn-lg" onClick={() => navigate('/login')}>Entrar</button>
                                <button type="button" className="btn btn-outline-light btn-lg" onClick={() => navigate('/cadastro')}>Criar conta</button>
                            </>
                        )}
                    </div>
                </div>
            </section>

            <section className="container py-5">
                <div className="row g-4">
                    {RECURSOS.map((recurso) => (
                        <div key={recurso.titulo} className="col-12 col-md-4">
                            <button type="button" className="card card-recurso h-100 w-100 text-start" onClick={() => abrir(recurso.destino)}>
                                <div className="card-body">
                                    <div className="recurso-icone" aria-hidden="true">{recurso.icone}</div>
                                    <h2 className="h5">{recurso.titulo}</h2>
                                    <p className="text-muted mb-0">{recurso.texto}</p>
                                </div>
                            </button>
                        </div>
                    ))}
                </div>
                {dadosSimulados && !estaLogado && (
                    <p className="text-center text-muted mt-4 mb-0">
                        Modo simulado ativo: entre com o usuário de demonstração exibido na tela de login.
                    </p>
                )}
            </section>
        </>
    );
}

export default Inicio;
