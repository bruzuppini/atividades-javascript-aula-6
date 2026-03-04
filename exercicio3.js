import leia from "readline-sync";
 
let codigo;
let quantidade;
let produto = "";
let preço = 0;
let total;
 
codigo = leia.questionInt("Código do Produto (1 a 6): ");
quantidade = leia.questionInt("Quantidade: ");

switch (codigo) {

    case 1:
        produto = "Cachorro Quente";
        preço = 10.00;
        break;

    case 2:
        produto = "X-Salada";
        preço = 15.00;
        break;

    case 3:
        produto = "X-Bacon";
        preço = 18.00;
        break;

    case 4:
        produto = "Bauru";
        preço = 12.00;
        break;

    case 5:
        produto = "Refrigerante";
        preço = 8.00;
        break;

    case 6:
        produto = "Suco de laranja";
        preço = 13.00;
        break;

       default:
       console.log("Opção inválida");
       break;
    
}

total = quantidade * preço;

console.log(`\nProduto: ${produto}`);
console.log(`\nValor total: R$${total.toFixed(2)}`);