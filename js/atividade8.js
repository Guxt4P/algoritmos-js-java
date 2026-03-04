/*8 - Faça um algoritmo que leia três valores inteiros diferentes e imprima na tela os valores em ordem decrescente.*/

const prompt = require('prompt-sync')();

// 1. Entrada de dados
console.log("--- Ordenador de Números ---");
let a = Number(prompt('Digite o primeiro número (A): '));
let b = Number(prompt('Digite o segundo número (B): '));
let c = Number(prompt('Digite o terceiro número (C): '));

// 2. Criamos a variável AUX (nossa "mão extra")
let aux;

// 3. Primeira Comparação: A com B
// Se A for menor que B, trocamos os dois de lugar.
if (a < b) {
    aux = a;  // Salvo o valor de A no AUX
    a = b;    // Coloco o valor de B em A
    b = aux;  // Pego o valor que salvei no AUX e coloco em B
}

// 4. Segunda Comparação: A com C
// Agora comparamos o novo valor de A com C.
if (a < c) {
    aux = a;  // Salvo A no AUX
    a = c;    // Coloco C em A
    c = aux;  // Pego o valor do AUX e coloco em C
}

// 5. Terceira Comparação: B com C
// Agora que já sabemos que o maior de todos está em A, 
// precisamos garantir que B seja o segundo maior e C o menor.
if (b < c) {
    aux = b;  // Salvo B no AUX
    b = c;    // Coloco C em B
    c = aux;  // Pego o valor do AUX e coloco em C
}

// 6. Resultado Final
console.log("---------------------------------------");
console.log(`A ordem decrescente é: ${a}, ${b}, ${c}`);

