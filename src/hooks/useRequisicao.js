import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useModoDados } from '../context/ModoDadosContext';

// Executa uma busca assíncrona e controla os estados de carregamento, dados e erro.
// Em 401 encerra a sessão e leva ao login, voltando depois para a página atual.
export function useRequisicao(funcaoBusca, dependencias = []) {
    const [estado, setEstado] = useState({ dados: null, carregando: true, erro: null });
    const [versao, setVersao] = useState(0);
    const { encerrarSessao } = useAuth();
    const { modoDados } = useModoDados();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        let ativo = true;
        setEstado((anterior) => ({ ...anterior, carregando: true, erro: null }));

        funcaoBusca()
            .then((dados) => {
                if (ativo) setEstado({ dados, carregando: false, erro: null });
            })
            .catch((erro) => {
                if (!ativo) return;
                if (erro.status === 401) {
                    encerrarSessao();
                    navigate('/login', {
                        replace: true,
                        state: { de: location, mensagem: 'Sua sessão expirou. Entre novamente.' }
                    });
                    return;
                }
                setEstado({ dados: null, carregando: false, erro: erro.message || 'Erro ao carregar dados.' });
            });

        return () => {
            ativo = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [...dependencias, versao, modoDados]);

    const recarregar = useCallback(() => setVersao((valor) => valor + 1), []);

    return { ...estado, recarregar };
}
