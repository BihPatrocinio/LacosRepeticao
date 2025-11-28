//Exercicio 6 - - Ler vários números digitados pelo usuário até que ele digite 0, identificar quais números são múltiplos de 3 e calcular a média desses números múltiplos de 3

const leia = require("readline-sync");

let numero, somaMultiplosDeTres = 0
let quantidadeMultiplosDeTres = 0

do {
    numero = leia.questionInt("Digite um número: ");
    

    if (numero % 3 == 0) {
        somaMultiplosDeTres += numero
        quantidadeMultiplosDeTres += 1   
    }
    
} while (numero != 0);
mediaDosMultiplosDeTres = somaMultiplosDeTres / quantidadeMultiplosDeTres;

console.log()
console.log(`A média de todos os números múltiplos de 3 é: ${mediaDosMultiplosDeTres}\n`);