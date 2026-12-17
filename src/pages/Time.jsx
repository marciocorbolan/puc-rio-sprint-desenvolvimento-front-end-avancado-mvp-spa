import { useNavigate, useParams } from 'react-router-dom';
import CardPartida from '../components/CardPartida';
import Carregando from '../components/Carregando';
import ErroCarregamento from '../components/ErroCarregamento';
import EscudoTime from '../components/EscudoTime';
import MensagemVazia from '../components/MensagemVazia';
import TituloPagina from '../components/TituloPagina';
import Tooltip from '../components/Tooltip';
import UltimosJogos from '../components/UltimosJogos';
import { useRequisicao } from '../hooks/useRequisicao';
import { buscarCampeonato, buscarRodada, buscarTabela } from '../services/campeonatoService';
import { formatarSaldo } from '../utils/formatadores';

async function buscarDadosTime(timeId) {
    const [tabela, campeonato] = await Promise.all([buscarTabela(), buscarCampeonato()]);
    const item = (Array.isArray(tabela) ? tabela : []).find((linha) => String(linha.time.time_id) === String(timeId));
    let partida = null;
    const numeroRodada = campeonato?.rodada_atual?.rodada;
    if (item && numeroRodada) {
        try {
            const rodada = await buscarRodada(numeroRodada);
            partida = (rodada?.partidas || []).find((jogo) => (
                (String(jogo.time_mandante?.time_id) === String(timeId)) || (String(jogo.time_visitante?.time_id) === String(timeId))
            )) || null;
        } catch {
            // A partida da rodada é complementar; sem ela a página mostra só as estatísticas
        }
    }
    return { item, partida, numeroRodada, totalTimes: tabela?.length || 0 };
}

function Estatistica({ rotulo, valor, dica }) {
    return (
        <div className="col-6 col-md-3">
            <div className="estatistica text-center">
                <Tooltip texto={dica}>
                    <span className="estatistica-rotulo" tabIndex={0}>{rotulo}</span>
                </Tooltip>
                <span className="estatistica-valor">{valor}</span>
            </div>
        </div>
    );
}

function Time() {
    const { timeId } = useParams();
    const navigate = useNavigate();
    const { dados, carregando, erro, recarregar } = useRequisicao(() => buscarDadosTime(timeId), [timeId]);

    const voltar = () => {
        // Se a página foi aberta direto pelo endereço, não há histórico para voltar
        if (window.history.state?.idx > 0) {
            navigate(-1);
        } else {
            navigate('/campeonato');
        }
    };

    if (carregando) return <div className="container py-5"><Carregando texto="Carregando o time..." /></div>;
    if (erro) return <div className="container py-5"><ErroCarregamento mensagem={erro} aoTentarNovamente={recarregar} /></div>;

    if (!dados?.item) {
        return (
            <div className="container py-5">
                <TituloPagina titulo="Time não encontrado" />
                <MensagemVazia icone="🛡" titulo="Nenhum time encontrado">
                    Não há time com o código "{timeId}" na classificação.
                </MensagemVazia>
                <div className="text-center mt-3">
                    <button type="button" className="btn btn-marrom" onClick={() => navigate('/campeonato')}>Ver classificação</button>
                </div>
            </div>
        );
    }

    const { item, partida, numeroRodada, totalTimes } = dados;

    return (
        <div className="container py-4">
            <TituloPagina titulo={item.time.nome_popular} subtitulo={`${item.posicao}º de ${totalTimes} · ${item.pontos} pontos`}>
                <button type="button" className="btn btn-outline-marrom" onClick={voltar}>← Voltar</button>
            </TituloPagina>

            <div className="row g-4">
                <div className="col-12 col-lg-8">
                    <div className="card h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <EscudoTime time={item.time} tamanho={72} />
                                <div>
                                    <div className="fw-semibold">{item.time.sigla}</div>
                                    {item.faixa_classificacao?.nome && (
                                        <span className="badge" style={{ backgroundColor: item.faixa_classificacao.cor }}>
                                            {item.faixa_classificacao.nome}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="row g-3 mb-4">
                                <Estatistica rotulo="Jogos" valor={item.jogos} dica="Partidas disputadas" />
                                <Estatistica rotulo="Vitórias" valor={item.vitorias} dica="Partidas vencidas" />
                                <Estatistica rotulo="Empates" valor={item.empates} dica="Partidas empatadas" />
                                <Estatistica rotulo="Derrotas" valor={item.derrotas} dica="Partidas perdidas" />
                                <Estatistica rotulo="Gols pró" valor={item.gols_pro} dica="Gols marcados" />
                                <Estatistica rotulo="Gols contra" valor={item.gols_contra} dica="Gols sofridos" />
                                <Estatistica rotulo="Saldo" valor={formatarSaldo(item.saldo_gols)} dica="Gols pró menos gols contra" />
                                <Estatistica rotulo="Pontos" valor={item.pontos} dica="3 por vitória, 1 por empate" />
                            </div>
                            <h2 className="h6">Aproveitamento</h2>
                            <div className="progress mb-4" role="progressbar" aria-label="Aproveitamento" aria-valuenow={item.aproveitamento} aria-valuemin="0" aria-valuemax="100">
                                <div className="progress-bar bg-marrom" style={{ width: `${item.aproveitamento}%` }}>{item.aproveitamento}%</div>
                            </div>
                            <h2 className="h6">Últimos jogos</h2>
                            <UltimosJogos resultados={item.ultimos_jogos} />
                        </div>
                    </div>
                </div>
                <div className="col-12 col-lg-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h2 className="h5 mb-3">Jogo da {numeroRodada}ª rodada</h2>
                            {partida ? (
                                <div>
                                    <CardPartida partida={partida} destacarTimeId={item.time.time_id} />
                                </div>
                            ) : (
                                <MensagemVazia icone="🗓" titulo="Nenhuma partida encontrada">
                                    O time não joga na rodada atual.
                                </MensagemVazia>
                            )}
                            {numeroRodada && (
                                <button type="button" className="btn btn-outline-marrom w-100 mt-3" onClick={() => navigate(`/campeonato/rodada/${numeroRodada}`)}>
                                    Ver rodada completa
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Time;
