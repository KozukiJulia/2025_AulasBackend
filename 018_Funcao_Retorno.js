function calcularComissao(valor, perComissao) {
    let valorComissao = valor * perComissao / 100;
    return valorComissao
    let teste  = "teste";
}

let comissaoRetornada;
comissaoRetornada = calcularComissao(2500, 5);

let salario = 3000;
salario = salario + comissaoRetornada;
console.log(`seu salario final é de R$ ${salario},00`);
