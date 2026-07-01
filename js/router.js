// ==============================
// ROTAS DO PROJETO
// ==============================

const estaNaPastaPages = window.location.pathname.includes("/pages/");

const Router = {

    caminhoData() {

        return estaNaPastaPages
            ? "../data/livros.json"
            : "data/livros.json";

    },

    caminhoImagem(imagem) {

        return estaNaPastaPages
            ? "../" + imagem
            : imagem;

    },

    paginaLivro(id) {

        return estaNaPastaPages
            ? `livro.html?id=${id}`
            : `pages/livro.html?id=${id}`;

    },

    paginaCategoria(categoria){

    const categoriaCodificada =
        encodeURIComponent(categoria);

    return estaNaPastaPages
        ? `categoria.html?categoria=${categoriaCodificada}`
        : `pages/categoria.html?categoria=${categoriaCodificada}`;

    },

    paginaInicial() {

        return estaNaPastaPages
            ? "../index.html"
            : "index.html";

    }

};