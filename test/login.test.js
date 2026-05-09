import { recebeLoginSenhaRetornaTexto } from '../src/login.js';
import assert from 'node:assert';

describe('Testando a função de login', () => {
    it('Validar login com sucesso quando usuário e senha são verdadeiros.', () => {

        const loginInformado = 'marcelo@gmail.com'
        const senhaInformada = '@123'

        const retornaLoginSucesso = recebeLoginSenhaRetornaTexto(loginInformado, senhaInformada);

        assert.equal(retornaLoginSucesso, 'Logado com sucesso.')
    })

    it('Validar usuário não encontrado quando usuário e senha não forem válidos.', () => {
        const loginInformado = 'marcelos@gmail.com'
        const senhaInformada = '@1234'

        assert.throws(
            () => { recebeLoginSenhaRetornaTexto(loginInformado, senhaInformada) },
            { message: 'Usuário não encontrado.' })
    })
})