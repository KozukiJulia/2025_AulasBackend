let variavelGlobal  = "Sou Global";

function minhaFuncao() {
    let variavelGlobal = "Sou Global"
    console.log(variavelGlobal);  // acessa a variavel gobal
    console.log(variavelLocal);  // acessa a variavel local
}
minhaFuncao()
console.log(variavelGlobal);  // acessa a variavel global
console.log(variavelLocal);  // erro! variavelLocal não existe nesse 

