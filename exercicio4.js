import leia from "readline-sync";
 
let nome;
let codigo;
let cargo;
let salario;
let reajuste;
let novoSalario;
 
nome = leia.question("Nome do Colaborador: ");
codigo = leia.questionInt("Código do Cargo (1 a 6): ");
salario = leia.questionInt("Digite o valor do salario: ");

switch (codigo) {

    case 1:
        cargo = "Gerente";
        reajuste = 0.1;
        break;

    case 2:
        cargo = "Vendedor";
        reajuste = 0.07;
        break;

    case 3:
        cargo = "Supervisor";
        reajuste = 0.09;
        break;

    case 4:
        cargo = "Motorista";
        reajuste = 0.06;
        break;

    case 5:
        cargo = "Estoquista";
        reajuste = 0.05;
        break;

    case 6:
        cargo = "Técnico de TI";
        reajuste = 0.08;
        break;

       default:
       console.log("Opção inválida");
       break;
    
}

novoSalario = salario + (reajuste * salario);

console.log(`\nNome do Colaborador: ${nome}`);
console.log(`\nCargo: ${cargo}`);
console.log(`\nSalário: R$${novoSalario}`);