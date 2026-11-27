
document.addEventListener("DOMContentLoaded", () => {

    // =========================================================
    // MENU HAMBÚRGUER
    // =========================================================

    const menuBtn = document.getElementById("menu-btn");
    const menu = document.getElementById("menu");

    if (menuBtn && menu) {
        menuBtn.addEventListener("click", () => {
            menu.classList.toggle("menu-aberto");
        });

        // Fecha o menu ao clicar em um link
        const links = menu.querySelectorAll("a");

        links.forEach(link => {
            link.addEventListener("click", () => {
                menu.classList.remove("menu-aberto");
            });
        });
    }


    // =========================================================
    // CARROSSEIS COMPARATIVOS
    // =========================================================

    const carrosseis = document.querySelectorAll("[data-carousel]");

    carrosseis.forEach(carrossel => {

        const faixa = carrossel.querySelector(".carrossel-faixa");
        const anterior = carrossel.querySelector(".carrossel-anterior");
        const proximo = carrossel.querySelector(".carrossel-proximo");
        const contador = carrossel.querySelector(".contador-carrossel");

        if (!faixa || !anterior || !proximo) return;

        const atualizarContador = () => {

            const cards = faixa.querySelectorAll(".comparacao-card");
            const total = cards.length;

            if (total === 0) return;

            const card = cards[0];
            const distancia = card.offsetWidth + 15;

            const indice = Math.round(faixa.scrollLeft / distancia) + 1;

            if (contador) {
                contador.textContent =
                    `${Math.min(indice, total)} / ${total}`;
            }
        };

        const moverCarrossel = (direcao) => {

            const card = faixa.querySelector(".comparacao-card");

            if (!card) return;

            const distancia = card.offsetWidth + 15;

            faixa.scrollBy({
                left: distancia * direcao,
                behavior: "smooth"
            });
        };

        anterior.addEventListener("click", () => {
            moverCarrossel(-1);
        });

        proximo.addEventListener("click", () => {
            moverCarrossel(1);
        });

        faixa.addEventListener("scroll", atualizarContador);

        atualizarContador();

    });

});
