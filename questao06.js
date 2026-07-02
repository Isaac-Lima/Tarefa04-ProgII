/*Integrantes 
    PEDRO ANDRE OLIVEIRA COSTA
    ISAAC DA SILVA LIMA
    GABRIEL HENRY PINHEIRO DO NASCIMENTO  */

function verificarAcesso(senhaDigitada, senhaCadastrada) {

    let senha1 = senhaDigitada.trim().toLowerCase();
    let senha2 = senhaCadastrada.trim().toLowerCase();

    return senha1 === senha2;
}

console.log(verificarAcesso("     Segredo123    ", "segredo123"));