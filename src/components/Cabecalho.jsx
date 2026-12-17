import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ModalConfirmacao from './ModalConfirmacao';

// Barra de navegação com menu recolhível no celular e confirmação de saída
function Cabecalho() {
    const { estaLogado, logout } = useAuth();
    const [menuAberto, setMenuAberto] = useState(false);
    const [confirmandoSaida, setConfirmandoSaida] = useState(false);
    const [saindo, setSaindo] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // Fecha o menu do celular sempre que a rota muda
    useEffect(() => {
        setMenuAberto(false);
    }, [location.pathname]);

    const sair = async () => {
        setConfirmandoSaida(false);
        setSaindo(true);
        await logout();
        setSaindo(false);
        navigate('/login', { state: { mensagem: 'Você saiu da sua conta.', tipo: 'sucesso' } });
    };

    const classeLink = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;

    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark navbar-marrom">
                <div className="container">
                    <Link className="navbar-brand fw-bold" to="/">⚽ E-Futebol</Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        aria-controls="menu-principal"
                        aria-expanded={menuAberto}
                        aria-label="Abrir menu"
                        onClick={() => setMenuAberto((aberto) => !aberto)}
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div id="menu-principal" className={`collapse navbar-collapse ${menuAberto ? 'show' : ''}`}>
                        <ul className="navbar-nav me-auto">
                            <li className="nav-item"><NavLink className={classeLink} to="/" end>Início</NavLink></li>
                            {estaLogado && (
                                <>
                                    <li className="nav-item"><NavLink className={classeLink} to="/campeonato" end>Campeonato</NavLink></li>
                                    <li className="nav-item"><NavLink className={classeLink} to="/campeonato/rodada">Rodadas</NavLink></li>
                                    <li className="nav-item"><NavLink className={classeLink} to="/meu-cadastro">Meu cadastro</NavLink></li>
                                </>
                            )}
                        </ul>
                        <ul className="navbar-nav">
                            {estaLogado ? (
                                <li className="nav-item">
                                    <button type="button" className="btn btn-outline-light btn-sm my-2 my-lg-0" disabled={saindo} onClick={() => setConfirmandoSaida(true)}>
                                        {saindo ? 'Saindo...' : 'Sair'}
                                    </button>
                                </li>
                            ) : (
                                <>
                                    <li className="nav-item"><NavLink className={classeLink} to="/login">Entrar</NavLink></li>
                                    <li className="nav-item"><NavLink className={classeLink} to="/cadastro">Cadastrar</NavLink></li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>
            <ModalConfirmacao
                aberto={confirmandoSaida}
                titulo="Sair da conta?"
                mensagem="Você precisará entrar novamente para ver o campeonato."
                textoConfirmar="Sair"
                aoConfirmar={sair}
                aoCancelar={() => setConfirmandoSaida(false)}
            />
        </header>
    );
}

export default Cabecalho;
