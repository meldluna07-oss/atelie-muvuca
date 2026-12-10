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
    }

    Avatar.prototype.alternarPeca = function (tipo, arquivo, nomePeca) {
        if (!Object.prototype.hasOwnProperty.call(this.pecasVestidas, tipo)) {
            return;
        }
        if (this.pecasVestidas[tipo] && this.pecasVestidas[tipo].arquivo === arquivo) {
            this.pecasVestidas[tipo] = null;
        } else {
            this.pecasVestidas[tipo] = {
                arquivo: arquivo,
                nome: nomePeca
            };
        }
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
            return self.pecasVestidas[chave] ? self.pecasVestidas[chave].nome : null;
        }).filter(Boolean);

        if (vestidas.length === 0) {
            return "Avatar pronto | Nenhuma peça vestida";
        }
        return "Vestindo: " + vestidas.join(" + ");
    };

    window.MuvucaAvatar = Avatar;
}());