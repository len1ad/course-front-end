const valores = [7.7, 8.9, 6.3, 9.2];
console.log(valores[0], valores[3])
console.log(valores[4])

console.log(valores.length)//tamanho do array
valores.push('Daniel', {id: 3}, false, null)//adicionar novos valores no array

console.log(valores)
console.log(valores.pop())//Retorna o último valor do array

delete valores[2]
console.log(valores)

console.log(typeof valores)