/*Integrantes 
    PEDRO ANDRE OLIVEIRA COSTA
    ISAAC DA SILVA LIMA
    GABRIEL HENRY PINHEIRO DO NASCIMENTO  */

function calcularMediaTurma(listaAlunos) {
  let somaNotas = 0;

  listaAlunos.forEach(aluno => {
    somaNotas += aluno.nota;
  });

  const media = somaNotas / listaAlunos.length;
  return Number(media.toFixed(1));
}

let alunos = [
  { nome: "André", nota: 8.5 },
  { nome: "Henry", nota: 9.0 },
  { nome: "Isaac", nota: 6.7 }
];

const resultado = calcularMediaTurma(alunos);
console.log(resultado); 