const parametros = new URLSearchParams(window.location.search);

const categoria = parametros.get("categoria");

async function carregarCategoria(){

    try{
        
        if(!categoria){

            document.getElementById("tituloCategoria").textContent =
                "Escolha uma categoria acima.";

            return;

        }

        document.getElementById("tituloCategoria").textContent =
            categoria;

        const livros = await buscarPorCategoria(categoria);

        const container =
            document.getElementById("listaCategoria");

        if(livros.length === 0){

            container.innerHTML =
                "<p>Nenhum livro encontrado nesta categoria.</p>";

            return;

        }

        let html = "";

        livros.forEach(livro => {

            html += criarCardLivro(livro);

        });

        container.innerHTML = html;

    }catch(erro){

        console.error(erro);

    }

}

carregarCategoria();