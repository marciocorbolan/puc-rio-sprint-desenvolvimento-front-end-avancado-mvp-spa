// Usuários do modo simulado: base em public/mock/usuarios.json + cadastros/edições no localStorage
const CHAVE_USUARIOS = 'mock_usuarios';

function lerUsuariosLocais() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_USUARIOS)) || [];
    } catch {
        return [];
    }
}

export async function listarUsuariosSimulados() {
    let usuariosBase = [];
    try {
        const resposta = await fetch('/mock/usuarios.json');
        usuariosBase = resposta.ok ? await resposta.json() : [];
    } catch {
        usuariosBase = [];
    }

    // Registros locais sobrescrevem os do JSON com o mesmo CPF/CNPJ
    const porCpfCnpj = new Map(usuariosBase.map((usuario) => [usuario.cpfcnpj, usuario]));
    lerUsuariosLocais().forEach((usuario) => porCpfCnpj.set(usuario.cpfcnpj, usuario));
    return [...porCpfCnpj.values()];
}

export function salvarUsuarioSimulado(usuario) {
    const usuarios = lerUsuariosLocais().filter((item) => item.cpfcnpj !== usuario.cpfcnpj);
    usuarios.push(usuario);
    localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios));
}
