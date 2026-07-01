// ==============================
// ALUGAR LIVRO
// ==============================

const livro = JSON.parse(
    localStorage.getItem("livroAlugado")
);

if (!livro) {

    document.getElementById("livroSelecionado").innerHTML = `

    <p>Nenhum livro selecionado.</p>

    <p>Escolha um livro na página inicial e clique em <strong>Alugar este livro</strong>.</p>

`;

} else {

    document.getElementById("livroSelecionado").innerHTML = `

        <img src="${Router.caminhoImagem(livro.imagem)}"
             alt="${livro.titulo}">

        <h3>${livro.titulo}</h3>

        <p>${livro.autor}</p>

        <p><strong>Categoria:</strong> ${livro.categoria}</p>

    `;

}

document.getElementById("enviarPedido").addEventListener("click", () => {

    const nome = document.getElementById("nome").value.trim();

    const turma = document.getElementById("turma").value.trim();

    if (!livro) {

        alert("Nenhum livro foi selecionado.");

        return;

    }

    if (nome === "" || turma === "") {

        alert("Preencha seu nome e sua turma.");

        return;

    }

    const assunto =
        "Solicitação de Empréstimo - Lê+";

    const mensagem =

`Nome: ${nome}

Turma: ${turma}

Livro: ${livro.titulo}

Autor: ${livro.autor}

Categoria: ${livro.categoria}`;

    window.location.href =
        `mailto:laviniamdsm@gmail.com?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(mensagem)}`;

});

const btnLimpar = document.getElementById("limparLivro");

btnLimpar.addEventListener("click", () => {

    localStorage.removeItem("livroAlugado");

    document.getElementById("livroSelecionado").innerHTML =
        "<p>Nenhum livro selecionado.</p>";

    document.getElementById("nome").value = "";

    document.getElementById("turma").value = "";

});