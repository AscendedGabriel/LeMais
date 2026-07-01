async function carregarNovidades(){

    try{

        const livros = await buscarLivros();

        const container =
            document.getElementById("listaNovidades");

        let html = "";

        livros.forEach(livro => {

            html += criarCardLivro(livro);

        });

        container.innerHTML = html;

    }catch(erro){

        console.error(erro);

    }

}

carregarNovidades();