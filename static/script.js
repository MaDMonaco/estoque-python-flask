let Produto
let Quantidade
let NovaLi

function exibirResultado (tabela) {
    NovaLi = document.createElement("li");
    NovaLi.innerHTML = (`<p><strong>Produto:</strong> ${tabela["Produto"]}</p><p><strong>Quantidade:</strong> ${tabela["Quantidade"]}</p>`);
    document.getElementById('Lista').appendChild(NovaLi)
}

document.getElementById('Forms').addEventListener('submit', (event) => {
    event.preventDefault();
    Produto = (document.getElementById('Produto')).value;
    Quantidade = (document.getElementById('Quantidade')).value;
    fetch('/tabela', {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json'
    },
        body: JSON.stringify({ "Produto": Produto, "Quantidade": Quantidade })
    }).then(tabela => tabela.json())
    .then(tabela => {
        exibirResultado(tabela);
        document.getElementById('Forms').reset();
    })
});
