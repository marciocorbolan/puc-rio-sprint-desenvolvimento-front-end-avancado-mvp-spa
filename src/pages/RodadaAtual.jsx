import { Navigate } from 'react-router-dom';
import Carregando from '../components/Carregando';
import ErroCarregamento from '../components/ErroCarregamento';
import { useRequisicao } from '../hooks/useRequisicao';
import { buscarCampeonato } from '../services/campeonatoService';

// Atalho do menu "Rodadas": descobre a rodada atual e redireciona para ela
function RodadaAtual() {
    const { dados, carregando, erro, recarregar } = useRequisicao(buscarCampeonato);

    if (erro) {
        return <div className="container py-5"><ErroCarregamento mensagem={erro} aoTentarNovamente={recarregar} /></div>;
    }
    if (carregando || !dados) {
        return <div className="container py-5"><Carregando texto="Buscando a rodada atual..." /></div>;
    }

    return <Navigate to={`/campeonato/rodada/${dados.rodada_atual?.rodada || 1}`} replace />;
}

export default RodadaAtual;
