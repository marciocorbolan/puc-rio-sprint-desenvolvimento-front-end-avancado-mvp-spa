import Tooltip from './Tooltip';
import { RESULTADOS_ULTIMOS_JOGOS } from '../utils/partidas';

// Pílulas V/E/D dos últimos jogos de um time
function UltimosJogos({ resultados = [] }) {
    if (!resultados.length) return <span className="text-muted small">Sem jogos</span>;

    return (
        <span className="ultimos-jogos">
            {resultados.map((resultado, indice) => {
                const info = RESULTADOS_ULTIMOS_JOGOS[resultado] || { rotulo: '-', descricao: 'Sem dado', classe: '' };
                return (
                    <Tooltip key={indice} texto={info.descricao}>
                        <span className={`resultado-pilula ${info.classe}`} tabIndex={0} aria-label={info.descricao}>
                            {info.rotulo}
                        </span>
                    </Tooltip>
                );
            })}
        </span>
    );
}

export default UltimosJogos;
