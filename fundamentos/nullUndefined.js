let valor //Não inicializada
console.log(valor)

valor = null //ausencia de valor por referência
console.log(valor)
// console.log(valor.toString()) //Erro

const produto = {}
console.log(produto.preco)
console.log(produto)

produto.preco = 3.80
console.log(produto)

//Evite atribuir undefined.

produto.preco = null //Produto sem preço
console.log(!!produto.preco)
console.log(produto)