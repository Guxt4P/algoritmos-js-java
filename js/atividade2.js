/*2 - Faça um algoritmo para receber um número qualquer e imprimir na tela se o número é par ou ímpar, positivo ou negativo.*/
const prompt = require('prompt-sync')();

console.log('Digita um numero e descubra se ele é par ou impar');

let numero = Number(prompt('Digita o numero: '));
let parOuImpar = '';
let positivoOuNegativo = '';

if (numero %2 === 0){
    parOuImpar = 'Par';
}else{
    parOuImpar = 'Impar';
};

if (numero > 0){
    positivoOuNegativo = 'Positivo';
}else if(numero < 0){
    positivoOuNegativo = 'Negativo';
}else{
    positivoOuNegativo = 'Neutro';
}

console.log("---------------------------------------");
console.log(`O número ${numero} é ${parOuImpar} e ${positivoOuNegativo}.`);