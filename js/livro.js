const parametros = new URLSearchParams(window.location.search);

const id = Number(parametros.get("id"));

async function carregarLivro(){

    try{

        const livro = await buscarLivroPorId(id);

        if(!livro){

            document.querySelector(".paginaLivro").innerHTML =
            "<h2>Livro não encontrado.</h2>";

            return;

        }

        document.getElementById("capaLivro").src =
        Router.caminhoImagem(livro.imagem);

        document.getElementById("tituloLivro").textContent =
        livro.titulo;

        document.getElementById("autorLivro").textContent =
        livro.autor;

        document.getElementById("categoriaLivro").textContent =
        livro.categoria;

        document.getElementById("descricaoLivro").textContent =
        livro.descricao;

        document.getElementById("avaliacaoLivro").innerHTML =
        gerarEstrelas(livro.avaliacao);

        atualizarBotaoFavorito(livro.id);

        document.getElementById("btnAlugar").onclick = () => {

            localStorage.setItem(
                "livroAlugado",
                JSON.stringify(livro)
            );

            window.location.href = "alugar.html";

        };

    }catch(erro){

        console.error(erro);

    }

}

function atualizarBotaoFavorito(id){

    const favoritos =
    JSON.parse(localStorage.getItem("favoritos")) || [];

    const botao =
    document.getElementById("btnFavorito");

    if(favoritos.includes(id)){

        botao.innerHTML = "❤️ Remover dos Favoritos";

    }else{

        botao.innerHTML = "🤍 Adicionar aos Favoritos";

    }

    botao.onclick = () => {

        alternarFavorito(id);

        atualizarBotaoFavorito(id);

    };

}

carregarLivro();