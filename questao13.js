/*Integrantes 
    PEDRO ANDRE OLIVEIRA COSTA
    ISAAC DA SILVA LIMA
    GABRIEL HENRY PINHEIRO DO NASCIMENTO  */

const usuarios = [
  { id: 1, nome: "Pedro Andre", ativo: true },
  { id: 2, nome: "Henry", ativo: false },
  { id: 3, nome: "Isaac", ativo: true }
];
usuarios.forEach(usuario => {
  if (usuario.ativo) {
    console.log(`Usuário Ativo: ${usuario.nome} (ID: ${usuario.id})`);
  }
});