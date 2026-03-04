/*5 - Faça um algoritmo que leia o valor do salário mínimo e o valor do salário de um usuário, calcule quantos salários mínimos esse usuário ganha e imprima na tela o resultado. (Base para o Salário mínimo R$ 1.621).*/

const prompt = require('prompt-sync')();

let salarioMinimo = 1621; // Sem o ponto para representar milhar
let salarioUsuario = parseFloat(prompt('Digite o salário do usuário R$: '));

let quantidadeSalarios = salarioUsuario / salarioMinimo;

// .toFixed(2) serve para mostrar apenas 2 casas decimais
console.log(`Você ganha o equivalente a ${quantidadeSalarios.toFixed(2)} salários mínimos.`);