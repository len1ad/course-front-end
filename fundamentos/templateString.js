const nome = 'Rebeca'
const concatenacao = 'Olá ' + nome + '!'
const templateString = `Olá 
${nome} 
!`

console.log(concatenacao)
console.log(templateString)

//Expressões

console.log(`soma = ${1 + 1}`)

const up = texto => texto.toUpperCase()//Arrow function
console.log(`Ei... ${up('cuidado')}`)