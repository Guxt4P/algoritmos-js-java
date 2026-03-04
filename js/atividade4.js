/*4 - Faça um algoritmo que receba um número inteiro e imprima na tela o seu antecessor e o seu sucessor.*/

const prompt = require('prompt-sync')();

let a = Number(prompt('Digite um numero: '));

console.log(`O seu numero é ${a} o seu antecessor é ${a - 1} e o seu sucessor é ${a + 1}`);
