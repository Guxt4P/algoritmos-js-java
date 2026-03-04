/* 13 - Faça algoritmo que leia o nome e a idade de uma peso e imprima na tela o nome da pessoa e se ela é maior ou menor de idade. */

const prompt = require('prompt-sync')();

let nome = prompt('Digita o seu nome: ');
let idade = parseInt(prompt('Digita a sua idade: '));

if (idade >= 18) {
    console.log(`${nome} é Maior de idade.`);
} else {
    console.log(`${nome} é Menor de idade.`);
}