async function carregarTop10(){

    try{

        const livros = await buscarLivros();

        const top10 = [...livros]
            .sort((a, b) => b.avaliacao - a.avaliacao)
            .slice(0, 10);

        const container =
            document.getElementById("listaTop10");

        let html = "";

        top10.forEach(livro => {

            html += criarCardLivro(livro);

        });

        container.innerHTML = html;

    }catch(erro){

        console.error("Erro ao carregar Top 10:", erro);

    }

}

carregarTop10();