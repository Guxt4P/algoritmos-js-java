/*1 - Faça um algoritmo que leia os valores de A, B, C e em seguida imprima na tela a soma entre A e B é mostre se a soma é menor que C.*/

const prompt = require('prompt-sync')();

let a = Number(prompt('Digite um numero de A: '));
let b = Number(prompt('Digite um numero de B: '));
let c = Number(prompt('Digite um numero de C: '));

const soma = a + b

if (soma < c){
    console.log(`A soma de ${a} e ${b} é menor do que ${c}`)
}else{
    console.log(`A soma de ${a} e ${b} é maior do que ${c}`)
}
