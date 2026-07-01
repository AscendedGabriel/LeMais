// ==============================
// COMPONENTES
// ==============================

// Card de um livro

function criarCardLivro(livro){

    const favoritos =
        JSON.parse(localStorage.getItem("favoritos")) || [];

    const icone =
        favoritos.includes(livro.id) ? "❤️" : "♡";

    return `

    <div class="livro" onclick="abrirLivro(${livro.id})">

        <img
            src="${Router.caminhoImagem(livro.imagem)}"
            alt="${livro.titulo}">

        <div class="infoLivro">

            <h3>${livro.titulo}</h3>

            <button
                class="favorito"
                onclick="event.stopPropagation(); alternarFavorito(${livro.id})">

                ${icone}

            </button>

        </div>

        <p>${livro.autor}</p>

        <div class="estrelas">

            ${gerarEstrelas(livro.avaliacao)}

        </div>

    </div>

    `;

}