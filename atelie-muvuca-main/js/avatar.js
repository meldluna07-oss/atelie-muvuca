/*jslint browser: true, white: true, long: true, single: false, this: true */
/*global window */

(function () {
    "use strict";

    function Avatar(nome) {
        this.nome = nome;
        this.pecasVestidas = {
            acessorio: null,
            bottom: null,
            sobreposicao: null,
            top: null
        };
        this.cores = {
            cabelo: null,
            olhos: null,
            peleBase: null,
            peleLinhas: null,
            peleSombras: null
        };
    }

    Avatar.prototype.alternarPeca = function (tipo, arquivo, nomePeca) {
        if (!Object.prototype.hasOwnProperty.call(this.pecasVestidas, tipo)) {
            return;
        }
        if (this.pecasVestidas[tipo] && this.pecasVestidas[tipo].arquivo === arquivo) {
            this.pecasVestidas[tipo] = null;
        } else {
            this.pecasVestidas[tipo] = {
                arquivo,
                nome: nomePeca
            };
        }
    };

    Avatar.prototype.setPele = function (corBase, corSombras, corLinhas) {
        this.cores.peleBase = corBase;
        this.cores.peleSombras = corSombras;
        this.cores.peleLinhas = corLinhas;
    };

    Avatar.prototype.setOlhos = function (corOlhos) {
        this.cores.olhos = corOlhos;
    };

    Avatar.prototype.setCabelo = function (corCabelo) {
        this.cores.cabelo = corCabelo;
    };

    Avatar.prototype.limpar = function () {
        this.pecasVestidas.top = null;
        this.pecasVestidas.bottom = null;
        this.pecasVestidas.sobreposicao = null;
        this.pecasVestidas.acessorio = null;
    };

    Avatar.prototype.obterStatus = function () {
        var ordem = ["top", "bottom", "sobreposicao", "acessorio"];
        var self = this;
        var vestidas = ordem.map(function (chave) {
            if (self.pecasVestidas[chave]) {
                return self.pecasVestidas[chave].nome;
            }
            return null;
        }).filter(Boolean);

        if (vestidas.length === 0) {
            return "Avatar pronto | Nenhuma peça vestida";
        }
        return "Vestindo: " + vestidas.join(" + ");
    };

    window.MuvucaAvatar = Avatar;
}());