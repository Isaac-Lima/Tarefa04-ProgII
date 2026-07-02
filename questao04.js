/*Integrantes 
    PEDRO ANDRE OLIVEIRA COSTA
    ISAAC DA SILVA LIMA
    GABRIEL HENRY PINHEIRO DO NASCIMENTO  */


function formatarNome(nomeBaguncado) {
    let primeiraLetra = nomeBaguncado[0].toUpperCase(); 
    let restante = nomeBaguncado.slice(1).toLowerCase(); 

return primeiraLetra + restante;
}
console.log(formatarNome("gAbrIeL"));
console.log(formatarNome("aQuiLla"));