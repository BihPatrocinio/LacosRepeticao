//Exercicio 5 - somar todos os números positivos digitados pelo usuário.

const scanner = require("readline-sync");

let numero, sumOfPositiveNumbers = 0

do {
    numero = scanner.questionInt("Digite um número: ");

    if (numero > 0) {
        somaPositivos += numero //acumula apenas números positivos
    }
    
} while (numero != 0); //encerra quando o usuário digita 0

console.log()
console.log(`A soma dos números positivos é: ${somaPositivos}\n`);