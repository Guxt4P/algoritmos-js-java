/* 10 - Faça um algoritmo que leia três notas obtidas por um aluno, e imprima na tela a média das notas.*/

const prompt = require('prompt-sync')();

let nota1 = Number(prompt('Digita a primeira nota: '));
let nota2 = Number(prompt('Digita a Segunda  nota: '));
let nota3 = Number(prompt('Digita a terceira nota: '));

console.log(`A media é: ${((nota1 + nota2 + nota3) / 3).toFixed(2)}`);