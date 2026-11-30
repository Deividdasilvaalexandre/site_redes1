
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


    // =========================================================
    // CONVERSOR BINÁRIO
    // =========================================================

    const tipoConversao = document.getElementById("tipo-conversao");
    const numeroConversao = document.getElementById("numero-conversao");
    const btnConverter = document.getElementById("btn-converter");
    const resultadoBinario = document.getElementById("resultado-binario");
    const erroConversao = document.getElementById("erro-conversao");

    if (
        tipoConversao &&
        numeroConversao &&
        btnConverter &&
        resultadoBinario &&
        erroConversao
    ) {

        // Atualiza o campo conforme a conversão escolhida
        tipoConversao.addEventListener("change", () => {

            numeroConversao.value = "";
            resultadoBinario.textContent = "---";
            erroConversao.textContent = "";

            if (tipoConversao.value === "decimal-binario") {
                numeroConversao.placeholder = "Ex.: 1234";
                numeroConversao.inputMode = "numeric";
            } else {
                numeroConversao.placeholder = "Ex.: 10011010";
                numeroConversao.inputMode = "numeric";
            }

        });

        // Realiza a conversão
        btnConverter.addEventListener("click", () => {

            const numero = numeroConversao.value.trim();

            resultadoBinario.textContent = "---";
            erroConversao.textContent = "";

            if (numero === "") {
                erroConversao.textContent = "Digite um número para converter.";
                return;
            }

            try {

                if (tipoConversao.value === "decimal-binario") {

                    // Aceita somente números decimais
                    if (!/^\d+$/.test(numero)) {
                        erroConversao.textContent =
                            "Digite apenas números de 0 a 9.";
                        return;
                    }

                    const resultado = BigInt(numero).toString(2);

                    resultadoBinario.textContent = resultado;

                } else {

                    // Aceita somente 0 e 1
                    if (!/^[01]+$/.test(numero)) {
                        erroConversao.textContent =
                            "Digite apenas números binários (0 e 1).";
                        return;
                    }

                    const resultado = BigInt("0b" + numero).toString(10);

                    resultadoBinario.textContent = resultado;

                }

            } catch (erro) {

                erroConversao.textContent = "Não foi possível realizar a conversão.";

            }

        });

        // Permite converter pressionando Enter
        numeroConversao.addEventListener("keydown", (evento) => {

            if (evento.key === "Enter") {
                btnConverter.click();
            }

        });

    }
