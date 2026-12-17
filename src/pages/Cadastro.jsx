import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AlertaFeedback from '../components/AlertaFeedback';
import BotaoAcao from '../components/BotaoAcao';
import CampoFormulario from '../components/CampoFormulario';
import TituloPagina from '../components/TituloPagina';
import { cadastrar } from '../services/authService';
import { formatarCpfCnpj, somenteDigitos } from '../utils/formatadores';

const FORMULARIO_VAZIO = { nome: '', email: '', cpfcnpj: '', senha: '', confirmacao: '' };

function Cadastro() {
    const navigate = useNavigate();
    const [formulario, setFormulario] = useState(FORMULARIO_VAZIO);
    const [erros, setErros] = useState({});
    const [carregando, setCarregando] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const alterar = (campo) => (valor) => {
        setFormulario((atual) => ({ ...atual, [campo]: campo === 'cpfcnpj' ? formatarCpfCnpj(valor) : valor }));
        setErros((atuais) => ({ ...atuais, [campo]: undefined }));
    };

    const validar = () => {
        const novosErros = {};
        const digitos = somenteDigitos(formulario.cpfcnpj);
        if (formulario.nome.trim().length < 3) novosErros.nome = 'Informe o nome (mínimo de 3 letras).';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.email)) novosErros.email = 'Informe um e-mail válido.';
        if ((digitos.length !== 11) && (digitos.length !== 14)) novosErros.cpfcnpj = 'Informe um CPF (11 dígitos) ou CNPJ (14 dígitos).';
        if (formulario.senha.length < 6) novosErros.senha = 'A senha deve ter pelo menos 6 caracteres.';
        if (formulario.confirmacao !== formulario.senha) novosErros.confirmacao = 'As senhas não conferem.';
        setErros(novosErros);
        return Object.keys(novosErros).length === 0;
    };

    const enviar = async (evento) => {
        evento.preventDefault();
        setFeedback(null);
        if (!validar()) return;

        setCarregando(true);
        try {
            await cadastrar({
                nome: formulario.nome.trim(),
                email: formulario.email.trim(),
                cpfcnpj: somenteDigitos(formulario.cpfcnpj),
                senha: formulario.senha
            });
            navigate('/login', { state: { tipo: 'sucesso', mensagem: 'Cadastro realizado com sucesso! Agora é só entrar.' } });
        } catch (erro) {
            setFeedback({ tipo: 'erro', mensagem: erro.message });
            setCarregando(false);
        }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-9 col-lg-6">
                    <div className="card card-formulario">
                        <div className="card-body p-4">
                            <TituloPagina titulo="Criar conta" subtitulo="Cadastre-se para acompanhar o campeonato." />
                            <AlertaFeedback {...feedback} aoFechar={() => setFeedback(null)} />
                            <form onSubmit={enviar} noValidate>
                                <CampoFormulario id="nome" rotulo="Nome" valor={formulario.nome} aoAlterar={alterar('nome')} erro={erros.nome} autoComplete="name" obrigatorio />
                                <CampoFormulario id="email" rotulo="E-mail" tipo="email" valor={formulario.email} aoAlterar={alterar('email')} erro={erros.email} autoComplete="email" obrigatorio />
                                <CampoFormulario
                                    id="cpfcnpj"
                                    rotulo="CPF ou CNPJ"
                                    valor={formulario.cpfcnpj}
                                    aoAlterar={alterar('cpfcnpj')}
                                    erro={erros.cpfcnpj}
                                    dica="Usado para entrar no sistema."
                                    inputMode="numeric"
                                    obrigatorio
                                />
                                <div className="row">
                                    <div className="col-12 col-sm-6">
                                        <CampoFormulario id="senha" rotulo="Senha" tipo="password" valor={formulario.senha} aoAlterar={alterar('senha')} erro={erros.senha} autoComplete="new-password" obrigatorio />
                                    </div>
                                    <div className="col-12 col-sm-6">
                                        <CampoFormulario id="confirmacao" rotulo="Confirme a senha" tipo="password" valor={formulario.confirmacao} aoAlterar={alterar('confirmacao')} erro={erros.confirmacao} autoComplete="new-password" obrigatorio />
                                    </div>
                                </div>
                                <BotaoAcao type="submit" className="w-100" carregando={carregando} textoCarregando="Cadastrando...">
                                    Cadastrar
                                </BotaoAcao>
                            </form>
                            <p className="text-center small mt-3 mb-0">
                                Já tem conta? <Link to="/login">Entrar</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cadastro;
