/*Integrantes 
    PEDRO ANDRE OLIVEIRA COSTA
    ISAAC DA SILVA LIMA
    GABRIEL HENRY PINHEIRO DO NASCIMENTO  */


function extrairDominio(email){
    let posicaoArroba = email.indexOf("@");

    let dominio = email.slice(posicaoArroba + 1);

    return dominio;
}

console.log(extrairDominio("gabrielnascimento181@alu.ufc.br"));