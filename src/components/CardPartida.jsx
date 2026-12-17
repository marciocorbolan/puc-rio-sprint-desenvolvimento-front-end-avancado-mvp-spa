import EscudoTime from './EscudoTime';
import Tooltip from './Tooltip';
import { formatarDataHora } from '../utils/formatadores';
import { partidaEmAndamento, partidaEncerrada, textoPlacar, textoStatusPartida } from '../utils/partidas';

// Cartão de uma partida (mandante x visitante), usado na rodada e no resumo do campeonato
function CardPartida({ partida, destacarTimeId }) {
    const encerrada = partidaEncerrada(partida);
    const classeStatus = partidaEmAndamento(partida) ? 'bg-danger' : (encerrada ? 'bg-success' : 'bg-secondary');
    const destaque = (timeId) => (destacarTimeId && (String(timeId) === String(destacarTimeId)) ? 'time-destacado' : '');

    return (
        <article className="card card-partida h-100">
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3 small">
                    <span className="text-muted">{formatarDataHora(partida.data_realizacao_iso) || 'Data a definir'}</span>
                    <span className={`badge ${classeStatus}`}>{textoStatusPartida(partida)}</span>
                </div>
                <div className="partida-confronto">
                    <div className={`partida-time ${destaque(partida.time_mandante?.time_id)}`}>
                        <EscudoTime time={partida.time_mandante} tamanho={40} />
                        <span>{partida.time_mandante?.nome_popular}</span>
                    </div>
                    <div className="partida-placar" aria-label={encerrada ? `Placar ${textoPlacar(partida)}` : 'Partida ainda não realizada'}>
                        {textoPlacar(partida)}
                    </div>
                    <div className={`partida-time ${destaque(partida.time_visitante?.time_id)}`}>
                        <EscudoTime time={partida.time_visitante} tamanho={40} />
                        <span>{partida.time_visitante?.nome_popular}</span>
                    </div>
                </div>
                {partida.estadio?.nome_popular && (
                    <div className="text-center small text-muted mt-3">
                        <Tooltip texto="Estádio da partida">
                            <span tabIndex={0}>🏟 {partida.estadio.nome_popular}</span>
                        </Tooltip>
                    </div>
                )}
            </div>
        </article>
    );
}

export default CardPartida;
