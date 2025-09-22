const  prompt = require('prompt-sync')();

let nome = prompt('Qual é o seu nome? ');
console.log(`seja bem-vindo(a) ${nome}`);
let anoNasc = prompt('Qual a seu ano de nascimento? ');
let idade = 2025 - anoNasc;
console.log(`voce tem ${idade} anos`);

let fezAniversario = prompt('Voce fez aniversario esse ano?');
if (fezAniversario != 's') {
    idade--;
}

console.log(`voce tem ${idade} anos`);