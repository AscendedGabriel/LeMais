// ==============================
// MENU LATERAL
// ==============================

const abrirMenu = document.getElementById("abrirMenu");
const fecharMenu = document.getElementById("fecharMenu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function abrirSidebar() {

    sidebar.classList.add("ativo");
    overlay.classList.add("ativo");

}

function fecharSidebar() {

    sidebar.classList.remove("ativo");
    overlay.classList.remove("ativo");

}

abrirMenu.addEventListener("click", abrirSidebar);

fecharMenu.addEventListener("click", fecharSidebar);

overlay.addEventListener("click", fecharSidebar);

// Fecha com ESC

document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        fecharSidebar();

    }

});