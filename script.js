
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
    // CONVERSOR DECIMAL / BINÁRIO / HEXADECIMAL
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

        // Identifica a base de origem e destino
        const bases = {
            decimal: 10,
            binario: 2,
            hexadecimal: 16
        };

        // Limpa os resultados ao trocar a conversão
        tipoConversao.addEventListener("change", () => {
            numeroConversao.value = "";
            numeroConversao.placeholder = "Ex.: 1234";
            resultadoBinario.textContent = "---";
            erroConversao.textContent = "";
        });

        // Converte um valor de uma base para outra
        btnConverter.addEventListener("click", () => {

            const numero = numeroConversao.value.trim().toUpperCase();

            resultadoBinario.textContent = "---";
            erroConversao.textContent = "";

            if (numero === "") {
                erroConversao.textContent = "Digite um número para converter.";
                return;
            }

            const [origem, destino] = tipoConversao.value.split("-");

            const baseOrigem = bases[origem];
            const baseDestino = bases[destino];

            // Verifica se os caracteres pertencem à base escolhida
            const padroes = {
                decimal: /^\d+$/,
                binario: /^[01]+$/,
                hexadecimal: /^[0-9A-F]+$/
            };

            // =================================================
            // CONVERSÃO DE ENDEREÇOS IP
            // =================================================

            if (numero.includes(".")) {

                const partes = numero.split(".");

                if (partes.length !== 4) {
                    erroConversao.textContent =
                        "O endereço precisa ter exatamente 4 partes.";
                    return;
                }

                const valores = [];

                for (const parte of partes) {

                    if (!padroes[origem].test(parte)) {
                        erroConversao.textContent =
                            "O número contém caracteres inválidos para essa base.";
                        return;
                    }

                    const valor = parseInt(parte, baseOrigem);

                    if (!Number.isInteger(valor) || valor < 0 || valor > 255) {
                        erroConversao.textContent =
                            "Cada parte do endereço deve representar um valor entre 0 e 255.";
                        return;
                    }

                    valores.push(valor);

                }

                // Formata cada parte conforme a base de destino
                const resultado = valores.map(valor => {

                    let convertido = valor.toString(baseDestino).toUpperCase();

                    if (destino === "binario") {
                        convertido = convertido.padStart(8, "0");
                    }

                    if (destino === "hexadecimal") {
                        convertido = convertido.padStart(2, "0");
                    }

                    return convertido;

                }).join(".");

                resultadoBinario.textContent = resultado;

            }

            // =================================================
            // CONVERSÃO DE NÚMEROS NORMAIS
            // =================================================

            else {

                if (!padroes[origem].test(numero)) {
                    erroConversao.textContent =
                        "O número contém caracteres inválidos para essa base.";
                    return;
                }

                try {

                    let valor;

                    if (origem === "decimal") {
                        valor = BigInt(numero);
                    } else if (origem === "binario") {
                        valor = BigInt("0b" + numero);
                    } else {
                        valor = BigInt("0x" + numero);
                    }

                    const resultado = valor
                        .toString(baseDestino)
                        .toUpperCase();

                    resultadoBinario.textContent = resultado;

                } catch (erro) {

                    erroConversao.textContent =
                        "Não foi possível realizar a conversão.";

                }

            }

        });

        // Permite converter pressionando Enter
        numeroConversao.addEventListener("keydown", (evento) => {

            if (evento.key === "Enter") {
                btnConverter.click();
            }

        });

    }
