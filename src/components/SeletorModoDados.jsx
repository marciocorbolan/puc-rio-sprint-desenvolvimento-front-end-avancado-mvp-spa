import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useModoDados } from '../context/ModoDadosContext';
import ModalConfirmacao from './ModalConfirmacao';
import Tooltip from './Tooltip';

const DESCRICOES = {
    api: 'Lê os dados da API Flask do MVP de back-end',
    mock: 'Lê os dados simulados dos arquivos JSON em /mock'
};

// Alterna entre a API real e os dados simulados. A sessão de um modo não vale no outro, então é encerrada.
function SeletorModoDados() {
    const { modoDados, alterarModoDados } = useModoDados();
    const { estaLogado, encerrarSessao } = useAuth();
    const [modoPendente, setModoPendente] = useState(null);
    const navigate = useNavigate();

    const aplicar = (novoModo) => {
        if (estaLogado) encerrarSessao();
        alterarModoDados(novoModo);
        setModoPendente(null);
        if (estaLogado) {
            navigate('/login', { state: { mensagem: `Modo de dados alterado para "${novoModo === 'mock' ? 'Simulado' : 'API'}". Entre novamente.` } });
        }
    };

    const selecionar = (novoModo) => {
        if (novoModo === modoDados) return;
        if (estaLogado) {
            setModoPendente(novoModo);
            return;
        }
        aplicar(novoModo);
    };

    return (
        <div className="seletor-modo d-flex align-items-center gap-2">
            <span className="small">Dados:</span>
            <div className="btn-group btn-group-sm" role="group" aria-label="Origem dos dados">
                {['api', 'mock'].map((modo) => (
                    <Tooltip key={modo} texto={DESCRICOES[modo]}>
                        <button
                            type="button"
                            className={`btn ${modoDados === modo ? 'btn-light' : 'btn-outline-light'}`}
                            aria-pressed={modoDados === modo}
                            onClick={() => selecionar(modo)}
                        >
                            {modo === 'api' ? 'API' : 'Simulado'}
                        </button>
                    </Tooltip>
                ))}
            </div>
            <ModalConfirmacao
                aberto={Boolean(modoPendente)}
                titulo="Trocar a origem dos dados?"
                mensagem="A sessão atual será encerrada e será preciso entrar novamente com um usuário do outro modo."
                textoConfirmar="Trocar e sair"
                aoConfirmar={() => aplicar(modoPendente)}
                aoCancelar={() => setModoPendente(null)}
            />
        </div>
    );
}

export default SeletorModoDados;
