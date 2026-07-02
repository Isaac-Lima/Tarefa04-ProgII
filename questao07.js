/*Integrantes 
    PEDRO ANDRE OLIVEIRA COSTA
    ISAAC DA SILVA LIMA
    GABRIEL HENRY PINHEIRO DO NASCIMENTO  */


function gerarCracha(nome, departamento, ID){
    return `[${ID}]-${nome.toUpperCase()}: ${departamento}`;
}
console.log(gerarCracha("Augusto", "ADM", 27));
