/* 11 - Faça um algoritmo que leia quatro notas obtidas por um aluno, calcule a média das nota obtidas, imprima na tela o nome do aluno e se o aluno foi aprovado ou reprovado. Para o aluno ser considerado aprovado sua média final deve ser maior ou igual a 7.*/

const prompt = require('prompt-sync')();

// 1. Lendo o nome do aluno
let nome = prompt('Digite o nome do aluno: ');

// 2. Lendo as 4 notas (Ex: 8, 7.5, 9, 10)
let entrada = prompt('Digite as 4 notas separadas por vírgula: ');

// 3. Transformando em Array de Números
let notas = entrada.split(",").map(Number);  //AJUDA DE IA 

// 4. Calculando a média (Soma das 4 gavetas / 4)
let soma = notas[0] + notas[1] + notas[2] + notas[3];
let media = soma / 4;

console.log("---------------------------------------");
console.log(`Aluno: ${nome}`);
console.log(`Média Final: ${media.toFixed(1)}`);

// 5. Verificando Aprovação
if (media >= 7) {
    console.log("Status: APROVADO! 🥳");
} else {
    console.log("Status: REPROVADO. 😔");
}

