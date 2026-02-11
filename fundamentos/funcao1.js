//função sem retorno
function imprimirSoma (a, b){
    console.log(a + b)
}

imprimirSoma(5, 3)
imprimirSoma(3)
imprimirSoma()
imprimirSoma(3, 4, 2, 3, 10, 15)//Conta só os dois primeiros

//Função com retorno
function soma (a, b = 1){
    return a + b
}

console.log(soma(2, 3))
console.log(soma(2))
console.log(soma())