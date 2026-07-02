/*Integrantes 
    PEDRO ANDRE OLIVEIRA COSTA
    ISAAC DA SILVA LIMA
    GABRIEL HENRY PINHEIRO DO NASCIMENTO  */

const produto = {
  nome: "Teclado Mecânico RGB",
  preco: 250,
  emEstoque: true,

  calcularTotalEstoque: function(quantidadeDesejada) {
    return this.preco * quantidadeDesejada;
  }
};
const quantidade = 3;
console.log(`O valor para ${quantidade} unidades de ${produto.nome} é R$ ${produto.calcularTotalEstoque(quantidade)}`);