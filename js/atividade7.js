/*7 - Faça um algoritmo que leia dois valores booleanos (lógicos) e determine se ambos são VERDADEIRO ou FALSO.*/

const prompt = require('prompt-sync')();

// Lemos o texto e convertemos para minúsculo para evitar erro
let entrada1 = prompt('Digite true ou false para o valor 1: ').toLowerCase();
let entrada2 = prompt('Digite true ou false para o valor 2: ').toLowerCase();

// Transformamos em booleano de verdade comparando a string
let valor1 = (entrada1 === "true");
let valor2 = (entrada2 === "true");

if (valor1 && valor2) {
    console.log('Ambos são VERDADEIROS');
} else if (!valor1 && !valor2) {
    console.log('Ambos são FALSOS');
} else {
    console.log('Os valores são mistos (um verdadeiro e outro falso)');
}

//AJUDA DE IA 