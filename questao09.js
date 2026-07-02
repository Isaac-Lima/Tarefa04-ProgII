/*Integrantes 
    PEDRO ANDRE OLIVEIRA COSTA
    ISAAC DA SILVA LIMA
    GABRIEL HENRY PINHEIRO DO NASCIMENTO  */
    
function saudarUsuario(nome, idioma = "pt") {
  if (idioma === "pt") {
    return `Olá, ${nome}!`;
  } else if (idioma === "en") {
    return `Hello, ${nome}!`;
  } else if (idioma === "es") {
    return `¡Hola, ${nome}!`;
  }
}
console.log(saudarUsuario("Pedro", "es"));
console.log(saudarUsuario("Pedro", "en"));
console.log(saudarUsuario("Ana"));