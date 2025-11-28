//Exercicio 2 - ler 10 números digitados pelo usuário para no fim, contar quantos deles são pares e quantos são ímpares.

const leia = require("readline-sync");

let pares = 0, impares = 0, contador; 

for (contador = 1; contador <= 10; contador++) {
    console.log(`Digite o ${contador}º número: `)
  let numero = leia.questionInt();

  if (numero % 2 === 0) { //número divido em 2 - sim: PAR não: IMPAR

    pares++; //Colocar mais um número PAR 
  } else {

    impares++; //Colocar mais um número IMPAR
  }
}
console.log("\nTotal de números pares:", pares);
console.log("Total de números ímpares:", impares);
