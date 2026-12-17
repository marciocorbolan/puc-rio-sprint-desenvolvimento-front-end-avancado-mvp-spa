import { usarDadosSimulados } from './configuracao';
import { requisitarApi } from './clienteHttp';
import { aguardarLatencia } from './clienteMock';
import { ErroApi } from './erroApi';
import { obterAccessToken } from './sessao';
import { listarUsuariosSimulados, salvarUsuarioSimulado } from './usuariosSimulados';

async function obterUsuarioSimuladoLogado() {
    const accessToken = obterAccessToken();
    if (!accessToken?.startsWith('mock-access-')) {
        throw new ErroApi('Token ausente ou inválido.', 401);
    }

    const cpfcnpj = accessToken.replace('mock-access-', '');
    const usuarios = await listarUsuariosSimulados();
    const usuario = usuarios.find((item) => item.cpfcnpj === cpfcnpj);
    if (!usuario) {
        throw new ErroApi('Cadastro não encontrado', 404);
    }
    return { usuario, usuarios };
}

export async function buscarPerfil() {
    if (!usarDadosSimulados()) {
        return requisitarApi('/user/profile', { autenticado: true });
    }

    await aguardarLatencia();
    const { usuario } = await obterUsuarioSimuladoLogado();
    const { senha, ...perfil } = usuario;
    return perfil;
}

export async function atualizarPerfil({ nome, email, senha }) {
    const corpo = {};
    if (nome) corpo.nome = nome;
    if (email) corpo.email = email;
    if (senha) corpo.senha = senha;

    if (!usarDadosSimulados()) {
        return requisitarApi('/user/profile', { metodo: 'PUT', corpo, autenticado: true });
    }

    await aguardarLatencia();
    const { usuario, usuarios } = await obterUsuarioSimuladoLogado();
    if (corpo.email && usuarios.some((item) => (item.email === corpo.email) && (item.cpfcnpj !== usuario.cpfcnpj))) {
        throw new ErroApi('Este e-mail já está em uso por outro usuário', 400);
    }

    salvarUsuarioSimulado({ ...usuario, ...corpo, data_atualizacao: new Date().toISOString() });
    return { message: 'Cadastro atualizado com sucesso!' };
}
