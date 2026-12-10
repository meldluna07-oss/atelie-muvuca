/*jslint browser: true, white: true, long: true, single: false, this: true */
/*global document, window */

(function () {
    "use strict";

    var pastaAssets = "assets-img-provador/";

    document.addEventListener("DOMContentLoaded", function () {
        var AvatarConstrutor = window.MuvucaAvatar;
        var avatar;
        var statusTexto = document.getElementById("descricaoLookStatus");
        var cardsClique = document.querySelectorAll(".card-item-clique");
        var btnLimparStage = document.getElementById("btnLimparStage");

        var camadas = {
            acessorio: document.getElementById("camadaAcessorio"),
            bottom: document.getElementById("camadaBottom"),
            sobreposicao: document.getElementById("camadaSobreposicao"),
            top: document.getElementById("camadaTop")
        };

        if (!AvatarConstrutor || !statusTexto) {
            return;
        }

        avatar = new AvatarConstrutor("Modelo Muvuca");

        function renderizar() {
            Object.keys(camadas).forEach(function (categoria) {
                var conteiner = camadas[categoria];
                var pecaAtiva = avatar.pecasVestidas[categoria];
                var img;

                if (!conteiner) {
                    return;
                }

                conteiner.innerHTML = "";
                if (pecaAtiva) {
                    img = document.createElement("img");
                    img.src = pastaAssets + pecaAtiva.arquivo;
                    img.alt = pecaAtiva.nome;
                    img.classList.add("peca-vestida", "peca-" + categoria);

                    if (pecaAtiva.arquivo.indexOf("TopAzul") === 0) {
                        img.classList.add("peca-top-curto");
                    }

                    conteiner.appendChild(img);
                }
            });

            cardsClique.forEach(function (card) {
                var cat = card.getAttribute("data-tipo");
                var arq = card.getAttribute("data-arquivo");
                var vestida = Boolean(avatar.pecasVestidas[cat] && avatar.pecasVestidas[cat].arquivo === arq);

                if (vestida) {
                    card.classList.add("selecionado");
                    card.setAttribute("aria-pressed", "true");
                } else {
                    card.classList.remove("selecionado");
                    card.setAttribute("aria-pressed", "false");
                }
            });

            statusTexto.textContent = avatar.obterStatus();
        }

        cardsClique.forEach(function (card) {
            card.addEventListener("click", function () {
                var tipo = card.getAttribute("data-tipo");
                var arquivo = card.getAttribute("data-arquivo");
                var nome = card.getAttribute("data-nome");

                if (!tipo || !arquivo) {
                    return;
                }

                avatar.alternarPeca(tipo, arquivo, nome);
                renderizar();
            });
        });

        if (btnLimparStage) {
            btnLimparStage.addEventListener("click", function () {
                avatar.limpar();
                renderizar();
            });
        }

        renderizar();
    });
}());