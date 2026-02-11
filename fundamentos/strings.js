const escola = "cod3r";

console.log(escola.charAt(2))
console.log(escola.charCodeAt(2))//Valor dentro da tabela ASCII
console.log(escola.indexOf('h'))//Verifica em que index o caracter esta

console.log(escola.substring(1))//Mostra a string a partir do indice 1
console.log(escola.substring(0, 3))//Mostra a string a delimitando do indice 0 até o 3

console.log('Escola '.concat(escola).concat('!'))

console.log(escola.replace(3, 'e'))//substituição de um digito

console.log('Ana, Maria, Pedro'.split(","))

//Valor literal é aquele que você não armazena em uma variável e usa direto