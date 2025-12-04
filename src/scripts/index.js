let botonnav;
let items;
let oculto=true;
window.onload=()=>{
    botonnav=document.getElementsByClassName("header__nav--hamburguer");
    botonnav[0].addEventListener("click",abrirnav)
    items=document.querySelectorAll(".header__nav__list--item");
}

function abrirnav(){
        botonnav[0].classList.toggle("clicked");
        let menu=document.getElementById("menu");
        menu.style.right=oculto?"0vw":"-20rem";
        oculto=!oculto;
        items.forEach((link)=>{
            link.classList.toggle("fade");
        });

}


