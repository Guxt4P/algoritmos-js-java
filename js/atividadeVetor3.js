const prompt = require('prompt-sync')();


/* O usuario devera informa 7 numeros reais, que sarão armazenados em um vetor ao fiina todos os valores deverãoser exibido*/


let vetor = [];

for (let i = 0; i < 7; i++){
    let numero = parseFloat(prompt(`Digita o seu numero ${i + 1}: `));
    vetor[i] = numero;
}

for (let n of vetor) {
    console.log(`Nota: ${n}`);
}
