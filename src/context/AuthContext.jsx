import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { entrar, sair } from '../services/authService';
import { limparSessao, lerSessao, salvarSessao } from '../services/sessao';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [sessao, setSessao] = useState(() => lerSessao());

    const login = useCallback(async (cpfcnpj, senha) => {
        const dados = await entrar(cpfcnpj, senha);
        salvarSessao(dados);
        setSessao(lerSessao());
        return dados;
    }, []);

    // Encerra só no navegador (ex.: token expirado ou troca do modo de dados)
    const encerrarSessao = useCallback(() => {
        limparSessao();
        setSessao(null);
    }, []);

    // Logout completo: avisa o servidor (invalida o token) e limpa o navegador
    const logout = useCallback(async () => {
        try {
            await sair();
        } catch {
            // Mesmo com falha no servidor, a sessão local é encerrada
        }
        encerrarSessao();
    }, [encerrarSessao]);

    const valor = useMemo(() => ({
        sessao,
        estaLogado: Boolean(sessao?.access_token),
        login,
        logout,
        encerrarSessao
    }), [sessao, login, logout, encerrarSessao]);

    return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const contexto = useContext(AuthContext);
    if (!contexto) {
        throw new Error('useAuth deve ser usado dentro de AuthProvider');
    }
    return contexto;
}
