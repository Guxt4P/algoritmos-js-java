const prompt = require('prompt-sync')();

// 1. Declaramos os 3 vetores
let vetorA = [];
let vetorB = [];
let vetorC = [];

for (let i = 0; i < 5; i++){
    console.log(`\nEntrada ${i}:`)

    vetorA[i] = parseFloat(prompt(`Digite o valores de A[${i}]`));

    vetorB[i] = parseFloat(prompt(`Digite o valores de B[${i}]`));

}


let operacao = prompt('Escolha a operação (+, -, *, /): ');


if (operacao == '+' || operacao == '-' || operacao == '*' || operacao == '/') {
    
    for (let i = 0; i < 5; i++) {
        if (operacao == '+') vetorC[i] = vetorA[i] + vetorB[i];
        else if (operacao == '-') vetorC[i] = vetorA[i] - vetorB[i];
        else if (operacao == '*') vetorC[i] = vetorA[i] * vetorB[i];
        else if (operacao == '/') vetorC[i] = vetorA[i] / vetorB[i];
    }

    
    console.log("\n--- Resultado Final ---");
    for (let i = 0; i < 5; i++) {
        console.log(`${vetorA[i]} ${operacao} ${vetorB[i]} = ${vetorC[i]}`);
    }

} else {
    console.log("Operação inválida!"); 
}