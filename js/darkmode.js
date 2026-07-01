const botaoDark =
document.getElementById("modoEscuro");

if(botaoDark){

    if(localStorage.getItem("tema") === "dark"){

        document.body.classList.add("dark");

        botaoDark.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

    botaoDark.addEventListener("click",()=>{

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){

            localStorage.setItem("tema","dark");

            botaoDark.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

        }else{

            localStorage.setItem("tema","light");

            botaoDark.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

        }

    });

}else{

    if(localStorage.getItem("tema") === "dark"){

        document.body.classList.add("dark");

    }

}