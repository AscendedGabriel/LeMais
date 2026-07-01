// ==============================
// UTILIDADES
// ==============================

// Gera as estrelas da avaliação

function gerarEstrelas(nota){

    let estrelas = "";

    const cheias = Math.floor(nota);

    for(let i = 0; i < 5; i++){

        estrelas += i < cheias ? "★" : "☆";

    }

    return estrelas;

}

// Adiciona ou remove um livro dos favoritos

function alternarFavorito(id){

    let favoritos = JSON.parse(
        localStorage.getItem("favoritos")
    ) || [];

    if(favoritos.includes(id)){

        favoritos = favoritos.filter(
            item => item !== id
        );

    }else{

        favoritos.push(id);

    }

    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritos)
    );

    // Atualiza a página atual

    if(typeof carregarLivros === "function"){

        carregarLivros();

    }

    if(typeof carregarFavoritos === "function"){

        carregarFavoritos();

    }

}

// Abre a página do livro

function abrirLivro(id){

    window.location.href = Router.paginaLivro(id);

}

function abrirCategoria(categoria){

    window.location.href =
        Router.paginaCategoria(categoria);

}