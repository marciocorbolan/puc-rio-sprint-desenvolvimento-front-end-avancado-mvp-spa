import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AlertaFeedback from '../components/AlertaFeedback';
import BotaoAcao from '../components/BotaoAcao';
import CampoFormulario from '../components/CampoFormulario';
import TituloPagina from '../components/TituloPagina';
import { useAuth } from '../context/AuthContext';
import { useModoDados } from '../context/ModoDadosContext';
import { formatarCpfCnpj, somenteDigitos } from '../utils/formatadores';

const USUARIO_DEMONSTRACAO = { cpfcnpj: '12345678909', senha: '123456' };

function Login() {
    const { login, estaLogado } = useAuth();
    const { dadosSimulados } = useModoDados();
    const navigate = useNavigate();
    const location = useLocation();
    const [cpfcnpj, setCpfcnpj] = useState('');
    const [senha, setSenha] = useState('');
    const [erros, setErros] = useState({});
    const [carregando, setCarregando] = useState(false);
    const [feedback, setFeedback] = useState(() => (
        location.state?.mensagem ? { tipo: location.state.tipo || 'info', mensagem: location.state.mensagem } : null
    ));

    const validar = () => {
        const novosErros = {};
        const digitos = somenteDigitos(cpfcnpj);
        if ((digitos.length !== 11) && (digitos.length !== 14)) {
            novosErros.cpfcnpj = 'Informe um CPF (11 dígitos) ou CNPJ (14 dígitos).';
        }
        if (!senha) {
            novosErros.senha = 'Informe a senha.';
        }
        setErros(novosErros);
        return Object.keys(novosErros).length === 0;
    };

    const enviar = async (evento) => {
        evento.preventDefault();
        setFeedback(null);
        if (!validar()) return;

        setCarregando(true);
        try {
            await login(somenteDigitos(cpfcnpj), senha);
            const destino = location.state?.de?.pathname || '/campeonato';
            const busca = location.state?.de?.search || '';
            navigate(`${destino}${busca}`, { replace: true, state: { boasVindas: true } });
        } catch (erro) {
            setFeedback({ tipo: 'erro', mensagem: erro.message });
            setCarregando(false);
        }
    };

    // Quem já está logado não precisa ver o formulário
    if (estaLogado && !carregando) {
        return <Navigate to="/campeonato" replace />;
    }

    const preencherDemonstracao = () => {
        setCpfcnpj(formatarCpfCnpj(USUARIO_DEMONSTRACAO.cpfcnpj));
        setSenha(USUARIO_DEMONSTRACAO.senha);
        setErros({});
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-12 col-sm-10 col-md-7 col-lg-5">
                    <div className="card card-formulario">
                        <div className="card-body p-4">
                            <TituloPagina titulo="Entrar" subtitulo="Acesse para ver o campeonato." />
                            <AlertaFeedback {...feedback} aoFechar={() => setFeedback(null)} />

                            {dadosSimulados && (
                                <div className="alert alert-light border small">
                                    <strong>Usuário de demonstração:</strong> CPF 123.456.789-09, senha 123456.{' '}
                                    <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={preencherDemonstracao}>
                                        Preencher
                                    </button>
                                </div>
                            )}

                            <form onSubmit={enviar} noValidate>
                                <CampoFormulario
                                    id="cpfcnpj"
                                    rotulo="CPF ou CNPJ"
                                    valor={cpfcnpj}
                                    aoAlterar={(valor) => setCpfcnpj(formatarCpfCnpj(valor))}
                                    erro={erros.cpfcnpj}
                                    inputMode="numeric"
                                    autoComplete="username"
                                    placeholder="000.000.000-00"
                                    obrigatorio
                                />
                                <CampoFormulario
                                    id="senha"
                                    rotulo="Senha"
                                    tipo="password"
                                    valor={senha}
                                    aoAlterar={setSenha}
                                    erro={erros.senha}
                                    autoComplete="current-password"
                                    obrigatorio
                                />
                                <BotaoAcao type="submit" className="w-100" carregando={carregando} textoCarregando="Entrando...">
                                    Entrar
                                </BotaoAcao>
                            </form>
                            <p className="text-center small mt-3 mb-0">
                                Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
