import EscudoTime from './EscudoTime';
import Tooltip from './Tooltip';
import UltimosJogos from './UltimosJogos';
import { formatarSaldo } from '../utils/formatadores';

// Uma linha da tabela de classificação; o clique leva à página do time
function LinhaClassificacao({ item, aoSelecionar }) {
    const variacao = item.variacao_posicao || 0;
    const corFaixa = item.faixa_classificacao?.cor;

    const aoTeclar = (evento) => {
        if ((evento.key === 'Enter') || (evento.key === ' ')) {
            evento.preventDefault();
            aoSelecionar(item);
        }
    };

    return (
        <tr className="linha-classificacao" tabIndex={0} onClick={() => aoSelecionar(item)} onKeyDown={aoTeclar}>
            <td className="posicao-celula">
                <span className="barra-faixa" style={{ backgroundColor: corFaixa || 'transparent' }}></span>
                <strong>{item.posicao}º</strong>
                {variacao !== 0 && (
                    <Tooltip texto={`${variacao > 0 ? 'Subiu' : 'Caiu'} ${Math.abs(variacao)} posição(ões)`}>
                        <span className={`variacao ${variacao > 0 ? 'variacao-sobe' : 'variacao-desce'}`}>
                            {variacao > 0 ? '▲' : '▼'}
                        </span>
                    </Tooltip>
                )}
            </td>
            <td>
                <div className="d-flex align-items-center gap-2">
                    <EscudoTime time={item.time} tamanho={26} />
                    <span className="d-none d-sm-inline">{item.time.nome_popular}</span>
                    <span className="d-sm-none fw-semibold">{item.time.sigla}</span>
                </div>
            </td>
            <td className="fw-bold">{item.pontos}</td>
            <td>{item.jogos}</td>
            <td>{item.vitorias}</td>
            <td className="d-none d-md-table-cell">{item.empates}</td>
            <td className="d-none d-md-table-cell">{item.derrotas}</td>
            <td className="d-none d-lg-table-cell">{item.gols_pro}</td>
            <td className="d-none d-lg-table-cell">{item.gols_contra}</td>
            <td>{formatarSaldo(item.saldo_gols)}</td>
            <td className="d-none d-md-table-cell">{item.aproveitamento}%</td>
            <td className="d-none d-xl-table-cell"><UltimosJogos resultados={item.ultimos_jogos} /></td>
        </tr>
    );
}

export default LinhaClassificacao;
