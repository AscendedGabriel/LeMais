async function carregarFavoritos() {

    const favoritosSalvos =
        JSON.parse(localStorage.getItem("favoritos")) || [];

    try {

        const livros = await buscarLivros();

        const livrosFavoritos = livros.filter(livro =>
            favoritosSalvos.includes(livro.id)
        );

        const container = document.getElementById("favoritos");

        if (livrosFavoritos.length === 0) {
            container.innerHTML = "<p>Você ainda não tem favoritos.</p>";
            return;
        }

        container.innerHTML = "";

        livrosFavoritos.forEach(livro => {
            container.innerHTML += criarCardLivro(livro);
        });

    } catch (erro) {
        console.error("Erro ao carregar favoritos:", erro);
    }
}

carregarFavoritos();