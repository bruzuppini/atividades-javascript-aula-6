import leia from "readline-sync";

let numeroA;
let numeroB;
let numeroC;
let soma;

numeroA = leia.questionInt("Qual é o valor do numero A? ");
numeroB = leia.questionInt("Qual é o valor do numero B? ");
numeroC = leia.questionInt("Qual é o valor do numero C? ");

soma = numeroA + numeroB

if(soma > numeroC){
    console.log(`${numeroA} + ${numeroB} = ${soma} > ${numeroC}\nA soma de A + B é maior que C.`);

}else if(soma < numeroC){
    console.log(`${numeroA} + ${numeroB} = ${soma} < ${numeroC}\nA soma de A + B é menor que C.`);  

}else {
    console.log(`${numeroA} + ${numeroB} = ${soma} = ${numeroC}\nA soma de A + B é igual a C.`);  
}