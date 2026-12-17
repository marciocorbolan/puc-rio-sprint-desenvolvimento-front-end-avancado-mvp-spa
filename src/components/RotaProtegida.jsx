import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Bloqueia as páginas que exigem login e guarda o destino para voltar depois de entrar
function RotaProtegida() {
    const { estaLogado } = useAuth();
    const location = useLocation();

    if (!estaLogado) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ de: location, mensagem: 'Faça login para acessar esta página.' }}
            />
        );
    }

    return <Outlet />;
}

export default RotaProtegida;
