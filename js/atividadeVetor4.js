const prompt = require('prompt-sync')();

let vetor = [];
let soma = 0;

for (let i = 0; i < 4; i++){
    let nota = parseFloat(prompt(`Digite aqui as notas pra saber o valor ${i + 1}: `))
    vetor[i] = nota
    soma += nota;
}

vetor[4] = soma / 4;


console.log("Notas: " + vetor.slice(0, 4).join(" | "));
console.log("Média guardada no vetor: " + vetor[4]);

