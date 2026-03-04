/*14 - Faça um algoritmo que receba um valor A e B, e troque o valor de A por B e o valor de B por A e imprima na tela os valores.*/
const prompt = require('prompt-sync')();

let a = prompt('Digita um valor para A: ');
let b = prompt('Digita um valor para B: ');

let aux = a;
a = b;
b = aux;

console.log(`Agora o valor de A é ${a} e o valor de B é ${b}`);

//aprendi um jeito novo tirando a variavel aux 
//[a, b] = [b, a];