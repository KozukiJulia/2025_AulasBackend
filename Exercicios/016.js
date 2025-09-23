function valorPI() {
    let pi = 3.14159
    return pi
}
function calcularRaio(circunferencia) {
    let area = circunferencia / (2 * valorPI())
    return area
}
console.log(`A area do circulo e ${calcularRaio(10)}`);

/////////////////////////////////////////////////////////////////////
// Função Anônima
const valorPI= function() {
    let pi = 3.14159
    return pi
}
const calcularRaio = function(circunferencia) {
    let area = circunferencia / (2 * valorPI())
    return area
}
console.log(`A area do circulo e ${calcularRaio(10)}`);

/////////////////////////////////////////////////////////////////////
// Função Arrow Function
const valorPI= () => {
    let pi = 3.14159
    return pi
}
const calcularRaio =(circunferencia) => {
    let area = circunferencia / (2 * valorPI())
    return area
}
console.log(`A area do circulo e ${calcularRaio(10)}`);


