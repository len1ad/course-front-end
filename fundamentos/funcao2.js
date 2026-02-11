//Armazenando um função em uma variavel
const imprimirSoma = function(a, b){//constante "imprimirSoma" recebe uma "Função anônima"
    console.log(a + b)
}

imprimirSoma(2, 3)

//Armazenando uma função arrow em uma varivel

const soma = (a, b) => {
    return a + b
}

console.log(soma(2, 3))

//retorno implícito
const subtracao = (a, b) => a - b
console.log(subtracao(10,5))

const imprimir2 = a => console.log(a)
imprimir2(5)