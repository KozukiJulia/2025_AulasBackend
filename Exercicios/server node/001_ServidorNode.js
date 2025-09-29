const express = require("express");
const app = express();


const produtos = ['Notebook', 'Mouse', 'Teclado', 'Monitor', 'Impressora'];


app.get("/", (req, res) => {
    res.send("Bem-vindo ao servidor Node.js com Express!");
});

app.get("/produtos", (req, res) => {
    let html = "<h1> Lista de Produtos</h1><ul>";
    produtos.forEach((produto, index) => {
        html += `<li>${index} - ${produto}</li>`;
    });
    html += "</ul>";
    res.send(html);
});

app.get("/produto/:id", (req, res) => {
    const id = Number(req.params.id);
    const produto = produtos[id];

    if (produto === undefined) {
        res.send(" Produto não encontrado.");
    } else {
        res.send(`Produto selecionado: <strong>${produto}</strong> (ID: ${id})`);
    }
});

app.get("/total/:id_produto/:preco/:qtde", (req, res) => {
    const id = parseInt(req.params.id_produto);
    const preco = parseFloat(req.params.preco);
    const qtde = parseFloat(req.params.qtde);

    const produto = produtos[id];

    if (produto == undefined) {
        res.send(" Produto inválido.");
    } else {
        const total = preco * qtde;
        res.send(`
            <h1>Detalhes da Compra</h1>
            <p><strong>Produto:</strong> ${produto}</p>
            <p><strong>Preço unitário:</strong> R$ ${preco.toFixed(2)}</p>
            <p><strong>Quantidade:</strong> ${qtde}</p>
            <p><strong>Total:</strong> R$ ${total.toFixed(2)}</p>
        `);
    }
});

app.get("/menu", (req, res) => {
    let html = `
        <h1> Menu de Navegação</h1>
        <ul>
            <li><a href="/">Principal</a></li>
            <li><a href="/produtos"> Lista de Produtos</a></li>
            <li><a href="/produto/1">Ver Produto (ID 1)</a></li>
            <li><a href="/produto/99">Produto Inexistente</a></li>
            <li><a href="/total/0/2500/2"> Calcular Total (Notebook)</a></li>
            <li><a href="/total/3/700/3">Calcular Total (Monitor)</a></li>
        </ul>
    `;
    res.send(html);
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em: http://localhost:${PORT}`);
});