import { usarDadosSimulados } from './configuracao';
import { requisitarApi } from './clienteHttp';
import { aguardarLatencia } from './clienteMock';
import { ErroApi } from './erroApi';
import { listarUsuariosSimulados, salvarUsuarioSimulado } from './usuariosSimulados';

export async function cadastrar({ nome, email, cpfcnpj, senha }) {
    if (!usarDadosSimulados()) {
        return requisitarApi('/auth/register', { metodo: 'POST', corpo: { nome, email, cpfcnpj, senha } });
    }

    await aguardarLatencia();
    const usuarios = await listarUsuariosSimulados();
    if (usuarios.some((usuario) => usuario.cpfcnpj === cpfcnpj)) {
        throw new ErroApi('CPF/CNPJ em uso', 400);
    }
    if (usuarios.some((usuario) => usuario.email === email)) {
        throw new ErroApi('Email em uso', 400);
    }

    const agora = new Date().toISOString();
    salvarUsuarioSimulado({ nome, email, cpfcnpj, senha, data_cadastro: agora, data_atualizacao: agora });
    return { message: 'Cadastro realizado com sucesso' };
}

export async function entrar(cpfcnpj, senha) {
    if (!usarDadosSimulados()) {
        return requisitarApi('/auth/login', { metodo: 'POST', corpo: { cpfcnpj, senha } });
    }

    const usuarios = await listarUsuariosSimulados();
    await aguardarLatencia();
    const usuario = usuarios.find((item) => (item.cpfcnpj === cpfcnpj) && (item.senha === senha));
    if (!usuario) {
        throw new ErroApi('CPF/CNPJ ou senha inválidos', 401);
    }

    return {
        access_token: `mock-access-${usuario.cpfcnpj}`,
        refresh_token: `mock-refresh-${usuario.cpfcnpj}`,
        user_id: usuario.cpfcnpj,
        access_expires_in: '24 horas',
        refresh_expires_in: '7 dias'
    };
}

export async function sair() {
    if (!usarDadosSimulados()) {
        return requisitarApi('/auth/logout', { metodo: 'POST', autenticado: true });
    }

    await aguardarLatencia(150, 400);
    return { message: 'Logout realizado com sucesso!' };
}

