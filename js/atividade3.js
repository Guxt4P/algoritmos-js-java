/*3 - Faça um algoritmo que leia dois valores inteiros A e B, se os valores de A e B forem iguais, deverá somar os dois valores, */

const prompt = require('prompt-sync')();

let a = Number(prompt('Digita um numero para A: '));
let b = Number(prompt('Digite um numero para B: '));

if (a === b){
    let soma = a + b;
    console.log(`O seu numero é igual logo ele somados são ${soma}`);
}else{
    console.log('Seus numeros são diferente e não pode ser somados')
}