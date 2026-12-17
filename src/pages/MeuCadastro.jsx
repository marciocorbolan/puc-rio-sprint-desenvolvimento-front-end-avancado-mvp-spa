import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AlertaFeedback from '../components/AlertaFeedback';
import BotaoAcao from '../components/BotaoAcao';
import CampoFormulario from '../components/CampoFormulario';
import Carregando from '../components/Carregando';
import ErroCarregamento from '../components/ErroCarregamento';
import ModalConfirmacao from '../components/ModalConfirmacao';
import TituloPagina from '../components/TituloPagina';
import { useRequisicao } from '../hooks/useRequisicao';
import { atualizarPerfil, buscarPerfil } from '../services/usuarioService';
import { formatarCpfCnpj, formatarData } from '../utils/formatadores';

function MeuCadastro() {
    const navigate = useNavigate();
    const { dados: perfil, carregando, erro, recarregar } = useRequisicao(buscarPerfil);
    const [formulario, setFormulario] = useState({ nome: '', email: '', senha: '', confirmacao: '' });
    const [erros, setErros] = useState({});
    const [salvando, setSalvando] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const [confirmandoDescarte, setConfirmandoDescarte] = useState(false);

    // Preenche o formulário quando o perfil chega (ou é recarregado após salvar)
    useEffect(() => {
        if (perfil) {
            setFormulario({ nome: perfil.nome || '', email: perfil.email || '', senha: '', confirmacao: '' });
        }
    }, [perfil]);

    const alterado = Boolean(perfil) && (
        (formulario.nome !== (perfil.nome || '')) || (formulario.email !== (perfil.email || '')) || Boolean(formulario.senha)
    );

    const alterar = (campo) => (valor) => {
        setFormulario((atual) => ({ ...atual, [campo]: valor }));
        setErros((atuais) => ({ ...atuais, [campo]: undefined }));
    };

    const validar = () => {
        const novosErros = {};
        if (formulario.nome.trim().length < 3) novosErros.nome = 'Informe o nome (mínimo de 3 letras).';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.email)) novosErros.email = 'Informe um e-mail válido.';
        if (formulario.senha && (formulario.senha.length < 6)) novosErros.senha = 'A senha deve ter pelo menos 6 caracteres.';
        if (formulario.senha !== formulario.confirmacao) novosErros.confirmacao = 'As senhas não conferem.';
        setErros(novosErros);
        return Object.keys(novosErros).length === 0;
    };

    const salvar = async (evento) => {
        evento.preventDefault();
        setFeedback(null);
        if (!alterado) {
            setFeedback({ tipo: 'aviso', mensagem: 'Nenhuma alteração para salvar.' });
            return;
        }
        if (!validar()) return;

        setSalvando(true);
        try {
            const resposta = await atualizarPerfil({
                nome: formulario.nome.trim(),
                email: formulario.email.trim(),
                senha: formulario.senha
            });
            setFeedback({ tipo: 'sucesso', mensagem: resposta?.message || 'Cadastro atualizado com sucesso!' });
            recarregar();
        } catch (erroSalvar) {
            setFeedback({ tipo: 'erro', mensagem: erroSalvar.message });
        } finally {
            setSalvando(false);
        }
    };

    const cancelar = () => {
        if (alterado) {
            setConfirmandoDescarte(true);
        } else {
            navigate('/campeonato');
        }
    };

    if (carregando && !perfil) return <div className="container py-5"><Carregando texto="Carregando seu cadastro..." /></div>;
    if (erro) return <div className="container py-5"><ErroCarregamento mensagem={erro} aoTentarNovamente={recarregar} /></div>;

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-12 col-lg-8">
                    <TituloPagina titulo="Meu cadastro" subtitulo="Atualize seus dados de acesso." />
                    <AlertaFeedback {...feedback} aoFechar={() => setFeedback(null)} fecharEmMs={feedback?.tipo === 'sucesso' ? 5000 : undefined} />
                    <div className="card card-formulario">
                        <div className="card-body p-4">
                            <dl className="row small text-muted mb-4">
                                <dt className="col-sm-4">CPF/CNPJ</dt>
                                <dd className="col-sm-8">{formatarCpfCnpj(perfil?.cpfcnpj)}</dd>
                                <dt className="col-sm-4">Cadastrado em</dt>
                                <dd className="col-sm-8">{formatarData(perfil?.data_cadastro) || '-'}</dd>
                                <dt className="col-sm-4">Última atualização</dt>
                                <dd className="col-sm-8 mb-0">{formatarData(perfil?.data_atualizacao) || '-'}</dd>
                            </dl>
                            <form onSubmit={salvar} noValidate>
                                <CampoFormulario id="nome" rotulo="Nome" valor={formulario.nome} aoAlterar={alterar('nome')} erro={erros.nome} obrigatorio />
                                <CampoFormulario id="email" rotulo="E-mail" tipo="email" valor={formulario.email} aoAlterar={alterar('email')} erro={erros.email} obrigatorio />
                                <div className="row">
                                    <div className="col-12 col-sm-6">
                                        <CampoFormulario id="senha" rotulo="Nova senha" tipo="password" valor={formulario.senha} aoAlterar={alterar('senha')} erro={erros.senha} dica="Deixe em branco para manter a atual." autoComplete="new-password" />
                                    </div>
                                    <div className="col-12 col-sm-6">
                                        <CampoFormulario id="confirmacao" rotulo="Confirme a nova senha" tipo="password" valor={formulario.confirmacao} aoAlterar={alterar('confirmacao')} erro={erros.confirmacao} autoComplete="new-password" />
                                    </div>
                                </div>
                                <div className="d-flex flex-wrap justify-content-end gap-2">
                                    <button type="button" className="btn btn-outline-secondary" onClick={cancelar} disabled={salvando}>Cancelar</button>
                                    <BotaoAcao type="submit" carregando={salvando} textoCarregando="Salvando...">Salvar alterações</BotaoAcao>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <ModalConfirmacao
                aberto={confirmandoDescarte}
                titulo="Descartar alterações?"
                mensagem="As alterações feitas no formulário serão perdidas."
                textoConfirmar="Descartar"
                variante="danger"
                aoConfirmar={() => navigate('/campeonato')}
                aoCancelar={() => setConfirmandoDescarte(false)}
            />
        </div>
    );
}

export default MeuCadastro;
