/*jslint browser: true, white: true, long: true, single: false, this: true */
/*global document, window */

(function () {
    "use strict";

    var pastaAssets = "assets-img-provador/";

    function pintarGrupoSvg(svgDoc, idGrupo, cor) {
        var grupo;
        var formas;

        if (!svgDoc || !cor) {
            return;
        }

        grupo = svgDoc.getElementById(idGrupo);
        if (!grupo) {
            return;
        }

        formas = grupo.querySelectorAll("path, circle, ellipse, rect, polygon");
        formas.forEach(function (forma) {
            forma.style.fill = cor;
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        var AvatarConstrutor = window.MuvucaAvatar;
        var avatar;
        var avatarObj = document.getElementById("avatarSvgObj");
        var statusTexto = document.getElementById("descricaoLookStatus");
        var cardsClique = document.querySelectorAll(".card-item-clique");
        var botoesPele = document.querySelectorAll(".btn-pele");
        var botoesOlhos = document.querySelectorAll(".btn-olhos");
        var botoesCabelo = document.querySelectorAll(".btn-cabelo");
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

        function aplicarCoresSvg() {
         var svgDoc = null;
         var cores = avatar.cores;

         if (avatarObj) {
             svgDoc = avatarObj.contentDocument;
         }

        if (!svgDoc) {
                return;
            }

            pintarGrupoSvg(svgDoc, "Corpo", cores.peleBase);
            pintarGrupoSvg(svgDoc, "Sombras", cores.peleSombras);
            pintarGrupoSvg(svgDoc, "Palpebra", cores.peleSombras);
            pintarGrupoSvg(svgDoc, "Linhas", cores.peleLinhas);
            pintarGrupoSvg(svgDoc, "Olhos", cores.olhos);
            pintarGrupoSvg(svgDoc, "Cabelos", cores.cabelo);
            pintarGrupoSvg(svgDoc, "Sombracelha", cores.cabelo);
        }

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

            aplicarCoresSvg();
            statusTexto.textContent = avatar.obterStatus();
        }

        if (avatarObj) {
            avatarObj.addEventListener("load", aplicarCoresSvg);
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

        botoesPele.forEach(function (btn) {
            btn.addEventListener("click", function () {
                avatar.setPele(
                    btn.getAttribute("data-cor-base"),
                    btn.getAttribute("data-cor-sombras"),
                    btn.getAttribute("data-cor-linhas")
                );
                aplicarCoresSvg();
            });
        });

        botoesOlhos.forEach(function (btn) {
            btn.addEventListener("click", function () {
                avatar.setOlhos(btn.getAttribute("data-cor"));
                aplicarCoresSvg();
            });
        });

        botoesCabelo.forEach(function (btn) {
            btn.addEventListener("click", function () {
                avatar.setCabelo(btn.getAttribute("data-cor"));
                aplicarCoresSvg();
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