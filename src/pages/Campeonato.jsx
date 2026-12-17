import { useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import AlertaFeedback from '../components/AlertaFeedback';
import CampoBusca from '../components/CampoBusca';
import CardPartida from '../components/CardPartida';
import Carregando from '../components/Carregando';
import ErroCarregamento from '../components/ErroCarregamento';
import MensagemVazia from '../components/MensagemVazia';
import TabelaClassificacao from '../components/TabelaClassificacao';
import TituloPagina from '../components/TituloPagina';
import { useRequisicao } from '../hooks/useRequisicao';
import { buscarCampeonato, buscarRodada, buscarTabela } from '../services/campeonatoService';
import { capitalizar, normalizarTexto } from '../utils/formatadores';

async function buscarResumo() {
    const [campeonato, tabela] = await Promise.all([buscarCampeonato(), buscarTabela()]);
    const numeroRodada = campeonato?.rodada_atual?.rodada;
    let rodadaAtual = null;
    if (numeroRodada) {
        try {
            rodadaAtual = await buscarRodada(numeroRodada);
        } catch {
            // Sem a rodada atual, a página mostra só a classificação
        }
    }
    return { campeonato, tabela: Array.isArray(tabela) ? tabela : [], rodadaAtual };
}

function Campeonato() {
    const { dados, carregando, erro, recarregar } = useRequisicao(buscarResumo);
    const [parametros, setParametros] = useSearchParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [boasVindas, setBoasVindas] = useState(Boolean(location.state?.boasVindas));
    const busca = parametros.get('busca') || '';

    const alterarBusca = (valor) => {
        setParametros(valor ? { busca: valor } : {}, { replace: true });
    };

    const abrirTime = (item) => navigate(`/campeonato/times/${item.time.time_id}`);

    if (carregando && !dados) {
        return <div className="container py-5"><Carregando texto="Carregando o campeonato..." /></div>;
    }

    if (erro) {
        return (
            <div className="container py-5">
                <TituloPagina titulo="Campeonato" />
                <ErroCarregamento mensagem={erro} aoTentarNovamente={recarregar} />
            </div>
        );
    }

    const { campeonato, tabela, rodadaAtual } = dados;
    const tabelaFiltrada = tabela.filter((item) => (
        normalizarTexto(`${item.time.nome_popular} ${item.time.sigla}`).includes(normalizarTexto(busca))
    ));
    const numeroRodada = campeonato?.rodada_atual?.rodada;

    return (
        <div className="container py-4">
            <AlertaFeedback
                tipo="sucesso"
                mensagem={boasVindas ? 'Login realizado com sucesso. Bom jogo!' : null}
                aoFechar={() => setBoasVindas(false)}
                fecharEmMs={4000}
            />

            <TituloPagina
                titulo={campeonato?.edicao_atual?.nome || campeonato?.nome || 'Campeonato'}
                subtitulo={[campeonato?.fase_atual?.nome, numeroRodada && `Rodada atual: ${numeroRodada}ª`, campeonato?.status && `Status: ${capitalizar(campeonato.status)}`].filter(Boolean).join(' · ')}
            >
                {campeonato?.logo && <img src={campeonato.logo} alt="" className="logo-campeonato" />}
            </TituloPagina>

            <div className="row g-4">
                <section className="col-12 col-xl-8">
                    <div className="card">
                        <div className="card-body">
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                                <h2 className="h5 mb-0">Classificação</h2>
                                <div className="busca-tabela">
                                    <CampoBusca valor={busca} aoAlterar={alterarBusca} placeholder="Buscar time..." rotulo="Buscar time na classificação" />
                                </div>
                            </div>
                            {tabelaFiltrada.length > 0 ? (
                                <TabelaClassificacao itens={tabelaFiltrada} aoSelecionarTime={abrirTime} />
                            ) : (
                                <MensagemVazia titulo="Nenhum time encontrado">
                                    {busca ? `Nenhum time corresponde a "${busca}".` : 'A classificação ainda não está disponível.'}
                                </MensagemVazia>
                            )}
                        </div>
                    </div>
                </section>

                <aside className="col-12 col-xl-4">
                    <div className="card">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h2 className="h5 mb-0">{rodadaAtual?.nome || 'Rodada atual'}</h2>
                                {numeroRodada && (
                                    <button type="button" className="btn btn-sm btn-outline-marrom" onClick={() => navigate(`/campeonato/rodada/${numeroRodada}`)}>
                                        Ver rodada
                                    </button>
                                )}
                            </div>
                            {rodadaAtual?.partidas?.length ? (
                                <div className="d-grid gap-3">
                                    {rodadaAtual.partidas.slice(0, 4).map((partida, indice) => (
                                        <CardPartida key={partida.partida_id || indice} partida={partida} />
                                    ))}
                                    {rodadaAtual.partidas.length > 4 && (
                                        <p className="text-muted small text-center mb-0">
                                            + {rodadaAtual.partidas.length - 4} partidas na rodada completa
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <MensagemVazia icone="🗓" titulo="Nenhuma partida encontrada">
                                    As partidas da rodada atual não estão disponíveis.
                                </MensagemVazia>
                            )}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default Campeonato;
