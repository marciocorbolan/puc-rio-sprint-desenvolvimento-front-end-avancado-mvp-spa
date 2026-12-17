import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { obterModoDados, salvarModoDados } from '../services/configuracao';

const ModoDadosContext = createContext(null);

export function ModoDadosProvider({ children }) {
    const [modoDados, setModoDados] = useState(() => obterModoDados());

    const alterarModoDados = useCallback((novoModo) => {
        salvarModoDados(novoModo);
        setModoDados(novoModo);
    }, []);

    const valor = useMemo(() => ({
        modoDados,
        dadosSimulados: modoDados === 'mock',
        alterarModoDados
    }), [modoDados, alterarModoDados]);

    return <ModoDadosContext.Provider value={valor}>{children}</ModoDadosContext.Provider>;
}

export function useModoDados() {
    const contexto = useContext(ModoDadosContext);
    if (!contexto) {
        throw new Error('useModoDados deve ser usado dentro de ModoDadosProvider');
    }
    return contexto;
}
