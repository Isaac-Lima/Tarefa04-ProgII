// 15) A Fábrica de Carros (Criação de Classes e Instanciação)

/*Integrantes 
    PEDRO ANDRE OLIVEIRA COSTA
    ISAAC DA SILVA LIMA
    GABRIEL HENRY PINHEIRO DO NASCIMENTO  */

class Carro {
  constructor(marca, modelo, ano) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
  }

  obterDescricao() {
    return `Este carro é um ${this.marca} ${this.modelo} ano ${this.ano}`;
  }
}

const meuCarro = new Carro("Toyota", "Corolla", 2024);
const carroDoAmigo = new Carro("Chevrolet", "Onix", 2023);

console.log(meuCarro.obterDescricao());
console.log(carroDoAmigo.obterDescricao());
