// ==============================
// SLIDER AUTOMÁTICO
// ==============================

const slides = document.querySelectorAll(".slide");

let slideAtual = 0;

function mostrarSlide(indice){

    slides.forEach(slide=>{

        slide.classList.remove("ativo");

    });

    slides[indice].classList.add("ativo");

}

function proximoSlide(){

    slideAtual++;

    if(slideAtual >= slides.length){

        slideAtual = 0;

    }

    mostrarSlide(slideAtual);

}

// inicia

mostrarSlide(slideAtual);

// troca sozinho

setInterval(proximoSlide,5000);