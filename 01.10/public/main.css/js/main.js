function escreverConsole(mensagem, tipo) {
    switch (tipo) {
        case 'log':
            console.log(mensagem)
            break;
        case 'erro':
            console.error(mensagem)
            break;
        case 'aviso':
            console.warn(mensagem)
            break;

    }
}

document.getElementById('botao').addEventListener("click", () => {
    //escreverConsole('Mensagem escrita no console usando função', 'log')
    //escreverConsole('Mensagem escrita no console usando função', 'erro')
    //escreverConsole('Mensagem escrita no console usando função', 'aviso')
    //let retorno = ePar(2) ? "É par" : "É impar"
    //escreverConsole(ePar(3) ? "É par" : "É ímpar", 'log')
    //escreverConsole(retorno, 'log')
})

function ePar(valor) {
    /*
    if (valor % 2 == 0)
        return 'É par'
    else
        return 'É ìmpar'
    */

    /*let retorno
    if (valor % 2 == 0)
    retorno = 'É par'
else
    retorno = 'É ímpar'

return retorno
*/

    return valor % 2 == 0
}

document.getElementById('objeto').addEventListener('click', () => {
    let pessoa = {
        nome: "Fulano",
        idade: 30,
        profissao: "Motorista"
    };

    escreverConsole(pessoa, "log")
    escreverConsole(pessoa,nome, "log")
    escreverConsole(pessoa.idade,"log")
    escreverConsole(pessoa.profissao, "log")

    pessoa.idade = 34
    escreverConsole(pessoa, "log")
})
