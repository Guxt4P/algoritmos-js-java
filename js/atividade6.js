/*6 - Faça um algoritmo que leia um valor qualquer e imprima na tela com um reajuste de 5%.*/

const prompt = require('prompt-sync')();

let numero = Number(prompt('Digite um numero aqui pra ver ele com reajuste de 5%: '));

let reajuste = numero * 0.05;

console.log(`O valor de ${numero} com o reajuste é de ${reajuste + numero}`);