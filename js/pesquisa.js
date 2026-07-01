const campoPesquisa =
    document.getElementById("pesquisa");

const resultados =
    document.getElementById("resultadosPesquisa");

async function pesquisarLivros(){

    const texto =
        campoPesquisa.value.toLowerCase();

    if(texto.length < 2){

        resultados.style.display = "none";

        return;

    }

    const livros =
        await buscarLivros();

    const encontrados =
        livros.filter(livro =>

            livro.titulo
            .toLowerCase()
            .includes(texto)

        );

    mostrarResultados(encontrados);

}

function mostrarResultados(livros){

    if(livros.length === 0){

        resultados.innerHTML =
        "<div class='resultado-item'>Nenhum livro encontrado</div>";

        resultados.style.display = "block";

        return;

    }

    let html = "";

    livros.forEach(livro => {

        html += `

        <div
            class="resultado-item"
            onclick="abrirLivro(${livro.id})">

            ${livro.titulo}

        </div>

        `;

    });

    resultados.innerHTML = html;

    resultados.style.display = "block";

}

campoPesquisa.addEventListener(
    "input",
    pesquisarLivros
);