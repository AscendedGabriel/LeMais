// ==============================
// LIVROS
// ==============================

async function carregarLivros() {

    try {

        const livros = await buscarLivros();

        criarCards(
            document.getElementById("destaques"),
            livros
        );

        criarCards(
            document.getElementById("avaliados"),
            [...livros].sort((a,b)=>b.avaliacao-a.avaliacao)
        );

        criarCards(
            document.getElementById("novidades"),
            livros
        );

    } catch (erro) {

        console.error("Erro ao carregar os livros:", erro);

    }

}


function criarCards(container, livros){

    if(!container) return;

    let html = "";

    livros.forEach(livro => {

        html += criarCardLivro(livro);

    });

    container.innerHTML = html;

}

carregarLivros();

