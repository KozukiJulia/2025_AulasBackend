// Função Nomeada 
function saudação(nome) {
console.log(`tenha um bom dia ${nome}`); 
}
saudação("joao");

// Função Anônima 
const saudacaoAnonima = function (nome) {
console.log(`tenha um bom dia ${nome}!`); 
}
saudacaoAnonima("Maria");

function soma(v1, v2) {
  console.log(v1 + v2);
}

soma(4, 8);

const soma2 = function (v1, v2) {
  console.log(v1 + v2);
};

soma2(4, 8);