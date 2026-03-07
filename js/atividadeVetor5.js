const prompt = require('prompt-sync')();

let vetor  = [];
let soma = 0;

for (let i = 0; i < 4; i++){
    let numero = parseFloat(prompt(`Digita os numeros ${ i + 1 } : `));
    vetor[i] = numero;
    soma += numero;
}

vetor[4] = soma;

console.log(vetor[4])

console.log("Notas: " + vetor.slice(0, 4).join(" | "));
console.log("Média guardada no vetor: " + vetor[4]);

