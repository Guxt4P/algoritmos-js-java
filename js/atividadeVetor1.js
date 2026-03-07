const prompt = require('prompt-sync')();

let nota = [10, 8, 5, 3, 8];

for (let i = 0; i < nota.length; i++ ){
    let n = parseFloat(prompt(`Digite a nota ${i + 1}: `));
    nota[i] = n;
}

console.log("--- Notas Atualizadas ---");


for (let n of nota) {
    console.log(`Nota: ${n}`);
}
