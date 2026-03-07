const prompt = require('prompt-sync')();

let vetor = []; 
let maior = 0;

for (let i = 0; i < 5; i++) {
    let n = parseFloat(prompt(`Digite o numero ${ i + 1} : `));

    vetor[i] = n;

    if (vetor[i] > maior) {
        maior = vetor[i];
    }
}

console.log(`O maior numero é: ${maior}`);
