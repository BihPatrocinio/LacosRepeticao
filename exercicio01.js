//Exercicio 1 - Descobrir quais números dentro de um intervalo são múltiplos de 15 (já que múltiplo de 3 e 5 ao mesmo tempo é múltiplo de 15).

const scanner = require("readline-sync")

let numero1, numero2

numero1  = scanner.questionInt("Digite o primeiro número do intervalo: ")
numero2 = scanner.questionInt("Digite o último número do intervalo: ")

if (numero1 > numero2) {
    console.log("Intervalo inválido!")
    return
}

let numeros = []

for (let i = numero1; i < numero2; i++) {
    numeros.push(i)
}

for ( let i = 0; i < numeros.length; i++ ) {
    if ( numeros[ i ] % 3 == 0 && numeros[ i ] % 5 == 0 ) {
        console.log( `${ numeros[ i ] } é múltiplo de 3 e 5` )
    }
}