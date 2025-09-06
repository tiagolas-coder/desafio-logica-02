const { somarDoisNumeros } = require('../src/calculadora');
const { expect } = require('chai');

describe('Testes da função de soma', function () {
    it('A função deve ser capaz de somar dois números zerados', function () {
        // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(0, 0);

        //Compra o resultado com o valor que você espera
        expect(resultadoDaSoma).to.equal(0);
    });

    it('A função deve ser capaz de somar dois números negativos', function () {
        // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(-15, -20);

        //Compara o resultado com o valor que você espera
        expect(resultadoDaSoma).to.equal(-35);
    });
});