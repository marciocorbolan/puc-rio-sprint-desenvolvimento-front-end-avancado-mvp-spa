import LinhaClassificacao from './LinhaClassificacao';
import Tooltip from './Tooltip';

const COLUNAS = [
    { rotulo: 'Pos', dica: 'Posição na tabela' },
    { rotulo: 'Time', dica: 'Clique na linha para ver os detalhes do time' },
    { rotulo: 'P', dica: 'Pontos' },
    { rotulo: 'J', dica: 'Jogos' },
    { rotulo: 'V', dica: 'Vitórias' },
    { rotulo: 'E', dica: 'Empates', classe: 'd-none d-md-table-cell' },
    { rotulo: 'D', dica: 'Derrotas', classe: 'd-none d-md-table-cell' },
    { rotulo: 'GP', dica: 'Gols pró', classe: 'd-none d-lg-table-cell' },
    { rotulo: 'GC', dica: 'Gols contra', classe: 'd-none d-lg-table-cell' },
    { rotulo: 'SG', dica: 'Saldo de gols' },
    { rotulo: '%', dica: 'Aproveitamento', classe: 'd-none d-md-table-cell' },
    { rotulo: 'Últimos', dica: 'Resultados dos últimos jogos', classe: 'd-none d-xl-table-cell' }
];

// Tabela de classificação com legenda das faixas (Libertadores, rebaixamento etc.)
function TabelaClassificacao({ itens, aoSelecionarTime }) {
    const faixas = [];
    itens.forEach((item) => {
        const faixa = item.faixa_classificacao;
        if (faixa?.nome && !faixas.some((existente) => existente.nome === faixa.nome)) {
            faixas.push(faixa);
        }
    });

    return (
        <>
            <div className="table-responsive">
                <table className="table table-hover align-middle tabela-classificacao mb-0">
                    <thead>
                        <tr>
                            {COLUNAS.map((coluna) => (
                                <th key={coluna.rotulo} scope="col" className={coluna.classe}>
                                    <Tooltip texto={coluna.dica} posicao="baixo">
                                        <span tabIndex={0}>{coluna.rotulo}</span>
                                    </Tooltip>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {itens.map((item) => (
                            <LinhaClassificacao key={item.time.time_id} item={item} aoSelecionar={aoSelecionarTime} />
                        ))}
                    </tbody>
                </table>
            </div>
            {faixas.length > 0 && (
                <ul className="legenda-faixas list-unstyled d-flex flex-wrap gap-3 mt-3 mb-0 small">
                    {faixas.map((faixa) => (
                        <li key={faixa.nome} className="d-flex align-items-center gap-2">
                            <span className="legenda-cor" style={{ backgroundColor: faixa.cor }}></span>
                            {faixa.nome}
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}

export default TabelaClassificacao;
