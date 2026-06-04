/*
AF - Avaliação Final - Linguagens de Programação
Tema do Projeto: Culinária (Sabores do Mundo)
Aluno 1: Letícia Maria - RA: 251863
Aluno 2: Vitor Ramos - RA: 251073
Professor: Abimael de Oliveira
Data de entrega: 07/06
*/

document.addEventListener("DOMContentLoaded", function() {
    const btnTopo = document.getElementById("btnTopo");

    window.onscroll = function() {
        if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
            btnTopo.style.display = "flex"; 
        } else {
            btnTopo.style.display = "none";
        }
    };

    btnTopo.onclick = function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const botoesFiltro = document.querySelectorAll(".categorias .btn");
    botoesFiltro.forEach(botao => {
        botao.onclick = function() {
            botoesFiltro.forEach(b => {
                b.classList.remove("btn-primary");
                b.classList.add("btn-outline-primary");
            });
            this.classList.remove("btn-outline-primary");
            this.classList.add("btn-primary");
        };
    });
});