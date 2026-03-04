/* 12 - Faça um algoritmo que leia o valor de um produto e determine o valor que deve ser pago, conforme a escolha da forma de pagamento pelo comprador e imprima na tela o valor final do produto a ser pago. Utilize os códigos da tabela de condições de pagamento para efetuar o cálculo adequado.*/

/*A Tabela de Regras (O que precisamos programar)
À Vista (Dinheiro/Pix): 15% de desconto.

À Vista (Cartão de Crédito): 10% de desconto.

Parcelado (2x): Preço normal, sem juros.

Parcelado (3x ou mais): 10% de juros.*/

const prompt = require('prompt-sync')();

let valorProduto = parseFloat(prompt('Digita o valor do produto $'));

console.log(`
CÓDIGOS DE PAGAMENTO:
1 - À Vista (Dinheiro ou Pix) - 15% desc.
2 - À Vista (Cartão de Crédito) - 10% desc.
3 - Parcelado em 2x - Preço Normal
4 - Parcelado em 3x ou mais - 10% de Juros
`);

let opcao = parseInt(prompt('Escolha a opção (1-4): '));
let valorFinal;

if (opcao === 1){
    valorFinal = valorProduto * 0.85;
}else if (opcao === 2){
    valorFinal = valorProduto * 0.80;
}else if (opcao === 3){
    valorFinal = valorProduto; 
}else if (opcao === 4){
    valorFinal = valorProduto * 1.10;
}else{
    console.log("Opção inválida!");
}

if (valorFinal) {
    console.log(`O valor final a ser pago é: R$ ${valorFinal.toFixed(2)}`);
}