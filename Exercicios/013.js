function nome(nome, sobrenome) {
    console.log(`${nome} ${sobrenome}`);
}

nome(" Karol", "silva");
nome("Mary", "Gomes");
nome("Julia", " kozuki");

// Função Anônima
const nome = function(nome, sobrenome) {
    console.log(`${nome} ${sobrenome}`);
}

nome(" Karol", "silva");
nome("Mary", "Gomes");
nome("Julia", " kozuki");


// Função Arrow Function
const nome = (nome, sobrenome) => {
    console.log(`${nome} ${sobrenome}`);
}

nome(" Karol", "silva");
nome("Mary", "Gomes");
nome("Julia", " kozuki");
