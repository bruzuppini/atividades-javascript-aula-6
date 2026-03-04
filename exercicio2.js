import leia from "readline-sync";

let idade;
let primeiraDoacao;
let nome;

nome = leia.question("Qual e o nome completo do doador? ");
idade = leia.questionInt("Qual é a idade do doador? ");
primeiraDoacao = leia.question("Primeira doacao de sangue? (true/false): ") === "true";


if(idade >= 18 && idade <= 69) {
    
    if(idade >= 60 && primeiraDoacao === true) {
        console.log(`${nome} não está apto para doar sangue!.`);  
    } else {
        console.log(`${nome} está apto para doar sangue!.`);    
}

} else {
    console.log(`${nome} não está apto para doar sangue!.`);  
}

