/*
Preciso de uma função capaz de receber duas entradas: Login e Senha. Ela deverá navegar em um lista pre-existente, com 3 usuários e então retornar o texto “Logado com sucesso.” caso exista um usuário com login e senha iguais aos informados. Caso não exista um usuário com login e senha informados, uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.
*/

const usuarios = [{
    nome: 'Marcelo Santos',
    login: 'marcelo@gmail.com',
    senha: '@123'
},
{
    nome: 'Roberto Costa',
    login: 'roberto@gmail.com',
    senha: '@456'
},
{
    nome: 'Mauricio da Silva',
    login: 'mauricio@gmail.com',
    senha: '@789'
}];

export function recebeLoginSenhaRetornaTexto(login, senha) {
    let resultado = false;

    usuarios.forEach(function (usuario) {
        if (usuario.login == login && usuario.senha == senha) {
            resultado = 'Logado com sucesso.';
        }
    });

    if (resultado) {
        return resultado;
    }
    throw new Error('Usuário não encontrado.');
};