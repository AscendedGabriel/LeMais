// ==============================
// API DOS LIVROS
// ==============================

const CAMINHO_JSON = Router.caminhoData();

// Retorna todos os livros

async function buscarLivros(){

    const resposta = await fetch(CAMINHO_JSON);

    if(!resposta.ok){

        throw new Error("Não foi possível carregar os livros.");

    }

    return await resposta.json();

}

// Retorna um livro pelo ID

async function buscarLivroPorId(id){

    const livros = await buscarLivros();

    return livros.find(livro => livro.id === id);

}

// Retorna livros de uma categoria

async function buscarPorCategoria(categoria){

    const livros = await buscarLivros();

    return livros.filter(
        livro => livro.categoria === categoria
    );

}