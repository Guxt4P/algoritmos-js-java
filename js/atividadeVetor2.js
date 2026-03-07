const prompt = require('prompt-sync')();


//======= MATRIZ ==========//

let matriz = [
    [],
    []
];

for (let linha = 0; linha <=1; linha++){
    for (let coluna = 0; coluna <=2; coluna++){
        matriz[linha][coluna] = parseFloat(prompt(`Digite o valor para [${linha}][${coluna}]: `));
    }
}

console.table(matriz);


