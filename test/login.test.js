import { recebeLoginSenhaRetornaTexto } from '../src/login.js';
import assert from 'node:assert';

describe('Testando a função de login', function () {
    it('Validar login com sucesso', function () {

        const loginInformado = 'marcelo@gmail.com'
        const senhaInformada = '@123'

        const retornaLoginSucesso = recebeLoginSenhaRetornaTexto(loginInformado, senhaInformada);

        assert.equal(retornaLoginSucesso, 'Logado com sucesso.')
    })

    it('Validar usuário não encontrado.', function () {
        const loginInformado = 'marcelos@gmail.com'
        const senhaInformada = '@1234'

        assert.throws(
            function () { recebeLoginSenhaRetornaTexto(loginInformado, senhaInformada) },
            { message: 'Usuário não encontrado.' })
    })
})