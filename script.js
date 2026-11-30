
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
// CONVERSOR DECIMAL / BINÁRIO / IP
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

    // Atualiza o campo conforme o tipo escolhido
    tipoConversao.addEventListener("change", () => {

        numeroConversao.value = "";
        resultadoBinario.textContent = "---";
        erroConversao.textContent = "";

        if (tipoConversao.value === "decimal-binario") {
            numeroConversao.placeholder = "Ex.: 1234 ou 192.168.1.10";
        } else {
            numeroConversao.placeholder = "Ex.: 1010 ou 11000000.10101000.00000001.00001010";
        }

    });

    // Converter
    btnConverter.addEventListener("click", () => {

        const numero = numeroConversao.value.trim();

        resultadoBinario.textContent = "---";
        erroConversao.textContent = "";

        if (numero === "") {
            erroConversao.textContent = "Digite um número para converter.";
            return;
        }

        // =====================================================
        // DECIMAL PARA BINÁRIO
        // =====================================================

        if (tipoConversao.value === "decimal-binario") {

            // Verifica se é um endereço IP
            if (numero.includes(".")) {

                const partes = numero.split(".");

                // IP precisa ter exatamente 4 octetos
                if (partes.length !== 4) {
                    erroConversao.textContent =
                        "Um endereço IP precisa ter 4 números separados por pontos.";
                    return;
                }

                // Valida cada octeto
                for (const parte of partes) {

                    if (!/^\d+$/.test(parte) || Number(parte) > 255) {
                        erroConversao.textContent =
                            "Cada parte do IP deve ser um número entre 0 e 255.";
                        return;
                    }

                }

                // Converte cada octeto em 8 bits
                const resultado = partes
                    .map(parte => Number(parte).toString(2).padStart(8, "0"))
                    .join(".");

                resultadoBinario.textContent = resultado;

            } else {

                // Conversão de número decimal normal
                if (!/^\d+$/.test(numero)) {
                    erroConversao.textContent =
                        "Digite um número decimal válido.";
                    return;
                }

                resultadoBinario.textContent =
                    BigInt(numero).toString(2);

            }

        }

        // =====================================================
        // BINÁRIO PARA DECIMAL
        // =====================================================

        else {

            // Verifica se é um IP binário
            if (numero.includes(".")) {

                const partes = numero.split(".");

                if (partes.length !== 4) {
                    erroConversao.textContent =
                        "O IP binário precisa ter 4 partes.";
                    return;
                }

                // Cada octeto deve conter de 1 a 8 bits
                for (const parte of partes) {

                    if (!/^[01]{1,8}$/.test(parte)) {
                        erroConversao.textContent =
                            "Cada parte do IP binário deve ter de 1 a 8 bits.";
                        return;
                    }

                }

                // Converte cada octeto para decimal
                const resultado = partes
                    .map(parte => parseInt(parte, 2).toString(10))
                    .join(".");

                resultadoBinario.textContent = resultado;

            } else {

                // Conversão de binário normal
                if (!/^[01]+$/.test(numero)) {
                    erroConversao.textContent =
                        "Digite apenas 0 e 1.";
                    return;
                }

                resultadoBinario.textContent =
                    BigInt("0b" + numero).toString(10);

            }

        }

    });

    // Permite converter usando Enter
    numeroConversao.addEventListener("keydown", (evento) => {

        if (evento.key === "Enter") {
            btnConverter.click();
        }

    });

}