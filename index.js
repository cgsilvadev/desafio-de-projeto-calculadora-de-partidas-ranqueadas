// Variáveis globais
let victories = -51;
let defeats = 0;
// Invoca a função e recebe o saldo de vitórias.
let winningBalance = computeWinningBalance(victories, defeats);
let level;

// Calcula o saldo de vitórias.
function computeWinningBalance(victories, defeats){
    return victories - defeats;
}

// Verifica o número de vitórias para definir o nível do herói.
if(victories <= 10){
    level = "Ferro";
} else if(victories > 10 && victories <= 20){
    level = "Bronze";
} else if(victories > 20 && victories <= 50){
    level = "Prata";
} else if(victories > 50 && victories <= 80){
    level = "Ouro";
} else if(victories > 80 && victories <= 90){
    level = "Diamante";
} else if(victories > 90 && victories <= 100){
    level = "Lendário";
} else {
    level = "Imortal";
}

// Exibe o saldo de vitórias e nível do herói.
console.log(`O herói tem saldo de ${winningBalance} e está no nível ${level}`);