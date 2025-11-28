//Exercicio 7 - buscar um número dentro de um vetor e mostrar sua posição, ou avisar que não foi encontrado

const leia = require("readline-sync");  

let vetor = [2, 5, 1, 3, 4, 9, 7, 8, 10, 6]
let numero = null
let indiceNumero = null
let encontrado = false

numero = leia.questionInt("Digite o número que você deseja encontrar: ");

for (let i = 0; i < vetor.length; i++) {

    if (vetor[ i ] === numeros) {
        indiceNumero = i  //guarda a posição
        encontrado = true // marca como encontrado
        break  // interrompe o laço
    } 
}

if (encontrado) {
    console.log(`O número ${numero} está localizado na posição: ${indiceNumero}\n`);
} else {
    console.log(`O número ${numero} não foi encontrado!\n`);
}