const prod1 = {
    nome : 'Celular'
}

prod1.preco = 1235.54
prod1['Desconto'] = 0.40//evitar atriubutos com espaço

console.log(prod1)

const prod2 = {
    nome: 'Camisa Polo',
    preco: 79.90,
    obj:{
        blabla: 1,
        obj:{
            blabla: 2
        }
    }
}

console.log(prod2)