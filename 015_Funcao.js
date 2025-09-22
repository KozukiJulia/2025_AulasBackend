function Bemvindo() {
    console.log('✨--------------------------------------------✨');
     console.log('bem vindo à UC Backend');
    console.log('✨--------------------------------------------✨');
}

for (let n = 1; n <= 1000; n++) {
    Bemvindo();
}

function mutiplicacao(n1, n2) {
   let resultado = n1 * n2;
   return resultado;
}
// guardou 
let res = mutiplicacao(2, 3);
console.log(`o resultado da multiplicacao e ${res}`);

//so jogou na tela
console.log(mutiplicacao(2, 3));