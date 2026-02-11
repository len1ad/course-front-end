const peso1 = 1.0;
const peso2 = Number('2.0');

console.log(peso1, peso2);
console.log(Number.isInteger(peso1))//Verifica se o número é inteiro(1.0 é inteiro, acima é considerado float)

const avaliacao1 = 9.871
const avaliacao2 = 6.871

const total = avaliacao1 * peso1 + avaliacao2 * peso2
const media = total / (peso1 + peso2)

console.log(media)
console.log(media.toFixed(2))//Determina a qtd de numeros pos .
console.log(media.toString())//Transforma em string
console.log(media.toString(4))//Transforma em binário