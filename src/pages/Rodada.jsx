import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CampoBusca from '../components/CampoBusca';
import CardPartida from '../components/CardPartida';
import Carregando from '../components/Carregando';
import ErroCarregamento from '../components/ErroCarregamento';
import MensagemVazia from '../components/MensagemVazia';
import TituloPagina from '../components/TituloPagina';
import Tooltip from '../components/Tooltip';
import { useRequisicao } from '../hooks/useRequisicao';
import { buscarRodada, buscarRodadas } from '../services/campeonatoService';
import { capitalizar, normalizarTexto } from '../utils/formatadores';
import { partidaEncerrada } from '../utils/partidas';

const FILTROS = [
    { valor: 'todas', rotulo: 'Todas' },
    { valor: 'encerradas', rotulo: 'Encerradas' },
    { valor: 'agendadas', rotulo: 'Agendadas' }
];

function Rodada() {
    const { numero } = useParams();
    const navigate = useNavigate();
    const numeroRodada = Number(numero);
    const numeroValido = Number.isInteger(numeroRodada) && (numeroRodada > 0);
    const [filtro, setFiltro] = useState('todas');
    const [busca, setBusca] = useState('');

    const lista = useRequisicao(buscarRodadas);
    const rodada = useRequisicao(
        () => (numeroValido ? buscarRodada(numeroRodada) : Promise.resolve(null)),
        [numeroRodada]
    );

    const rodadas = Array.isArray(lista.dados) ? lista.dados : [];
    const totalRodadas = rodadas.length || 38;
    const existeRodada = numeroValido && (numeroRodada <= totalRodadas);

    if (!existeRodada) {
        return (
            <div className="container py-5">
                <TituloPagina titulo="Rodada não encontrada" />
                <MensagemVazia icone="🚫" titulo={`A rodada "${numero}" não existe`}>
                    O campeonato tem {totalRodadas} rodadas. <Link to="/campeonato/rodada/1">Ir para a 1ª rodada</Link>
                </MensagemVazia>
            </div>
        );
    }

    const irPara = (destino) => {
        setBusca('');
        navigate(`/campeonato/rodada/${destino}`);
    };

    const partidas = rodada.dados?.partidas || [];
    const partidasFiltradas = partidas.filter((partida) => {
        if ((filtro === 'encerradas') && !partidaEncerrada(partida)) return false;
        if ((filtro === 'agendadas') && partidaEncerrada(partida)) return false;
        const nomes = `${partida.time_mandante?.nome_popular} ${partida.time_visitante?.nome_popular} ${partida.time_mandante?.sigla} ${partida.time_visitante?.sigla}`;
        return normalizarTexto(nomes).includes(normalizarTexto(busca));
    });

    return (
        <div className="container py-4">
            <TituloPagina
                titulo={rodada.dados?.nome || `${numeroRodada}ª Rodada`}
                subtitulo={rodada.dados?.status ? `Status: ${capitalizar(rodada.dados.status)}` : 'Partidas da rodada'}
            >
                <button type="button" className="btn btn-outline-marrom" onClick={() => navigate('/campeonato')}>
                    Voltar à classificação
                </button>
            </TituloPagina>

            <div className="card mb-4">
                <div className="card-body d-flex flex-wrap align-items-center gap-3">
                    <div className="navegacao-rodadas d-flex align-items-center gap-2">
                        <Tooltip texto="Rodada anterior">
                            <button type="button" className="btn btn-marrom" disabled={numeroRodada <= 1} onClick={() => irPara(numeroRodada - 1)} aria-label="Rodada anterior">
                                ‹
                            </button>
                        </Tooltip>
                        <select
                            className="form-select"
                            value={numeroRodada}
                            onChange={(evento) => irPara(evento.target.value)}
                            aria-label="Escolher rodada"
                        >
                            {Array.from({ length: totalRodadas }, (_, indice) => indice + 1).map((item) => (
                                <option key={item} value={item}>{item}ª rodada</option>
                            ))}
                        </select>
                        <Tooltip texto="Próxima rodada">
                            <button type="button" className="btn btn-marrom" disabled={numeroRodada >= totalRodadas} onClick={() => irPara(numeroRodada + 1)} aria-label="Próxima rodada">
                                ›
                            </button>
                        </Tooltip>
                    </div>
                    <div className="btn-group" role="group" aria-label="Filtrar partidas">
                        {FILTROS.map((item) => (
                            <button
                                key={item.valor}
                                type="button"
                                className={`btn ${filtro === item.valor ? 'btn-marrom' : 'btn-outline-marrom'}`}
                                aria-pressed={filtro === item.valor}
                                onClick={() => setFiltro(item.valor)}
                            >
                                {item.rotulo}
                            </button>
                        ))}
                    </div>
                    <div className="flex-grow-1 busca-rodada">
                        <CampoBusca valor={busca} aoAlterar={setBusca} placeholder="Buscar time na rodada..." rotulo="Buscar time na rodada" />
                    </div>
                </div>
            </div>

            {rodada.erro && <ErroCarregamento mensagem={rodada.erro} aoTentarNovamente={rodada.recarregar} />}
            {rodada.carregando && <Carregando texto={`Carregando a ${numeroRodada}ª rodada...`} />}

            {!rodada.carregando && !rodada.erro && (
                partidasFiltradas.length > 0 ? (
                    <div className="row g-3">
                        {partidasFiltradas.map((partida, indice) => (
                            <div key={partida.partida_id || indice} className="col-12 col-md-6 col-lg-4">
                                <CardPartida partida={partida} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <MensagemVazia titulo="Nenhuma partida encontrada">
                        {partidas.length ? 'Ajuste o filtro ou a busca para ver outras partidas.' : 'Esta rodada ainda não tem partidas cadastradas.'}
                    </MensagemVazia>
                )
            )}
        </div>
    );
}

export default Rodada;
